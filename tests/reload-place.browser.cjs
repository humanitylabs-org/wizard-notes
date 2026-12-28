// A reload keeps where you are (notes#123). QA only: run against a scratch vault, never a real one.
// QA_BASE: Notes behind a proxy that serves wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin.
// QA_SHELL (optional): a page that shows Notes in an iframe, plain or sandboxed as the shell does; it is reloaded too.
// QA_PLAYWRIGHT, QA_CHROME and QA_SHOTS as in the other browser tests.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const shell=process.env.QA_SHELL||'',api=process.env.QA_API,shots=process.env.QA_SHOTS||'';
const h={'Content-Type':'application/json',Origin:api},post=(route,body)=>fetch(api+'/api/'+route,{method:'POST',headers:h,body:JSON.stringify(body)}).then(r=>r.text());
const LONG=Array.from({length:150},(_,i)=>`Line ${i+1} `+'with ordinary words that wrap on a phone. '.repeat(1+i%6)+(i%9?'':`\n\n| a | b |\n|---|---|\n| ${i} | x |`)).join('\n\n');
const layouts={phone:{...devices['Pixel 5'],viewport:{width:412,height:860}},desktop:{viewport:{width:1300,height:850}}};
(async()=>{
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 for(const [kind,opts] of Object.entries(layouts)){
  for(const path of ['Place','Place/Inner'])await post('folder',{path});
  for(const path of ['Place/Inner/Long.md','Place/Inner/Gone.md']){await post('delete',{path});await post('note',{path,content:LONG});} // fresh text on every run
  for(let i=0;i<40;i++)await post('note',{path:`Place/Row ${i}.md`,content:'Row.\n'});
  const c=await b.newContext({...opts,serviceWorkers:'block'}),p=await c.newPage(),errors=[],touch=kind==='phone';p.on('pageerror',e=>errors.push(e.message));
  let f;const load=async()=>{f=shell?await (await p.waitForSelector('iframe')).contentFrame():p;await f.waitForSelector('#tree button',{state:'attached'});};
  const tap=s=>{const l=f.locator(s).first();return touch?l.tap():l.click();},row=n=>`#tree button[aria-label="Open ${n}"]`,settle=()=>p.waitForTimeout(900);
  const ways=shell?{window:()=>p.evaluate(()=>{const f=document.querySelector('iframe');try{f.contentWindow.location.reload();}catch{f.src=f.src;}}),shell:()=>p.reload()}:{page:()=>p.reload()};
  const where=()=>f.evaluate(()=>{const q=s=>document.querySelector(s),r=e=>e.getBoundingClientRect(),read=q('#source').hidden,open=!q('#note').hidden,top=r(q('#main')).top,line=open&&[...document.querySelectorAll(read?'#read>*':'#source .cm-line')].find(e=>r(e).bottom>top+80);
   return {note:open?q('#title').value:null,read:open&&read,line:line?line.textContent.slice(0,12):null,y:line?Math.round(r(line).top):null,drawer:q('#app').classList.contains('drawer-open'),list:Math.round(q('#tree').scrollTop),open:[...document.querySelectorAll('#tree [aria-expanded=true]')].map(e=>e.getAttribute('aria-label'))};});
  const same=async what=>{for(const [way,go] of Object.entries(ways)){await settle();const was=await where();await f.evaluate(()=>{window.old=1;});await go();
    for(let i=0;;i++){await p.waitForTimeout(100);await load();if(!await f.evaluate(()=>window.old))break;assert.ok(i<100,'reloaded');}
    await p.waitForTimeout(3500);const now=await where();assert.ok(Math.abs((now.y||0)-(was.y||0))<=2,`${kind}, ${what}, ${way}: ${now.y} is not ${was.y}`);assert.deepEqual({...now,y:0},{...was,y:0},`${kind}, ${what}, ${way} reload`);}
   console.log('ok -',kind,what);};
  const scroll=y=>f.evaluate(async y=>{for(let i=1;i<=20;i++){document.querySelector('#main').scrollTop=y*i/20;await new Promise(r=>setTimeout(r,25));}},y);
  const isOpen=n=>f.waitForFunction(n=>document.querySelector('#title').value===n,n);
  await p.goto(shell||process.env.QA_BASE);await load();
  await tap(row('Place'));await f.evaluate(()=>{document.querySelector('#tree').scrollTop=250;});await same('an open folder');
  await f.evaluate(()=>{document.querySelector('#tree').scrollTop=0;});await tap(row('Inner'));await tap(row('Long'));await isOpen('Long');
  await scroll(9000);await settle();assert.ok(await f.evaluate(()=>document.querySelector('#main').scrollTop)>5000);if(shots)await p.screenshot({path:`${shots}/${kind}-before.png`});await same('a note, scrolled down');if(shots)await p.screenshot({path:`${shots}/${kind}-after.png`});
  await tap('#back');await same('the list beside or over the note');if(touch)await tap(row('Long'));else await tap('#back');
  // Offline is always Read view (notes#117): a reload there stays near the text, and the edit mode comes back with Wizard.
  if(!shell){const n=async()=>Number((await where()).line.match(/\d+/)?.[0]);await f.waitForTimeout(800);const was=await n();await c.route('**/api/**',r=>r.abort());await p.reload();await load();await p.waitForTimeout(5000);
   const off=await where();assert.ok(off.note==='Long'&&off.read,'offline, the note is in Read view');assert.ok(Math.abs(await n()-was)<=6,`${kind}, offline: line ${await n()} is not near ${was}`);await c.unroute('**/api/**');
   await f.waitForFunction(()=>!document.querySelector('#source').hidden,null,{timeout:25000});console.log('ok -',kind,'offline and back');
   // Notes restarting (a passing 502): the next reload still comes back to the note.
   await scroll(9000);await settle();await p.evaluate(()=>{localStorage.removeItem('notes.open.v1');});await c.route('**/api/note?*',r=>r.fulfill({status:502,body:''}));await p.reload();await load();await p.waitForTimeout(3500);await c.unroute('**/api/note?*');await p.reload();await load();await isOpen('Long');await p.waitForTimeout(3500);console.log('ok -',kind,'a passing 502');}
  await tap('#mode');await scroll(7000);await same('reading, scrolled down');await tap('#mode');
  // Mid-edit: saves never arrive, so the words exist only as a draft.
  await c.route('**/api/note*',r=>r.request().method()==='PUT'?r.fulfill({status:503,body:''}):r.continue());
  await scroll(6000);await settle();const spot=await f.evaluate(()=>{const e=[...document.querySelectorAll('#source .cm-line')].find(e=>e.getBoundingClientRect().top>250&&/^Line/.test(e.textContent)).getBoundingClientRect();return {x:e.left+30,y:e.top+8};});
  touch?await p.touchscreen.tap(spot.x,spot.y):await p.mouse.click(spot.x,spot.y);await p.keyboard.type('DRAFT ',{delay:30});const has=()=>f.evaluate(()=>[...document.querySelectorAll('#source .cm-line')].some(e=>{const r=e.getBoundingClientRect();return /DRAFT/.test(e.textContent)&&r.bottom>0&&r.top<innerHeight;}));
  assert.ok(await has());await same('an unsaved edit');assert.ok(await has(),kind+': the draft is on screen');
  await c.unroute('**/api/note*');if(await f.locator('#save').isVisible())await tap('#save'); // or its own retry got there first
  for(let i=0;!/DRAFT/.test(await (await fetch(api+'/api/note?path=Place/Inner/Long.md')).text());i++){assert.ok(i<100,'the draft is saved');await p.waitForTimeout(100);}
  // Deleted while Notes was away: its folder, and the usual line. Once from the quick copy on this device, once without it.
  for(const quick of [true,false]){
   await post('note',{path:'Place/Inner/Gone.md',content:LONG});await p.waitForTimeout(200);if(await f.evaluate(()=>!document.querySelector('#note').hidden&&(document.querySelector('#sidebar').inert||document.querySelector('#app').classList.contains('sidebar-hidden'))))await tap('#back');
   await f.waitForSelector(row('Gone'),{timeout:20000});await tap(row('Gone'));await isOpen('Gone');await scroll(3000);await settle();
   await c.route('**/api/**',r=>r.abort());await post('delete',{path:'Place/Inner/Gone.md'});if(!quick)await f.evaluate(()=>localStorage.removeItem('notes.open.v1'));
   await f.evaluate(()=>{window.old=1;});await c.unroute('**/api/**');await Object.values(ways)[0]();await p.waitForTimeout(400);await load();
   await f.waitForFunction(()=>!window.old&&/moved or deleted/.test(document.querySelector('#notice')?.textContent),null,{timeout:10000});
   const now=await where();assert.equal(now.note,null);assert.ok(now.open.includes('Open Inner'),'its folder is open');console.log('ok -',kind,'a deleted note',quick?'(quick copy)':'(no copy)');}
  if(!shell){if(await f.evaluate(()=>document.querySelector('#sidebar').inert))await tap('#back');await tap(row('Long'));await isOpen('Long');await settle();await p.goto(process.env.QA_BASE);await load();await p.waitForTimeout(1500);assert.equal((await where()).note,null,'a new visit starts at the list');console.log('ok -',kind,'a new visit');}
  assert.deepEqual(errors,[]);await c.close();
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
