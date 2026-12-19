// Paste keeps the caret and the text (notes#105). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// Pastes a multi-line chunk at the start, middle, end, on a blank line and over a selection of a long note, through a
// real Ctrl+V, a paste event and a keyboard commit (how the Android keyboard clipboard arrives), on an Android phone
// profile (EditContext) and a wide and narrow desktop window. Each time: the caret ends right after the paste and on
// screen, the text is exactly what was copied, one Undo removes it. Typing keeps its auto-capitals.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8890/',api=process.env.QA_API||'http://127.0.0.1:8889';
const LINES=[];for(let i=1;i<=120;i++)LINES.push(i%7===0?'':`line ${i} some words here. more words to wrap the line on a phone`);
const START='# Long\n'+LINES.join('\n')+'\n';
const CLIP='pasted first line. second sentence here\nanother line. and more\n- a bullet. lower\nhttps://example.com/x last line';
async function put(path,content){const h={'Content-Type':'application/json',Origin:api};const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404)return fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path,content})});const n=await r.json();
 return fetch(api+'/api/note',{method:'PUT',headers:h,body:JSON.stringify({path,rev:n.rev,content})});}
const saved=async path=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(path))).json()).content;
const SPOTS={start:()=>START.indexOf('\n')+1,middle:()=>START.indexOf('line 60 ')+12,end:()=>START.length,
 blank:()=>START.indexOf('\n',START.indexOf('line 62 '))+1,selection:()=>START.indexOf('line 60 ')};
(async()=>{
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']}),checks=[];
 const layouts={phone:{...devices['Pixel 5'],viewport:{width:412,height:860},hasTouch:true,isMobile:true},wide:{viewport:{width:1440,height:900}},narrow:{viewport:{width:900,height:800}}};
 for(const [kind,opts] of Object.entries(layouts)){
  const c=await b.newContext({...opts,bypassCSP:true}),p=await c.newPage(),errors=[];
  await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/crash|before initialization/i.test(m.text()))errors.push(m.text());});
  const editor=fn=>p.evaluate(async fn=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));return new Function('v','return ('+fn+')(v)')(v);},String(fn));
  const open=async(content,name='Long')=>{await put(name+'.md',content);await p.goto(base);await p.waitForTimeout(700);
   if(await p.locator('#title').inputValue().catch(()=>'')!==name||!await p.locator('#source .cm-content').isVisible()){if(!await p.locator('#sidebar button',{hasText:name}).first().isVisible())await p.locator('#back').click().catch(()=>{});
    await p.locator('button',{hasText:name}).first().click();}
   await p.waitForSelector('#source .cm-content');await p.waitForTimeout(400);await p.locator('#source .cm-content').click();};
  const caret=()=>p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));
   const h=v.state.selection.main,r=v.coordsAtPos(h.head,-1)||v.coordsAtPos(h.head,1),vv=window.visualViewport,bottom=vv?vv.offsetTop+vv.height:innerHeight;
   const bar=document.getElementById('formatting'),barTop=bar&&!bar.hidden&&bar.getBoundingClientRect().height?bar.getBoundingClientRect().top:bottom;
   return {doc:v.state.doc.toString(),anchor:h.anchor,head:h.head,visible:!!r&&r.top>=0&&r.bottom<=Math.min(bottom,barTop)};});
  const ec=await (async()=>{await open(START);return editor(v=>!!v.contentDOM.editContext);})();
  for(const how of ['Ctrl+V','paste event','keyboard commit'])for(const [where,spot] of Object.entries(SPOTS)){
   await open(START);const at=spot(),to=where==='selection'?at+20:at;
   await editor(`v=>{v.dispatch({selection:{anchor:${at},head:${to}},scrollIntoView:true});v.focus();return 1;}`);await p.waitForTimeout(300);
   if(how==='Ctrl+V'){await p.evaluate(t=>navigator.clipboard.writeText(t),CLIP);await p.keyboard.press('Control+V');}
   else if(how==='paste event')await p.evaluate(t=>{const c=document.querySelector('#source .cm-content'),dt=new DataTransfer();dt.setData('text/plain',t);c.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));},CLIP);
   else {const s=await c.newCDPSession(p);await s.send('Input.insertText',{text:CLIP});await s.detach();}
   const want=START.slice(0,at)+CLIP+START.slice(to),label=`${kind} ${how} ${where}`;
   for(const wait of [60,1500]){await p.waitForTimeout(wait);const s=await caret();
    assert.equal(s.doc,want,`${label}: pasted text kept exactly (${wait} ms)`);
    assert.equal(s.head,at+CLIP.length,`${label}: caret right after the paste (${wait} ms)`);assert.equal(s.anchor,s.head,`${label}: caret, not a selection`);
    assert.ok(s.visible,`${label}: caret on screen (${wait} ms)`);}
   await p.waitForTimeout(1200);assert.equal(await saved('Long.md'),want,`${label}: saved exactly`);
   await p.keyboard.press('Control+z');await p.waitForTimeout(300);
   assert.equal((await caret()).doc,START,`${label}: one Undo removes the whole paste`);
   checks.push(`${label}: caret after the paste and on screen, text exact, one Undo`);
  }
  // Typing still gets its capitals (the paste rule must not switch auto-capitalise off).
  await open('# Typed\n','Typed');await editor(v=>{v.dispatch({selection:{anchor:v.state.doc.length}});v.focus();return 1;});
  await p.keyboard.type('hello there. it works',{delay:15});await p.waitForTimeout(300);
  assert.equal((await caret()).doc,'# Typed\nHello there. It works',`${kind}: typing still auto-capitalises`);checks.push(`${kind}: typing still auto-capitalises (EditContext ${ec})`);
  assert.deepEqual(errors,[],`${kind}: no page errors`);
  await c.close();
 }
 await b.close();console.log(checks.join('\n'));console.log('PASS');
})().catch(e=>{console.error(e);process.exit(1);});
