// Switch note-edge (notes#126): on a phone the open note slides beside the list, its edge and the sidebar button in view.
// QA only: run against a scratch vault, never a real one. QA_BASE: Notes behind a proxy that serves wizard-ux web/core at
// /wizard-os-home/core/ (ends in a slash). QA_PLAYWRIGHT, QA_CHROME and QA_SHOTS as in the other browser tests.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'playwright');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE,shots=process.env.QA_SHOTS||'',h={'Content-Type':'application/json',Origin:new URL(base).origin,'X-Wizard-Switch':'1'};
const post=(route,body)=>fetch(base+'api/'+route,{method:'POST',headers:h,body:JSON.stringify(body)}).then(r=>r.text());
const LONG=['Harbour walk starts here.',...Array.from({length:120},(_,i)=>`Line ${i+1} of the walk, with ordinary words that wrap on a phone.`)].join('\n\n');
(async()=>{
 await post('folder',{path:'Edge'});await post('folder',{path:'Edge/Inner'});
 for(const [path,content] of [['Edge/Harbour walk.md',LONG],['Edge/Inner/Salt marsh.md','Other note.'],...Array.from({length:40},(_,i)=>[`Edge/Row ${i}.md`,'Row.'])]){await post('delete',{path});await post('note',{path,content});}
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const start=async(opts,on,more={})=>{await post('switches',{id:'note-edge',on});const c=await b.newContext({...opts,serviceWorkers:'block',...more}),p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(e.message));p.on('console',m=>{if(/crash|before initialization/.test(m.text()))p.errors.push(m.text());});
  await p.goto(base);await p.waitForSelector('#tree button');return p;};
 const phone=(width,height=860)=>({...devices['Pixel 5'],viewport:{width,height}}),row=n=>`#tree button[aria-label="Open ${n}"]`;
 const box=(p,s)=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:+r.x.toFixed(2),right:+r.right.toFixed(2),width:+r.width.toFixed(2)};},s);
 const settle=p=>p.waitForTimeout(450),isOpen=p=>p.evaluate(()=>document.querySelector('#app').classList.contains('drawer-open'));
 const open=async p=>{await p.tap(row('Edge'));await p.tap(row('Harbour walk'));await p.waitForFunction(()=>document.querySelector('#title').value==='Harbour walk');await settle(p);};
 const swipe=async(p,x,dx,{y=400,dy=0,mid}={})=>{const cdp=p.cdp??=await p.context().newCDPSession(p),at=(type,i)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx*i/10,y:y+dy*i/10}]});
  await at('touchStart',0);for(let i=1;i<=10;i++){await at('touchMove',i);if(i===5&&mid)await mid();await p.waitForTimeout(20);}await at('touchEnd');await settle(p);};
 const spot=p=>p.evaluate(()=>{const top=document.querySelector('#main').getBoundingClientRect().top;const l=[...document.querySelectorAll(document.querySelector('#source').hidden?'#read>*':'#source .cm-line')].find(e=>e.textContent&&e.getBoundingClientRect().bottom>top+90);return [l.textContent.slice(0,12),Math.round(l.getBoundingClientRect().top)];});
 const ok=what=>console.log('ok -',what);

 for(const width of [320,375,412,600]){const p=await start(phone(width),true);assert.equal((await box(p,'#sidebar')).width,width,'full width with no note');
  await open(p);const was=await box(p,'#main'),bar=await box(p,'#formatting');assert.equal(was.width,width);
  await p.tap('#back');await settle(p);const side=await box(p,'#sidebar'),main=await box(p,'#main'),btn=await box(p,'#back'),edge=width-main.x;
  assert.equal(main.width,width,'the note keeps its size');assert.ok(Math.abs(side.right-main.x)<1&&side.x===0,'the list ends where the note starts');
  assert.ok(edge>=63.9&&edge<=Math.max(64,width*.16)+1,`edge ${edge}`);assert.ok(btn.x>=main.x&&btn.right<=width,'the whole button is in view');
  const moved=await box(p,'#formatting');assert.ok(Math.abs(moved.x-bar.x-main.x)<1&&moved.width===bar.width,'the toolbar moves with it');
  assert.equal(await p.evaluate(()=>document.scrollingElement.scrollWidth),width);
  await p.tap('#back');await settle(p);assert.deepEqual(await box(p,'#main'),was);assert.deepEqual(p.errors,[]);ok(`${width} px: edge ${Math.round(edge)} px (${Math.round(edge/width*100)}%)`);await p.context().close();}

 const p=await start(phone(412),true);await open(p);
 await p.evaluate(async()=>{for(let i=1;i<=20;i++){document.querySelector('#main').scrollTop=150*i;await new Promise(r=>setTimeout(r,25));}});await settle(p);
 const line=await p.evaluate(()=>{const r=[...document.querySelectorAll('#source .cm-line')].find(e=>/^Line/.test(e.textContent)&&e.getBoundingClientRect().top>300).getBoundingClientRect();return [r.left+40,r.top+10];});
 await p.touchscreen.tap(...line);await p.keyboard.type('EDIT ');
 const view=fn=>p.evaluate(`import('./vendor/live-preview.js').then(({EditorView})=>{const v=EditorView.findFromDOM(document.querySelector('.cm-editor')),s=v.state.selection.main;return (${fn})(v,s);})`);
 const chosen=()=>view('(v,s)=>({from:s.from,to:s.to,focus:v.hasFocus,seen:String(getSelection()),edit:v.state.doc.toString().includes("EDIT ")})');
 await view('(v,s)=>{v.dispatch({selection:{anchor:s.from,head:s.from+10}});}');await settle(p);
 const was=await chosen(),place=await spot(p);assert.ok(was.focus&&was.edit&&was.to-was.from===10&&was.seen);
 const ways={button:()=>p.tap('#back'),'edge, over the text':()=>p.touchscreen.tap(385,400),'edge, at the toolbar':()=>p.touchscreen.tap(395,825),'swipe on the list':()=>swipe(p,300,-200),'swipe on the edge':()=>swipe(p,395,-200),Back:()=>p.evaluate(()=>history.back())}; // the phone's own Back
 for(const [way,go] of Object.entries(ways)){
  await p.tap('#back');await settle(p);assert.ok(await isOpen(p));assert.ok(!await p.evaluate(()=>document.activeElement.closest('#note')),'the covered note has no cursor');
  await p.mouse.move(395,400);await p.mouse.wheel(0,500);await swipe(p,395,0,{dy:-250,y:600});assert.ok(await isOpen(p),'an upward drag on the edge does nothing');
  await go();await settle(p);assert.ok(!await isOpen(p),way);assert.deepEqual(await chosen(),was,way+': selection');assert.deepEqual(await spot(p),place,way+': place');ok('back by '+way);}
 await view('(v,s)=>{v.dispatch({selection:{anchor:s.from}});}');
 await swipe(p,100,200,{mid:async()=>{const m=await box(p,'#main'),s=await box(p,'#sidebar');assert.ok(m.x>50&&m.x<250&&Math.abs(s.right-m.x)<1,'both follow the finger');}});assert.ok(await isOpen(p),'swipe right opens');if(shots)await p.screenshot({path:shots+'/edge-edit.png'});
 // The list: scroll, folders, another note, and the open note's own row.
 await p.tap(row('Inner'));await p.evaluate(()=>{document.querySelector('#tree').scrollTop=300;});await p.tap('#back');await settle(p);await p.tap('#back');await settle(p);
 assert.equal(await p.evaluate(()=>document.querySelector('#tree').scrollTop),300);assert.equal(await p.getAttribute(row('Inner'),'aria-expanded'),'true');ok('the list keeps its scroll and folders');
 await p.tap(row('Harbour walk'));await settle(p);assert.ok(!await isOpen(p));assert.deepEqual(await spot(p),place);ok('picking the open note returns to the spot');
 await p.tap('#mode');await p.evaluate(()=>{document.querySelector('#main').scrollTop=900;const r=document.createRange();r.selectNodeContents([...document.querySelectorAll('#read>*')].find(e=>e.getBoundingClientRect().top>200));getSelection().removeAllRanges();getSelection().addRange(r);});await settle(p);
 const read=[await p.evaluate(()=>String(getSelection())),await spot(p)];assert.ok(read[0]);
 for(const way of ['button','edge, over the text','swipe on the edge']){await p.tap('#back');await settle(p);await ways[way]();await settle(p);assert.deepEqual([await p.evaluate(()=>String(getSelection())),await spot(p)],read,way);}ok('Read view keeps its selection and spot');
 await p.evaluate(()=>getSelection().removeAllRanges());await p.tap('#back');await settle(p);if(shots)await p.screenshot({path:shots+'/edge-read.png'});
 await p.tap(row('Salt marsh'));await p.waitForFunction(()=>document.querySelector('#title').value==='Salt marsh');await settle(p);assert.ok(!await isOpen(p));ok('another note opens');
 assert.deepEqual(p.errors,[]);await p.context().close();

 // An agent notebook page slides and comes back the same way.
 const agents=await b.newContext({...phone(412),serviceWorkers:'block'}),a=await agents.newPage();
 await agents.route(/\/wizard\/v1\/agent-notes/,route=>{const u=new URL(route.request().url()),parts=u.pathname.split('/').slice(4).filter(Boolean),source={id:'scout',label:'Scout'};
  route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(!parts.length?{sources:[{...source,privacy:'standard'}]}:parts[1]==='read'?{source,path:u.searchParams.get('path'),text:LONG}:{source,entries:['index.md'],truncated:false})});});
 await a.goto(base+'?source=scout&note=index.md');await a.waitForSelector('#agent-page:not([hidden]) #agent-read>*');await settle(a);
 for(const go of [()=>a.tap('#back'),()=>a.touchscreen.tap(390,400),()=>a.evaluate(()=>history.back())]){await a.tap('#back');await settle(a);assert.ok((await box(a,'#main')).x>340);await go();await settle(a);assert.equal((await box(a,'#main')).x,0);}
 await agents.close();ok('an agent page too');

 const calm=await start(phone(412),true,{reducedMotion:'reduce'});await open(calm);await calm.evaluate(()=>document.querySelector('#back').click());assert.ok((await box(calm,'#main')).x>340,'no slide');await calm.evaluate(()=>document.querySelector('#back').click());assert.equal((await box(calm,'#main')).x,0);await calm.context().close();ok('Reduce Motion: at once');
 const off=await start(phone(412),false);await open(off);await off.tap('#back');await settle(off);assert.deepEqual([(await box(off,'#sidebar')).width,(await box(off,'#main')).x],[412,0]);if(shots)await off.screenshot({path:shots+'/off.png'});await off.context().close();ok('switch off: the list covers the note, as before');
 const look=async on=>{const d=await start({viewport:{width:1300,height:850}},on);await d.click(row('Edge'));await d.click(row('Harbour walk'));await settle(d);const out=[];for(let i=0;i<2;i++){out.push(await box(d,'#sidebar'),await box(d,'#main'),await box(d,'#formatting'),(await d.screenshot()).toString('base64'));await d.click('#back');await settle(d);}await d.context().close();return out;};
 assert.deepEqual(await look(true),await look(false));ok('desktop is the same with the switch on');
 await post('switches',{id:'note-edge',on:false});await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
