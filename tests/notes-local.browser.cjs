// notes-local features acceptance (notes#70, switch notes-local-parity). QA only: run against a scratch vault, never a
// real one. Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// Checks each of the five asks on a 390x844 touch phone and a desktop with a mouse, then that switch off changes nothing.
// Leaves the switch as it found it. Exits non-zero on the first failed check.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8867/',api=process.env.QA_API||'http://127.0.0.1:8866';
const H={'Content-Type':'application/json',Origin:api};
const call=(route,body,method='POST')=>fetch(api+'/api/'+route,{method,headers:{...H,'X-Wizard-Switch':'1'},body:JSON.stringify(body)});
async function put(path,content){const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404)return call('note',{path,content});const n=await r.json();return call('note',{path,rev:n.rev,content},'PUT');}
const exists=async path=>(await fetch(api+'/api/note?path='+encodeURIComponent(path))).ok;
const saved=async path=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(path))).json()).content;
const setSwitch=on=>call('switches',{id:'notes-local-parity',on});
const LIST='- top item\n  - nested item\n  - \n- last\n\nline one\nline two\nline three\n';
async function vault(){
 for(const f of ['QA70 Projects','QA70 Archive'])await call('folder',{path:f});
 for(const p of ['QA70 Projects/QA70 Touch me.md','QA70 Archive/QA70 Touch me.md','QA70 Drag me.md','QA70 Projects/QA70 Drag me.md','QA70 Archive/QA70 Drag me.md'])if(await exists(p))await call('delete',{path:p});
 await put('QA70 Touch me.md','touch');await put('QA70 Drag me.md','mouse');await put('QA70 Lists.md',LIST);
}
(async()=>{
 const was=(await (await fetch(api+'/api/switches')).json()).switches.find(s=>s.id==='notes-local-parity').on;
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const checks=[];
 try{
 await vault();await setSwitch(true);
 for(const kind of ['phone','desktop']){
  const touch=kind==='phone';
  const c=await b.newContext(touch?{...devices['Pixel 5'],viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:800}});
  const p=await c.newPage(),cdp=await c.newCDPSession(p);
  const home=async()=>{await p.goto(base);await p.waitForTimeout(400);await p.evaluate(()=>localStorage.clear());await p.goto(base);await p.waitForTimeout(900);};
  const row=name=>p.locator('#tree .entry',{has:p.locator('.label',{hasText:new RegExp('^'+name+'$')})}).first();
  const center=async loc=>{const r=await loc.boundingBox();return [r.x+r.width/2,r.y+r.height/2];};
  // A drag the way a person does it: press, move in steps, release (touch through CDP touch events, mouse through the mouse).
  const drag=async(from,to)=>{const [x0,y0]=from,[x1,y1]=to,steps=15;
   if(touch){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y:y0}]});for(let i=1;i<=steps;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x0+(x1-x0)*i/steps,y:y0+(y1-y0)*i/steps}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
   else{await p.mouse.move(x0,y0);await p.mouse.down();for(let i=1;i<=steps;i++)await p.mouse.move(x0+(x1-x0)*i/steps,y0+(y1-y0)*i/steps);await p.mouse.up();}
   await p.waitForTimeout(900);};
  const longPress=async([x,y],release=[x,y])=>{if(touch){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await p.waitForTimeout(800);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
   else{await p.mouse.move(x,y);await p.mouse.down();await p.waitForTimeout(800);await p.mouse.move(release[0],release[1]);await p.mouse.up();}await p.waitForTimeout(400);};
  const tapAt=async(x,y)=>{if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);await p.waitForTimeout(400);};
  await home();
  // 5. Name on top, tools at the bottom, filled carets.
  const lay=await p.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect();return {foot:r('.vault-footer').top,tree:r('#tree').top,treeEnd:r('#tree').bottom,tools:r('.vault-tools').top,
   carets:[...document.querySelectorAll('#tree .chevron')].map(c=>c.textContent).filter(Boolean),order:[...document.getElementById('sidebar').children].map(n=>n.id||n.className)};});
  assert.ok(lay.foot<lay.tree&&lay.tools>=lay.treeEnd-1,`${kind}: name above the list, tools below it (${JSON.stringify(lay)})`);
  assert.deepEqual([...new Set(lay.carets)],['▸'],`${kind}: closed folders show a filled caret`);
  checks.push(`${kind}: sidebar order ${lay.order.join(' > ')}, carets ${lay.carets.join('')}`);
  // 1. Rearrange: drag a note onto a folder.
  await p.click('#rearrange');await p.waitForTimeout(300);
  assert.equal(await p.locator('.rearrange-bar').count(),1,`${kind}: rearrange bar shows`);
  const who=touch?'QA70 Touch me':'QA70 Drag me';
  await drag(await center(row(who).locator('.drag-handle')),await center(row('QA70 Projects')));
  assert.ok(await exists('QA70 Projects/'+who+'.md'),`${kind}: ${who} moved into QA70 Projects`);
  checks.push(`${kind}: dragged ${who} onto QA70 Projects (${touch?'touch':'mouse'}) -> QA70 Projects/${who}.md`);
  // And from a folder back to the top level through the bar.
  await drag(await center(row(who).locator('.drag-handle')),await center(p.locator('.rearrange-bar span')));
  assert.ok(await exists(who+'.md'),`${kind}: ${who} back at the top level`);
  checks.push(`${kind}: dragged it onto the top bar -> ${who}.md`);
  // Dragging a note onto another note's row drops it into that note's folder (folder rows are the targets).
  await p.click('.rearrange-bar button');await p.waitForTimeout(300);assert.equal(await p.locator('.drag-handle').count(),0,`${kind}: Done leaves rearrange mode`);
  // 4. Long-press opens the row's sheet; its release does not count; a tap outside closes it.
  const [rx,ry]=await center(row('QA70 Lists'));await longPress([rx,ry],[rx,ry+30]);
  assert.ok(await p.evaluate(()=>document.getElementById('sheet').open),`${kind}: long-press opened the sheet and its release left it open`);
  const box=await p.locator('#sheet').boundingBox();await tapAt(Math.max(4,box.x/2),Math.max(10,box.y/2));
  assert.equal(await p.evaluate(()=>document.getElementById('sheet').open),false,`${kind}: a tap outside closed the sheet`);
  await p.click('#vault-menu');await p.waitForTimeout(300);await tapAt(box.x+20,box.y+12);
  assert.ok(await p.evaluate(()=>document.getElementById('sheet').open),`${kind}: a tap inside the sheet keeps it open`);
  await tapAt(8,8);assert.equal(await p.evaluate(()=>document.getElementById('sheet').open),false,`${kind}: tap outside closes the vault sheet`);
  checks.push(`${kind}: long-press sheet survives its release; tap outside closes; tap inside does not`);
  // 2 and 5. Formatting bar: bullet first, Move line up/down.
  await row('QA70 Lists').locator('.open').click();await p.waitForSelector('#source .cm-content');await p.waitForTimeout(500);
  const bar=await p.evaluate(()=>[...document.querySelectorAll('#formatting button')].filter(b=>!b.hidden).map(b=>b.getAttribute('aria-label')));
  assert.equal(bar[0],'Bullet list',`${kind}: bullet first`);assert.ok(bar.includes('Move line up')&&bar.includes('Move line down'),`${kind}: move buttons`);
  const view=async()=>p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));const s=v.state.selection.main;return {doc:v.state.doc.toString(),from:s.from,to:s.to};});
  const select=(from,to)=>p.evaluate(async([from,to])=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));v.focus();v.dispatch({selection:{anchor:from,head:to}});},[from,to]);
  const at=LIST.indexOf('line three');await select(at+2,at+2);await p.click('[aria-label="Move line up"]');await p.waitForTimeout(500);
  let v=await view();assert.ok(v.doc.includes('line one\nline three\nline two'),`${kind}: line moved up (${JSON.stringify(v.doc)})`);
  assert.equal(v.doc.slice(v.from-2,v.from+8),'line three'.slice(0,10),`${kind}: caret stays on the moved line`);
  const two=v.doc.indexOf('line one');await select(two,two+'line one\nline three'.length);await p.click('[aria-label="Move line down"]');await p.waitForTimeout(800);
  v=await view();assert.ok(v.doc.endsWith('line two\nline one\nline three\n'),`${kind}: block moved down (${JSON.stringify(v.doc)})`);
  assert.equal(v.doc.slice(v.from,v.to),'line one\nline three',`${kind}: the moved block stays selected`);
  assert.ok(!/Line (one|two|three)/.test(v.doc),`${kind}: no line was capitalised`);
  checks.push(`${kind}: Move line up/down keep the selection on the block, no capitals`);
  // 3. Enter on an empty nested bullet unindents it; Enter on an empty top-level bullet drops the marker.
  const nest=v.doc.indexOf('  - \n')+4;await select(nest,nest);await p.keyboard.press('Enter');await p.waitForTimeout(300);
  v=await view();assert.ok(v.doc.startsWith('- top item\n  - nested item\n- \n- last'),`${kind}: nested empty bullet unindented (${JSON.stringify(v.doc.slice(0,50))})`);
  await p.keyboard.press('Enter');await p.waitForTimeout(300);v=await view();
  assert.ok(v.doc.startsWith('- top item\n  - nested item\n\n- last'),`${kind}: top-level empty bullet dropped its marker (${JSON.stringify(v.doc.slice(0,50))})`);
  await p.waitForTimeout(1500);assert.ok((await saved('QA70 Lists.md')).startsWith('- top item\n  - nested item\n\n- last'),`${kind}: saved`);
  checks.push(`${kind}: Enter on empty nested bullet -> one level out; again -> marker dropped`);
  await put('QA70 Lists.md',LIST);await c.close();
 }
 // Switch off: everything is as before.
 await setSwitch(false);
 const c=await b.newContext({...devices['Pixel 5'],viewport:{width:390,height:844},hasTouch:true,isMobile:true}),p=await c.newPage();
 await p.goto(base);await p.waitForTimeout(400);await p.evaluate(()=>localStorage.clear());await p.goto(base);await p.waitForTimeout(900);
 const off=await p.evaluate(()=>({order:[...document.getElementById('sidebar').children].map(n=>n.id||n.className).join(' > '),rearrange:!document.getElementById('rearrange').hidden,carets:[...document.querySelectorAll('#tree .chevron')].map(c=>c.textContent).join(''),bar:[...document.querySelectorAll('#formatting button')].filter(b=>!b.hidden).map(b=>b.getAttribute('aria-label')).join(',')}));
 assert.equal(off.order,'tree > vault-tools > vault-footer');assert.equal(off.rearrange,false);assert.ok(!off.carets.includes('▸'));
 assert.equal(off.bar,'Checkbox,Indent,Outdent,Undo,Redo,Bullet list,Numbered list,Bold,Italic,Wikilink');
 await p.click('#vault-menu');await p.waitForTimeout(300);await p.touchscreen.tap(8,8);await p.waitForTimeout(400);
 // 4 is the shell's (wizard-ux core/app-client.js: a tap outside any modal is Back, the opening press's release is not a
 // tap) for every app, so it holds with the switch off too.
 assert.equal(await p.evaluate(()=>document.getElementById('sheet').open),false,'off: a tap outside closes the sheet (shell behaviour)');
 checks.push(`off: ${off.order}; no Rearrange; carets ${off.carets}; bar ${off.bar}`);
 await c.close();
 }finally{await setSwitch(was);await b.close();}
 console.log(checks.map(x=>'ok '+x).join('\n'));
})().catch(e=>{console.error(e);process.exit(1);});
