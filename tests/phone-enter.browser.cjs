// Phone Enter acceptance (notes#66). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// QA_NO_EDIT_CONTEXT=1 runs the DOM-fallback mode. Exits non-zero on the first failed check.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8867/',api=process.env.QA_API||'http://127.0.0.1:8866';
const para=i=>`Paragraph ${i} begins here. This is an older sentence number ${i} that goes on for a while so that it wraps across several lines on a phone screen. It ends here.`;
const LONG=Array.from({length:25},(_,i)=>para(i+1)).join('\n\n')+'\n',LIST='- first item on the list\n- second item\n\n'+LONG;
async function put(path,content){const h={'Content-Type':'application/json',Origin:api};const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404)return fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path,content})});const n=await r.json();
 return fetch(api+'/api/note',{method:'PUT',headers:h,body:JSON.stringify({path,rev:n.rev,content})});}
const saved=async path=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(path))).json()).content;
(async()=>{
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const c=await b.newContext({...devices['Pixel 5'],viewport:{width:390,height:844},hasTouch:true,isMobile:true}),p=await c.newPage();
 if(process.env.QA_NO_EDIT_CONTEXT)await p.addInitScript(()=>{delete window.EditContext;});
 const cdp=await c.newCDPSession(p),checks=[];
 const caret=()=>p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));return {head:v.state.selection.main.head,ec:!!v.contentDOM.editContext,scroll:document.getElementById('main').scrollTop};});
 const posAt=(x,y)=>p.evaluate(async([x,y])=>{const {EditorView}=await import('./vendor/live-preview.js');return EditorView.findFromDOM(document.querySelector('#source .cm-editor')).posAtCoords({x,y});},[x,y]);
 const open=async(name,content)=>{await put(name+'.md',content);await p.goto(base);await p.waitForTimeout(500);await p.evaluate(()=>localStorage.clear());await p.goto(base);await p.waitForTimeout(700);
  await p.locator('button',{hasText:name}).first().click();await p.waitForSelector('#source .cm-content');await p.waitForTimeout(600);};
 // The on-screen keyboard: closing and opening it resizes the viewport (and fires visualViewport resize).
 const keyboard=async open=>{await p.setViewportSize({width:390,height:open?520:844});await p.waitForTimeout(300);};
 const tap=async(x,y)=>{await keyboard(false);await p.touchscreen.tap(x,y);await p.waitForTimeout(200);await keyboard(true);await p.waitForTimeout(300);};
 // A person's swipe (finger down, page up) until the note is at the top.
 const swipeTop=async()=>{for(let k=0;k<12&&await p.evaluate(()=>document.getElementById('main').scrollTop)>0;k++){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:250}]});
  for(let i=1;i<=20;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:200,y:250+i*25}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(250);}await p.waitForTimeout(300);};
 const enter=async mode=>{if(mode==='keydown')await p.keyboard.press('Enter');else await p.evaluate(()=>document.activeElement.dispatchEvent(new InputEvent('beforeinput',{inputType:'insertParagraph',bubbles:true,cancelable:true})));await p.waitForTimeout(400);};
 const settle=async()=>{await p.evaluate(()=>document.activeElement?.blur?.());await p.waitForTimeout(2500);};
 for(const mode of ['keydown','beforeinput']){
  // 1. Caret left in paragraph 9, swipe to the top, tap the first body line (or the gap above it), Enter.
  for(const where of ['first line','gap above it']){
   await open('Long note',LONG);await p.evaluate(()=>{document.getElementById('main').scrollTop=1500;});await p.waitForTimeout(300);
   await tap(150,500);await p.keyboard.type('Z');await p.waitForTimeout(300);const mid=(await caret()).head,doc=LONG.slice(0,mid-1)+'Z'+LONG.slice(mid-1);
   await swipeTop();const y=where==='first line'?230:205,want=where==='first line'?await posAt(100,y):0;
   await tap(100,y);const t=await caret();await enter(mode);const a=await caret();await settle();
   assert.equal(t.head,want,`${mode} ${where}: caret at the tap`);assert.ok(Math.abs(a.scroll-t.scroll)<=28,`${mode} ${where}: view stays put (${t.scroll}->${a.scroll})`);
   assert.equal(await saved('Long note.md'),doc.slice(0,want)+'\n'+doc.slice(want),`${mode} ${where}: one newline at the tap, nothing else changed`);
   checks.push(`${mode}: tap ${where} after scrolling away from the caret, Enter lands at ${want} (ec ${t.ec})`);
  }
  // 2. Tap a line mid-note after scrolling: the newline lands there, spaces after the caret stay.
  await open('Long note',LONG);await p.evaluate(()=>{document.getElementById('main').scrollTop=1500;});await p.waitForTimeout(300);
  const at=await posAt(120,300);await tap(120,300);const t2=await caret();await enter(mode);const a2=await caret();await settle();
  assert.equal(t2.head,at);assert.ok(Math.abs(a2.scroll-t2.scroll)<=28,`${mode} mid: view stays put (${t2.scroll}->${a2.scroll})`);
  assert.equal(await saved('Long note.md'),LONG.slice(0,at)+'\n'+LONG.slice(at),`${mode} mid: one newline at ${at}`);checks.push(`${mode}: mid-note tap, Enter lands at ${at}`);
  // 3. Title: Enter once and twice adds that many empty lines at the top of the body, caret on line 1.
  for(const times of [1,2]){
   await open('Long note',LONG);await p.locator('#title').tap();await p.evaluate(()=>{const t=document.getElementById('title');t.setSelectionRange(t.value.length,t.value.length);});
   const s=(await caret()).scroll;
   if(mode==='keydown')for(let k=0;k<times;k++)await enter('keydown');
   else{await p.evaluate(()=>document.getElementById('title').dispatchEvent(new InputEvent('beforeinput',{inputType:'insertLineBreak',bubbles:true,cancelable:true})));await p.waitForTimeout(300);if(times>1)await enter('beforeinput');}
   const a3=await caret(),title=await p.locator('#title').inputValue();await settle();
   assert.equal(title,'Long note');assert.equal(a3.head,times-1,`${mode} title x${times}: caret on the new line`);assert.ok(Math.abs(a3.scroll-s)<=28,`${mode} title x${times}: no scroll`);
   assert.equal(await saved('Long note.md'),'\n'.repeat(times)+LONG,`${mode} title x${times}: ${times} empty line(s) on top`);checks.push(`${mode}: title Enter x${times} adds ${times} line(s) on top`);
  }
 }
 // 4. Enter right after a list marker keeps the marker and adds an item.
 await open('List note',LIST);const mk=await p.evaluate(()=>{const r=document.querySelector('#source .cm-lp-marker').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2];});
 await tap(mk[0],mk[1]);await p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));v.dispatch({selection:{anchor:2}});});const tm=await caret();assert.equal(tm.head,2);await enter('keydown');await settle();
 assert.equal(await saved('List note.md'),LIST.slice(0,tm.head)+'\n- '+LIST.slice(tm.head));checks.push('Enter after a list marker adds an item, the marker stays');
 console.log(JSON.stringify({ok:true,editContext:!process.env.QA_NO_EDIT_CONTEXT,checks},null,1));await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
