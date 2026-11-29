// notes-local gaps acceptance (notes#76, switch notes-local-extras). QA only: run against a scratch vault, never a
// real one. Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// The Agent Service is stubbed in the page; its notebook list answers truncated: true.
// Checks on a 390x844 touch phone and a desktop with a mouse: the Recovered text sheet (Copy with and without
// clipboard permission, Save as a note, Delete, Done), the cut-short notebook notice, "Search unavailable" when search
// fails and the agent-specific empty search. Then that switch off changes none of it. Leaves the switch as it found it.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8762/',api=process.env.QA_API||'http://127.0.0.1:8761';
const H={'Content-Type':'application/json',Origin:api};
const call=(route,body,method='POST')=>fetch(api+'/api/'+route,{method,headers:{...H,'X-Wizard-Switch':'1'},body:JSON.stringify(body)});
const read=async path=>{const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));return r.ok?r.json():null;};
const setSwitch=on=>call('switches',{id:'notes-local-extras',on});
const FILES={'index.md':'# Scout map\n\nStart at [[quotes]].\n','quotes.md':'The map is not the territory.\n','ideas/rivers.md':'# Rivers\n\nRivers carve valleys.\n'};
async function stub(context){await context.route(/\/wizard\/v1\/agent-notes/,route=>{const u=new URL(route.request().url()),parts=u.pathname.split('/').slice(4).filter(Boolean);
 const json=(status,v)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(v)});
 if(!parts.length)return json(200,{sources:[{id:'scout',label:'Scout',privacy:'standard'}]});
 const source={id:'scout',label:'Scout'};
 if(parts.length===1)return json(200,{source,entries:Object.keys(FILES).sort(),truncated:true});
 if(parts[1]==='read'){const p=u.searchParams.get('path');return FILES[p]===undefined?json(404,{error:'not_found'}):json(200,{source,path:p,text:FILES[p]});}
 const q=(u.searchParams.get('q')||'').toLowerCase();
 return json(200,{source,notes:Object.entries(FILES).filter(([p,t])=>(p+t).toLowerCase().includes(q)).map(([path,t])=>({path,title:path.split('/').pop().replace(/\.md$/,''),snippet:t.slice(0,160)})),truncated:false});});}
