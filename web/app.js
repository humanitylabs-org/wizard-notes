import {createLiveEditor,tableBlocks} from './vendor/live-preview.js';
// notes-local parts (notes#73, on for everyone): agent notebooks, the merge sheet and the open-note cache.
import {MINE,agentNotes,buildTree,landing,linkedNote,linkedPage,pageTitle,resolveLink,copyTarget} from './sources.js';
import {openCache,roomy} from './open-cache.js';
import {savedCopy,savedLine} from './offline.js';
import {draftStore} from './drafts.js';
import {placeStore} from './place.js';
import * as R from './reconcile.js';
const $=id=>document.getElementById(id), W=window.WizardApp;
// Opened from the home screen (not inside the Wizard shell): leave room under the phone's status bar.
if(window.top===window&&matchMedia('(pointer: coarse),(display-mode: standalone),(display-mode: fullscreen)').matches)document.documentElement.classList.add('own-window');
if(!W) throw new Error('Wizard shared client is unavailable. Open Notes inside Wizard.');
W.ready({name:'notes',version:'0.1.0'});
W.theme.get(); W.theme.onChange(()=>{});
const stored=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch{return fallback;}};
// This device's saved settings. When they are full, the quick-open copy makes room first (notes#120).
const safeStorage=roomy((()=>{try{return localStorage;}catch{return {getItem:()=>null,removeItem(){},setItem(){throw Error('No storage');}};}})());
const store=(key,value)=>{try{safeStorage.setItem(key,JSON.stringify(value));}catch{}}; // list order and open folders only: not worth a message
const state={folder:'',note:null,tree:[],source:MINE,sources:[],agent:null,page:null,pageTrail:[],mineNote:null,search:false,read:false,drawer:false,rearrange:false,trail:[],sort:stored('notes.sort','name'),sidebarHidden:stored('notes.sidebarHidden',true),expanded:new Set(stored('notes.expanded',[]))};
const phone=()=>matchMedia('(max-width:760px)').matches;
const collator=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});
const drafts=new Map();
// Bounded last-known copy of My notes and the set-aside text of merge choices (notes#73); never drafts, never agent pages.
// notes#117: everything kept for a quick open also goes into the saved copy a pinned Notes opens from offline.
const keepBoth=(quick,saved)=>Object.freeze({...quick,put:n=>{quick.put(n);saved.put(n);},setTree:t=>{quick.setTree(t);saved.setTree(t);},forget:p=>{quick.forget(p);saved.forget(p);}});
const replica=savedCopy(),cache=keepBoth(openCache(safeStorage),replica),recover=R.createRecover(safeStorage),kept=draftStore(safeStorage,{onKept:text=>keptLine(text)});
let sheetBack=null,unpick=null,searchTimer,searchSeq=0,noticeTimer,navSeq=0;
// Owner feature switches (GET/POST api/switches, wizard.app-switches/1). Off by default; the state lives on the box,
// so the Tracker's Try it and this page agree. Re-read when the page becomes visible.
let switches=[];
const switchOn=id=>!!switches.find(x=>x.id===id)?.on, friendly=()=>switchOn('friendly-phone'), rich=()=>switchOn('tables-and-links');
const SW_HEAD={'X-Wizard-Switch':'1'};
function switchesChanged(){document.documentElement.classList.toggle('friendly',friendly());$('today').hidden=!friendly();renderViews();editor.redraw();if(state.note&&state.read)markdown(state.note.content,$('read'));}
async function loadSwitches(){const was=JSON.stringify(switches);try{const r=await fetch('api/switches',{cache:'no-store',headers:SW_HEAD});if(r.ok)switches=(await r.json()).switches||[];}catch{}if(was!==JSON.stringify(switches))switchesChanged();}
async function toggleSwitch(id){const r=await fetch('api/switches',{method:'POST',headers:{...SW_HEAD,'Content-Type':'application/json'},body:JSON.stringify({id,on:!switchOn(id)})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Could not change the switch.');switches=d.switches||switches;switchesChanged();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){loadSwitches();loadVault();loadSources();}});
// The owner's own vault folder (notes#58). The box picks the vault at startup from the Vault folder app setting, so
// GET api/vault says which one this run uses.
let vault={folder:null,using:'own',problem:null};
async function loadVault(){try{const r=await fetch('api/vault',{cache:'no-store'});if(r.ok)vault=await r.json();}catch{}}
function vaultLine(){if(vault.using==='folder')return 'Vault folder: '+vault.folder;
 if(vault.using==='custom')return 'This Wizard sets the vault folder itself.';
 if(!vault.folder)return 'To open a folder you already have (like an Obsidian vault), set Vault folder in Notes\u2019 app settings.';
 return 'Notes could not open '+vault.folder+': '+(vault.problem||'the folder is not there.')+' It is using its own vault.';}
// The caret guard follows the caret only while the person is at it (notes#66): a scroll gesture on the
// note stops it, so a keyboard or layout change never drags the page back to an old caret under a tap.
// The next tap, keystroke or caret move turns it back on.
let caretFollow=true;
const editor=createLiveEditor($('source'),{transform:transformText,continueList,onWiki:target=>act(()=>wiki(target)),onLink:href=>openLink(href),renderTable:t=>renderTable(t),switchOn:()=>switchOn('tables-and-links'),isImage:t=>!!imageSource(t),renderImage:t=>mdImage(t),imageHeight:t=>imageHeight(t),pasteImagesOn:()=>!!state.note&&!state.source,onImages:(files,at)=>act(()=>addImages(files,at)),onChange:content=>{const n=state.note;if(!n)return;n.content=content;changed(n);},onSpanStart:at=>spanShown(at),keepCaretVisible:(rect,moved)=>{if(moved)caretFollow=true;if(caretFollow)keepCaretClear(rect);}});
// Keep the caret line clear of the floating formatting bar and the keyboard, with a line of breathing room.
const CARET_ROOM=56;
function keepCaretClear(rect){
  if(!rect||state.read)return;const main=$('main');if(!main)return;
  const v=window.visualViewport,bar=$('formatting');
  let bottom=v?v.offsetTop+v.height:innerHeight;
  if(bar&&!bar.hidden){const b=bar.getBoundingClientRect();if(b.height)bottom=Math.min(bottom,b.top);}
  const said=$('notice');bottom-=CARET_ROOM;if(said?.hasChildNodes())bottom=Math.min(bottom,said.getBoundingClientRect().top-6);
  const over=rect.bottom-bottom;
  if(over>0)main.scrollTop+=Math.ceil(over);
}
const parent=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'', base=p=>p.split('/').pop(), join=(a,b)=>a?a+'/'+b:b;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn,label)=>{const b=el('button',text);b.type='button';b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await act(fn);}finally{b.disabled=false;}};if(label)b.setAttribute('aria-label',label);return b;};
function notice(text,action){const box=$('notice');box.replaceChildren(document.createTextNode(text));if(action){const b=el('button',action.label,'notice-act');b.type='button';b.onclick=()=>{box.replaceChildren();act(action.run);};box.append(b);}placeNotice();clearCaret();clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>box.replaceChildren(),action?9000:6500);}
// Every toast sits just above the toolbar in use (notes#120): the formatting bar over a note, the list's tools on a phone.
function placeNotice(){const box=$('notice');if(!box.hasChildNodes())return;
 const app=$('app').getBoundingClientRect(),listOpen=phone()&&!state.search&&(!shown()||state.drawer),bar=listOpen?$('sidebar').querySelector('.vault-tools'):$('formatting').hidden?null:$('formatting');
 const b=bar?.getBoundingClientRect(),across=phone()?{left:app.left,width:listOpen?$('sidebar').offsetWidth:app.width}:b||$('main').getBoundingClientRect();
 box.style.bottom=b?app.bottom-b.top+8+'px':'';box.style.left=across.left+across.width/2-app.left+'px';}
// A toast that would land on the line being written lifts that line; a caret scrolled out of view stays there.
function clearCaret(){if(state.read||!document.activeElement?.closest?.('#source'))return;const c=editor.caretRect(),b=$('notice').getBoundingClientRect();if(c&&c.bottom>b.top-6&&c.top<b.bottom)keepCaretClear(c);}
async function act(fn){try{await fn();}catch(e){notice(e.message);}}
// Offline reading (notes#117): when Wizard can't be reached, Notes shows its saved copy, read-only, with one quiet
// line. Every read still tries Wizard first, and the first answer ends it (api() above). Nothing typed is dropped:
// a draft stays on this device (drafts.js) and saves when Wizard answers again.
const OFFLINE_OFF=['add','add-folder','today','empty-new','empty-today','rearrange','mode'];
const within=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
function offlineText(){const n=state.note&&replica.get(state.note.path);return savedLine(n?.at||replica.treeAt());}
function showOffline(){const on=!!state.offline,text=on?offlineText():'';document.documentElement.classList.toggle('offline-copy',on);
 for(const line of document.querySelectorAll('.offline-line')){line.hidden=!on;line.textContent=text;}for(const id of OFFLINE_OFF)$(id).disabled=on;$('title').readOnly=on;}
function goOffline(){if(state.offline)return;state.offline={read:state.read};if(state.rearrange)setRearrange(false);if(state.note){document.activeElement?.blur?.();state.read=true;renderNote();}renderViews();showOffline();}
// A read failed because Wizard is out of reach: go to the saved copy, if this device has one to show.
function offlineNow(){if(!state.offline&&(state.tree.length||replica.tree().length))goOffline();}
function backOnline(){const was=state.offline;if(!was)return;state.offline=null;showOffline();if(state.note){state.read=was.read;renderNote();}renderViews();}
function offlineStop(){if(!state.offline)return false;notice(offlineText());return true;}
// Opening a link in the open Notes makes Wizard drop the reads in flight (wizard-os#2017): just after one, a read is asked
// again, also when its answer was cut half way, before Notes counts Wizard as out of reach. A write never is.
let linkedAt=0;
async function askNotes(url,init){const read=init.method==='GET';for(let left=2;;left--)try{const r=await fetch(url,init);return{r,text:read?await r.text():null};}catch(e){
  if(!read||!left||Date.now()-linkedAt>3000)throw e;await new Promise(done=>setTimeout(done,300));}}
async function api(route,body,method='POST',keepalive=false){let r,text;try{({r,text}=await askNotes('api/'+route,{method:body===undefined?'GET':method,headers:body===undefined?{}:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),keepalive}));}catch(err){const e=new Error('Notes is unreachable.');e.transient=true;e.unreachable=true;if(body===undefined)offlineNow();throw e;}if(state.offline)backOnline();text??=await r.text();let v=null;try{v=text?JSON.parse(text):null;}catch{}
  // An empty or non-JSON reply (Notes restarting, proxy 502) or a 5xx is temporary: the caller retries.
  if(!r.ok||!v){const e=new Error(v?.error||'Unable to save. Retry.');e.status=r.status;e.transient=!v||r.status>=500;throw e;}return v;}
