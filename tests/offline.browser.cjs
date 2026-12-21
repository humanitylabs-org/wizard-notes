// Offline reading (notes#117). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves wizard-ux
// web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// On a phone, a wide and a narrow desktop window, dark and light: open Notes online and read two notes, go offline
// and reopen: the notes list and those notes show from the saved copy with one quiet line, read-only (new, edit,
// rearrange, note actions and checkboxes are disabled, nothing is written), a wiki link between saved notes works and
// a note never opened here says so. Back online, the live copy replaces the saved one with no reopen and editing is
// back. A reload while online shows no offline line (every open tries Wizard first).
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8917/notes/',api=process.env.QA_API||'http://127.0.0.1:8817';
const shots=process.env.QA_SHOTS||'';
const h={'Content-Type':'application/json',Origin:api};
async function put(path,content){const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404){const w=await fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path,content})});assert.ok(w.ok,'create '+path);return;}const n=await r.json();
 const w=await fetch(api+'/api/note',{method:'PUT',headers:h,body:JSON.stringify({path,rev:n.rev,content})});assert.ok(w.ok,'write '+path);}
const read=async path=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(path))).json()).content;
(async()=>{
 await fetch(api+'/api/folder',{method:'POST',headers:h,body:JSON.stringify({path:'Offline'})});
 await put('Offline/Packing.md','# Packing\n\n- [ ] passport\n- [x] charger\n\nSee [[Ideas]].\n');
 await put('Offline/Ideas.md','Ideas for the weekend.\n');
 await put('Offline/Never opened.md','Not on this device.\n');
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const layouts={phone:{...devices['Pixel 5'],viewport:{width:412,height:860},hasTouch:true,isMobile:true,colorScheme:'dark'},
  wide:{viewport:{width:1440,height:900},colorScheme:'light'},narrow:{viewport:{width:900,height:800},colorScheme:'dark'}};
 const ok=m=>console.log('ok -',m);
 for(const [kind,opts] of Object.entries(layouts)){
  const c=await b.newContext(opts),p=await c.newPage(),errors=[],touch=kind==='phone';
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/crash|before initialization/i.test(m.text()))errors.push(m.text());});
  const shot=async name=>{if(!shots)return;if(opts.colorScheme==='light')await p.evaluate(()=>document.documentElement.removeAttribute('data-color-scheme'));await p.waitForTimeout(400);await p.screenshot({path:`${shots}/${kind}-${name}.png`});};
  const tap=async loc=>touch?loc.tap():loc.click();
  const listShown=()=>p.evaluate(()=>{const t=document.querySelector('#tree'),r=t.getBoundingClientRect();if(!r.width||r.right<=0||r.left>=innerWidth)return false;const at=document.elementFromPoint(Math.max(r.left,0)+Math.min(r.width,200)/2,r.top+5);return !!at&&document.querySelector('#sidebar').contains(at);});
  const drawer=async()=>{if(!await listShown()){await tap(p.locator('#back'));await p.waitForTimeout(400);}};
  const row=name=>p.locator(`#tree button[aria-label="Open ${name}"]`).first();
  const openRow=async name=>{await drawer();if(!await row(name).isVisible())await tap(row('Offline'));await tap(row(name));await p.waitForFunction(n=>document.querySelector('#title')?.value===n,name);await p.waitForTimeout(300);};
  // The lines a person can see: shown, on screen and not under the drawer.
  const line=()=>p.evaluate(()=>[...document.querySelectorAll('.offline-line')].filter(l=>{if(l.hidden||!l.checkVisibility({visibilityProperty:true}))return false;const r=l.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return false;const at=document.elementFromPoint(r.left+Math.min(20,r.width/2),r.top+r.height/2);return !!at&&l.contains(at);}).map(l=>l.textContent));
  await p.goto(base);await p.waitForSelector('#tree button');
  await openRow('Ideas');await openRow('Packing');
  assert.equal(await p.locator('#source .cm-content').isVisible(),true,'online, a note opens in Live Preview');
  assert.deepEqual(await line(),[],'online: no offline line');
  await p.waitForFunction(()=>navigator.serviceWorker?.controller,null,{timeout:15000});
  await p.waitForTimeout(500);
  ok(kind+': online, notes open live and the worker is ready');

  // The quick-open cache keeps a day; the saved copy is what is left after that, so reopen from it alone.
  await p.evaluate(()=>localStorage.removeItem('notes.open.v1'));
  const savedAt=()=>p.evaluate(()=>new Promise((ok,no)=>{const r=indexedDB.open('wizard-notes-offline-v1',1);r.onerror=()=>no(r.error);r.onsuccess=()=>{const q=r.result.transaction('meta').objectStore('meta').get('saved-copy');q.onsuccess=()=>{r.result.close();ok(Object.fromEntries((q.result?.notes||[]).map(n=>[n.path,n.at])));};};}));
  const before=await savedAt();assert.ok(before['Offline/Packing.md']&&before['Offline/Ideas.md'],'both opened notes are in the saved copy');
  await c.setOffline(true);
  await p.reload();await p.waitForSelector('#tree button',{timeout:10000});
  await drawer();
  const lines=await line();assert.equal(lines.length,1,'one offline line: '+JSON.stringify(lines));
  assert.match(lines[0],/^Saved copy from .+\. Changes wait for the connection\.$/);
  for(const id of ['add','add-folder','rearrange'])assert.equal(await p.locator('#'+id).isDisabled(),true,id+' is disabled offline');
  await shot('offline-list');
  ok(kind+': offline reopen shows the saved notes list with the line: '+lines[0]);

  if(!await row('Packing').isVisible())await tap(row('Offline'));
  await tap(row('Packing'));await p.waitForFunction(()=>document.querySelector('#title')?.value==='Packing');
  assert.equal(await p.locator('#read').isVisible(),true,'the saved note shows in Read view');
  assert.match(await p.locator('#read').innerText(),/passport/);
  assert.equal(await p.locator('#source').isVisible(),false,'no editor offline');
  assert.equal(await p.locator('#mode').isDisabled(),true,'Edit is disabled');
  assert.equal(await p.locator('#title').evaluate(t=>t.readOnly),true,'title is read-only');
  assert.equal(await p.locator('#read .task input').first().isDisabled(),true,'checkboxes are disabled');
  assert.equal((await line()).length,1,'the line shows over the note');
  await shot('offline-note');
  await tap(p.locator('#note-menu'));await p.waitForSelector('#sheet[open]');
  const items=await p.locator('#sheet-body button').allInnerTexts();
  assert.deepEqual(items,['Share','Search'],'note actions offline: '+items);
  assert.match(await p.locator('#sheet-body .offline-note').innerText(),/Changes wait for the connection/);
  await tap(p.locator('#close-sheet'));
  ok(kind+': a saved note opens read-only (no editor, Edit/checkboxes/rename/delete off)');

  await tap(p.locator('#read button.wiki',{hasText:'Ideas'}));
  await p.waitForFunction(()=>document.querySelector('#title')?.value==='Ideas',null,{timeout:5000}).catch(async e=>{console.log('notice:',await p.locator('#notice').innerText(),'title:',await p.locator('#title').inputValue());throw e;});
  assert.match(await p.locator('#read').innerText(),/weekend/);
  ok(kind+': a wiki link to another saved note opens it offline');
  assert.deepEqual(await savedAt(),before,'opening saved notes offline keeps the time they were fetched');

  await drawer();if(!await row('Never opened').isVisible())await tap(row('Offline'));
  await tap(row('Never opened'));
  await p.waitForFunction(()=>/isn.t saved on this device yet/.test(document.querySelector('#notice')?.textContent||''));
  assert.notEqual(await p.locator('#title').inputValue(),'Never opened');
  ok(kind+': a note never opened here says it is not saved on this device');

  // A change made elsewhere while this device was offline comes in when it is back, without a reopen.
  await put('Offline/Ideas.md','Ideas for the weekend, changed while offline.\n');
  const Before=await read('Offline/Ideas.md');
  await drawer();await tap(row('Ideas'));await p.waitForFunction(()=>document.querySelector('#title')?.value==='Ideas');
  await c.setOffline(false);
  await p.waitForFunction(()=>![...document.querySelectorAll('.offline-line')].some(l=>!l.hidden),null,{timeout:20000});
  await p.waitForSelector('#source .cm-content',{state:'visible',timeout:5000});
  await p.waitForFunction(()=>/changed while offline/.test(document.querySelector('#source .cm-content')?.textContent||''),null,{timeout:20000});
  assert.equal(await p.locator('#mode').isDisabled(),false);assert.equal(await p.locator('#add').isDisabled(),false);
  assert.equal(await p.locator('#title').evaluate(t=>t.readOnly),false);
  assert.equal(await read('Offline/Ideas.md'),Before,'nothing was written while offline');
  ok(kind+': back online, the live copy replaces the saved one and editing is back, with no reopen');

  await p.reload();await p.waitForSelector('#tree button');await p.waitForTimeout(800);
  assert.deepEqual(await line(),[],'an online reload has no offline line');
  ok(kind+': an online reopen tries Wizard first and shows no saved-copy line');
  assert.deepEqual(errors,[],'no page errors');
  await c.close();
 }
 await put('Offline/Ideas.md','Ideas for the weekend.\n');
 await b.close();console.log('PASS offline.browser');
})().catch(e=>{console.error(e);process.exit(1);});
