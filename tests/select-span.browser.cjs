// Two-tap "select from here to here" (notes#109). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// On an Android phone profile (touch, EditContext) and a wide and narrow desktop window: the last bar button marks a
// start, the caret moves pages away, a second tap selects exactly that span (forwards and backwards) and Copy copies
// it; the mark survives typing before it; Back, a note switch and Reading clear it; the note's ⋯ menu offers the same.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8192/',api=process.env.QA_API||'http://127.0.0.1:8191';
const LINES=[];for(let i=1;i<=120;i++)LINES.push(`line ${i} some words here to wrap the line on a phone screen`);
const START='# Long\n'+LINES.join('\n')+'\n';
async function put(path,content){const h={'Content-Type':'application/json',Origin:api};const r=await fetch(api+'/api/note?path='+encodeURIComponent(path));
 if(r.status===404)return fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path,content})});const n=await r.json();
 return fetch(api+'/api/note',{method:'PUT',headers:h,body:JSON.stringify({path,rev:n.rev,content})});}
(async()=>{
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']});
 const layouts={phone:{...devices['Pixel 5'],viewport:{width:412,height:860},hasTouch:true,isMobile:true},wide:{viewport:{width:1440,height:900}},narrow:{viewport:{width:900,height:800}}};
 const ok=m=>console.log('ok -',m);
 for(const [kind,opts] of Object.entries(layouts)){
  const c=await b.newContext({...opts,bypassCSP:true}),p=await c.newPage(),errors=[],touch=kind==='phone';
  await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/crash|before initialization/i.test(m.text()))errors.push(m.text());});
  const tap=async loc=>touch?loc.tap():loc.click();
  const view=fn=>p.evaluate(async fn=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));return new Function('v','return ('+fn+')(v)')(v);},String(fn));
  const open=async name=>{await p.goto(base);await p.waitForTimeout(700);
   if(await p.locator('#title').inputValue().catch(()=>'')!==name||!await p.locator('#source .cm-content').isVisible()){if(!await p.locator('#sidebar button',{hasText:name}).first().isVisible())await p.locator('#back').click().catch(()=>{});
    await p.locator('#sidebar button',{hasText:name}).first().click();}
   await p.waitForSelector('#source .cm-content');await p.waitForTimeout(400);};
  // Put the caret on a line the way a person does: scroll it into view, then tap/click the text.
  const caretAt=async(text,offset=0)=>{const line=p.locator('#source .cm-line',{hasText:new RegExp('^'+text+' ')}).first();
   for(let i=0;i<20&&!await line.count();i++){await view(`v=>{const at=v.state.doc.toString().indexOf(${JSON.stringify(text+' ')});const r=v.coordsAtPos(at);if(r){const m=document.getElementById('main');m.scrollTop+=r.top-m.getBoundingClientRect().top-200;}else v.dispatch({effects:v.constructor.scrollIntoView(at,{y:'center'})});return 1;}`);await p.waitForTimeout(200);}
   await line.scrollIntoViewIfNeeded();const box=await line.boundingBox();
   if(touch)await p.touchscreen.tap(box.x+4,box.y+box.height/2);else await p.mouse.click(box.x+2,box.y+box.height/2);await p.waitForTimeout(200);
   await view(`v=>{const at=v.state.doc.toString().indexOf(${JSON.stringify(text+' ')})+${offset};v.dispatch({selection:{anchor:at}});return 1;}`);await p.waitForTimeout(150);};
  const btn=p.locator('#span-select');
  const st=()=>p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));const s=v.state.selection.main,b=document.getElementById('span-select'),f=document.getElementById('formatting');
   return {pressed:b.getAttribute('aria-pressed'),label:b.getAttribute('aria-label'),title:b.title,marks:document.querySelectorAll('#source .cm-span-start').length,sel:v.state.sliceDoc(s.from,s.to),head:s.head,anchor:s.anchor,doc:v.state.doc.toString(),last:f.lastElementChild===b,notice:document.getElementById('notice').textContent,noteTitle:document.getElementById('title').value};});
  await put('Long.md',START);await put('Other.md','# Other\nshort note\n');await open('Long');
  let s=await st();assert.equal(s.last,true,kind+': the button is the last control of the bar');assert.equal(s.label,'Start selection');assert.ok(s.title.length>10,'has a plain tooltip');
  // The far-right button is reachable: scroll the bar to its end and check it is inside the bar on screen.
  await btn.scrollIntoViewIfNeeded();const fb=await p.locator('#formatting').boundingBox(),bb=await btn.boundingBox();
  assert.ok(bb.x>=fb.x-1&&bb.x+bb.width<=fb.x+fb.width+1,kind+': button visible inside the bar');ok(kind+': last bar button, labelled Start selection');
  // Forwards, with typing before the mark meanwhile and the caret pages away.
  await caretAt('line 10',5);await tap(btn);await p.waitForTimeout(200);s=await st();
  assert.equal(s.pressed,'true');assert.equal(s.label,'End selection');assert.equal(s.marks,1,'start mark drawn');const startChar=s.doc.indexOf('line 10 ')+5;
  assert.equal(await p.locator('#source .cm-span-start').isVisible(),true,'mark visible');ok(kind+': first tap marks the start');
  await caretAt('line 3',0);await p.keyboard.type('Hey ');await p.waitForTimeout(200);
  s=await st();assert.equal(s.marks,1,'mark kept after typing before it');assert.equal(s.pressed,'true');
  await caretAt('line 90',7);s=await st();const endAt=s.head;
  await tap(btn);await p.waitForTimeout(250);s=await st();
  const want=s.doc.slice(s.doc.indexOf('line 10 ')+5,endAt);
  assert.equal(s.sel,want,kind+': exactly start..end selected');assert.ok(want.startsWith('10 some')&&want.endsWith('line 90'),'span bounds ('+want.slice(0,12)+'…'+want.slice(-10)+')');
  assert.equal(s.marks,0,'mark cleared');assert.equal(s.pressed,'false');assert.match(s.notice,/Selected/);
  ok(kind+': second tap selects the span ('+want.length+' chars), mark survives typing before it');
  await p.locator('#notice .notice-act').click();await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),want,'Copy copies exactly the span');ok(kind+': Copy copies it');
  // Backwards.
  await caretAt('line 80',0);await tap(btn);await caretAt('line 20',0);await tap(btn);await p.waitForTimeout(200);s=await st();
  assert.equal(s.sel,s.doc.slice(s.doc.indexOf('line 20 '),s.doc.indexOf('line 80 ')),kind+': backwards span');assert.equal(s.head,s.doc.indexOf('line 20 '));ok(kind+': end before start works');
  // Back clears the pending start and keeps the note and the caret.
  await caretAt('line 30',2);await tap(btn);s=await st();const caret=s.head;assert.equal(s.marks,1);
  await p.evaluate(()=>document.activeElement?.blur());await p.keyboard.press('Escape');await p.waitForTimeout(300);s=await st();
  assert.equal(s.marks,0,'Back cleared the mark');assert.equal(s.pressed,'false');assert.equal(s.noteTitle,'Long','still in the note');assert.equal(s.head,caret,'caret kept');
  assert.equal(await p.locator('#source .cm-content').isVisible(),true);ok(kind+': Back clears the pending start before leaving the note');
  // Note switch clears it.
  await caretAt('line 40',0);await tap(btn);await open('Other');s=await st();assert.equal(s.marks,0);assert.equal(s.pressed,'false');
  await open('Long');s=await st();assert.equal(s.marks,0);ok(kind+': switching notes clears it');
  // Another device's change merged in keeps the start on its text; leaving the note for a folder drops it.
  await caretAt('line 40',3);await tap(btn);await p.waitForTimeout(1200);
  {const n=await (await fetch(api+'/api/note?path=Long.md')).json();await fetch(api+'/api/note',{method:'PUT',headers:{'Content-Type':'application/json',Origin:api},body:JSON.stringify({path:'Long.md',rev:n.rev,content:n.content.replace('line 1 ','From another device\nline 1 ')})});}
  await p.evaluate(()=>window.dispatchEvent(new Event('focus')));await p.waitForTimeout(1500);s=await st();
  assert.ok(s.doc.includes('From another device'),'merged change shown');assert.equal(s.marks,1,'mark kept through the merge');
  await caretAt('line 44',0);await tap(btn);await p.waitForTimeout(200);s=await st();
  assert.equal(s.sel,s.doc.slice(s.doc.indexOf('line 40 ')+3,s.doc.indexOf('line 44 ')),kind+': span after a merge starts on the same character');ok(kind+': start survives a change from another device');
  await caretAt('line 41',0);await tap(btn);await p.waitForTimeout(1200);
  await fetch(api+'/api/delete',{method:'POST',headers:{'Content-Type':'application/json',Origin:api},body:JSON.stringify({path:'Long.md'})});
  await p.evaluate(()=>window.dispatchEvent(new Event('focus')));await p.waitForTimeout(1500);
  assert.equal(await p.locator('#source .cm-content').isVisible(),false,'note closed after it was deleted elsewhere');s=await st();assert.equal(s.marks,0,'start dropped when the note closes');assert.equal(s.pressed,'false');
  await put('Long.md',START);await open('Long');s=await st();assert.equal(s.marks,0);ok(kind+': leaving the note (deleted elsewhere) drops the start');
  // Reading clears it and hides the bar.
  await caretAt('line 40',0);await tap(btn);await p.locator('#mode').click();await p.waitForTimeout(300);
  assert.equal(await p.locator('#formatting').isVisible(),false,'bar hidden in Reading');await p.locator('#mode').click();await p.waitForTimeout(300);s=await st();assert.equal(s.marks,0);ok(kind+': Reading hides it and clears the start');
  // The note's ⋯ menu offers the same action.
  await caretAt('line 50',0);await p.locator('#note-menu').click();await p.waitForTimeout(200);
  await p.locator('#sheet button',{hasText:'Start selection here'}).click();await p.waitForTimeout(200);s=await st();assert.equal(s.marks,1);
  await caretAt('line 55',0);await p.locator('#note-menu').click();await p.waitForTimeout(200);
  assert.equal(await p.locator('#sheet button',{hasText:'Cancel selection start'}).isVisible(),true);
  await p.locator('#sheet button',{hasText:'End selection here'}).click();await p.waitForTimeout(200);s=await st();
  assert.equal(s.sel,s.doc.slice(s.doc.indexOf('line 50 '),s.doc.indexOf('line 55 ')));ok(kind+': ⋯ menu Start/End selection here');
  // Formatting buttons and undo unchanged.
  await caretAt('line 60',0);const before=(await st()).doc;await tap(p.locator('#formatting [aria-label="Bullet list"]'));await p.waitForTimeout(150);
  assert.ok((await st()).doc.includes('- line 60 '),'bullet still works');await tap(p.locator('#formatting [aria-label="Undo"]'));await p.waitForTimeout(150);
  assert.equal((await st()).doc,before,'undo still works');ok(kind+': bullet and undo unchanged');
  await p.screenshot({path:(process.env.QA_SHOTS||'/tmp')+`/n109-${kind}.png`});
  assert.deepEqual(errors,[],kind+': no page errors');await c.close();
 }
 await b.close();console.log('all passed');
})().catch(e=>{console.error(e);process.exit(1);});