function allEntries(nodes=state.tree){return nodes.flatMap(n=>[n,...(n.children?allEntries(n.children):[])]);}
function folderChildren(path){return path?allEntries().find(n=>n.path===path)?.children||[]:state.tree;}
let treeSig='';
async function refresh(){const t=await api('tree');treeSig=JSON.stringify(t.children);state.tree=t.children;cache.setTree(t.children);renderTree();}
function ordered(nodes){return [...nodes].sort((a,b)=>(a.type!==b.type?(a.type==='folder'?-1:1):0)||(state.sort==='modified'?(b.modified||0)-(a.modified||0):0)||collator.compare(a.name,b.name));}
function expandTo(path){for(let up=path;up;up=parent(up))state.expanded.add(up);persistExpanded();}
function persistExpanded(){store('notes.expanded',[...state.expanded]);}
function toggleFolder(path){if(state.source){const x=state.agent.expanded;x.has(path)?x.delete(path):x.add(path);renderTree();return;}state.folder=path;state.expanded.has(path)?state.expanded.delete(path):state.expanded.add(path);persistExpanded();renderTree();}
function renderTree(){
 const root=$('tree'),scroll=root.scrollTop;root.replaceChildren();
 // An agent notebook (notes#73): its own tree, rows only open pages, no actions or drag.
 const agent=state.source?state.agent:null,expanded=agent?agent.expanded:state.expanded,current=agent?state.page?.path:state.note?.path;
 function branch(nodes,dest,depth){for(const n of ordered(nodes)){
  const row=el('div',undefined,'entry'+(current===n.path?' active':''));row.dataset.path=n.path;
  const open=button('',()=>n.type==='folder'?toggleFolder(n.path):edgeOpen()&&current===n.path?showDrawer(false):agent?openAgentPage(n.path):openNote(n.path),'Open '+n.name);open.className='open';open.setAttribute('role','treeitem');open.setAttribute('aria-level',depth+1);open.setAttribute('aria-selected',String(current===n.path));
  if(n.type==='folder')open.setAttribute('aria-expanded',String(expanded.has(n.path)));
  const chevron=el('span',n.type==='folder'?(expanded.has(n.path)?'▾':'▸'):'','chevron');chevron.setAttribute('aria-hidden','true');open.append(chevron,el('span',n.name,'label'));row.append(open);row.dataset.type=n.type;
  if(agent){dest.append(row);if(n.type==='folder'&&expanded.has(n.path)){const group=el('div',undefined,'tree-children');group.setAttribute('role','group');dest.append(group);branch(n.children,group,depth+1);}continue;}
  const more=button('⋯',()=>itemMenu(n),'Actions for '+n.name);more.className='more';row.append(more);row.dataset.type=n.type;if(state.rearrange)row.append(dragHandle(n));
  let timer,start,suppress=false;
  row.addEventListener('pointerdown',e=>{suppress=false;// a touch long-press sends no click, so its guard must not eat the next tap (notes#70)
  if(e.button!==0||e.target.closest('.more,.drag-handle')||state.rearrange)return;start=[e.clientX,e.clientY];timer=setTimeout(()=>{suppress=true;itemMenu(n);},550);});
  const cancel=()=>clearTimeout(timer);row.addEventListener('pointerup',cancel);row.addEventListener('pointercancel',cancel);row.addEventListener('pointerleave',cancel);row.addEventListener('pointermove',e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>8)cancel();});
  row.addEventListener('click',e=>{if(suppress){suppress=false;e.preventDefault();e.stopImmediatePropagation();}},true);row.oncontextmenu=e=>{e.preventDefault();cancel();if(!state.rearrange)itemMenu(n);};
  dest.append(row);if(n.type==='folder'&&state.expanded.has(n.path)){const group=el('div',undefined,'tree-children');group.setAttribute('role','group');dest.append(group);branch(n.children,group,depth+1);}
 }}if(state.rearrange&&!agent)root.append(rearrangeBar());branch(agent?agent.tree:state.tree,root,0);root.scrollTop=scroll;
 const entries=allEntries(agent?agent.tree:state.tree),files=entries.filter(n=>n.type==='note').length,folders=entries.length-files;$('vault-count').textContent=files+' files, '+folders+' folders';
 $('sort').setAttribute('aria-label',state.sort==='name'?'Sort by modified':'Sort by name');$('sort').title='Sorted by '+state.sort;
 $('collapse').setAttribute('aria-label',state.expanded.size?'Collapse all folders':'Expand all folders');
}
function renderViews(){
 $('note').hidden=!state.note||state.search;$('agent-page').hidden=!state.page||state.search;$('empty').hidden=!friendly()||!!shown()||state.search;$('note-controls').hidden=!state.note||state.search;$('search').hidden=!state.search;
 $('app').classList.toggle('no-note',!shown());$('app').classList.toggle('drawer-open',state.drawer);$('app').classList.toggle('search-open',state.search);$('app').classList.toggle('sidebar-hidden',state.sidebarHidden&&!!shown());
 $('back').setAttribute('aria-expanded',String(phone()?state.drawer:!state.sidebarHidden));
 $('formatting').hidden=!state.note||state.read||state.search;if(!state.note)cancelSpan(false);renderTree();placeNotice();placeSoon();
 // Off-canvas trees must not remain reachable by keyboard/screen reader.
 $('sidebar').inert=phone()&&(state.search||(!!shown()&&!state.drawer));
 for(const id of ['note','agent-page','note-controls','formatting'])$(id).inert=edgeOpen();
}
// What fills the canvas: one of My notes, or a page of an agent notebook (notes#73).
function shown(){return state.note||state.page;}
function showDrawer(open){if(open&&phone()&&!state.drawer)hand=handNow();state.drawer=!!open&&!!shown();renderViews();if(open)document.activeElement?.blur();else handBack();}
// On phones (notes#126) the open note slides beside the list instead of under it, and its edge with
// the sidebar button stays in view. The note is inert meanwhile, so a tap on the edge lands on #main and returns.
function edgeOpen(){return phone()&&state.drawer&&!!shown()&&!state.search;}
// The cursor or selection the person had when the list opened; coming back to the same note puts it back.
let hand=null;
function handNow(){const at=document.activeElement,sel=window.getSelection();return {open:shown(),focus:$('note').contains(at)?at:null,range:sel.rangeCount&&!sel.isCollapsed?sel.getRangeAt(0).cloneRange():null};}
function handBack(){const was=hand;hand=null;if(!was||was.open!==shown())return;
 if(was.focus){if($('source').contains(was.focus))editor.view.focus();else was.focus.focus({preventScroll:true});caretFollow=false;} // the page stays where it is, even with the cursor out of view
 else if(was.range){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(was.range);}}
function openFolder(path){++navSeq;state.search=false;state.note=null;state.trail=[];state.folder=path;state.drawer=false;renderViews();}
async function openNote(path,editing=false,viaLink=false,restoring=false){const ticket=++navSeq;state.search=false;let n=drafts.get(path),revalidate=false;if(!n||(!dirty(n)&&!n.busy)){
  // notes#73: open at once from the last-known copy on this device, then revalidate.
  const hit=n?{path:n.path,title:n.title,content:n.saved,rev:n.rev}:cache.get(path);
  if(hit){n={...hit,titleDraft:hit.title,saved:hit.content,hold:null,timer:null,busy:null,error:null};drafts.set(path,n);revalidate=true;}
  else{let raw;try{raw=await api('note?path='+encodeURIComponent(path));}catch(e){// notes#117: Wizard out of reach, so the saved copy on this device, if there is one.
   const saved=e.unreachable&&replica.get(path);if(!saved)throw e.unreachable?new Error('This note isn\u2019t saved on this device yet. It opens once Wizard can be reached.'):e;raw=saved;goOffline();}n={...raw,titleDraft:raw.title,saved:raw.content,hold:null,timer:null,busy:null,error:null};drafts.set(path,n);
   // Only a live answer refreshes the saved copy: the saved one keeps the time it was fetched (notes#117).
   if(!raw.at)cache.put(raw);}}if(ticket!==navSeq)return;if(state.source)leaveAgent();if(!restoring){if(viaLink&&state.note&&state.note.path!==path)state.trail.push({path:state.note.path,read:state.read,scroll:$('main').scrollTop});else if(!viaLink)state.trail=[];}state.note=n;state.drawer=false;state.folder=parent(path);expandTo(state.folder);state.read=!!state.offline;$('title').value=n.titleDraft;editor.setValue(n.content);renderNote();renderViews();$('main').scrollTop=0;if(editing){$('title').focus();$('title').select();}if(revalidate)act(()=>revalidateNote(n));}
// The cached copy was shown; now ask for the saved one. A clean note takes it, a draft is reconciled by its own save.
async function revalidateNote(n){let latest;try{latest=await api('note?path='+encodeURIComponent(n.path));}catch(e){if(e.status===404&&state.note===n&&!n.busy&&!dirty(n)){cache.forget(n.path);drafts.delete(n.path);openFolder(parent(n.path));notice('This note was moved or deleted on another device.');}return;}
 cache.put(latest);if(n.busy||dirty(n)||editor.composing)return;if(takeLatest(n,latest)&&state.note===n){$('title').value=n.titleDraft;showMerged(n);saveStatus(n);}}
// Where you are, kept for a reload (notes#123, place.js). The spot is the first line in view and how far it is from the
// top, not a scroll height: a long note's height is an estimate until its lines are drawn.
const ownSession=()=>{try{return self.origin==='null'?sessionStorage:null;}catch{return null;}};
const places=placeStore({storage:safeStorage,session:ownSession()});
let placeReady=false,placeTimer=0,lastPlace=null,holding=null;
const inEditor=()=>!!state.note&&!state.read,spotKids=()=>[...$(state.note?'read':'agent-read').children],mainTop=()=>$('main').getBoundingClientRect().top;
function spotY(at){if(inEditor()){const v=editor.view;return v.documentTop+v.lineBlockAt(Math.min(at,v.state.doc.length)).top;}const kids=spotKids();return kids[Math.min(at,kids.length-1)]?.getBoundingClientRect().top;}
// `at` counts characters in the editor and blocks in Read view. `part`, how far down the text, stands in when the note
// comes back in the other view (offline is always Read view, notes#117).
const spotBox=()=>$(inEditor()?'source':state.note?'read':'agent-read').getBoundingClientRect();
function spotNow(){if(holding)return holding;const top=mainTop(),box=spotBox();let at;if(inEditor()){const v=editor.view;at=v.lineBlockAtHeight(top-v.documentTop).from;}
 else{const kids=spotKids();if(!kids.length)return null;at=kids.findIndex(k=>k.getBoundingClientRect().bottom>top);if(at<0)at=kids.length-1;}
 return {at,off:spotY(at)-top,read:!inEditor(),part:box.height?(top-box.top)/box.height:0};}
// How far the page has to scroll to be on the spot.
function spotAway(spot){if(spot.read===!inEditor())return spotY(spot.at)-mainTop()-spot.off;const box=spotBox();return box.top+spot.part*box.height-mainTop();}
function place(){const note=state.note?.path||null,page=state.page?.path||null,was=lastPlace&&lastPlace.note===note&&lastPlace.page===page?lastPlace:null;
 // Behind Search, or in a window the shell has put away, nothing is laid out: the last spot stands.
 const drawn=$('main').clientHeight>0;
 return {note,source:state.source||null,page,folder:state.folder,read:state.offline?state.offline.read:state.read,drawer:state.drawer,list:drawn?$('tree').scrollTop:was?.list||0,spot:!shown()?null:drawn&&!state.search?spotNow():was?.spot||null};}
// Not a place of the person's own, so the last one stands: a page opened from a link (wizard-agent-service#996, a reload
// starts as usual) and the folder shown when the last note can't be read just now.
let visit=null;const visiting=()=>visit==='opening'||visit===navSeq;
function keepPlace(){clearTimeout(placeTimer);placeTimer=0;if(placeReady&&!visiting())places.save(lastPlace=place());}
function placeSoon(){if(placeReady&&!placeTimer)placeTimer=setTimeout(keepPlace,500);}
// Lines above the spot get their real height, and pictures load, after the first draw: stay on it for a moment, until
// the person does something.
const HOLD_MS=3000,HANDS=['pointerdown','touchstart','wheel','keydown'];
function holdSpot(spot){if(!spot)return;const open=shown(),until=performance.now()+HOLD_MS;holding=spot;
 const end=()=>{for(const ev of HANDS)window.removeEventListener(ev,end,true);if(holding===spot)holding=null;};for(const ev of HANDS)window.addEventListener(ev,end,{capture:true,passive:true});
 const step=()=>{if(holding!==spot)return end();if(shown()!==open||state.search||performance.now()>until){end();placeSoon();return;}
  const by=spotAway(spot);if(Math.abs(by)>=1)$('main').scrollTop+=by;requestAnimationFrame(step);};step();}
async function returnTo(p){
 if(p.source){await within(sourcesLoaded,5000);if(shown()||!state.sources.some(x=>x.id===p.source))return;await switchSource(p.source);if(p.page&&state.page?.path!==p.page)await openAgentPage(p.page);if(state.page?.path!==p.page)return;}
 else if(p.note){
  try{await openNote(p.note);}catch(e){const gone=e.status===404;let to=parent(p.note);while(gone&&to&&!allEntries().some(n=>n.path===to))to=parent(to);
   expandTo(to);openFolder(to);notice(gone?'This note was moved or deleted on another device.':e.message);
   if(!gone)visit=navSeq; // Notes restarting: the note is still the place to come back to
   return;}
  if(state.note?.path!==p.note)return;
  if(state.offline)state.offline.read=p.read;else if(state.read!==p.read){state.read=p.read;renderNote();}}
 else{const known=!p.folder||allEntries().some(n=>n.path===p.folder);openFolder(known?p.folder:'');}
 if(p.drawer)showDrawer(true);$('tree').scrollTop=p.list;holdSpot(p.spot);}
