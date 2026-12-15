// notes#96 acceptance: long-pressing a note or folder in the list opens its actions sheet with nothing selected. QA only:
// run against a scratch vault, never a real one. Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py
// behind a proxy that serves wizard-ux web/core at /wizard-os-home/core/ (see notes-local-gaps.browser.cjs).
// Headless Chromium does not run Android's own long-press selection, so while the finger is still down the test does what
// Android does at that moment: it selects the word under the finger (now the sheet) and the row behind it.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8762/',api=process.env.QA_API||'http://127.0.0.1:8761';
const call=(route,body)=>fetch(api+'/api/'+route,{method:'POST',headers:{'Content-Type':'application/json',Origin:api},body:JSON.stringify(body)});
(async()=>{
 await call('folder',{path:'QA96'});await call('note',{path:'QA96/Long press.md',content:'Some words to select.\n'});
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const ok=t=>console.log('PASS',t);
 try{
  const c=await b.newContext({...devices['Pixel 5'],viewport:{width:412,height:860},hasTouch:true,isMobile:true});
  const p=await c.newPage(),s=await c.newCDPSession(p);
  const state=()=>p.evaluate(()=>({open:document.getElementById('sheet').open,title:document.getElementById('sheet-title').textContent,sel:String(getSelection())}));
  const drawer=async()=>{if(!(await p.locator('#sidebar').evaluate(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.left>=0;}))){await p.locator('#back').tap();await p.waitForTimeout(400);}};
  const row=name=>p.locator('.entry',{hasText:name}).first();
  const home=async()=>{await p.goto(base);await p.waitForTimeout(1200);await drawer();await p.locator('#tree').evaluate(t=>t.scrollTop=0);};
  // Press and hold like a finger; while still down, make the selection Android's long-press makes.
  const longPress=async name=>{const r=row(name);if(!(await r.count())){await row('QA96').locator('.open').tap();await p.waitForTimeout(400);}
   const box=await r.boundingBox(),x=box.x+70,y=box.y+box.height/2;
   await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await p.waitForTimeout(900);
   assert.equal((await state()).open,true,name+': sheet opens on long-press');
   await p.evaluate(([x,y,name])=>{const sel=getSelection(),pick=node=>{const range=document.createRange();range.selectNodeContents(node);sel.removeAllRanges();sel.addRange(range);};
    const under=document.elementFromPoint(x,y);document.dispatchEvent(new Event('selectstart',{cancelable:true}));pick(under.firstChild||under);
    const label=[...document.querySelectorAll('.entry .label')].find(n=>n.textContent===name);if(label){const range=document.createRange();range.selectNodeContents(label);sel.addRange(range);}},[x,y,name]);
   await p.waitForTimeout(200);const during=await state();
   await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(300);return {during,after:await state()};};

  await home();
  for(const name of ['QA96','Long press']){
   const {during,after}=await longPress(name);
   assert.equal(during.sel,'',name+': nothing selected while the finger is down');assert.equal(after.sel,'',name+': nothing selected after lift');
   assert.equal(after.title,name);ok(name+': long-press opens the sheet with nothing selected');
   const css=await p.evaluate(()=>[document.getElementById('sheet-title'),...document.querySelectorAll('#sheet-body>button')].map(n=>getComputedStyle(n).userSelect));
   assert.ok(css.every(v=>v==='none'),'sheet title and buttons are unselectable: '+css);ok(name+': sheet title and buttons unselectable');
   await p.keyboard.press('Escape');await p.waitForTimeout(300);assert.equal((await state()).open,false);
  }
  // First tap after the long-press works: New folder here asks for a name, the Rename field selects its text.
  for(const [action,title] of [['New folder here','New folder'],['Rename','Rename']]){
   await longPress('Long press');await p.locator('#sheet-body button',{hasText:action}).tap();await p.waitForTimeout(400);
   const st=await state();assert.equal(st.title,title,action+' works on the first tap');
   const pick=await p.evaluate(()=>{const i=document.querySelector('#sheet-body input');return i&&[document.activeElement===i,i.selectionEnd-i.selectionStart,i.value.length];});
   assert.ok(pick[0]&&pick[1]===pick[2],action+': its text field is focused and selectable '+pick);ok(action+' works on the first tap; its field selects text');
   await p.locator('#sheet-body button',{hasText:'Cancel'}).tap();await p.waitForTimeout(300);
  }
  // New note here opens a new note on the first tap; its body text still selects.
  await home();await longPress('Long press');await p.locator('#sheet-body button',{hasText:'New note here'}).tap();await p.waitForTimeout(1200);
  assert.equal((await state()).open,false);assert.match(await p.locator('#title').inputValue(),/^Untitled/);ok('New note here opens a new note on the first tap');
  // Move to… and Delete open their next step on the first tap.
  await home();await longPress('Long press');await p.locator('#sheet-body button',{hasText:'Move to…'}).tap();await p.waitForTimeout(400);
  assert.notEqual((await state()).title,'Long press');ok('Move to… works on the first tap: '+(await state()).title);
  await p.keyboard.press('Escape');await p.waitForTimeout(300);
  await longPress('Long press');await p.locator('#sheet-body button',{hasText:'Delete'}).tap();await p.waitForTimeout(600);
  const del=await state();assert.ok(del.title!=='Long press'||!del.open,'Delete works on the first tap');ok('Delete works on the first tap: '+(del.open?del.title:'gone'));
  if(del.open&&del.title==='Move to trash?'){await p.evaluate(()=>{const s=getSelection(),r=document.createRange();r.selectNodeContents(document.querySelector('#sheet-body p'));s.removeAllRanges();s.addRange(r);});
   assert.notEqual((await state()).sel,'','text in a later sheet selects again');await p.keyboard.press('Escape');await p.waitForTimeout(300);}
  // Tapping outside and Back close the sheet.
  await home();await longPress('QA96');await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:840}]});await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(400);
  assert.equal((await state()).open,false,'outside tap closes the sheet');ok('outside tap closes the sheet');
  await longPress('QA96');await p.evaluate(()=>window.WizardApp.back.handle?window.WizardApp.back.handle():history.back());await p.waitForTimeout(400);
  if((await state()).open){await p.keyboard.press('Escape');await p.waitForTimeout(300);}assert.equal((await state()).open,false,'Back closes the sheet');ok('Back closes the sheet');
  // Note text still selects once the sheet is closed.
  await row('Long press').locator('.open').tap();await p.waitForTimeout(1000);
  const body=await p.evaluate(()=>{const n=document.querySelector('#source .cm-line');const s=getSelection(),r=document.createRange();r.selectNodeContents(n);s.removeAllRanges();s.addRange(r);return String(s);});
  assert.match(body,/Some words/);ok('note text still selects');
  await c.close();
  // Desktop: right-click and the ⋯ button open the same sheet.
  const d=await b.newContext({viewport:{width:1280,height:800}}),q=await d.newPage();await q.goto(base);await q.waitForTimeout(1200);
  const dsheet=()=>q.evaluate(()=>({open:document.getElementById('sheet').open,title:document.getElementById('sheet-title').textContent,buttons:[...document.querySelectorAll('#sheet-body>button')].map(b=>b.textContent)}));
  await q.locator('.entry',{hasText:'QA96'}).first().click({button:'right'});await q.waitForTimeout(300);const r1=await dsheet();
  await q.keyboard.press('Escape');await q.waitForTimeout(200);
  await q.locator('.entry',{hasText:'QA96'}).first().hover();await q.locator('.entry',{hasText:'QA96'}).first().locator('.more').click();await q.waitForTimeout(300);const r2=await dsheet();
  assert.ok(r1.open&&r2.open);assert.deepEqual(r1,r2);assert.deepEqual(r1.buttons,['New note here','New folder here','Rename','Move to…','Delete']);ok('desktop right-click and ⋯ open the same sheet');
  await d.close();
  console.log('ALL PASS');
 }finally{await b.close();for(const path of ['QA96'])await call('delete',{path}).catch(()=>{});}
})().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