const RECOVER=n=>JSON.stringify([{id:'a'+n,at:Date.now(),path:'QA76/Plan.md',title:'Plan',kind:'saved',content:'saved words '+n},{id:'b'+n,at:Date.now()-1000,path:'QA76/Plan.md',title:'Plan',kind:'draft',content:'my draft words '+n}]);
(async()=>{
 const was=(await (await fetch(api+'/api/switches')).json()).switches.find(s=>s.id==='notes-local-extras').on;
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const ok=t=>console.log('PASS',t);
 try{
 for(const on of [true,false]){await setSwitch(on);
 for(const kind of ['phone','desktop']){
  const touch=kind==='phone',tag=kind+(on?'':' (switch off)');
  const c=await b.newContext({...(touch?{...devices['Pixel 5'],viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:800}})});
  await stub(c);const p=await c.newPage();
  const tap=async loc=>{await loc.first().waitFor();if(touch)await loc.first().tap();else await loc.first().click();};
  const btn=(text,scope='')=>p.locator(scope+' button',{hasText:new RegExp('^'+text.replace(/[()]/g,'\\$&')+'$')});
  const toast=()=>p.locator('#notice').evaluate(n=>n.firstChild?.textContent||'');
  const drawer=async()=>{if(!(await p.locator('#sidebar').evaluate(s=>{const r=s.getBoundingClientRect();return r.width>0&&r.left>=0;}))){await tap(p.locator('#back'));await p.waitForTimeout(400);}};
  const home=async seed=>{await p.goto(base);await p.waitForTimeout(300);await p.evaluate(s=>{localStorage.clear();if(s)localStorage.setItem('notes.recover.v1',s);},seed||'');await p.goto(base);await p.waitForTimeout(1000);};
  const openRecovered=async()=>{await drawer();await tap(p.locator('#vault-menu'));await p.waitForTimeout(300);const r=btn('Recovered text (2)','#sheet-body');if(!on){assert.equal(await r.count(),0);return false;}await tap(r);await p.waitForTimeout(300);return true;};

  // 1. Recovered text sheet
  await home(RECOVER(kind));
  if(await openRecovered()){
   assert.equal(await p.locator('#sheet-title').innerText(),'Recovered text');
   assert.deepEqual(await p.locator('#sheet-body .recovered').first().locator('button').allInnerTexts(),['Copy','Save as a note','Delete']);
   await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
   const said=()=>p.locator('#sheet-body .recovered:nth-of-type(1) .recovered-status');
   await tap(btn('Copy','#sheet-body .recovered:nth-of-type(1)'));await p.waitForTimeout(300);
   assert.equal(await toast(),'Copied.');
   // The open sheet covers the notice, so the answer must be readable in the sheet itself, under the item.
   assert.equal(await said().innerText(),'Copied.');assert.equal(await said().isVisible(),true);
   assert.equal(await said().evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));}),true);
   assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),'saved words '+kind);
   ok(tag+': Copy puts the text on the clipboard and says Copied.');
   await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new DOMException('denied','NotAllowedError'))}});});
   await tap(btn('Copy','#sheet-body .recovered:nth-of-type(1)'));await p.waitForTimeout(300);
   assert.equal(await toast(),'Could not copy here. Use Save as a note instead.');assert.equal(await said().innerText(),'Could not copy here. Use Save as a note instead.');
   await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined});});
   await tap(btn('Copy','#sheet-body .recovered:nth-of-type(1)'));await p.waitForTimeout(300);
   assert.equal(await toast(),'Could not copy here. Use Save as a note instead.');
   assert.equal(await said().innerText(),'Could not copy here. Use Save as a note instead.');
   ok(tag+': without clipboard permission Copy says to use Save as a note');
   await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n76-'+kind+'-recovered.png'});
   await tap(btn('Delete','#sheet-body .recovered:nth-of-type(2)'));await p.waitForTimeout(300);
   assert.equal(await p.locator('#sheet-body .recovered').count(),1);
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('notes.recover.v1')).length),1);
   ok(tag+': Delete removes one item');
   await tap(btn('Done','#sheet-body'));await p.waitForTimeout(300);
   assert.equal(await p.locator('#sheet').evaluate(d=>d.open),false);
   ok(tag+': Done closes the sheet');
   await drawer();await tap(p.locator('#vault-menu'));await p.waitForTimeout(300);await tap(btn('Recovered text (1)','#sheet-body'));await p.waitForTimeout(300);
   await tap(btn('Save as a note','#sheet-body'));await p.waitForTimeout(1200);
   // QA76/ does not exist in a scratch vault, so the copy lands at the top level.
   const where=(await read('QA76/Plan (recovered).md'))?'QA76/Plan (recovered).md':'Plan (recovered).md',saved=await read(where);assert.equal(saved?.content,'saved words '+kind);
   await call('delete',{path:where});
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('notes.recover.v1')).length),0);
   ok(tag+': Save as a note keeps it as a note');
   await drawer();await tap(p.locator('#vault-menu'));await p.waitForTimeout(300);
   assert.equal(await p.locator('#sheet-body button',{hasText:/^Recovered text \(\d+\)$/}).count(),0);await tap(p.locator('#close-sheet'));
  }else ok(tag+': no Recovered text entry');

  // 2. Cut-short notebook
  await home();
  if(on){
   await drawer();await tap(p.locator('.source-pick'));await tap(p.locator('#sheet-body .source-choice',{hasText:'Scout'}));await p.waitForTimeout(500);
   assert.equal(await toast(),'Showing the first 3 pages of Scout’s notes.');
   ok(tag+': a cut-short notebook says so');
   await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n76-'+kind+'-truncated.png'});
   // 3b. Empty search inside the agent notebook
   await p.evaluate(()=>document.querySelector('#notice').replaceChildren());
   await p.evaluate(()=>document.querySelector('#find').click());await p.waitForTimeout(300);
   await p.locator('#query').fill('zzqqnothing');await p.waitForTimeout(900);
   assert.equal(await p.locator('#results .empty').innerText(),'Nothing in Scout’s notes matches.');
   ok(tag+': empty agent search names the agent');
   await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n76-'+kind+'-agent-empty.png'});
  }else{assert.equal(await p.locator('.source-pick').count(),0);ok(tag+': no agent notebooks');}

  // 3a. Failing search
  await home();
  await p.route(/\/api\/search/,route=>route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'Search is down for a moment.'})}));
  await p.evaluate(()=>document.querySelector('#find').click());await p.waitForTimeout(300);
  await p.locator('#query').fill('anything');await p.waitForTimeout(900);
  const label=await p.locator('#search-label').innerText();
  if(on){assert.equal(label,'Search unavailable');assert.notEqual(await toast(),'');ok(tag+': failing search reads Search unavailable and shows the error');
   await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+'/n76-'+kind+'-search-fail.png'});}
  else{assert.equal(label,'Searching…');ok(tag+': failing search unchanged ('+label+')');}
  await c.close();
 }}
 console.log('ALL PASS');
 }finally{await setSwitch(was);await b.close();}
})().catch(e=>{console.error('FAIL',e);process.exit(1);});
