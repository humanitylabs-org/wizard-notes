// Drafts and toasts (notes#120). QA only: run against a scratch vault, never a real one.
// QA_BASE: Notes behind a proxy that serves wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin.
// On a phone, a wide and a narrow desktop window: typing in a long note shows no toast, a reload mid-edit brings the
// draft back (also with localStorage refused), a refused device says so in one quiet line once, and a toast is at most
// two lines, just above the formatting bar and off the line being written.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE,api=process.env.QA_API,shots=process.env.QA_SHOTS||'';
const h={'Content-Type':'application/json',Origin:api};
const LONG='A paragraph with ordinary words in it.\n\n'.repeat(1600);
const layouts={phone:{...devices['Pixel 5'],viewport:{width:412,height:860}},wide:{viewport:{width:1440,height:900}},narrow:{viewport:{width:900,height:800}}};
const refuseLocal=()=>{Storage.prototype.setItem=()=>{throw new DOMException('refused','QuotaExceededError');};};
const refuseAll=()=>{Storage.prototype.setItem=()=>{throw new DOMException('refused','QuotaExceededError');};Object.defineProperty(window,'indexedDB',{value:undefined});};
(async()=>{
 const name='Drafts long';await (await fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path:name+'.md',content:LONG})})).text();
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 for(const [kind,opts] of Object.entries(layouts))for(const [mode,init] of [['normal'],['no localStorage',refuseLocal],['no storage',refuseAll]]){
  const c=await b.newContext({...opts,serviceWorkers:'block'}),p=await c.newPage(),errors=[],touch=kind==='phone',id=kind+', '+mode;p.on('pageerror',e=>errors.push(e.message));
  if(init)await c.addInitScript(init);
  // Saves never reach Notes here, so every keystroke stays an unsaved draft.
  await c.route('**/api/note*',r=>r.request().method()==='PUT'?r.fulfill({status:503,body:''}):r.continue());
  const tap=l=>touch?l.tap():l.click(),shot=async n=>{if(shots)await p.screenshot({path:`${shots}/${kind}-${n}.png`});};
  const toasts=()=>p.evaluate(()=>window.said),watch=()=>p.evaluate(()=>{window.said=[];new MutationObserver(()=>{const t=document.querySelector('#notice').textContent;if(t)window.said.push(t);}).observe(document.querySelector('#notice'),{childList:true,subtree:true,characterData:true});});
  await p.goto(base);await tap(p.locator(`#tree button[aria-label="Open ${name}"]`));await p.waitForFunction(n=>document.querySelector('#title').value===n,name);
  await watch();await tap(p.locator('#source .cm-line').first());await p.keyboard.press('Home');await p.keyboard.type('Unsaved words. ',{delay:30});
  await p.waitForTimeout(300);
  assert.deepEqual(await toasts(),[],id+': no toast while typing');
  const line=()=>p.evaluate(()=>{const k=document.querySelector('#kept'),r=k.getBoundingClientRect();return k.checkVisibility()&&document.elementFromPoint(r.left+4,r.top+8)===k?k.textContent:'';});
  assert.equal(await line(),{normal:'','no localStorage':'Drafts kept on this device','no storage':'Not kept offline'}[mode],id+': the quiet line');
  if(mode==='no storage')await shot('not-kept');
  if(mode==='normal'){
   // Carets down the window: the toast never lands on the line being written.
   const bar=await p.locator('#formatting').boundingBox();
   for(const up of [14,40,90]){
    await p.mouse.move(bar.x+bar.width/2,300);const x=bar.x+60,y=bar.y-up;touch?await p.touchscreen.tap(x,y):await p.mouse.click(x,y);await p.waitForTimeout(150);
    await p.locator('#span-select').evaluate(e=>e.click());await p.waitForTimeout(150);
    const m=await p.evaluate(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),n=q('#notice'),bar=q('#formatting'),s=getComputedStyle(document.querySelector('#notice')),sel=getSelection().getRangeAt(0),l=(sel.startContainer.nodeType===3?sel.startContainer.parentElement:sel.startContainer).closest('.cm-line').getBoundingClientRect();
     return {text:document.querySelector('#notice').textContent,lines:Math.round((n.height-parseFloat(s.paddingTop)*2)/parseFloat(s.lineHeight)),gap:bar.top-n.bottom,left:n.left,right:innerWidth-n.right,off:Math.abs(n.left+n.width/2-bar.left-bar.width/2),clear:n.top-l.bottom,over:n.bottom>l.top};});
    assert.ok(/Start marked/.test(m.text)&&m.lines<=2&&m.gap>=4&&m.gap<=12&&m.left>=0&&m.right>=0&&m.off<2,`${id}: small toast just above the bar ${JSON.stringify(m)}`);
    assert.ok(!m.over||m.clear>=0,`${id}: the toast is off the caret line ${JSON.stringify(m)}`);
    if(up===40)await shot('toast');await p.keyboard.press('Escape');await p.evaluate(()=>document.querySelector('#notice').replaceChildren());await p.locator('#span-select').evaluate(e=>{if(e.getAttribute('aria-pressed')==='true')e.click();});await p.evaluate(()=>document.querySelector('#notice').replaceChildren());
   }}
  await p.reload();
  if(mode!=='no storage'){await p.waitForFunction(()=>/^Unsaved words\. /.test(document.querySelector('#source .cm-line')?.textContent||''),null,{timeout:10000});await p.waitForTimeout(200);if(mode==='normal')await shot('recovered');}
  assert.deepEqual(errors,[]);console.log('ok -',id);await c.close();
 }
 // A database that answers late: the draft still comes back, and words typed in another note meanwhile don't erase it.
 {const other='Drafts other';await (await fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path:other+'.md',content:'Other.\n'})})).text();
  const c=await b.newContext({...layouts.wide,serviceWorkers:'block'}),p=await c.newPage(),row=n=>p.locator(`#tree button[aria-label="Open ${n}"]`),first=()=>p.locator('#source .cm-line').first().textContent();
  await c.route('**/api/note*',r=>r.request().method()==='PUT'?r.fulfill({status:503,body:''}):r.continue());
  await p.goto(base);await row(name).click();await p.waitForFunction(n=>document.querySelector('#title').value===n,name);await p.locator('#source .cm-line').first().click();await p.keyboard.press('Home');await p.keyboard.type('Late words. ',{delay:30});await p.waitForTimeout(300);
  await c.addInitScript(()=>{const open=IDBFactory.prototype.open;IDBFactory.prototype.open=function(...a){const real=open.apply(this,a),late={};for(const k of ['onupgradeneeded','onsuccess','onerror','onblocked'])Object.defineProperty(late,k,{set(f){real[k]=k==='onsuccess'?e=>setTimeout(()=>f(e),4000):f;}});return Object.defineProperty(late,'result',{get:()=>real.result});};});
  await p.reload();await row(other).click();await p.waitForFunction(n=>document.querySelector('#title').value===n,other);await p.locator('#source .cm-line').first().click();await p.keyboard.press('Home');await p.keyboard.type('Meanwhile. ',{delay:30});
  await p.waitForFunction(()=>/Recovered unsaved draft/.test(document.querySelector('#notice').textContent),null,{timeout:10000});
  assert.equal(await p.locator('#title').inputValue(),other,'the note being written stays open');
  await p.locator('#back').click();await row(name).click();await p.waitForFunction(n=>document.querySelector('#title').value===n,name);assert.match(await first(),/^Late words\. /);
  await p.waitForTimeout(500);await p.reload();await p.waitForFunction(()=>/Recovered unsaved draft/.test(document.querySelector('#notice').textContent),null,{timeout:15000});
  for(const [n,want] of [[name,/^Late words\. /],[other,/^Meanwhile\. /]]){if(!await row(n).isVisible())await p.locator('#back').click();await row(n).click();await p.waitForFunction(n=>document.querySelector('#title').value===n,n);assert.match(await first(),want);}
  console.log('ok - a slow database loses nothing');await c.close();}
 await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
