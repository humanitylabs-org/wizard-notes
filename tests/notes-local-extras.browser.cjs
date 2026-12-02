// notes-local extras acceptance (notes#73, switch notes-local-extras). QA only: run against a scratch vault, never a
// real one. Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// The Agent Service is stubbed in the page (two agents, GET only; any other method is recorded and fails the run).
// Checks the four asks on a 390x844 touch phone (default skin) and a desktop with a mouse (Signal skin), then that
// switch off changes nothing. Leaves the switch as it found it. Exits non-zero on the first failed check.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8875/',api=process.env.QA_API||'http://127.0.0.1:8876';
const H={'Content-Type':'application/json',Origin:api};
const call=(route,body,method='POST')=>fetch(api+'/api/'+route,{method,headers:{...H,'X-Wizard-Switch':'1'},body:JSON.stringify(body)});
const read=async path=>{const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));return r.ok?r.json():null;};
async function put(path,content){const n=await read(path);return n?call('note',{path,rev:n.rev,content},'PUT'):call('note',{path,content});}
async function drop(path){if(await read(path))await call('delete',{path});}
const setSwitch=on=>call('switches',{id:'notes-local-extras',on});
const BOOKS={scout:{label:'Scout',privacy:'standard',files:{'index.md':'---\ntitle: Scout map\ntags: research\n---\n# Scout map\n\nStart at [[ideas/rivers]] or [[quotes]].\n','ideas/rivers.md':'# Rivers\n\nRivers carve valleys over time. Back to [[index]].\n','quotes.md':'The map is not the territory.\n'}},
 ledger:{label:'Ledger',privacy:'private',files:{'README.md':'# Ledger notes\n\nBudget review on the first Monday.\n','bills/power.md':'# Power bill\n\nPaid in November.\n'}}};
const writes=[],asked=[];
async function stub(context){await context.route(/\/wizard\/v1\/agent-notes/,route=>{const req=route.request(),u=new URL(req.url()),parts=u.pathname.split('/').slice(4).filter(Boolean);asked.push(u.pathname);
 const json=(status,v)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(v)});
 if(req.method()!=='GET'){writes.push(req.method()+' '+u.pathname);return json(405,{error:'read_only'});}
 if(!parts.length)return json(200,{sources:Object.entries(BOOKS).map(([id,b])=>({id,label:b.label,privacy:b.privacy}))});
 const b=BOOKS[parts[0]];if(!b)return json(404,{error:'agent_not_found'});const source={id:parts[0],label:b.label};
 if(parts.length===1)return json(200,{source,entries:Object.keys(b.files).sort(),truncated:false});
 if(parts[1]==='read'){const p=u.searchParams.get('path');return b.files[p]===undefined?json(404,{error:'not_found'}):json(200,{source,path:p,text:b.files[p]});}
 const q=(u.searchParams.get('q')||'').toLowerCase();
 return json(200,{source,notes:Object.entries(b.files).filter(([p,t])=>(p+t).toLowerCase().includes(q)).map(([path,t])=>({path,title:path.split('/').pop().replace(/\.md$/,''),snippet:t.slice(0,160)})),truncated:false});});}