function autoSize(){editor.view.requestMeasure();}
function renderNote(){const n=state.note;if(!n)return;if(n!==keptNote)$('kept').hidden=true;if(state.read)cancelSpan(false);$('source').hidden=state.read;$('read').hidden=!state.read;$('backlinks').hidden=false;$('mode').replaceChildren(icon(state.read?'edit':'book'));$('mode').setAttribute('aria-label',state.read?'Live Preview':'Read note');$('formatting').hidden=state.read||state.search;if(state.read)markdown(n.content,$('read'));else requestAnimationFrame(autoSize);loadBacklinks(n);saveStatus(n);placeSoon();}
async function loadBacklinks(n){if(state.offline){$('backlinks').replaceChildren();return;}try{const data=await api('backlinks?path='+encodeURIComponent(n.path));if(state.note!==n)return;const dest=$('backlinks');dest.replaceChildren();if(data.notes.length){dest.append(el('h2','Linked from'));for(const a of data.notes)dest.append(button(a.title,()=>openNote(a.path,false,true)));}}catch(e){notice(e.message);}}
function dirty(n){return n.content!==n.saved||n.titleDraft!==n.title;}
function saveStatus(n){if(state.note!==n)return;const b=$('save');b.hidden=!n.error;b.textContent=n.error?(n.conflict?'Resolve':'Retry save'):'';b.title=n.error||'Retry saving';}
// A clean note takes the newest saved copy as-is; a draft is never touched here (that is resolveConflict's job).
function takeLatest(n,latest){if(!latest||typeof latest.content!=='string')return false;if(latest.rev===n.rev&&latest.content===n.saved)return false;n.content=latest.content;n.saved=latest.content;n.rev=latest.rev;if(typeof latest.title==='string'){n.title=latest.title;n.titleDraft=latest.title;}n.error=null;n.conflict=false;return true;}
// Edits from two devices (on for everyone with notes#73): a line-based three-way merge from the revision the draft
// started from. Returns the merged text, or null when both sides changed the same lines (the conflict sheet then asks).
function lcsPairs(a,b){const n=a.length,m=b.length;if(n*m>2.5e6)return null;const t=Array.from({length:n+1},()=>new Uint32Array(m+1));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)t[i][j]=a[i]===b[j]?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);const at=new Map();let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){at.set(i,j);i++;j++;}else if(t[i+1][j]>=t[i][j+1])i++;else j++;}return at;}
function merge3(base,mine,theirs){if(mine===theirs||theirs===base)return mine;if(mine===base)return theirs;const B=base.split('\n'),M=mine.split('\n'),T=theirs.split('\n'),bm=lcsPairs(B,M),bt=lcsPairs(B,T);if(!bm||!bt)return null;const out=[],same=(x,y)=>x.length===y.length&&x.every((v,k)=>v===y[k]);let b=0,m=0,t=0;for(let i=0;i<=B.length;i++){const end=i===B.length;if(!end&&!(bm.has(i)&&bt.has(i)))continue;const mi=end?M.length:bm.get(i),ti=end?T.length:bt.get(i),cb=B.slice(b,i),cm=M.slice(m,mi),ct=T.slice(t,ti);if(same(cm,cb))out.push(...ct);else if(same(ct,cb)||same(cm,ct))out.push(...cm);else return null;if(!end)out.push(B[i]);b=i+1;m=mi+1;t=ti+1;}return out.join('\n');}
// Show merged text in the open editor, keeping the caret beside the text it was next to.
function showMerged(n){if(state.note!==n)return;const v=editor.view,had=v.hasFocus,old=v.state.doc.toString(),pos=v.state.selection.main.head,mark=editor.spanStart;editor.setValue(n.content);if(state.read)markdown(n.content,$('read'));if(!had&&mark===null)return;const now=editor.view.state.doc.toString();let p=0;while(p<old.length&&p<now.length&&old[p]===now[p])p++;let s=0;while(s<old.length-p&&s<now.length-p&&old[old.length-1-s]===now[now.length-1-s])s++;
 const map=x=>x<=p?x:x>=old.length-s?x+now.length-old.length:Math.min(x,now.length);
 // A pending two-tap selection start (notes#109) stays on its text through a merge with another device's changes.
 if(mark!==null&&!state.read)editor.spanAt(map(mark));if(had)editor.select(map(pos));}
// Coming back to Notes (phone woken, tab refocused): re-read the open note so edits start from the newest copy.
let freshening=null;
async function freshenOpenNote(){const n=state.note;if(!n||freshening||n.busy||editor.composing||dirty(n))return;freshening=(async()=>{try{const latest=await api('note?path='+encodeURIComponent(n.path));if(state.note!==n||n.busy||editor.composing||dirty(n))return;if(takeLatest(n,latest)){drafts.set(n.path,n);$('title').value=n.titleDraft;showMerged(n);saveStatus(n);}}catch(e){// Renamed, moved or deleted on another device: a clean copy has nothing to keep, so close it and say so.
  if(e.status===404&&state.note===n&&!n.busy&&!dirty(n)){drafts.delete(n.path);openFolder(parent(n.path));notice('This note was moved or deleted on another device.');}}finally{freshening=null;}})();return freshening;}
// Changes made on another device (issue #46): re-read the note list and the open note whenever Notes comes back
// (focus, visible again, back online, restored from the back/forward cache) and every 15 s while it stays on screen.
const CATCH_UP_MS=15000;let catching=null;
async function refreshTree(){if($('sidebar').classList?.contains('drag-active'))return false;const t=await api('tree'),sig=JSON.stringify(t.children);if($('sidebar').classList?.contains('drag-active'))return false;if(sig===treeSig)return false;treeSig=sig;state.tree=t.children;cache.setTree(t.children);renderTree();return true;}
function catchUp(){if(document.hidden||catching)return catching;catching=(async()=>{try{await refreshTree();}catch{}await freshenOpenNote();})().finally(()=>{catching=null;});return catching;}

// Drafts found on opening and not back in `drafts` yet: a save meanwhile must not drop them.
let waiting=[];
function persistDrafts(){const now=[...drafts.values()].filter(dirty).map(({path,content,rev,title,titleDraft,saved})=>({path,content,rev,title,titleDraft,saved}));kept.save([...now,...waiting.filter(w=>!now.some(n=>n.path===w.path))]);}
// Said once per session, in the save-status spot of the note being written; it leaves with that note (notes#120).
let keptSaid=false,keptNote=null;
function keptLine(text){const line=$('kept');if(!text){line.hidden=true;return;}if(line.hidden&&keptSaid||!state.note)return;keptSaid=true;keptNote=state.note;line.textContent=text;line.hidden=false;}
function changed(n){n.error=null;persistDrafts();if(!n.hold)n.hold=W.update.hold('Unsaved note: '+n.path);clearTimeout(n.timer);n.timer=editor.composing?null:setTimeout(()=>act(()=>save(n)),600);saveStatus(n);}
async function save(n,keepalive=false){clearTimeout(n.timer);if(n.busy){await n.busy;if(dirty(n)&&!n.error)return save(n,keepalive);return;}if(!dirty(n)){n.hold?.release();n.hold=null;saveStatus(n);return;}const content=n.content,title=n.titleDraft.trim();if(!title||/[\/\\]/.test(title)||title.startsWith('.')){n.error='Use a visible title without / or \\.';saveStatus(n);throw new Error(n.error);}n.busy=(async()=>{await Promise.resolve();try{if(content!==n.saved){let r,body=content;try{r=await api('note',{path:n.path,rev:n.rev,content},'PUT',keepalive);}catch(e){// Changed elsewhere: merge edits to different lines and save without asking (notes#73);
  // lines both sides changed go to the merge sheet.
  if(e.status!==409)throw e;const latest=await api('note?path='+encodeURIComponent(n.path)),m=typeof latest.content==='string'?R.merge3(n.saved,content,latest.content):null;if(m===null)throw e;body=m;r=await api('note',{path:n.path,rev:latest.rev,content:m},'PUT',keepalive);}
  const readback=await api('note?path='+encodeURIComponent(n.path));if(readback.rev!==r.rev||readback.content!==body)throw new Error('Save readback changed. Your draft is retained.');
  if(body===content){n.rev=r.rev;n.saved=content;}else{const typed=n.content,next=typed===content?body:merge3(content,typed,body);if(next!==null&&!(next!==typed&&editor.composing&&state.note===n)){n.rev=r.rev;n.saved=body;n.content=next;if(next!==typed)showMerged(n);notice('Merged with changes made elsewhere.');}}}if(title!==n.title){const old=n.path,to=join(parent(old),title+'.md');await api('move',{from:old,to},'POST',keepalive);n.path=to;n.title=title;drafts.delete(old);drafts.set(to,n);}if(n.titleDraft.trim()===title)n.titleDraft=title;cache.put({path:n.path,title:n.title,content:n.saved,rev:n.rev});if(n.error||n.retries)$('notice').textContent='';n.error=null;n.retries=0;if(!dirty(n)){n.hold?.release();n.hold=null;}await refresh();}catch(e){if(e.transient){// Quietly retry while Notes restarts or the network blips; the draft stays saved on this device.
  n.retries=(n.retries||0)+1;clearTimeout(n.timer);n.timer=setTimeout(()=>act(()=>save(n)),Math.min(30000,1000*2**Math.min(n.retries-1,5)));
  if(n.retries>=4){n.error='Notes is unreachable right now. Your note is kept here and will save when it is back.';if(n.retries===4)notice(n.error);}return;}
  n.conflict=e.status===409;n.error=e.status===409?'Changed elsewhere or name taken. Your draft is kept. Retry after reconciling.':e.message;notice(n.error);throw e;}finally{n.busy=null;persistDrafts();saveStatus(n);}})();saveStatus(n);return n.busy;}
async function flush(){await Promise.all([...drafts.values()].filter(dirty).map(n=>save(n)));}
// CodeMirror owns beforeinput, composition and history; never replay native text.
// Title Enter adds an empty line at the top of the body (notes#66). Android may send only beforeinput.
let titleEntering=false,titleTabAt=-1e9,pressAt=-1e9;
const titleEnter=e=>{if(e.isComposing||!state.note)return;e.preventDefault();titleEntering=true;try{editor.lineAtTop();}finally{titleEntering=false;}};
$('title').onkeydown=e=>{if(e.key==='Tab')titleTabAt=Date.now();if(e.key==='Enter'||e.keyCode===13)titleEnter(e);};
// Android's keyboard can send return from the title as its "Next" action, which moves focus to the body with no key
// event (notes#110), so the body took focus at the old caret mid-note and the returns landed there. Focus that comes
// from the title without a tap elsewhere, a Tab or our own title Enter is that return press: one empty line on top, caret on it.
for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','click'])document.addEventListener(type,e=>{if(e.target!==$('title'))pressAt=Date.now();},{capture:true,passive:true});
$('source').addEventListener('focusin',e=>{if(e.relatedTarget!==$('title')||titleEntering||!state.note||state.read||Date.now()-pressAt<800||Date.now()-titleTabAt<800)return;titleEnter({preventDefault(){}});});
$('title').addEventListener('beforeinput',e=>{if(e.inputType==='insertLineBreak'||e.inputType==='insertParagraph')titleEnter(e);});
$('title').oninput=()=>{const n=state.note;n.titleDraft=$('title').value;changed(n);};
$('save').onclick=()=>act(async()=>{const n=state.note;if(n.conflict)return resolveConflict(n);try{await save(n);}catch(e){if(e.status===409)return resolveConflict(n);throw e;}});
async function resolveConflict(n){return mergeSheet(n);}
async function draftAsNew(n){const folder=parent(n.path);for(let i=1;i<=100;i++){const title=n.titleDraft.trim()+' (copy'+(i>1?' '+i:'')+')',path=join(folder,title+'.md');try{await api('note',{path,content:n.content});n.conflict=false;n.error=null;n.hold?.release();n.hold=null;clearTimeout(n.timer);drafts.delete(n.path);persistDrafts();closeSheet();await refresh();await openNote(path);notice('Draft saved as a separate note. Original unchanged.');return;}catch(e){if(e.status!==409)throw e;}}throw new Error('Choose a different title for your copy.');}
// The merge and resolve sheet (notes#73): edits to different lines were merged already
// (save above); this asks only about lines both sides changed. Any text a choice sets aside is kept on this device
// under Recovered text (Vault menu), so nothing is lost. Cancel keeps the draft and the Resolve button.
async function mergeSheet(n){const body=sheet('Note changed elsewhere');body.append(el('p','This note was saved somewhere else while you were editing, and you both changed the same lines. Choose what to keep. Text you set aside stays under Recovered text in the Vault menu.'));
 let latest=null;try{latest=await api('note?path='+encodeURIComponent(n.path));const details=el('details'),summary=el('summary','Latest saved version'),pre=el('pre',latest.content);details.append(summary,pre);body.append(details);}catch{body.append(el('p','The original note may have moved or is temporarily unavailable.'));}
 if(latest){const keep=button('Keep my version',()=>writeOver(n,latest,R.mergeKeepMine(n.saved,n.content,latest.content)??n.content,'Kept your version. Changes made elsewhere to other lines are in too.'));keep.className='primary';
  body.append(keep,el('p','Your lines win where you both changed the same lines; the other changes stay.','hint'),
   button('Replace saved version with mine',()=>writeOver(n,latest,n.content,'Saved your version over the other one. The other text is under Recovered text.')),el('p','The note becomes exactly your draft.','hint'));}
 body.append(button('Save my draft as a new note',()=>draftAsNew(n)),button('Cancel',closeSheet));}
