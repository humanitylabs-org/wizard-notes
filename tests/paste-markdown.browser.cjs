// Paste as Markdown acceptance (notes#89). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// Runs on desktop Chrome and on an Android phone profile (CodeMirror uses EditContext there).
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8890/',api=process.env.QA_API||'http://127.0.0.1:8889';
const SRC='## Plan\n\n- first item\n  - nested item\n- second with **bold**\n\n1. one\n2. two\n\nSee [the docs](https://example.com/docs).';
// The chat Copy button's clipboard for SRC (wizard-ux chat-kit richParts), without and with the source marker.
const HTML='<h2>Plan</h2><div><div>\u2022 first item<div><div>&nbsp;&nbsp;&nbsp;\u2022 nested item</div></div></div><div>\u2022 second with <strong>bold</strong></div></div><div><div>1. one</div><div>2. two</div></div><p>See <a href="https://example.com/docs">the docs</a>.</p>';
const TEXT='Plan\n\u2022 first item\n\u2022 nested item\n\u2022 second with bold\n1. one\n2. two\n\nSee the docs.';
const MARKED=HTML+'<!--wizard-markdown:'+Buffer.from(SRC,'utf8').toString('base64')+'-->';
const START='# Paste here\n';
async function put(path,content){const h={'Content-Type':'application/json',Origin:api};const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404)return fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path,content})});const n=await r.json();
 return fetch(api+'/api/note',{method:'PUT',headers:h,body:JSON.stringify({path,rev:n.rev,content})});}
const saved=async path=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(path))).json()).content;
(async()=>{
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']}),checks=[];
 for(const kind of ['desktop','phone']){
  const c=await b.newContext(kind==='phone'?{...devices['Pixel 5'],viewport:{width:412,height:860},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:800}}),p=await c.newPage();
  const editor=fn=>p.evaluate(async fn=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));return new Function('v','return ('+fn+')(v)')(v);},String(fn));
  const open=async()=>{await put('Paste.md',START);await p.goto(base);await p.waitForTimeout(700);
   if(kind==='phone'&&!await p.locator('#sidebar button',{hasText:'Paste'}).first().isVisible())await p.locator('#back').click().catch(()=>{});
   await p.locator('button',{hasText:'Paste'}).first().click();await p.waitForSelector('#source .cm-content');await p.waitForTimeout(500);
   await p.locator('#source .cm-content').click();await editor(v=>{v.dispatch({selection:{anchor:v.state.doc.length}});return 1;});};
  const paste=(data)=>p.evaluate(data=>{const c=document.querySelector('#source .cm-content'),dt=new DataTransfer();for(const [k,v] of Object.entries(data))dt.setData(k,v);
   const ev=new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true});c.dispatchEvent(ev);return ev.defaultPrevented;},data);
  const ec=await (async()=>{await open();return editor(v=>!!v.contentDOM.editContext);})();
  for(const [name,data] of [['chat Copy today (HTML + • text)',{'text/html':HTML,'text/plain':TEXT}],['chat Copy with the source marker',{'text/html':MARKED,'text/plain':TEXT}],['text/markdown',{'text/markdown':SRC,'text/html':HTML,'text/plain':TEXT}]]){
   await open();await paste(data);await p.waitForTimeout(300);
   const s=await editor(v=>({doc:v.state.doc.toString(),head:v.state.selection.main.head}));
   assert.equal(s.doc,START+SRC,`${kind} ${name}: Markdown inserted`);assert.equal(s.head,s.doc.length,`${kind} ${name}: caret after the paste`);
   await p.waitForTimeout(2500);assert.equal(await saved('Paste.md'),START+SRC,`${kind} ${name}: saved as Markdown`);
   checks.push(`${kind}: ${name} pastes the Markdown, caret at the end, saved`);
  }
  // One undo step takes the whole paste back.
  await p.keyboard.press('Control+z');await p.waitForTimeout(300);
  assert.equal(await editor(v=>v.state.doc.toString()),START,`${kind}: one undo removes the whole paste`);checks.push(`${kind}: one undo removes the paste`);
  // Ordinary plain text is CodeMirror's own paste, kept exactly as copied (no auto-capitals, notes#105).
  await open();await paste({'text/plain':'plain words\nnext line'});await p.waitForTimeout(300);
  assert.equal(await editor(v=>v.state.doc.toString()),START+'plain words\nnext line',`${kind}: plain text pastes exactly as copied (notes#105)`);checks.push(`${kind}: plain text pastes exactly as copied (EditContext ${ec})`);
  await c.close();
 }
 await b.close();console.log(checks.join('\n'));console.log('PASS');
})().catch(e=>{console.error(e);process.exit(1);});