(async()=>{
 const was=(await (await fetch(api+'/api/switches')).json()).switches.find(s=>s.id==='notes-local-extras').on;
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const checks=[];const ok=t=>{checks.push(t);console.log('PASS',t);};
 try{
 await setSwitch(true);
 for(const kind of ['phone','desktop']){
  const touch=kind==='phone';
  // A time zone far from UTC, so a UTC date would differ from the device's date for half of every day.
  const c=await b.newContext({...(touch?{...devices['Pixel 5'],viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:800}}),timezoneId:touch?'Pacific/Kiritimati':'America/Los_Angeles'});
  await stub(c);const p=await c.newPage();
  const tap=async loc=>{await loc.first().waitFor();if(touch)await loc.first().tap();else await loc.first().click();};
  const btn=(text,scope='')=>p.locator(scope+' button',{hasText:new RegExp('^'+text.replace(/[()]/g,'\\$&')+'$')});
  const home=async()=>{await p.goto(base);await p.waitForTimeout(300);await p.evaluate(()=>localStorage.clear());await p.goto(base);await p.waitForTimeout(1000);if(!touch)await p.evaluate(()=>document.documentElement.dataset.skin='signal');};
  const row=name=>p.locator('#tree .entry .open',{has:p.locator('.label',{hasText:new RegExp('^'+name+'$')})});
  const openMine=async name=>{await drawer();await tap(row(name));await p.waitForTimeout(700);};
  const drawer=async()=>{if(!(await p.locator('#sidebar').evaluate(s=>{const r=s.getBoundingClientRect();return r.width>0&&r.left>=0;}))){await tap(p.locator('#back'));await p.waitForTimeout(400);}};
  const editorText=()=>p.evaluate(()=>document.querySelector('#source .cm-content').innerText.replace(/\n$/,''));
  const caretAfter=async text=>{await tap(p.locator('#source .cm-line',{hasText:text}));await p.keyboard.press('End');};

  // 1. Agent notebooks
  await home();
  await tap(p.locator('.source-pick'));
  assert.deepEqual(await p.locator('#sheet-body .source-choice span').allInnerTexts(),['My notes','Scout','Ledger']);
  await tap(p.locator('#sheet-body .source-choice',{hasText:'Scout'}));await p.waitForTimeout(800);
  assert.equal(await p.locator('.agent-title').innerText(),'Scout map');
  assert.match(await p.locator('.agent-banner').innerText(),/^Read only: this is Scout’s notebook/);
  assert.equal(await p.locator('#formatting').isHidden(),true);
  assert.equal(await p.locator('#agent-page [contenteditable=true],#agent-page textarea,#agent-page input:not([disabled])').count(),0);
  assert.equal(await p.locator('#note').isHidden(),true);
  await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n73-'+kind+'-agent.png'});
  await tap(p.locator('#agent-read .wiki',{hasText:'ideas/rivers'}));await p.waitForTimeout(700);
  assert.equal(await p.locator('.agent-title').innerText(),'Rivers');
  ok(kind+': Scout notebook opens read-only at its map, links stay inside it');
  await tap(btn('Search these notes','#agent-page'));
  assert.equal(await p.locator('#query').getAttribute('placeholder'),'Search these notes');
  await p.locator('#query').fill('valleys');await p.waitForTimeout(900);
  assert.deepEqual(await p.locator('#results>button strong').allInnerTexts(),['rivers']);
  await tap(p.locator('#results>button'));await p.waitForTimeout(700);
  assert.equal(await p.locator('.agent-title').innerText(),'Rivers');
  ok(kind+': Search these notes finds the page in this notebook only');
  await drop('From Scout/rivers.md');
  await tap(btn('Copy to my notes','#agent-page'));await p.waitForTimeout(1000);
  assert.equal((await read('From Scout/rivers.md'))?.content,BOOKS.scout.files['ideas/rivers.md']);
  await tap(btn('Copy to my notes','#agent-page'));await p.waitForTimeout(1000);
  assert.equal((await read('From Scout/rivers 2.md'))?.content,BOOKS.scout.files['ideas/rivers.md']);
  assert.equal((await read('From Scout/rivers.md'))?.content,BOOKS.scout.files['ideas/rivers.md']);
  await drop('From Scout/rivers 2.md');
  ok(kind+': Copy to my notes makes a new note, never over an existing one');
  await drawer();await tap(p.locator('.source-pick'));await tap(p.locator('#sheet-body .source-choice',{hasText:'Ledger'}));await p.waitForTimeout(800);
  assert.equal(await p.locator('.agent-title').innerText(),'Ledger notes');
  await tap(btn('Back to My notes','#agent-page'));await p.waitForTimeout(800);
  assert.equal(await p.locator('.source-pick .label').innerText(),'My notes');
  assert.equal(await p.locator('#agent-page').isHidden(),true);
  assert.ok(await row('From Scout').count());
  assert.deepEqual(writes,[]);
  ok(kind+': second agent opens; Back to My notes shows the vault; nothing was written to an agent');

  // 2. Merge and resolve sheet
  const M='QA73 Merge '+kind+'.md',start='alpha\nbravo\ncharlie\ndelta\necho';
  await put(M,start);await home();await openMine('QA73 Merge '+kind);
  await caretAfter('alpha');await put(M,'alpha\nbravo\ncharlie\ndelta\necho elsewhere');await p.keyboard.type(' mine');await p.waitForTimeout(2200);
  assert.equal((await read(M)).content,'alpha mine\nbravo\ncharlie\ndelta\necho elsewhere');
  assert.equal(await p.locator('#sheet').evaluate(d=>d.open),false);
  ok(kind+': edits to different lines merge and save without a question');
  const clash=async()=>{const now=(await read(M)).content;await caretAfter('bravo');await put(M,now.replace('bravo','bravo theirs'));await p.keyboard.type(' mine');await p.waitForTimeout(2200);
   assert.equal(await p.locator('#save').innerText(),'Resolve');};
  await clash();
  await tap(p.locator('#save'));await p.waitForTimeout(600);
  assert.deepEqual(await p.locator('#sheet-body>button').allInnerTexts(),['Keep my version','Replace saved version with mine','Save my draft as a new note','Cancel']);
  await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n73-'+kind+'-merge.png'});
  await tap(btn('Cancel','#sheet-body'));await p.waitForTimeout(300);
  assert.equal(await p.locator('#sheet').evaluate(d=>d.open),false);
  assert.equal(await p.locator('#save').innerText(),'Resolve');assert.match(await editorText(),/bravo mine/);
  ok(kind+': Cancel keeps the draft and the Resolve state');
  await put(M,'alpha mine\nbravo theirs\ncharlie\ndelta\necho elsewhere more');
  await tap(p.locator('#save'));await p.waitForTimeout(600);await tap(btn('Keep my version','#sheet-body'));await p.waitForTimeout(1500);
  assert.equal((await read(M)).content,'alpha mine\nbravo mine\ncharlie\ndelta\necho elsewhere more');
  assert.equal(await editorText(),'alpha mine\nbravo mine\ncharlie\ndelta\necho elsewhere more');
  assert.equal(await p.locator('#save').isHidden(),true);
  ok(kind+': Keep my version keeps my lines and the other change');
  await clash();await tap(p.locator('#save'));await p.waitForTimeout(600);
  const draft=await editorText();await tap(btn('Replace saved version with mine','#sheet-body'));await p.waitForTimeout(1500);
  assert.equal((await read(M)).content,draft);
  ok(kind+': Replace saved version with mine saves exactly the draft');
  await clash();await tap(p.locator('#save'));await p.waitForTimeout(600);
  const draft2=await editorText(),theirs=(await read(M)).content;await tap(btn('Save my draft as a new note','#sheet-body'));await p.waitForTimeout(1500);
  const copy='QA73 Merge '+kind+' (copy).md';
  assert.equal((await read(copy))?.content,draft2);assert.equal((await read(M)).content,theirs);
  await drop(copy);
  ok(kind+': Save my draft as a new note keeps the draft beside the unchanged note');
  await drawer();await tap(p.locator('#vault-menu'));await p.waitForTimeout(300);
  assert.equal(await p.locator('#sheet-body button',{hasText:/^Recovered text \(\d+\)$/}).count(),1);
  await tap(p.locator('#close-sheet'));
  ok(kind+': text set aside by a choice is kept under Recovered text');

  // 3. Open-note cache
  const C='QA73 Cache '+kind+'.md';await put(C,'first copy');await home();
  await openMine('QA73 Cache '+kind);assert.equal(await editorText(),'first copy');
  await openMine('QA73 Merge '+kind);await put(C,'second copy');
  await p.route(/\/api\/note\?path=QA73%20Cache/,async route=>{await new Promise(r=>setTimeout(r,1500));await route.continue();});
  await drawer();const t0=Date.now();await tap(row('QA73 Cache '+kind));await p.waitForFunction(()=>document.querySelector('#title').value==='QA73 Cache '+(innerWidth<760?'phone':'desktop'),null,{polling:20});
  const shown=await editorText(),ms=Date.now()-t0;
  // The saved copy is held back 1.5 s, so anything shown sooner came from this device.
  assert.equal(shown,'first copy');assert.ok(ms<1000,'cached copy showed after '+ms+' ms');console.log('  cached copy on screen after',ms,'ms');
  await p.waitForTimeout(2200);assert.equal(await editorText(),'second copy');
  await p.unroute(/\/api\/note\?path=QA73%20Cache/);
  ok(kind+': a reopened note shows the cached copy first, then the saved one');

  // 4. Insert current date
  const D='QA73 Date '+kind+'.md';await put(D,'before\nafter');await home();await openMine('QA73 Date '+kind);
  assert.equal(await p.locator('#formatting button:not([hidden])').first().getAttribute('aria-label'),'Insert current date');
  await caretAfter('before');await tap(p.locator('#formatting button[aria-label="Insert current date"]'));await p.waitForTimeout(1500);
  const today=await p.evaluate(()=>{const d=new Date();return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0');});
  assert.equal((await read(D)).content,'before\n# '+today+'\nafter');
  await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n73-'+kind+'-date.png'});
  ok(kind+': Insert current date is first in the bar and adds # '+today+' (device date) on its own line');
  await c.close();
 }
 // Switch off: nothing of this shows and the Agent Service is never asked.
 await setSwitch(false);asked.length=0;
 const c=await b.newContext({...devices['Pixel 5'],viewport:{width:390,height:844},hasTouch:true,isMobile:true});await stub(c);const p=await c.newPage();
 await p.goto(base);await p.waitForTimeout(1200);
 assert.equal(await p.locator('#source-bar').isHidden(),true);
 await p.locator('#tree .entry .open',{hasText:'QA73 Date phone'}).first().tap();await p.waitForTimeout(700);
 assert.equal(await p.locator('#formatting button:not([hidden])').first().getAttribute('aria-label'),'Bullet list','the bar starts with Bullet since notes#70');
 assert.equal(await p.locator('#formatting button[aria-label="Insert current date"]').isHidden(),true);
 await p.evaluate(()=>localStorage.clear());
 assert.deepEqual(asked,[]);
 await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n73-off.png'});
 ok('switch off: no notebook switcher, no date button, the Agent Service is never asked');
 await c.close();
 console.log('ALL '+checks.length+' CHECKS PASSED');
 }finally{await setSwitch(was);await b.close();}
})().catch(e=>{console.error('FAIL',e);process.exit(1);});