async function writeOver(n,latest,text,message){
 if(text!==latest.content&&!recover.add({path:n.path,title:n.title,kind:'saved',content:latest.content}))throw new Error('Could not keep a copy of the saved version on this device, so nothing was replaced.');
 clearTimeout(n.timer);n.timer=null;const r=await api('note',{path:n.path,rev:latest.rev,content:text},'PUT');const readback=await api('note?path='+encodeURIComponent(n.path));if(readback.rev!==r.rev||readback.content!==text)throw new Error('Save readback changed. Your draft is retained.');
 n.rev=r.rev;n.saved=text;n.content=text;n.conflict=false;n.error=null;n.retries=0;cache.put({path:n.path,title:n.title,content:text,rev:r.rev});showMerged(n);persistDrafts();closeSheet();
 if(dirty(n))await save(n);else{n.hold?.release();n.hold=null;saveStatus(n);await refresh();}notice(message);}
// Recovered text: what the merge sheet set aside, newest first. Each can become a note or be removed.
function recoveredSheet(){const body=sheet('Recovered text');const items=recover.list();const done=()=>{const d=button('Done',closeSheet);d.className='recovered-done';return d;};if(!items.length){body.append(el('p','Nothing set aside.'),done());return;}
 body.append(el('p','Text set aside on this device when you picked another version of a note. Copy it, save it as a note, or delete it.'));
 for(const item of items){const box=el('div',undefined,'recovered');box.append(el('strong',item.title||base(item.path)),el('small',(item.kind==='saved'?'Saved version':'Your draft')+', '+new Date(item.at).toLocaleString()));const details=el('details'),pre=el('pre',item.content);details.append(el('summary','Show text'),pre);box.append(details);
  const row=el('div',undefined,'recovered-actions'),said=el('p','','recovered-status');said.setAttribute('role','status');box.append(row,said);row.append(button('Copy',()=>copyText(item.content,said)),button('Save as a note',async()=>{const stem=(item.title||base(item.path).replace(/\.md$/,''))+' (recovered';let folder=parent(item.path);
   for(let i=1;i<=100;i++){const path=join(folder,stem+(i>1?' '+i:'')+').md');try{await api('note',{path,content:item.content});}catch(e){if(e.status===404&&folder){folder='';i=0;continue;}if(e.status===409)continue;throw e;}recover.remove(item.id);closeSheet();await refresh();notice('Saved as '+path);return;}
   throw new Error('Could not find a free name for it.');}),button('Delete',()=>{recover.remove(item.id);recoveredSheet();}));body.append(box);}
 body.append(done());}
// Copy (notes#76): the clipboard may be missing or refused inside the shell's frame; then point at Save as a note.
// The open sheet covers the notice, so the answer is also written under the item (`said`) where the person is looking.
async function copyText(text,said){let msg;try{if(!navigator.clipboard?.writeText)throw new Error('no clipboard');await navigator.clipboard.writeText(text);msg='Copied.';}catch{msg='Could not copy here. Use Save as a note instead.';}if(said)said.textContent=msg;notice(msg);}
$('mode').onclick=()=>{if(offlineStop())return;state.read=!state.read;renderNote();if(!state.read)editor.focus();};
// Reading is deliberately non-editable. Only the book/pencil control changes view.

function shareNote(){const n=state.note;W.share.text({title:n.titleDraft,text:'# '+n.titleDraft+'\n\n'+n.content}).then(out=>notice(out==='copied'?'Copied':out==='shared'?'Shared':out==='cancelled'?'Sharing cancelled':'Sharing unavailable')).catch(()=>notice('Sharing unavailable'));}
$('note-menu').onclick=()=>{const b=sheet(state.note.titleDraft);
 // Offline (notes#117): only what reads; changes wait for the connection.
 if(state.offline){b.append(el('p',offlineText(),'offline-note'),button('Share',()=>{closeSheet();shareNote();}),button('Search',()=>{closeSheet();openSearch();}));return;}
 // Switch on: one flat sheet (Share, Rename, Move to…, Delete, Today, Search) instead of a nested actions sheet.
 if(friendly()){const n={path:state.note.path,name:state.note.title,type:'note'};b.append(button('Share',()=>{closeSheet();shareNote();}),...noteActions(n),button('Today',()=>{closeSheet();return today();}),button('Search',()=>{closeSheet();openSearch();}),...spanItems());return;}
 b.append(button('Search',()=>{closeSheet();openSearch();}),button('Today',()=>{closeSheet();return today();}),button('Share',()=>{closeSheet();shareNote();}),button('Note actions…',()=>itemMenu({path:state.note.path,name:state.note.title,type:'note'})),...spanItems());};
function closeSheet(){if($('sheet').open)$('sheet').close();unpick?.();unpick=null;sheetBack?.release();sheetBack=null;}
function sheet(title){closeSheet();$('sheet-title').textContent=title;$('sheet-body').replaceChildren();$('sheet').showModal();if(friendly())$('sheet').focus();sheetBack=W.back.push(()=>{closeSheet();return true;});return $('sheet-body');}
$('close-sheet').onclick=closeSheet;$('sheet').oncancel=e=>{e.preventDefault();closeSheet();};
function askName(title,value,submit){const body=sheet(title),form=el('form'),input=el('input');input.type='text';input.required=true;input.maxLength=150;input.value=value;input.setAttribute('aria-label',title);const error=el('p');const actions=el('div',undefined,'actions');actions.append(button('Cancel',closeSheet));const ok=el('button','Save','primary');ok.type='submit';actions.append(ok);form.append(input,error,actions);form.onsubmit=e=>{e.preventDefault();act(async()=>{ok.disabled=true;try{await submit(input.value.trim());closeSheet();}catch(err){error.textContent=err.message;}finally{ok.disabled=false;}});};body.append(form);requestAnimationFrame(()=>{input.focus();input.select();});}
function newFolder(folder=state.folder){if(offlineStop())return;askName('New folder','',async name=>{const path=join(folder,name);await api('folder',{path});if(folder)state.expanded.add(folder);persistExpanded();await refresh();});}
async function newNote(folder=state.folder){if(offlineStop())return;let name='Untitled',i=1;const paths=new Set(allEntries().map(n=>n.path));while(paths.has(join(folder,name+'.md')))name='Untitled '+(++i);const path=join(folder,name+'.md');await api('note',{path,content:''});closeSheet();await refresh();await openNote(path,true);}
// notes#96: a long-press opens this menu while the finger is still down, and Android's own long-press selection then
// lands on the menu's title or a button. While the menu is open, drop any selection and stop new ones (as wizard-ux#2849
// does for its link menu); closeSheet ends it, so Rename's field and note text select as before.
// It lives only while the sheet is open: a sheet closed any other way can never leave note text unselectable (notes#108).
function noPick(){const off=()=>{document.removeEventListener('selectionchange',drop);document.removeEventListener('selectstart',stop,true);if(unpick===off)unpick=null;},
  gone=()=>{if($('sheet').open)return false;off();return true;},
  drop=()=>{if(gone())return;const s=getSelection();if(s&&s.rangeCount&&!s.isCollapsed)s.removeAllRanges();},stop=e=>{if(!gone())e.preventDefault();};
 drop();document.addEventListener('selectionchange',drop);document.addEventListener('selectstart',stop,true);
 return off;}
function itemMenu(n){if(offlineStop())return;const b=sheet(n.name);unpick=noPick();const here=n.type==='folder'?n.path:parent(n.path);b.append(button('New note here',()=>newNote(here)),button('New folder here',()=>newFolder(here)),...noteActions(n));}
function noteActions(n){return [button('Rename',()=>askName('Rename',n.name,async name=>{await flush();const to=join(parent(n.path),name+(n.type==='note'?'.md':''));await api('move',{from:n.path,to});await afterMove(n.path,to); })),button('Move to…',()=>folderPicker(n)),friendly()?button('Delete',()=>trash(n)):button('Delete',()=>{const body=sheet('Move to trash?');body.append(el('p',n.name+' can be restored from the vault’s .trash folder or the restore API.'),button('Move to trash',async()=>{await flush();const r=await api('delete',{path:n.path});if(state.note&&(state.note.path===n.path||state.note.path.startsWith(n.path+'/')))openFolder(parent(n.path));for(const [path] of drafts)if(path===n.path||path.startsWith(n.path+'/'))drafts.delete(path);if(state.folder===n.path||state.folder.startsWith(n.path+'/'))state.folder=parent(n.path);closeSheet();await refresh();const undo=sheet('Moved to trash');undo.append(button('Undo delete',async()=>{await api('restore',{trash_id:r.trash_id});closeSheet();await refresh();}),button('Done',closeSheet));}));})];}
// Switch on: Delete is one tap; the item leaves at once and Undo waits in the toast (files go to the vault's .trash).
async function trash(n){await flush();const r=await api('delete',{path:n.path});if(state.note&&(state.note.path===n.path||state.note.path.startsWith(n.path+'/')))openFolder(parent(n.path));for(const [path] of drafts)if(path===n.path||path.startsWith(n.path+'/'))drafts.delete(path);if(state.folder===n.path||state.folder.startsWith(n.path+'/'))state.folder=parent(n.path);closeSheet();await refresh();notice(n.name+' moved to trash',{label:'Undo',run:async()=>{await api('restore',{trash_id:r.trash_id});await refresh();notice('Restored');}});}
async function afterMove(from,to){for(const [p,n] of [...drafts])if(p===from||p.startsWith(from+'/')){drafts.delete(p);n.path=to+p.slice(from.length);n.title=base(n.path).replace(/\.md$/,'');n.titleDraft=n.title;drafts.set(n.path,n);}if(state.folder===from||state.folder.startsWith(from+'/'))state.folder=to+state.folder.slice(from.length);if(state.note){$('title').value=state.note.titleDraft;state.folder=parent(state.note.path);}await refresh();renderViews();}
function folderPicker(item){let at='';const body=sheet('Move '+item.name);const draw=()=>{body.replaceChildren();const bar=el('div',undefined,'tools');bar.append(button('‹',()=>{if(at){at=parent(at);draw();}else closeSheet();},'Parent folder'),el('span',at||'Vault'));body.append(bar);const choices=folderChildren(at).filter(n=>n.type==='folder'&&n.path!==item.path&&!n.path.startsWith(item.path+'/'));for(const n of choices)body.append(button('▱  '+n.name,()=>{at=n.path;draw();}));const move=button('Move here',async()=>{await flush();const to=join(at,base(item.path));await api('move',{from:item.path,to});await afterMove(item.path,to);closeSheet();});move.className='primary';body.append(move);};draw();}
async function today(){if(offlineStop())return;const n=await api('today',{});await refresh();await openNote(n.path);}
// Rearrange mode (notes#70, on for everyone): every row gets a grip; drag it (mouse or touch) onto a folder,
// or onto the bar at the top for the vault's top level. The grip alone takes the pointer (touch-action:none), so the
// rest of the list still scrolls. A tap or Enter on a grip without a drag opens Move to… instead.
function setRearrange(on){if(on&&offlineStop())return;state.rearrange=!!on;$('rearrange').setAttribute('aria-pressed',String(state.rearrange));$('sidebar').classList.toggle('rearranging',state.rearrange);renderTree();}
function rearrangeBar(){const bar=el('div',undefined,'rearrange-bar');bar.dataset.drop='';bar.append(el('span','Drag a note onto a folder. Drop here for the top level.'),button('Done',()=>setRearrange(false),'Done rearranging'));return bar;}
function dropTarget(x,y,item){const at=document.elementFromPoint(x,y);if(!at||!$('tree').contains(at))return null;
 const bar=at.closest('.rearrange-bar'),row=at.closest('.entry');let folder=bar?'':row?(row.dataset.type==='folder'?row.dataset.path:parent(row.dataset.path)):null;
 if(folder===null||folder===parent(item.path)||folder===item.path||folder.startsWith(item.path+'/'))return null;
 const box=folder?[...$('tree').querySelectorAll('.entry')].find(r=>r.dataset.path===folder):$('tree').querySelector('.rearrange-bar');return {folder,box};}
