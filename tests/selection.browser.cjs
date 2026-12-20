// notes#108 acceptance: selecting text in a note follows the finger and copies what it shows. QA only: run against a
// scratch vault, never a real one. Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a
// proxy that serves wizard-ux web/core at /wizard-os-home/core/ (see long-press-menu.browser.cjs).
// Headless Chromium does not run Android's own long-press selection or handle drags, so the test does what Android does
// to the page: it sets the DOM selection under the finger and grows it one line at a time, as a dragged handle does.
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.QA_BASE||'http://127.0.0.1:8762/',api=process.env.QA_API||'http://127.0.0.1:8761';
const call=(route,body)=>fetch(api+'/api/'+route,{method:'POST',headers:{'Content-Type':'application/json',Origin:api},body:JSON.stringify(body)});
const NOTE='QA108 Select';
const body=['Pack the **blue bag** and the *small* tent before Friday.','','- [ ] Book the ~~train~~ bus','- Call [the hostel](https://example.com/hostel) about [[Check-in]]','','## Day one','','Walk to the `old harbour` and eat **fish**.','','> A quote with **bold** inside.','',...Array.from({length:40},(_,i)=>`Paragraph ${i} with **bold ${i}** and a [link](https://example.com/${i}) here.`)].join('\n');
const ok=t=>console.log('PASS',t);
(async()=>{
 await call('note',{path:NOTE+'.md',content:body});
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox','--overscroll-history-navigation=0','--disable-features=OverscrollHistoryNavigation']});
 // (Chrome's own swipe-to-go-back would turn an unclaimed sideways drag into Back; Notes runs framed in Wizard, where it doesn't.)
 const errors=[];
 const watch=p=>{p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/crash|before initialization/i.test(m.text()))errors.push(m.text());});};
 // Open the QA note (the app reopens the last note; check the title).
 const openNote=async(p,phone)=>{await p.goto(base);await p.waitForTimeout(1500);
  if(await p.locator('#title').inputValue().catch(()=>'')===NOTE)return;
  if(phone&&!(await p.locator('#sidebar').evaluate(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.left>=0;}))){await p.locator('#back').tap();await p.waitForTimeout(400);}
  const row=p.locator('.entry',{hasText:NOTE}).first().locator('.open');if(phone)await row.tap();else await row.click();await p.waitForTimeout(1200);
  assert.equal(await p.locator('#title').inputValue(),NOTE);};
 // Grow a selection from the start of "Pack the" down line by line; report how far the text under it moved.
 const grow=p=>p.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),main=document.getElementById('main'),sel=getSelection();
  const lineOf=t=>[...document.querySelectorAll('#source .cm-line')].find(l=>l.textContent.includes(t));
  const textEnd=l=>{const w=document.createTreeWalker(l,NodeFilter.SHOW_TEXT);let last=null,n;while((n=w.nextNode()))last=n;return last;};
  const where=(node,off)=>{const r=document.createRange();r.setStart(node,off);r.setEnd(node,Math.min(off+1,node.length));const b=r.getBoundingClientRect();return {x:b.x,y:b.y+main.scrollTop};};
  const first=document.createTreeWalker(lineOf('Pack the'),NodeFilter.SHOW_TEXT).nextNode();
  const start=where(first,0),top=main.scrollTop;let worst=0,dropped=0,scrolled=0;
  sel.setBaseAndExtent(first,0,first,4);await wait(150);
  const lines=[...document.querySelectorAll('#source .cm-line')];const from=lines.findIndex(l=>l.textContent.includes('Pack the'));
  for(let i=from+1;i<from+16&&i<lines.length;i++){const last=textEnd(lines[i]);if(!last)continue;const off=Math.min(3,last.length-1),a=where(last,off);
   sel.extend(last,off);await wait(120);
   if(!last.isConnected){dropped++;continue;}
   const n=where(last,off);worst=Math.max(worst,Math.abs(n.x-a.x),Math.abs(n.y-a.y));scrolled=Math.max(scrolled,Math.abs(main.scrollTop-top));}
  const s=where(first,0);
  return {worst:Math.round(worst),dropped,scrolled,anchor:Math.round(Math.max(Math.abs(s.x-start.x),Math.abs(s.y-start.y))),
   revealed:document.querySelectorAll('#source .cm-lp-active').length,sel:String(sel)};});
 try{
  // ---- Phone (Pixel 5, CodeMirror on EditContext like Android) ----
  const c=await b.newContext({...devices['Pixel 5'],viewport:{width:412,height:860}});
  await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
  const p=await c.newPage(),s=await c.newCDPSession(p);watch(p);
  await openNote(p,true);
  // 1. A caret first (a tap), then the selection grows over 15 lines: nothing moves, drops or scrolls under it.
  await p.locator('#source .cm-line',{hasText:'Pack the'}).first().tap({position:{x:12,y:10}});await p.waitForTimeout(400);
  const g=await grow(p);
  assert.equal(g.worst,0,'text under the growing selection stays put: '+JSON.stringify(g));assert.equal(g.dropped,0,'selection end never redrawn');
  assert.equal(g.scrolled,0,'the note does not scroll by itself while selecting');assert.equal(g.anchor,0,'selection start stays put');
  assert.ok(g.revealed<=1,'no new line turns into Markdown source while selected');ok('phone: selection grows over 15 lines with nothing moving ('+JSON.stringify({...g,sel:undefined})+')');
  // The highlight is visible (it was transparent wherever the shell's accent variable was not set).
  const hl=await p.evaluate(()=>[...document.querySelectorAll('#source .cm-selectionBackground')].map(e=>getComputedStyle(e).backgroundColor));
  assert.ok(hl.length&&hl.every(c=>c!=='rgba(0, 0, 0, 0)'&&c!=='transparent'),'selection highlight is drawn: '+hl);ok('phone: the highlight shows ('+hl[0]+')');
  // 2. Copy gives exactly the highlighted (shown) text; pasting it back into Notes keeps the Markdown.
  const picked=await p.evaluate(()=>{const lines=[...document.querySelectorAll('#source .cm-line')];const a=lines.find(l=>l.textContent.includes('Book the')),z=lines.find(l=>l.textContent.includes('Walk to'));
   const tw=l=>document.createTreeWalker(l,NodeFilter.SHOW_TEXT);const af=tw(a).nextNode();let zl=null,n;const w=tw(z);while((n=w.nextNode()))zl=n;getSelection().setBaseAndExtent(af,0,zl,zl.length);return null;});
  await p.waitForTimeout(200);
  await p.keyboard.press('Control+C');await p.waitForTimeout(200);
  const clip=await p.evaluate(()=>navigator.clipboard.readText());
  // Links collapse to their label only with the tables-and-links switch on; either way Copy gives what shows.
  const link=await p.evaluate(()=>document.querySelector('#source .cm-lp-link[data-href]')?'the hostel':'[the hostel](https://example.com/hostel)');
  assert.equal(clip,'Book the train bus\n• Call '+link+' about Check-in\n\nDay one\n\nWalk to the old harbour and eat fish.','copied text is what is highlighted');ok('phone: Copy gives exactly the highlighted text');
  // Paste it on the empty line under the first paragraph.
  await p.evaluate(()=>{const lines=[...document.querySelectorAll('#source .cm-line')];const i=lines.findIndex(l=>l.textContent.includes('Pack the'));getSelection().setBaseAndExtent(lines[i+1],0,lines[i+1],0);});
  await p.waitForTimeout(200);await p.keyboard.press('Control+V');
  const chunk='Book the ~~train~~ bus\n- Call [the hostel](https://example.com/hostel) about [[Check-in]]\n\n## Day one\n\nWalk to the `old harbour` and eat **fish**.';
  let pasted='';for(let i=0;i<20&&pasted.split(chunk).length<3;i++){await p.waitForTimeout(500);pasted=(await (await fetch(api+'/api/note?path='+encodeURIComponent(NOTE+'.md'))).json()).content;}
  assert.equal(pasted.split(chunk).length,3,'paste back into Notes keeps the Markdown: '+JSON.stringify(pasted.slice(0,300)));
  ok('phone: pasting it back into a note keeps the Markdown');
  await call('delete',{path:NOTE+'.md'});await call('note',{path:NOTE+'.md',content:body});
  await openNote(p,true);
  // 3. Reading: native selection copies its text.
  await p.locator('#mode').tap();await p.waitForTimeout(400);
  const readSel=await p.evaluate(()=>{const n=[...document.querySelectorAll('#read p')].find(x=>x.textContent.includes('Pack the'));const r=document.createRange();r.selectNodeContents(n);getSelection().removeAllRanges();getSelection().addRange(r);return String(getSelection());});
  await p.keyboard.press('Control+C');await p.waitForTimeout(200);
  assert.equal((await p.evaluate(()=>navigator.clipboard.readText())).trim(),readSel.trim());ok('phone: Reading copies exactly its highlighted text');
  await p.locator('#mode').tap();await p.waitForTimeout(400);
  // 4. Note actions sheet closed by every route: note text still selects afterwards.
  const selects=async route=>{await p.waitForTimeout(300);
   const r=await p.evaluate(async()=>{const l=[...document.querySelectorAll('#source .cm-line')].find(x=>x.textContent.includes('Walk to'));document.dispatchEvent(new Event('selectstart',{cancelable:true}));
    const t=document.createTreeWalker(l,NodeFilter.SHOW_TEXT).nextNode();getSelection().setBaseAndExtent(t,0,t,t.length);await new Promise(r=>setTimeout(r,200));return {sheet:document.getElementById('sheet').open,sel:String(getSelection())};});
   assert.equal(r.sheet,false,route+': sheet closed');assert.ok(r.sel.length>3,route+': note text still selects ('+JSON.stringify(r)+')');ok('phone: after '+route+', note text still selects');
   await p.evaluate(()=>getSelection().removeAllRanges());};
  const actions=async()=>{await p.locator('#note-menu').tap();await p.waitForTimeout(300);await p.locator('#sheet-body button',{hasText:'Note actions…'}).tap();await p.waitForTimeout(400);
   assert.equal(await p.locator('#sheet-title').textContent(),NOTE);assert.equal(await p.evaluate(()=>{const s=getSelection();return String(s);}),'');};
  await actions();await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:845}]});await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await selects('an outside tap');
  await actions();await p.evaluate(()=>window.WizardApp.back.handle?window.WizardApp.back.handle():history.back());await p.waitForTimeout(300);if(await p.evaluate(()=>document.getElementById('sheet').open))await p.keyboard.press('Escape');await selects('Back');
  await actions();await p.locator('#close-sheet').tap();await selects('the ✕ button');
  await actions();await p.keyboard.press('Escape');await selects('Escape');
  await actions();await p.locator('#sheet-body button',{hasText:'Rename'}).tap();await p.waitForTimeout(300);await p.locator('#sheet-body button',{hasText:'Cancel'}).tap();await selects('picking Rename, then Cancel');
  await actions();await p.locator('#sheet-body button',{hasText:'Move to…'}).tap();await p.waitForTimeout(300);assert.notEqual(await p.locator('#sheet-title').textContent(),NOTE);await p.locator('#close-sheet').tap();await selects('opening another sheet (Move to…)');
  // The sheet closed straight through the dialog (no Notes handler at all) still leaves selection working.
  await actions();await p.evaluate(()=>document.getElementById('sheet').close());await selects('the dialog closing on its own');
  // 5. Drawer vs selection.
  const drawerOpen=()=>p.evaluate(()=>{const r=document.getElementById('sidebar').getBoundingClientRect();return r.width>0&&r.right>40&&r.left>-10;});
  const where=await p.locator('#source .cm-line',{hasText:'Paragraph 1 '}).first().boundingBox();
  const drag=async({hold=0,select=false})=>{const x=60,y=where.y+where.height/2;await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   if(hold)await p.waitForTimeout(hold);
   if(select)await p.evaluate(([x,y])=>{const r=document.caretRangeFromPoint(x,y);const n=r.startContainer;getSelection().setBaseAndExtent(n,Math.max(0,r.startOffset-2),n,Math.min(n.length,r.startOffset+3));},[x,y]);
   for(let i=1;i<=12;i++){await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+i*18,y}]});await p.waitForTimeout(16);}
   await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(500);};
  assert.equal(await drawerOpen(),false);
  await drag({hold:600,select:true});assert.equal(await drawerOpen(),false,'long-press then sideways drag over text does not open the drawer');ok('phone: long-press + sideways drag selects, drawer stays shut');
  await p.evaluate(()=>getSelection().removeAllRanges());await p.locator('#source .cm-line',{hasText:'Paragraph 3 '}).first().tap();await p.waitForTimeout(300);
  await drag({hold:600});assert.equal(await drawerOpen(),false,'a held finger (long-press) moved sideways does not open the drawer');ok('phone: held finger then drag never opens the drawer');
  await drag({select:true});assert.equal(await drawerOpen(),false,'a drag while text gets selected does not open the drawer');ok('phone: selection appearing during a drag keeps the drawer shut');
  await p.evaluate(()=>getSelection().removeAllRanges());await p.locator('#source .cm-line',{hasText:'Paragraph 3 '}).first().tap();await p.waitForTimeout(300);
  await drag({});assert.equal(await drawerOpen(),true,'a plain swipe over unselected text opens the drawer');ok('phone: plain swipe over text still opens the drawer');
  await c.close();
  // ---- Desktop, wide and narrow ----
  for(const vp of [{width:1440,height:900},{width:900,height:800}]){
   const d=await b.newContext({viewport:vp});await d.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
   const q=await d.newPage();watch(q);await openNote(q,false);
   await q.locator('#source .cm-line',{hasText:'Pack the'}).first().click({position:{x:5,y:8}});await q.waitForTimeout(300);
   const dg=await grow(q);
   assert.equal(dg.worst,0,vp.width+': text stays put '+JSON.stringify(dg));assert.equal(dg.dropped,0);assert.equal(dg.anchor,0);ok(vp.width+': selection grows over 15 lines with nothing moving');
   // A real mouse drag across lines selects them (a click first: a press inside the old selection would drag its text).
   await q.locator('#source .cm-line',{hasText:'Paragraph 9 '}).first().click();await q.waitForTimeout(200);
   await q.locator('#source .cm-line',{hasText:'Paragraph 5 '}).first().scrollIntoViewIfNeeded();await q.waitForTimeout(200);
   const l1=await q.locator('#source .cm-line',{hasText:'Paragraph 2 '}).first().boundingBox(),l2=await q.locator('#source .cm-line',{hasText:'Paragraph 5 '}).first().boundingBox();
   await q.mouse.move(l1.x+4,l1.y+l1.height/2);await q.mouse.down();for(let i=1;i<=10;i++)await q.mouse.move(l1.x+4+(l2.x+120-l1.x)*i/10,l1.y+(l2.y-l1.y)*i/10+l1.height/2);await q.mouse.up();await q.waitForTimeout(200);
   const mouse=await q.evaluate(()=>String(getSelection()));assert.match(mouse,/^Paragraph 2[\s\S]*Paragraph 5/,'mouse drag selects: '+mouse.slice(0,80));ok(vp.width+': mouse drag-select across lines works');
   await q.keyboard.press('Control+C');await q.waitForTimeout(150);
   assert.match(await q.evaluate(()=>navigator.clipboard.readText()),/^Paragraph 2 with .* here\.\nParagraph 3 with bold 3 and a /);ok(vp.width+': Copy gives the shown text (the line the press started on shows its source, as on screen)');
   // Shift+arrows grow the selection from the caret.
   await q.locator('#source .cm-line',{hasText:'Paragraph 8 '}).first().click({position:{x:5,y:8}});await q.keyboard.press('Home');await q.waitForTimeout(200);
   for(let i=0;i<3;i++)await q.keyboard.press('Shift+ArrowDown');for(let i=0;i<4;i++)await q.keyboard.press('Shift+ArrowRight');await q.waitForTimeout(200);
   const kb=await q.evaluate(()=>String(getSelection()));assert.match(kb,/^Paragraph 8[\s\S]*Paragraph 10 [\s\S]*\nPara/,'Shift+arrow selects: '+JSON.stringify(kb.slice(0,120)));ok(vp.width+': Shift+arrow selection works');
   await d.close();
  }
  assert.deepEqual(errors,[],'no page errors');
  console.log('ALL PASS');
 }finally{await b.close();await call('delete',{path:NOTE+'.md'}).catch(()=>{});}
})().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
