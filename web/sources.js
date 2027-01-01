// Agent notebooks as read-only Notes sources (James, 31 Oct 2026): "My notes" stays the owner's own vault;
// the switcher in the list's top bar shows what each agent stores in its declared notes folder.
// Data comes only from the Wizard Agent Service (GET /wizard/v1/agent-notes…): owner-only, read-only, and it never
// includes private agents for the human owner. Nothing writes; pages reach the owner's vault only by explicit copy.
export const MINE='';
const API='/wizard/v1/agent-notes';

/** Validate identity, not sharing policy: every owner-listed notebook belongs in the human switcher. */
export function visibleSources(reply){
 const list=Array.isArray(reply?.sources)?reply.sources:[];
 return list.filter(s=>s&&typeof s.id==='string'&&/^[a-z][a-z0-9-]{0,30}$/.test(s.id)&&typeof s.label==='string'&&s.label.trim())
  .map(s=>({id:s.id,label:s.label.trim().slice(0,40),privacy:s.privacy,locked:s.privacy==='private'||s.privacy==='siloed'}));
}

/** Leading YAML frontmatter as simple key/value pairs plus the remaining Markdown body. */
export function splitFrontmatter(text){
 const m=String(text||'').replace(/\r\n?/g,'\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
 if(!m)return {meta:[],body:String(text||'')};
 const meta=[];
 for(const line of m[1].split('\n')){const kv=line.match(/^([A-Za-z0-9_-]{1,40}):\s*(.*)$/);if(kv&&kv[2].trim())meta.push([kv[1],kv[2].trim().replace(/^(['"])(.*)\1$/,'$2').slice(0,200)]);}
 return {meta,body:String(text).replace(/\r\n?/g,'\n').slice(m[0].length)};
}

/** What an agent page is called (James, 31 Oct): frontmatter title, else its leading # heading, else the file name.
 * A leading heading that only repeats the title is dropped from the body; the title row leaves the metadata header. */
export function pageTitle(path,text){
 const {meta,body}=splitFrontmatter(text);
 const fm=(meta.find(([k])=>k.toLowerCase()==='title')||[])[1]||'';
 const lead=body.match(/^\s*#[ \t]+(.+?)[ \t]*#*[ \t]*(?:\n|$)/),heading=lead?lead[1].trim():'';
 const title=(fm||heading||stem(String(path||''))).slice(0,150);
 const drop=!!heading&&heading.toLowerCase()===title.toLowerCase();
 return {title,meta:meta.filter(([k])=>k.toLowerCase()!=='title'),body:drop?body.slice(lead[0].length).replace(/^\n+/,''):body};
}

const md=p=>/\.(md|txt)$/i.test(p);
const stem=p=>p.split('/').pop().replace(/\.(md|txt)$/i,'');
const folderOf=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'';

/** The flat entry list from the service as the same nested shape the owner's vault tree uses. */
export function buildTree(entries){
 const root=[],folders=new Map([['',root]]);
 const folder=path=>{if(folders.has(path))return folders.get(path);const children=[],node={type:'folder',path,name:path.split('/').pop(),children};folder(folderOf(path)).push(node);folders.set(path,children);return children;};
 for(const path of (entries||[]).filter(md))folder(folderOf(path)).push({type:'note',path,name:stem(path)});
 return root;
}

/** Where an agent notebook opens: its map (index.md), else README.md, else the first page. */
/** An agent note named by the page's own address (`?source=<agent>&note=<path>`, a Look up source link,
 * wizard-agent-service#996): {source, note} for a well-formed agent id and a notebook page path, else null. */
export function linkedPage(search){let q;try{q=new URLSearchParams(search||'');}catch{return null;}
 const source=q.get('source')||'',note=q.get('note')||'';
 if(!/^[a-z][a-z0-9-]{0,30}$/.test(source)||!note||note.length>500||!/\.(?:md|txt)$/i.test(note)||/(^|\/)\.\.?(\/|$)/.test(note)||note.startsWith('/'))return null;
 return {source,note};}
/** One of the owner's own notes named by the page's address (`#note=<path>`, wizard-os#2017, from the agent's tools): its
 * vault path, else null. */
export function linkedNote(hash){const m=/^#note=([^&]+)$/.exec(hash||'');if(!m)return null;
 let note;try{note=decodeURIComponent(m[1]);}catch{return null;}
 return note.length<=1024&&/\.md$/i.test(note)&&!/(^|\/)\.\.?(\/|$)/.test(note)&&!note.startsWith('/')?note:null;}
export function landing(entries){
 const list=(entries||[]).filter(md);
 for(const want of ['index.md','readme.md'])for(const p of list)if(p.toLowerCase()===want)return p;
 return list[0]||null;
}

/** Resolve [[ideas/slug]], [[quotes]], [[page|label]] or [[page#heading]] inside one notebook. */
export function resolveLink(target,current,entries){
 const list=(entries||[]).filter(md),exact=new Map(list.map(p=>[p.toLowerCase(),p]));
 let t=String(target||'').split('|')[0].split('#')[0].trim().replace(/^\.?\//,'');
 if(!t||t.split('/').some(part=>part==='..'))return null;
 const tries=md(t)?[t]:[t+'.md',t+'.txt',t];
 const here=folderOf(current||'');
 for(const c of tries){if(here&&exact.has((here+'/'+c).toLowerCase()))return exact.get((here+'/'+c).toLowerCase());if(exact.has(c.toLowerCase()))return exact.get(c.toLowerCase());}
 // Obsidian-style short links: a unique page with that name anywhere in the notebook.
 const name=stem(t).toLowerCase(),hits=list.filter(p=>stem(p).toLowerCase()===name);
 return hits.length===1?hits[0]:null;
}

/** Where "Copy to my notes" puts a page: From <agent>/<title>.md, never over an existing note. */
export function copyTarget(label,path,existing){
 const folder='From '+String(label).replace(/[\\/]/g,' ').replace(/^\.+/,'').trim();
 const taken=new Set([...(existing||[])].map(p=>p.toLowerCase()));
 let name=stem(path).replace(/^\.+/,'')||'Note',i=1,candidate=folder+'/'+name+'.md';
 while(taken.has(candidate.toLowerCase()))candidate=folder+'/'+name+' '+(++i)+'.md';
 return {folder,path:candidate};
}

async function get(path,fetcher=fetch){
 let r;try{r=await fetcher(API+path,{cache:'no-store',credentials:'same-origin'});}catch{const e=new Error('Agent notes are unreachable.');e.transient=true;throw e;}
 let v=null;try{v=await r.json();}catch{}
 if(!r.ok||!v){const e=new Error(r.status===404?'Those notes are not available.':'Agent notes are unavailable right now.');e.status=r.status;throw e;}
 return v;
}

/** Read-only client for the agent notes service. There are deliberately no write calls. */
export function agentNotes(fetcher=(...a)=>fetch(...a)){
 return Object.freeze({
  sources:async()=>{try{return visibleSources(await get('',fetcher));}catch{return [];}},
  list:id=>get('/'+encodeURIComponent(id),fetcher),
  read:(id,path)=>get('/'+encodeURIComponent(id)+'/read?path='+encodeURIComponent(path),fetcher),
  search:(id,q)=>get('/'+encodeURIComponent(id)+'/search?q='+encodeURIComponent(q),fetcher),
 });
}