async function moveInto(item,folder){await flush();const to=join(folder,base(item.path));await api('move',{from:item.path,to});if(folder){state.expanded.add(folder);persistExpanded();}await afterMove(item.path,to);notice(item.name+' moved to '+(folder?base(folder):'the top level'));}
function dragHandle(n){const h=button('',()=>{if(h.dataset.dragged){delete h.dataset.dragged;return;}folderPicker(n);},'Move '+n.name);h.className='drag-handle';h.append(icon('grip'));
 let drag=null;
 h.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();h.setPointerCapture?.(e.pointerId);drag={x:e.clientX,y:e.clientY,on:false,ghost:null,target:null,scroll:0};});
 const clear=()=>{if(!drag)return;drag.ghost?.remove();drag.target?.box?.classList.remove('drop-target');cancelAnimationFrame(drag.scroll);h.closest('.entry')?.classList.remove('dragging');$('sidebar').classList.remove('drag-active');};
 h.addEventListener('pointermove',e=>{const d=drag;if(!d)return;if(!d.on){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;d.on=true;h.dataset.dragged='1';d.ghost=el('div',n.name,'drag-ghost');document.body.append(d.ghost);h.closest('.entry')?.classList.add('dragging');$('sidebar').classList.add('drag-active');
   // Near the top or bottom edge of the list, keep scrolling while the finger or mouse stays there.
   const tick=()=>{if(!drag)return;const r=$('tree').getBoundingClientRect(),edge=48;if(d.py<r.top+edge)$('tree').scrollTop-=8;else if(d.py>r.bottom-edge)$('tree').scrollTop+=8;d.scroll=requestAnimationFrame(tick);};d.scroll=requestAnimationFrame(tick);}
  d.py=e.clientY;d.ghost.style.transform=`translate(${e.clientX+12}px,${e.clientY-18}px)`;
  const t=dropTarget(e.clientX,e.clientY,n);if(d.target?.box!==t?.box){d.target?.box?.classList.remove('drop-target');t?.box?.classList.add('drop-target');}d.target=t;});
 h.addEventListener('pointerup',e=>{const d=drag;if(!d)return;d.done=true;clear();drag=null;if(!d.on)return;const t=dropTarget(e.clientX,e.clientY,n)||d.target;setTimeout(()=>delete h.dataset.dragged,400);if(t)act(()=>moveInto(n,t.folder));});
 for(const ev of ['pointercancel','lostpointercapture'])h.addEventListener(ev,()=>{if(drag&&ev==='lostpointercapture'&&drag.done)return;clear();drag=null;});
 return h;}
// Agent notebooks (notes#73): next to My notes, the owner reads what each of his agents keeps
// in its notebook. Data only from the Agent Service (GET /wizard/v1/agent-notes…, owner session); Notes never writes there.
// A page reaches My notes only through Copy to my notes, as a new note that never replaces one.
const notebooks=agentNotes();
async function loadSources(){const list=await notebooks.sources();state.sources=list;if(state.source&&!list.some(x=>x.id===state.source))await switchSource(MINE);renderSourceBar();}
function sourceLabel(){return state.source?state.agent?.label||'Agent':'My notes';}
function renderSourceBar(){const bar=$('source-bar'),on=state.sources.length>0||!!state.source;bar.hidden=!on;$('sidebar').classList.toggle('in-agent',!!state.source);bar.replaceChildren();if(!on)return;
 const pick=button('',sourceMenu,'Showing '+sourceLabel()+'. Choose notes');pick.className='source-pick';pick.append(el('span',sourceLabel(),'label'),el('span','▾','chevron'));bar.append(pick);
 if(state.source){bar.append(el('small','Read only','source-badge'));const home=button('Back to My notes',()=>switchSource(MINE));home.className='source-home';bar.append(home);}}
function sourceMenu(){const b=sheet('Notes');const pick=(id,label,note)=>{const x=button('',()=>switchSource(id),label);x.className='source-choice';x.setAttribute('aria-current',String(state.source===id));x.append(el('span',label));if(note)x.append(el('small',note));return x;};
 b.append(pick(MINE,'My notes','Your vault'));for(const s of state.sources)b.append(pick(s.id,s.label,s.locked?'Private agent, read only':'Agent notebook, read only'));}
function leaveAgent(){state.source=MINE;state.agent=null;state.page=null;state.pageTrail=[];state.mineNote=null;$('agent-page').replaceChildren();renderSourceBar();}
async function switchSource(id){closeSheet();const ticket=++navSeq;
 if(!id){const back=state.mineNote;leaveAgent();state.search=false;renderViews();if(back&&drafts.has(back.path)){try{await openNote(back.path);}catch{openFolder(parent(back.path));}}else openFolder(state.folder);return;}
 const s=state.sources.find(x=>x.id===id);if(!s)throw new Error('Those notes are not available.');
 const r=await notebooks.list(id);if(ticket!==navSeq)return;const entries=Array.isArray(r.entries)?r.entries:[];
 if(state.note){state.mineNote=state.note;act(flush);}state.note=null;state.trail=[];state.rearrange=false;
 state.source=id;state.agent={id,label:s.label,locked:s.locked,entries,tree:buildTree(entries),expanded:new Set()};state.page=null;state.pageTrail=[];state.search=false;
 renderSourceBar();renderViews();
 // A notebook the Agent Service cut short must never look complete (notes#76).
 if(r.truncated)notice('Showing the first '+entries.length+' pages of '+s.label+'’s notes.');
 const first=landing(entries);if(first)await openAgentPage(first);else{state.drawer=false;renderViews();notice(s.label+'’s notebook is empty.');}}
async function openAgentPage(path,viaLink=false){const ticket=++navSeq,a=state.agent;if(!a)return;const r=await notebooks.read(a.id,path);if(ticket!==navSeq||state.agent!==a)return;
 if(viaLink&&state.page&&state.page.path!==path)state.pageTrail.push(state.page.path);else if(!viaLink)state.pageTrail=[];
 let up=parent(path);while(up){a.expanded.add(up);up=parent(up);}
 state.page={path,text:String(r.text??''),...pageTitle(path,r.text)};state.search=false;state.drawer=false;renderPage();renderViews();$('main').scrollTop=0;}
function renderPage(){const p=state.page,a=state.agent,box=$('agent-page');box.replaceChildren();if(!p||!a)return;
 const bar=el('div',undefined,'agent-bar');bar.append(el('p','Read only: this is '+a.label+'’s notebook. Copy a page to your notes to change it.','agent-banner'));
 const acts=el('div',undefined,'agent-actions'),copy=button('Copy to my notes',copyPage);copy.className='primary';acts.append(copy,button('Search these notes',openSearch),button('Back to My notes',()=>switchSource(MINE)));bar.append(acts);
 const head=el('header',undefined,'note-head');head.append(el('h1',p.title,'agent-title'));
 const col=el('div',undefined,'reading-column');if(p.meta.length){const dl=el('dl',undefined,'agent-meta');for(const [k,v] of p.meta)dl.append(el('dt',k),el('dd',v));col.append(dl);}
 const art=el('article',undefined,'agent-read');art.id='agent-read';art.tabIndex=0;art.setAttribute('aria-label','Page text');markdown(p.body,art);for(const box of art.querySelectorAll('input'))box.disabled=true;col.append(art);box.append(bar,head,col);}
// [[links]] inside an agent page stay inside that notebook.
async function agentWiki(target){const a=state.agent,to=resolveLink(target,state.page?.path,a.entries);if(!to)throw new Error('That page is not in '+a.label+'’s notebook.');return openAgentPage(to,true);}
async function copyPage(){const p=state.page,a=state.agent;if(!p||!a)return;
 for(let tries=0;tries<3;tries++){const mine=await api('tree'),taken=allEntries(mine.children).map(n=>n.path),t=copyTarget(a.label,p.path,taken);
  if(!taken.some(x=>x.toLowerCase()===t.folder.toLowerCase())){try{await api('folder',{path:t.folder});}catch(e){if(e.status!==409)throw e;}}
  try{await api('note',{path:t.path,content:p.text});}catch(e){if(e.status===409)continue;throw e;}
  await refresh();notice('Copied to '+t.path,{label:'Open',run:()=>openNote(t.path)});return;}
 throw new Error('Could not find a free name in your notes. Try again.');}
$('rearrange').onclick=()=>setRearrange(!state.rearrange);
$('add').onclick=()=>act(()=>newNote());$('add-folder').onclick=()=>newFolder();
$('sort').onclick=()=>{state.sort=state.sort==='name'?'modified':'name';store('notes.sort',state.sort);renderTree();};
$('collapse').onclick=()=>{state.expanded=state.expanded.size?new Set():new Set(allEntries().filter(n=>n.type==='folder').map(n=>n.path));persistExpanded();renderTree();};
$('today').onclick=$('empty-today').onclick=()=>act(today);$('empty-new').onclick=()=>act(()=>newNote());
function hideExplorer(){closeSheet();if(phone())showDrawer(false);else{state.sidebarHidden=true;store('notes.sidebarHidden',true);renderViews();}}
$('vault-menu').onclick=()=>{const b=sheet('Vault');b.append(el('p','Plain Markdown files. '+$('vault-count').textContent));if(vaultLine())b.append(el('p',vaultLine(),'vault-folder'));
 // Switch on: the bar keeps New note / Today / Search; the less frequent vault tools live here, in words.
 if(friendly())b.append(button('New folder',()=>{newFolder();}),
  button(state.sort==='name'?'Sort by last modified':'Sort by name',()=>{state.sort=state.sort==='name'?'modified':'name';store('notes.sort',state.sort);renderTree();closeSheet();}),
  button(state.expanded.size?'Collapse all folders':'Expand all folders',()=>{state.expanded=state.expanded.size?new Set():new Set(allEntries().filter(n=>n.type==='folder').map(n=>n.path));persistExpanded();renderTree();closeSheet();}),
  ...(state.note?[button('Hide explorer',hideExplorer)]:[]));
 else b.append(button('Today',()=>{closeSheet();return today();}),button('Search',()=>{closeSheet();openSearch();}),button('Hide explorer',hideExplorer));
 b.append(button(state.rearrange?'Stop rearranging':'Rearrange notes',()=>{closeSheet();setRearrange(!state.rearrange);}));
 if(recover.count())b.append(button('Recovered text ('+recover.count()+')',recoveredSheet));
 if(switches.length){b.append(el('h3','Try changes'));for(const x of switches){const t=button((x.on?'On: ':'Off: ')+x.name,()=>act(async()=>{await toggleSwitch(x.id);closeSheet();}));t.setAttribute('role','switch');t.setAttribute('aria-checked',String(!!x.on));t.title=x.description||'';b.append(t);}}};
