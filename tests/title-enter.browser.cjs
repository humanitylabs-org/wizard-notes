// Title Enter on an Android phone (notes#110, back again after #66). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves wizard-ux web/core
// at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host). Runs EditContext and DOM-fallback.
// The caret was last left mid-note, the note is scrolled, then: tap the end of the title and press return 1, 3 and 5
// times. Three ways the return key arrives: a keydown Enter, a beforeinput-only insertLineBreak/insertParagraph, and
// Android's "Next" action, which moves focus from the title to the body with no key event at all.
// Each must add exactly that many empty lines at the very top, keep the caret there, not scroll, and typed letters land
// on those top lines. Exits non-zero if any check failed.
const {chromium}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
// Records every failed check and goes on, so one run shows the whole picture; exits 1 at the end if any failed.
const fails=[];const assert={ok:(v,m)=>{if(!v){fails.push(m);console.log('FAIL '+m);}},equal:(a,b,m)=>{if(a!==b){fails.push(m);console.log('FAIL '+m+' got '+JSON.stringify(String(a).slice(0,60))+' want '+JSON.stringify(String(b).slice(0,60)));}},deepEqual:(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b)){fails.push(m);console.log('FAIL '+m+' '+JSON.stringify(a).slice(0,300));}}};
const base=process.env.QA_BASE||'http://127.0.0.1:18111/',api=process.env.QA_API||'http://127.0.0.1:18110';
const para=i=>`Paragraph ${i} begins here. This is an older sentence number ${i} that goes on for a while so that it wraps across several lines on a phone screen. It ends here.`;
const LONG=Array.from({length:25},(_,i)=>para(i+1)).join('\n\n')+'\n',NAME='Title enter';
const H={'Content-Type':'application/json',Origin:api};
async function put(path,content){const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404)return fetch(api+'/api/note',{method:'POST',headers:H,body:JSON.stringify({path,content})});const n=await r.json();
 return fetch(api+'/api/note',{method:'PUT',headers:H,body:JSON.stringify({path,rev:n.rev,content})});}
const saved=async path=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(path))).json()).content;
const UA='Mozilla/5.0 (Linux; Android 15; SM-S938B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
(async()=>{
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']}),checks=[];
 for(const ec of [true,false]){
  const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,userAgent:UA}),p=await c.newPage();
  if(!ec)await p.addInitScript(()=>{delete window.EditContext;});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/crash|before initialization/i.test(m.text()))errors.push(m.text());});
  const cdp=await c.newCDPSession(p);
  const st=()=>p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));
   return {head:v.state.selection.main.head,ec:!!v.contentDOM.editContext,scroll:document.getElementById('main').scrollTop,active:document.activeElement?.id||document.activeElement?.className||''};});
  const keyboard=async open=>{await p.setViewportSize({width:390,height:open?520:844});await p.waitForTimeout(300);};
  const tap=async(x,y)=>{await keyboard(false);await p.touchscreen.tap(x,y);await p.waitForTimeout(250);await keyboard(true);await p.waitForTimeout(300);};
  const swipe=async dy=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:dy>0?250:650}]});
   for(let i=1;i<=20;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:200,y:(dy>0?250:650)+i*dy/20}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(350);};
  const open=async()=>{await put(NAME+'.md',LONG);await p.goto(base);await p.waitForTimeout(400);await p.evaluate(()=>localStorage.clear());await p.goto(base);await p.waitForTimeout(700);
   await p.locator('button',{hasText:NAME}).first().click();await p.waitForSelector('#source .cm-content');await p.waitForTimeout(600);};
  // Leave the caret mid-note (an edit in paragraph ~10), close the keyboard, scroll around, swipe back to the top.
  const editMid=async()=>{await p.evaluate(()=>{document.getElementById('main').scrollTop=1500;});await p.waitForTimeout(300);
   await tap(150,400);await p.keyboard.type('Z');await p.waitForTimeout(400);const mid=(await st()).head;
   await p.evaluate(()=>document.activeElement?.blur?.());await keyboard(false);await p.waitForTimeout(1800);
   for(let k=0;k<3;k++)await swipe(-300);for(let k=0;k<12&&await p.evaluate(()=>document.getElementById('main').scrollTop)>0;k++)await swipe(500);
   await p.waitForTimeout(300);return LONG.slice(0,mid-1)+'Z'+LONG.slice(mid-1);};
  const bodyEnter=async how=>{if(how==='beforeinput')await p.evaluate(()=>document.activeElement.dispatchEvent(new InputEvent('beforeinput',{inputType:'insertParagraph',bubbles:true,cancelable:true})));
   else await p.keyboard.press('Enter');await p.waitForTimeout(300);};
  for(const how of ['keydown','beforeinput','next'])for(const times of [1,3,5]){
   await open();const doc=await editMid();assert.equal(await saved(NAME+'.md'),doc,'mid-note edit saved');
   await tap(300,(await p.locator('#title').boundingBox()).y+20);
   await p.evaluate(()=>{const t=document.getElementById('title');t.setSelectionRange(t.value.length,t.value.length);});
   const s=await st();assert.equal(s.active,'title',`${how}: title has focus`);
   // The first return press arrives at the title.
   if(how==='keydown')await p.keyboard.press('Enter');
   else if(how==='beforeinput')await p.evaluate(()=>document.getElementById('title').dispatchEvent(new InputEvent('beforeinput',{inputType:'insertLineBreak',bubbles:true,cancelable:true})));
   else await p.evaluate(()=>document.querySelector('#source .cm-content').focus());
   await p.waitForTimeout(300);
   const first=await st();
   // Later presses arrive in the body, after the title -> editor focus handoff.
   for(let k=1;k<times;k++)await bodyEnter(how==='beforeinput'?'beforeinput':'keydown');
   const a=await st(),title=await p.locator('#title').inputValue();
   const L=`${ec?'EditContext':'DOM'} ${how} x${times}`;
   assert.ok(first.active.includes('cm-content'),`${L}: the body has focus after the first press (${first.active})`);
   assert.equal(a.ec,ec,`${L}: EditContext mode`);
   assert.equal(title,NAME,`${L}: title unchanged`);
   assert.equal(a.head,times-1,`${L}: caret on the new top lines (${a.head})`);
   assert.ok(Math.abs(a.scroll-s.scroll)<=28,`${L}: view stays put (${s.scroll}->${a.scroll})`);
   await p.keyboard.type('42');await p.waitForTimeout(300);const t=await st();
   assert.ok(Math.abs(t.scroll-s.scroll)<=28,`${L}: typing keeps the view (${s.scroll}->${t.scroll})`);
   await p.evaluate(()=>document.activeElement?.blur?.());await p.waitForTimeout(2500);
   assert.equal(await saved(NAME+'.md'),'\n'.repeat(times-1)+'42\n'+doc,`${L}: ${times} line(s) on top, typed text on them, nothing else changed`);
   checks.push(`${L}: ${times} empty line(s) on top, caret ${a.head}, scroll ${s.scroll}->${a.scroll}, letters on top`);
  }
  assert.deepEqual(errors,[],'no page errors');await c.close();
 }
 console.log(JSON.stringify({ok:!fails.length,fails:fails.length,checks},null,1));await b.close();if(fails.length)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1);});