function goBack(){
 if($('sheet').open){closeSheet();return true;}
 if(state.search){state.search=false;renderViews();return true;}
 if(spanPending()){cancelSpan();return true;}
 if(state.drawer&&(state.note||edgeOpen())){showDrawer(false);return true;}
 if(state.page&&state.pageTrail.length){const previous=state.pageTrail.pop();act(()=>openAgentPage(previous));return true;}
 if(state.trail.length){const previous=state.trail.pop();act(async()=>{await openNote(previous.path,false,false,true);state.read=previous.read;renderNote();$('main').scrollTop=previous.scroll;});return true;}
 if(shown()){if(phone())showDrawer(true);else{state.sidebarHidden=false;renderViews();}return true;}
 return false;
}
W.back.register({canGoBack:()=>!!($('sheet').open||state.search||spanPending()||shown()),back:goBack});
$('back').onclick=()=>{if(phone())showDrawer(!state.drawer);else{state.sidebarHidden=!state.sidebarHidden;store('notes.sidebarHidden',state.sidebarHidden);renderViews();}};
$('main').addEventListener('click',e=>{if(edgeOpen()&&!e.target.closest('#back'))showDrawer(false);});
$('back').addEventListener('mousedown',e=>{if(phone())e.preventDefault();}); // pressing it never drops a selection
$('main').addEventListener('wheel',e=>{if(edgeOpen())e.preventDefault();},{passive:false}); // nor scrolls the note away
// App-frame domain gesture: shell thread-swipe-back is bound to Chats, not frames.
// Keep shell swipe-intent's deliberate 120px drag / 80px, .6px/ms flick rule.
// Axis locks at 10px; an active text selection or composition keeps its drag.
// A finger held still first is a long-press (Android selects the word under it), and a selection that appears during
// the drag is a selection being made: both stay text selection and never become a drawer swipe (notes#108).
const LONG_PRESS_MS=350;
let drawerSwipe=null,suppressDrawerClickUntil=0;
function selecting(){return !!(state.note&&(editor.composing||!editor.view.state.selection.main.empty))||!!String(window.getSelection());}
function drawerPreview(s,dx){
 const progress=Math.max(0,Math.min(1,((s.open?s.width:0)+dx)/s.width));
 $('app').classList.add('drawer-dragging');
 $('app').style.setProperty('--open',progress);
}
function finishDrawerSwipe(cancelled=false){
 const s=drawerSwipe;drawerSwipe=null;if(!s?.tracking)return;
 const travel=(s.open?-1:1)*s.dx,dy=Math.abs(s.dy),ms=performance.now()-s.time;
 const intentional=!cancelled&&dy<50&&travel>dy*2.5&&(travel>120||(travel>80&&travel/Math.max(1,ms)>.6));
 $('app').classList.remove('drawer-dragging');$('app').style.removeProperty('--open');
 suppressDrawerClickUntil=performance.now()+400;showDrawer(intentional?!s.open:s.open);
}
$('app').addEventListener('touchstart',e=>{
 finishDrawerSwipe(true);
 if(!phone()||!shown()||state.search||$('sheet').open||e.touches.length!==1)return;
 const t=e.touches[0],target=e.target,open=state.drawer;
 if(open?!target.closest('#sidebar,#main'):!target.closest('#main'))return;
 // A rearrange grip owns its drag (notes#70); it never closes the drawer.
 if(target.closest('.drag-handle'))return;
 if(!open){
  // Live Preview makes the whole note body editable, so a swipe over the text must still open the
  // drawer (as in Obsidian). Touch drags never select text (long-press does), so only a live text
  // selection, IME composition or a horizontal scroller (formatting bar, code, title) opts out.
  // No edge-only rule: Android's system Back owns the screen edge.
  if(selecting())return;
  if(target.closest('#formatting,pre,table,input,select,textarea,.cm-scroller[data-hscroll]'))return;
 }
 drawerSwipe={open,x:t.clientX,y:t.clientY,time:performance.now(),width:$('sidebar').getBoundingClientRect().width,dx:0,dy:0,axis:null,tracking:false};
},{passive:true});
$('app').addEventListener('touchmove',e=>{
 const s=drawerSwipe;if(!s)return;
 if(e.touches.length!==1){finishDrawerSwipe(true);return;}
 const t=e.touches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
 if(!s.axis){
  if(Math.max(Math.abs(dx),Math.abs(dy))<10)return;
  s.axis=Math.abs(dx)>Math.abs(dy)*2?'x':'y';
  if(s.axis==='y'||(!s.open&&performance.now()-s.time>LONG_PRESS_MS)){drawerSwipe=null;return;}
 }
 if(!s.open&&selecting()){finishDrawerSwipe(true);return;}
 if(!s.tracking){if((s.open?-dx:dx)<24)return;s.tracking=true;}
 if(e.cancelable)e.preventDefault();s.dx=dx;s.dy=dy;drawerPreview(s,dx);
},{passive:false});
$('app').addEventListener('touchend',e=>{if(drawerSwipe&&e.changedTouches[0]){drawerSwipe.dx=e.changedTouches[0].clientX-drawerSwipe.x;drawerSwipe.dy=e.changedTouches[0].clientY-drawerSwipe.y;}finishDrawerSwipe();},{passive:true});
$('app').addEventListener('touchcancel',()=>finishDrawerSwipe(true),{passive:true});
$('app').addEventListener('contextmenu',()=>{if(drawerSwipe&&!drawerSwipe.open)finishDrawerSwipe(true);},true);
$('app').addEventListener('click',e=>{if(performance.now()<suppressDrawerClickUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
window.addEventListener('resize',()=>finishDrawerSwipe(true));
function openSearch(){++navSeq;closeSheet();state.search=true;state.drawer=false;$('query').placeholder=state.source?'Search these notes':'Find a thought, a phrase, a note…';$('query').setAttribute('aria-label',state.source?'Search these notes':'Search notes');renderViews();$('query').focus();runSearch();}
$('find').onclick=openSearch;$('close-search').onclick=goBack;
$('query').oninput=()=>{++searchSeq;clearTimeout(searchTimer);$('results').replaceChildren();$('search-label').textContent='Searching…';searchTimer=setTimeout(runSearch,120);};
function highlight(text,q){const frag=document.createDocumentFragment();if(!q){frag.append(document.createTextNode(text));return frag;}let start=0,at;while((at=text.toLowerCase().indexOf(q.toLowerCase(),start))!==-1){frag.append(document.createTextNode(text.slice(start,at)),el('mark',text.slice(at,at+q.length)));start=at+q.length;}frag.append(document.createTextNode(text.slice(start)));return frag;}
async function runSearch(){const seq=++searchSeq;const q=$('query').value.trim(),agent=state.source;try{const r=agent?await notebooks.search(agent,q):await api('search?q='+encodeURIComponent(q));if(seq!==searchSeq)return;r.notes=Array.isArray(r.notes)?r.notes:[];$('search-label').textContent=q?r.notes.length+' results':agent?'Pages in '+sourceLabel():'Recent notes';$('results').replaceChildren();for(const n of r.notes){const b=button('',()=>agent?openAgentPage(n.path):openNote(n.path));const title=el('strong');title.append(highlight(n.title,q));const snippet=el('p');snippet.append(highlight(n.snippet,q));b.append(title,el('small',parent(n.path)||(agent?sourceLabel():'Vault')),snippet);$('results').append(b);}if(!r.notes.length)$('results').append(el('p',agent?'Nothing in '+sourceLabel()+'’s notes matches.':'No notes found. Try a word from the body.','empty'));}catch(e){if(seq===searchSeq)$('search-label').textContent='Search unavailable';notice(e.message);}}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['k','p'].includes(e.key.toLowerCase())){e.preventDefault();openSearch();}if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();act(flush);}});
async function wiki(target){if(state.source&&state.page)return agentWiki(target);let result;try{result=await api('resolve?target='+encodeURIComponent(target)+'&current='+encodeURIComponent(state.note.path));}catch(e){// notes#117: offline, follow the link inside the saved list.
 if(!e.unreachable)throw e;const to=resolveLink(target,state.note.path,allEntries().filter(n=>n.type==='note').map(n=>n.path));if(to)return openNote(to,false,true);throw new Error(offlineText());}if(result.path)return openNote(result.path,false,true);const name=base(result.target),folder=parent(state.note.path);const b=sheet('Create '+name+'?');b.append(el('p','This linked note does not exist yet. Create it in '+(folder||'Vault')+'?'),button('Create note',async()=>{const path=join(folder,name+'.md');await api('note',{path,content:''});closeSheet();await refresh();await openNote(path,true,true);}));}
// Domain Markdown: core chat-kit.md is shell-only, not exposed by WizardApp.
// Build DOM from text; raw HTML is never interpreted. Links use a protocol allowlist.
function inline(text,dest){const rx=new RegExp('('+IMAGE_RX+'|'+INLINE_RX+'|'+AUTO_RX+')','g');let start=0,m;while((m=rx.exec(text))){dest.append(document.createTextNode(text.slice(start,m.index)));const t=m[0];if(t.startsWith('!'))dest.append(mdImage(t));else if(t.startsWith('[[')){const bits=t.slice(2,-2).split(rich()?/\\?\|/:'|');const b=button(bits[1]||bits[0],()=>wiki(bits[0]));b.className='wiki';dest.append(b);}else if(t.startsWith('`'))dest.append(el('code',t.slice(1,-1)));else if(t.startsWith('[')&&!rich()){const link=t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);let url;try{url=new URL(link[2],location.href);}catch{}if(url&&['https:','http:','mailto:','tel:'].includes(url.protocol)){const a=el('a',link[1]);a.href=url.href;a.rel='noopener noreferrer';dest.append(a);}else dest.append(document.createTextNode(t));}else if(t.startsWith('[')){const link=t.match(/^\[([^\]]+)\]\(([^)]+)\)$/),note=noteLink(link[2]),url=safeUrl(link[2]);if(note){const b=button(link[1],()=>wiki(note));b.className='wiki';dest.append(b);}else if(url){const a=el('a',link[1]);a.href=url.href;if(/^https?:$/.test(url.protocol))a.target='_blank';a.rel='noopener noreferrer';dest.append(a);}else dest.append(document.createTextNode(t));}else if(!/^[*_]/.test(t))autoLink(t,dest);else{const strong=t.startsWith('**')||t.startsWith('__'),n=el(strong?'strong':'em'),inner=t.slice(strong?2:1,strong?-2:-1);plainLinks(inner,n);dest.append(n);}start=rx.lastIndex;}dest.append(document.createTextNode(text.slice(start)));}
const INLINE_RX=/`[^`]+`|\[\[[^\]\n]+\]\]|\[[^\]\n]+\]\([^\s)]+\)|\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_/.source;
// Tappable plain text in Read view (notes#34, on for everyone): bare http(s)/www. addresses and host/path links
// (page.line.me/x), emails (mailto:) and phone numbers (tel:, a leading + or 0, single spaces or dashes). Code spans and
// [text](url) match earlier in the same rule, so text inside them is never linked; anything that does not parse stays text.
const AUTO_RX=String.raw`\bhttps?:\/\/[^\s<>"'${'`'}]+|\bwww\.[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+(?:[/?#][^\s<>"'${'`'}]*)?|\b[A-Za-z0-9][\w.%+-]*@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b|(?<![\w@./:-])(?:[A-Za-z0-9-]+\.)+(?:[A-Za-z]{2,}\/[^\s<>"'${'`'}]*|(?:com|net|org|io|co|me|app|dev|ai|th|uk|de)(?![\w@-]|\.\w))|(?<![\w+./:-])(?:\+\d(?:[ -]?\d){7,14}|\(0\d{1,3}\) ?\d(?:[ -]?\d){5,10}|0\d(?:[ -]?\d){7,10}|\(?\d{3}\)?[ -]\d{3}-\d{4})(?![\w/-])`;
function autoHref(t){
 if(/^https?:\/\//i.test(t))return t;
 if(/^[+(\d]/.test(t)){const digits=t.replace(/\D/g,'');return digits.length>=8&&digits.length<=15?'tel:'+(t.startsWith('+')?'+':'')+digits:null;}
 if(t.includes('@'))return 'mailto:'+t;
 return 'https://'+t;
}
// Sentence punctuation and an unbalanced closing bracket after a web address stay text (GFM's rule).
function autoLink(t,dest){
 let tail='';const web=!t.includes('@')&&!/^[+(\d]/.test(t),count=(s,c)=>s.split(c).length-1;
 while(web&&t.length){const last=t.at(-1);if(/[.,;:!?'"*_]/.test(last)||(last===')'&&count(t,'(')<count(t,')'))){tail=last+tail;t=t.slice(0,-1);}else break;}
 let url=null;const href=t&&autoHref(t);try{if(href)url=new URL(href);}catch{}
 if(url&&['https:','http:','mailto:','tel:'].includes(url.protocol)&&(!web||url.hostname.includes('.'))){const a=el('a',t,'auto-link');a.href=url.href;if(web)a.target='_blank';a.rel='noopener noreferrer';dest.append(a);}
 else dest.append(document.createTextNode(t));
 if(tail)dest.append(document.createTextNode(tail));
}
function plainLinks(text,dest){const rx=new RegExp(AUTO_RX,'g');let start=0,m;while((m=rx.exec(text))){dest.append(document.createTextNode(text.slice(start,m.index)));autoLink(m[0],dest);start=rx.lastIndex;}dest.append(document.createTextNode(text.slice(start)));}
// Images in Read view and Live Preview (notes#33, on for everyone): ![alt](https://...) and ![alt](vault/path.jpg) or Obsidian ![[photo.jpg|300]].
// Vault images come through api/image (same path gate as notes); outside images only over https; anything else stays text.
const IMAGE_RX=/!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\((?:<[^>\n]+>|[^\s)]+)(?:\s+"[^"\n]*")?\)/.source,IMAGE_EXT=/\.(png|jpe?g|gif|webp|avif|bmp)$/i;
function vaultImage(target){return 'api/image?target='+encodeURIComponent(target)+'&current='+encodeURIComponent(state.note?.path||'');}
function imageSource(t){
 let alt='',width=0,href;
 // Agent notebook pages: only https images; their own files are not served to Notes (notes#73).
 if(state.source&&state.page&&!/^!\[[^\]\n]*\]\(<?https:/i.test(t))return null;
 if(t.startsWith('![[')){const bits=t.slice(3,-2).split(/\\?\|/),opt=(bits[1]||'').trim(),size=opt.match(/^(\d+)(?:x\d+)?$/);href=bits[0].trim();if(size)width=+size[1];else alt=opt;if(!IMAGE_EXT.test(href.split('#')[0]))return null;return {src:vaultImage(href),alt:alt||base(href),width,external:false};}
 const m=t.match(/^!\[([^\]]*)\]\((?:<([^>]+)>|([^\s)]+))(?:\s+"([^"]*)")?\)$/);if(!m)return null;
 const size=m[1].match(/^(.*?)\|(\d+)(?:x\d+)?$/);alt=size?size[1]:m[1];width=size?+size[2]:0;href=m[2]||m[3];
 if(/^https:/i.test(href)){try{return {src:new URL(href).href,alt,width,external:true};}catch{return null;}}
 if(/^[a-z][a-z0-9+.-]*:/i.test(href)||href.startsWith('//'))return null;
 let path=href.replace(/[?#].*$/,'');try{path=decodeURIComponent(path);}catch{}
 return IMAGE_EXT.test(path)?{src:vaultImage(path),alt,width,external:false}:null;
}
// A photo shows a soft pulsing box until it has arrived (notes#53), so a note never looks finished while photos load.
function mdImage(t){
 const image=imageSource(t);if(!image){const rest=document.createDocumentFragment();rest.append('!');inline(t.slice(1),rest);return rest;}
 const img=el('img',undefined,'md-img');img.alt=image.alt;img.loading='lazy';img.decoding='async';if(image.external)img.referrerPolicy='no-referrer';if(image.width)img.width=image.width;
 img.tabIndex=0;img.setAttribute('role','button');img.title=image.alt||'Open image';
 img.classList.add('md-img-loading');img.onload=()=>img.classList.remove('md-img-loading');
 img.onerror=()=>img.replaceWith(el('span',image.alt||'Image','md-img-missing'));
 img.onclick=()=>showImage(image);img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showImage(image);}};
 img.src=image.src;return img;
}
// Paste or drop images (notes#92, on for everyone): each file is saved in the notebook's attachments folder
// (api/attachment, raw bytes), then one ![[name]] embed per file goes in where the caret was, as one undoable edit.
// A screenshot gets Obsidian's name, Pasted image <local time>; a dropped file keeps its own. Refusals say why.
const IMAGE_TYPES=['image/png','image/jpeg','image/gif','image/webp','image/avif','image/bmp'],IMAGE_MAX=25e6;
function pastedName(file,how,now=new Date()){const p=x=>String(x).padStart(2,'0'),ext=(file.type.split('/')[1]||'png').replace('jpeg','jpg');
 if(how==='drop'&&file.name)return file.name;return 'Pasted image '+now.getFullYear()+p(now.getMonth()+1)+p(now.getDate())+p(now.getHours())+p(now.getMinutes())+p(now.getSeconds())+'.'+ext;}
function imageRefusal(file){if(!IMAGE_TYPES.includes(file.type))return 'Notes can add PNG, JPEG, GIF, WebP, AVIF or BMP pictures; '+(file.name&&file.name!=='image.'+file.type.split('/')[1]?file.name:'this one')+' is not one.';if(file.size>IMAGE_MAX)return 'That image is over 25 MB, too large to add.';return '';}
async function addImages(files,{how,place,drop}){const n=state.note,embeds=[],problems=[];if(!n){drop();return;}
 notice(files.length>1?'Adding '+files.length+' images…':'Adding image…');
 for(const file of files){const why=imageRefusal(file);if(why){problems.push(why);continue;}
  let r;try{r=await fetch('api/attachment?name='+encodeURIComponent(pastedName(file,how))+'&current='+encodeURIComponent(n.path),{method:'POST',headers:{'Content-Type':file.type},body:file});}catch{problems.push('Notes is unreachable, so the image was not added.');continue;}
  const v=await r.json().catch(()=>({}));if(!r.ok||!v.embed){problems.push(v.error||'The image could not be added.');continue;}embeds.push(v.embed);}
 if(!embeds.length){drop();notice(problems[0]||'The image could not be added.');return;}
 if(state.note!==n||!place(embeds.join('\n'))){notice('Image saved in your notebook, but the note was closed before it went in: '+embeds.join(' '));return;}
 refreshTree().catch(()=>{});notice(problems.length?problems[0]:embeds.length>1?embeds.length+' images added':'Image added');}
// An image dropped beside the text (the margins, the title) goes in at the caret instead of the browser opening it.
addEventListener('dragover',e=>{if(state.note&&!state.source&&[...(e.dataTransfer?.items||[])].some(i=>i.kind==='file'))e.preventDefault();});
addEventListener('drop',e=>{if(e.defaultPrevented||!state.note||state.source)return;const files=[...(e.dataTransfer?.files||[])].filter(f=>/^image\//.test(f.type));if(!files.length)return;e.preventDefault();editor.addImages(files,'drop');});
// The space the images in a table cell take once drawn (notes#49): table thumbnails are a fixed 4:3 box
// (styles.css), at most the cell's width. Live Preview uses it to reserve room for tables it has not drawn.
const CELL_IMAGE=232;
function imageHeight(text){let h=0;for(const t of text.match(new RegExp(IMAGE_RX,'g'))||[]){const image=imageSource(t);if(image)h+=Math.round(Math.min(image.width||CELL_IMAGE,CELL_IMAGE)*3/4)+4;}return h;}
// Tap an image: full size in a dialog over the note; a tap, Escape or Back closes it.
function showImage(image){const d=el('dialog',undefined,'lightbox'),big=el('img');big.alt=image.alt;if(image.external)big.referrerPolicy='no-referrer';big.src=image.src;d.setAttribute('aria-label',image.alt||'Image');d.append(big);let back=null;
 // Close and clean up directly; the dialog close event is not delivered everywhere (seen in headless Chrome).
 const done=()=>{if(d.open)d.close();d.remove();const b=back;back=null;b?.release();};d.onclick=done;d.onclose=done;d.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();done();}};document.body.append(d);d.showModal();back=W.back.push(()=>{done();return true;});}
// Links leave Notes in a new tab (allowlisted protocols only); a relative link to a .md file is a note link.
function safeUrl(href){if(!/^(https?:|mailto:|tel:)/i.test(href))return null;try{return new URL(href);}catch{return null;}}
function noteLink(href){if(/^[a-z][a-z0-9+.-]*:/i.test(href)||!/\.md(#.*)?$/i.test(href))return null;try{return decodeURIComponent(href.replace(/#.*$/,'')).replace(/\.md$/i,'');}catch{return null;}}
function openLink(href){const note=noteLink(href);if(note)return act(()=>wiki(note));const url=safeUrl(href);if(url)window.open(url.href,'_blank','noopener,noreferrer');}
// GFM table from the shared Lezer parse (tableBlocks); cells keep the same inline rendering as text.
function renderTable(t){const wrap=el('div',undefined,'md-table-wrap'),table=el('table',undefined,'md-table');let body;
 for(const row of t.rows){const tr=el('tr');for(const [i,c] of row.cells.entries()){const cell=el(row.header?'th':'td');cell.dataset.from=c.from;if(t.align[i])cell.style.textAlign=t.align[i];inline(c.text,cell);tr.append(cell);}
  if(row.header){const head=el('thead');head.append(tr);table.append(head);}else{if(!body){body=el('tbody');table.append(body);}body.append(tr);}}
 wrap.append(table);return wrap;}
function markdown(text,dest){
 dest.replaceChildren();const normal=text.replace(/\r\n?/g,'\n'),lines=normal.split('\n'),note=state.note,tables=new Map(tableBlocks(normal).map(t=>[t.startLine,t]));let code=null,stack=[],paragraph=null;
 const reset=()=>{stack=[];paragraph=null;};
 for(let index=0;index<lines.length;index++){
  const line=lines[index];
  if(/^\s*```/.test(line)){reset();if(code)code=null;else{const pre=el('pre');code=el('code','');pre.append(code);dest.append(pre);}continue;}
  if(code){code.textContent+=line+'\n';continue;}
  const table=tables.get(index);if(table){reset();dest.append(renderTable(table));index=table.endLine;continue;}
  if(!line.trim()){reset();continue;}
  const heading=line.match(/^(#{1,6})\s+(.+)$/),li=line.match(/^(\s*)([-*+] |\d+[.)] )(.+)$/),quote=line.match(/^>\s?(.*)$/);
  if(heading){reset();const h=el('h'+heading[1].length);inline(heading[2],h);dest.append(h);}
  else if(li){
   paragraph=null;const depth=li[1].replace(/\t/g,'    ').length,type=/^\d/.test(li[2])?'ol':'ul';
   while(stack.length&&stack.at(-1).depth>depth)stack.pop();
   if(stack.length&&stack.at(-1).depth===depth&&stack.at(-1).type!==type)stack.pop();
   if(!stack.length||stack.at(-1).depth<depth){const list=el(type);if(type==='ol')list.start=parseInt(li[2],10);(stack.at(-1)?.item||dest).append(list);stack.push({depth,type,list,item:null});}
   const level=stack.at(-1),item=el('li'),task=li[3].match(/^\[([ xX])\]\s(.*)$/);
   if(task){
    item.className='task';const check=el('input');check.type='checkbox';check.checked=task[1]!==' ';check.disabled=!!state.offline;check.setAttribute('aria-label',task[2]);
    check.onchange=()=>{if(state.note!==note)return;const current=editor.view.state.doc.toString().split('\n'),match=current[index].match(/^(\s*[-*+] \[)[ xX]\]/);if(!match)return;const at=current.slice(0,index).reduce((n,line)=>n+line.length+1,0)+match[1].length;editor.view.dispatch({changes:{from:at,to:at+1,insert:check.checked?'x':' '}});};
    item.append(check);inline(task[2],item);
   }else inline(li[3],item);
   level.list.append(item);level.item=item;
  }else if(quote){reset();const block=el('blockquote');inline(quote[1],block);dest.append(block);}
  else if(stack.length&&/^\s+/.test(line)){const item=stack.at(-1).item;item.append(document.createTextNode('\n'));inline(line.trimStart(),item);}
  else{stack=[];if(!paragraph){paragraph=el('p');dest.append(paragraph);}else paragraph.append(document.createTextNode('\n'));inline(line,paragraph);}
 }
}
// Plain domain editor operations, shared by toolbar and desktop keys.
function transformText(text,start,end,kind){
 const selected=text.slice(start,end);
 if(kind==='date'){
  // Insert current date (notes#73): the device's calendar date at tap time, not UTC or a
  // cached startup date. Keep the heading on its own line without rewriting either side of the selection.
  const now=new Date(),date=[String(now.getFullYear()).padStart(4,'0'),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('.');
  const before=start>0&&text[start-1]!=='\n'?'\n':'',after=end<text.length&&text[end]!=='\n'?'\n':'',heading=before+'# '+date,pos=start+heading.length;
  return {text:text.slice(0,start)+heading+after+text.slice(end),start:pos,end:pos};
 }
 if(['bold','italic','link'].includes(kind)){
  const [left,right]=kind==='bold'?['**','**']:kind==='italic'?['*','*']:['[[',']]'];
  const content=selected||(kind==='link'?'Note':'text');
  return {text:text.slice(0,start)+left+content+right+text.slice(end),start:start+left.length,end:start+left.length+content.length};
 }
 const first=start===0?0:text.lastIndexOf('\n',start-1)+1,lastBreak=text.indexOf('\n',Math.max(start,end-(end>start?1:0))),last=lastBreak<0?text.length:lastBreak;
 let i=0;const old=text.slice(first,last),lines=old.split('\n');
 const result=lines.map(line=>{
  if(kind==='indent')return '  '+line;
  if(kind==='outdent')return line.replace(/^( {1,2}|\t)/,'');
  const clean=line.replace(/^(\s*)(?:[-*+] |\d+[.)] )(?:\[[ xX]\] )?/,'$1');
  const prefix=kind==='checkbox'?'- [ ] ':kind==='numbered'?(++i)+'. ':'- ';
  return clean.replace(/^(\s*)/,'$1'+prefix);
 }).join('\n');
 const delta=result.length-old.length;
 return {text:text.slice(0,first)+result+text.slice(last),start:end===start?Math.max(first,start+delta):first,end:end===start?Math.max(first,end+delta):first+result.length};
}
function continueList(text,start,end){
 const first=start===0?0:text.lastIndexOf('\n',start-1)+1,line=text.slice(first,start),m=line.match(/^(\s*)([-*+] |(\d+)([.)]) )(\[[ xX]\] )?(.*)$/);
 if(!m)return null;
 // Only a truly empty item ends the list; Enter right after the marker of an item with text adds an item (notes#66).
 const eol=text.indexOf('\n',end),rest=text.slice(end,eol<0?text.length:eol);
 if(!m[6].trim()&&!rest.trim()){
  // notes#70 (on for everyone): an empty nested item moves out one level, to the indent of the nearest
  // list item above with less indent (its marker kind and next number); only a top-level empty item drops the marker.
  const width=s=>s.replace(/\t/g,'    ').length;
  if(width(m[1])){let at=first,up=null;while(at>0){const from=text.lastIndexOf('\n',at-2)+1,prev=text.slice(from,at-1).match(/^(\s*)([-*+] |(\d+)([.)]) )/);at=from;if(prev&&width(prev[1])<width(m[1])){up=prev;break;}if(!prev&&/^\S/.test(text.slice(from,from+1)))break;}
   const indent=up?up[1]:m[1].replace(/^( {1,4}|\t)/,''),marker=up?(up[3]?(Number(up[3])+1)+up[4]+' ':up[2]):m[2],prefix=indent+marker+(m[5]?'[ ] ':'');
   const lineEnd=eol<0?text.length:eol;return {text:text.slice(0,first)+prefix+text.slice(lineEnd),start:first+prefix.length,end:first+prefix.length};}
  return {text:text.slice(0,first)+text.slice(end),start:first,end:first};
 }
 const marker=m[3]?(Number(m[3])+1)+m[4]+' ':m[2],prefix=m[1]+marker+(m[5]?'[ ] ':'');
 const value='\n'+prefix,pos=start+value.length;
 return {text:text.slice(0,start)+value+text.slice(end),start:pos,end:pos};
}
function format(kind){if(!state.note)return;if(kind==='span')spanTap();else if(kind==='up'||kind==='down')editor.moveLine(kind==='up'?-1:1);else editor.format(kind);}
const paths={today:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',sidebar:'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM8 3v18',book:'M12 5v16M12 5C9 2 4 3 2 3v16c5 0 8 0 10 2 2-2 5-2 10-2V3c-5 0-8 0-10 2Z',edit:'m15 4 5 5M4 16 16 4a2 2 0 0 1 4 4L8 20l-5 1 1-5Z',more:'M12 5h.01M12 12h.01M12 19h.01',note:'M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M10 14l9-9 2 2-9 9-3 1 1-3Z',folder:'M3 7V5h7l2 2h9v14H3V7ZM12 11v6M9 14h6',sort:'M7 3v18M3 7l4-4 4 4M13 8h4M13 13h6M13 18h8',collapse:'m7 3 5 5 5-5M7 21l5-5 5 5',search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',gear:'M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1 1-3ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',indent:'m3 8 4 4-4 4M11 5h10M11 12h10M11 19h10',outdent:'m7 8-4 4 4 4M11 5h10M11 12h10M11 19h10',undo:'m8 4-5 5 5 5M3 9h11a6 6 0 1 1 0 12',redo:'m16 4 5 5-5 5M21 9H10a6 6 0 1 0 0 12',bullet:'M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13',numbered:'M2 3h2v6M2 9h4M2 15c0-3 4-3 4 0 0 2-4 3-4 6h4M10 5h11M10 12h11M10 19h11',up:'M12 20V5M6 11l6-6 6 6',down:'M12 4v15M6 13l6 6 6-6',rearrange:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',grip:'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',span:'M4 5v14M20 5v14M8 12h8M11 9l-3 3 3 3M13 9l3 3-3 3'};
function icon(name){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','icon');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[name]||paths.more);svg.append(path);return svg;}
for(const [id,name] of Object.entries({back:'sidebar',add:'note',today:'today','add-folder':'folder',sort:'sort',collapse:'collapse',find:'search','vault-menu':'gear','note-menu':'more',rearrange:'rearrange'}))$(id).prepend(icon(name));
{const side=document.createElementNS('http://www.w3.org/2000/svg','path');side.setAttribute('d','M8 3v18H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z');side.setAttribute('class','side');$('back').firstChild.append(side);}
const fmt={};
for(const [kind,label,display]of [['date','Insert current date','today'],['checkbox','Checkbox','[ ]'],['indent','Indent','indent'],['outdent','Outdent','outdent'],['undo','Undo','undo'],['redo','Redo','redo'],['bullet','Bullet list','bullet'],['numbered','Numbered list','numbered'],['bold','Bold','B'],['italic','Italic','I'],['link','Wikilink','[[ ]]'],['up','Move line up','up'],['down','Move line down','down'],['span','Start selection','span']]){
 const b=button('',()=>format(kind),label);b.title=label;b.onpointerdown=e=>e.preventDefault();b.append(paths[display]?icon(display):el(kind==='bold'?'b':kind==='italic'?'i':'span',display));fmt[kind]=b;$('formatting').append(b);
}
// Select from here to here in two taps (notes#109): the last button of the bar marks a start at the caret, the next
// tap selects from that mark to the caret (either way) and offers Copy. Back, a note switch or Reading clears the mark.
function spanTap(){if(!state.note||state.read)return;const r=editor.markSpan();if(!r)return;if(r.text===undefined){notice('Start marked. Move to where the selection should end, then tap End selection.');return;}
 if(!r.text){notice('Nothing selected: the start and the end are the same spot.');return;}
 const n=r.text.length;notice('Selected '+n.toLocaleString()+(n===1?' character.':' characters.'),{label:'Copy',run:()=>copySpan(r.text)});}
function spanShown(at){const b=$('span-select'),on=at!==null;if(!b)return;b.setAttribute('aria-pressed',String(on));const label=on?'End selection':'Start selection';b.setAttribute('aria-label',label);b.title=on?'End selection: select from the start mark to here':'Start selection: mark a start point here, then tap again where it should end';}
// The same action in the note's ⋯ menu (Live Preview only), for a desktop mouse or keyboard.
function spanItems(){if(state.read||!state.note)return [];const set=editor.spanStart!==null;
 return [button(set?'End selection here':'Start selection here',()=>{closeSheet();spanTap();}),...(set?[button('Cancel selection start',()=>{closeSheet();cancelSpan();editor.focus();})]:[])];}
const spanPending=()=>editor.spanStart!==null&&!!state.note&&!state.read;
function cancelSpan(said=true){if(editor.clearSpan()&&said)notice('Selection start cleared.');}
async function copySpan(text){let msg='Copied.';try{if(!navigator.clipboard?.writeText)throw new Error('no clipboard');await navigator.clipboard.writeText(text);}catch{editor.focus();try{if(!document.execCommand('copy'))throw 0;}catch{msg='Could not copy here. Use the keyboard\'s Copy instead.';}}notice(msg);}
// notes#70 (on for everyone): bullet first, Move line up/down beside indent; the tree's name block on top and tools at
// the bottom (DOM order, so keyboard and screen-reader order match what is seen).
for(const kind of ['bullet','checkbox','indent','outdent','up','down','undo','redo','numbered','bold','italic','link','span'])$('formatting').append(fmt[kind]);
fmt.span.id='span-select';spanShown(null);
{const side=$('sidebar');side.prepend(side.querySelector('.vault-footer'));side.append(side.querySelector('.vault-tools'));}
// notes#73: Insert current date leads the bar; the My notes / agent switcher sits on top of the list.
$('formatting').prepend(fmt.date);$('sidebar').prepend($('source-bar'));const sourcesLoaded=loadSources().then(openLinked).catch(()=>{});
// A link to one agent note (?source=<agent>&note=<path>, a Look up source, wizard-agent-service#996) opens that page,
// read only, once; the address loses the params so a reload starts as usual. An unknown agent or page says so.
async function openLinked(){const t=linkedPage(location.search);if(!t)return;try{history.replaceState(history.state,'',location.pathname);}catch{}
 if(!state.sources.some(x=>x.id===t.source)){notice('That notebook is not available.');return;}
 visit='opening';try{await switchSource(t.source);await openAgentPage(t.note);}catch(e){notice('That note is not available. '+(e.message||''));}finally{visit=navSeq;}}
// A link to one of the owner's notes (#note=<path>, wizard-os#2017) opens it once; the address loses the note, so a reload
// starts as usual. What he was writing elsewhere stays: every note keeps its own draft.
async function openLinkedNote(){const path=linkedNote(location.hash);if(!path)return;linkedAt=Date.now();
 try{history.replaceState(history.state,'',location.pathname+location.search);}catch{}
 try{if(state.source)await switchSource(MINE);closeSheet();await openNote(path);}catch(e){notice(e.status===404?'That note is not in Notes any more.':'That note could not be opened. '+(e.message||''));}}
addEventListener('hashchange',openLinkedNote);
document.addEventListener('visibilitychange',()=>{if(document.hidden){keepPlace();for(const n of drafts.values())if(dirty(n))act(()=>save(n,true));}else catchUp();});
for(const ev of ['focus','online','pageshow'])window.addEventListener(ev,()=>catchUp());
setInterval(()=>catchUp(),CATCH_UP_MS);
for(const id of ['main','tree'])$(id).addEventListener('scroll',placeSoon,{passive:true});
window.addEventListener('pagehide',()=>{keepPlace();for(const n of drafts.values())if(dirty(n))act(()=>save(n,true));});
function viewportChanged(){const v=window.visualViewport;const inset=v?Math.max(0,innerHeight-v.height-v.offsetTop):0;$('app').style.setProperty('--keyboard-inset',inset+'px');if(!state.read)autoSize();renderViews();if(!state.read&&caretFollow&&document.activeElement?.closest?.('#source'))requestAnimationFrame(()=>keepCaretClear(editor.caretRect()));}
window.addEventListener('resize',viewportChanged);window.visualViewport?.addEventListener('resize',viewportChanged);window.visualViewport?.addEventListener('scroll',viewportChanged);
let scrollTouch=null;
$('main').addEventListener('touchstart',e=>{scrollTouch=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
$('main').addEventListener('touchmove',e=>{if(scrollTouch!==null&&Math.abs(e.touches[0].clientY-scrollTouch)>10)caretFollow=false;},{passive:true});
$('main').addEventListener('wheel',()=>{caretFollow=false;},{passive:true});
// A tap in the gap between the title and the body puts the caret at the start of the body (notes#66).
$('note').addEventListener('mousedown',e=>{if(state.read||e.button!==0||!e.target.matches?.('.note-head,.reading-column'))return;const top=$('source').getBoundingClientRect().top;if(e.clientY>top||e.clientY<$('title').getBoundingClientRect().bottom)return;e.preventDefault();editor.select(0);});
// No repeated app title/header tools: every action remains in the floating pill.
W.titlebar?.set?.([]).catch(()=>{});
// notes#117: with a saved copy on this device, Notes never waits long on a Wizard that is out of reach.
// Back to where the person was before a reload (notes#123), unless a link names a page or they opened something meanwhile.
// Notes on its own starts a new visit at the list, as usual; in the shell a reload can look like a new visit.
const newVisit=window.top===window&&performance.getEntriesByType('navigation')[0]?.type==='navigate';
const backTo=newVisit||linkedPage(location.search)||linkedNote(location.hash)?null:places.load(),startSeq=navSeq;let wentBack=null;
function goBackTo(){return wentBack??=act(async()=>{if(backTo&&!shown()&&navSeq===startSeq)await returnTo(backTo);});}
await within(replica.ready,1500);
const foundDrafts=await within(kept.load(),1500);
waiting=foundDrafts||kept.quick;
const savedOpen=!!(cache.tree().length||replica.tree().length);
await (savedOpen?within(Promise.all([loadSwitches(),loadVault()]),3000):Promise.all([loadSwitches(),loadVault()]));
// With the open-note cache, the list shows its last-known copy at once and the network answer replaces it.
if(savedOpen&&!state.tree.length){state.tree=cache.tree().length?cache.tree():replica.tree();renderTree();renderViews();
 // No draft to bring back first: the note opens from the copy on this device, without waiting for the list.
 if(!waiting.length)goBackTo();
 const live=refresh().then(()=>true,e=>{if(e.unreachable)goOffline();else notice('Showing the copy kept on this device. '+e.message);return true;});
 // No answer yet: show the saved copy as offline; the live answer still replaces it when it comes.
 if(!await within(live,8000))goOffline();}
else await refresh();renderViews();
// Drafts from an earlier session come back into the editor. A database that answered late adds what it had (notes#120).
async function restoreDrafts(found){
 if(!found.length)return;let first=null;waiting=[...waiting.filter(w=>!found.includes(w)),...found];persistDrafts();
 for(const raw of found){const done=()=>{waiting=waiting.filter(w=>w!==raw);};
  // A draft whose text is already the saved text (saved elsewhere or before a reload) is not a draft any more.
  try{const latest=await api('note?path='+encodeURIComponent(raw.path));if(latest.content===raw.content&&(raw.titleDraft??raw.title)===latest.title){done();continue;}}catch{}
  const typed=drafts.get(raw.path);
  // Already being written again: the newer words stay in the editor, the found ones go under Recovered text.
  if(typed&&(dirty(typed)||typed.busy)){if(typed.content===raw.content||recover.add({path:raw.path,title:raw.title,kind:'draft',content:raw.content}))done();continue;}
  drafts.set(raw.path,{...raw,hold:W.update.hold('Recovered unsaved note'),timer:null,busy:null,error:'Recovered local draft. Retry save after checking for changes.'});done();first??=raw.path;}
 persistDrafts();if(!first)return;
 // Never pull the person away from what they opened meanwhile, unless that note is the one that came back.
 await goBackTo();if(!shown())await openNote(first);else if(state.note&&drafts.get(state.note.path)!==state.note)await returnTo(place());
 notice('Recovered unsaved draft. Your local text is retained; retry save when ready.',state.note?.path===first?undefined:{label:'Open',run:()=>openNote(first)});}
await restoreDrafts(foundDrafts||kept.quick);
await goBackTo();await openLinkedNote();placeReady=true;placeSoon();
if(!foundDrafts)kept.load().then(late=>restoreDrafts(late.filter(d=>!kept.quick.some(q=>q.path===d.path&&q.content===d.content)))).catch(e=>notice(e.message));
// notes#117: Notes' own worker keeps its files (shared WizOffline worker, sw.js) so a pinned Notes opens with no
// connection. Not in a sandboxed frame (no storage there) and never a reload.
if(self.origin!=='null'&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.storage?.persist?.()).catch(()=>{});
