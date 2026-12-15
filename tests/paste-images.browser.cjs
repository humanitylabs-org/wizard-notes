// Paste or drop images into a note (notes#92). QA only: run against a scratch vault, never a real one.
// Needs Notes plus the shell core (WizardApp) on QA_BASE, e.g. app/server.py behind a proxy that serves
// wizard-ux web/core at /wizard-os-home/core/. QA_API: the app's own origin (writes need Origin == Host).
// QA_VAULT: the scratch vault folder (to check the saved file). QA_SWITCH=off checks that nothing changes when off.
// Runs on desktop Chrome and on an Android phone profile (CodeMirror uses EditContext there).
const {chromium,devices}=require(process.env.QA_PLAYWRIGHT||'@playwright/test');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const base=process.env.QA_BASE||'http://127.0.0.1:8890/',api=process.env.QA_API||'http://127.0.0.1:8889',vault=process.env.QA_VAULT;
const on=process.env.QA_SWITCH!=='off';
// A real 60x40 PNG (solid colour), as a screenshot on the clipboard would be.
function png(w,h,[r,g,b]){const crcT=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c>>>0;}
 const crc=buf=>{let c=0xffffffff;for(const x of buf)c=crcT[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
 const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]),c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c]);};
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=2;
 const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)raw.set([r,g,b],y*(w*3+1)+1+x*3);
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
const PNG=png(60,40,[220,40,40]).toString('base64');
const START='# Shots\n\nBefore after\n';
async function put(p,content){const h={'Content-Type':'application/json',Origin:api};const r=await fetch(api+'/api/note?path='+encodeURIComponent(p));
 if(r.status===404)return fetch(api+'/api/note',{method:'POST',headers:h,body:JSON.stringify({path:p,content})});const n=await r.json();
 return fetch(api+'/api/note',{method:'PUT',headers:h,body:JSON.stringify({path:p,rev:n.rev,content})});}
const saved=async p=>(await (await fetch(api+'/api/note?path='+encodeURIComponent(p))).json()).content;
const flip=async v=>{const r=await fetch(api+'/api/switches',{method:'POST',headers:{'Content-Type':'application/json','X-Wizard-Switch':'1',Origin:api},body:JSON.stringify({id:'paste-images',on:v})});assert.ok(r.ok||!v,'switch flip');};
(async()=>{
 await flip(on);
 const b=await chromium.launch({...(process.env.QA_CHROME?{executablePath:process.env.QA_CHROME}:{}),args:['--no-sandbox']}),checks=[];
 for(const kind of ['desktop','phone']){
  const c=await b.newContext(kind==='phone'?{...devices['Pixel 5'],viewport:{width:412,height:860},hasTouch:true,isMobile:true,bypassCSP:true}:{viewport:{width:1280,height:800},bypassCSP:true}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error'&&/crash|before initialization|is not defined/i.test(m.text()))errors.push(m.text());});
  const editor=fn=>p.evaluate(async fn=>{const {EditorView}=await import('./vendor/live-preview.js');const v=EditorView.findFromDOM(document.querySelector('#source .cm-editor'));return new Function('v','return ('+fn+')(v)')(v);},String(fn));
  const open=async()=>{await put('Shots.md',START);await p.goto(base);await p.waitForTimeout(700);
   if(kind==='phone'&&!await p.locator('#sidebar button',{hasText:'Shots'}).first().isVisible())await p.locator('#back').click().catch(()=>{});
   await p.locator('button',{hasText:'Shots'}).first().click();await p.waitForSelector('#source .cm-content');await p.waitForTimeout(500);
   await p.locator('#source .cm-content').click();await editor(v=>{v.dispatch({selection:{anchor:v.state.doc.toString().indexOf('after')}});return 1;});};
  // data: {files:[[base64,type,name]], text:{type:value}}; how: paste | drop
  const send=(how,data)=>p.evaluate(({how,data})=>{const c=document.querySelector('#source .cm-content'),dt=new DataTransfer();
   for(const [b64,type,name] of data.files||[]){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);dt.items.add(new File([u],name,{type}));}
   for(const [k,v] of Object.entries(data.text||{}))dt.setData(k,v);
   let ev;if(how==='paste')ev=new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true});
   else{const r=c.querySelector('.cm-line').getBoundingClientRect();ev=new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true,clientX:r.left+2,clientY:r.top+r.height/2});}
   c.dispatchEvent(ev);return ev.defaultPrevented;},{how,data});
  const doc=()=>editor(v=>v.state.doc.toString());
  const files=()=>vault&&fs.existsSync(path.join(vault,'Attachments'))?fs.readdirSync(path.join(vault,'Attachments')):[];
  // 1. A screenshot on the clipboard (only an image).
  await open();const before=files();await send('paste',{files:[[PNG,'image/png','image.png']]});await p.waitForTimeout(1500);
  const d=await doc();
  if(!on){assert.equal(d,START,`${kind}: switch off, pasting an image changes nothing`);assert.deepEqual(files(),before,`${kind}: switch off, no file saved`);checks.push(`${kind}: switch off, an image paste changes nothing (as today)`);
   await send('paste',{text:{'text/plain':'plain words'}});await p.waitForTimeout(300);assert.ok((await doc()).includes('lain words'),`${kind}: switch off, text paste as before`);checks.push(`${kind}: switch off, text paste as before`);assert.deepEqual(errors,[],`${kind}: no page errors`);await c.close();continue;}
  const m=d.match(/!\[\[(Pasted image \d{14}(?: \d+)?\.png)\]\]/);
  assert.ok(m,`${kind}: embed inserted, got ${JSON.stringify(d)}`);assert.ok(d.startsWith('# Shots\n\nBefore '+m[0]),`${kind}: at the caret: ${JSON.stringify(d)}`);
  if(vault){const f=path.join(vault,'Attachments',m[1]);assert.ok(fs.existsSync(f),`${kind}: file in Attachments/`);assert.equal(fs.readFileSync(f).toString('base64'),PNG,`${kind}: same bytes`);}
  await p.waitForFunction(()=>{const i=document.querySelector('#source .cm-lp-image img');return i&&i.complete&&i.naturalWidth>0;},null,{timeout:5000});
  checks.push(`${kind}: pasted screenshot -> ${m[0]} at the caret, file in Attachments/, image shows inline`);
  await p.waitForTimeout(2500);assert.equal(await saved('Shots.md'),d,`${kind}: saved`);checks.push(`${kind}: note saved with the embed`);
  // One undo takes it back.
  await p.locator('#source .cm-content').focus();await p.keyboard.press('Control+z');await p.waitForTimeout(300);
  assert.equal(await doc(),START,`${kind}: one undo removes the embed`);checks.push(`${kind}: one undo removes the embed`);
  // 2. Text plus an image (copied from a web page): today's text paste.
  await open();await send('paste',{files:[[PNG,'image/png','image.png']],text:{'text/plain':'some words','text/html':'<p>some words</p><img src="x.png">'}});await p.waitForTimeout(1200);
  assert.ok((await doc()).includes('ome words')&&!(await doc()).includes('![['),`${kind}: text + image keeps the text paste`);checks.push(`${kind}: text + image keeps today's text paste`);
  // 3. Chrome's "Copy image" (image + an <img> HTML, no text): the image.
  await open();await send('paste',{files:[[PNG,'image/png','image.png']],text:{'text/html':'<meta charset="utf-8"><img src="https://example.com/a.png">'}});await p.waitForTimeout(1500);
  assert.match(await doc(),/!\[\[Pasted image \d{14}( \d+)?\.png\]\]/,`${kind}: Copy image pastes the image`);checks.push(`${kind}: browser "Copy image" pastes the image`);
  // 4. Dropping an image file keeps its name.
  await open();await send('drop',{files:[[PNG,'image/png','holiday photo.png']]});await p.waitForTimeout(1500);
  assert.match(await doc(),/!\[\[holiday photo( \d+)?\.png\]\]/,`${kind}: dropped file embedded`);checks.push(`${kind}: dropped file -> ${(await doc()).match(/!\[\[[^\]]+\]\]/)[0]}`);
  // 5. Android's keyboard clipboard: an insertFromPaste with the picture in its dataTransfer (no paste event).
  await open();const taken=await p.evaluate(b64=>{const c=document.querySelector('#source .cm-content'),dt=new DataTransfer(),bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
   dt.items.add(new File([u],'image.png',{type:'image/png'}));const ev=new InputEvent('beforeinput',{inputType:'insertFromPaste',dataTransfer:dt,bubbles:true,cancelable:true});c.dispatchEvent(ev);return ev.defaultPrevented;},PNG);
  await p.waitForTimeout(1500);assert.ok(taken,`${kind}: keyboard insert taken`);assert.match(await doc(),/!\[\[Pasted image \d{14}( \d+)?\.png\]\]/,`${kind}: keyboard clipboard picture inserted`);checks.push(`${kind}: keyboard clipboard (insertFromPaste) picture inserted`);
  // 6. The real clipboard and the paste key (desktop): what a person does after taking a screenshot.
  if(kind==='desktop'){await c.grantPermissions(['clipboard-read','clipboard-write']);await open();
   await p.evaluate(async b64=>{const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);await navigator.clipboard.write([new ClipboardItem({'image/png':new Blob([u],{type:'image/png'})})]);},PNG);
   await p.keyboard.press('Control+v');await p.waitForTimeout(1500);assert.match(await doc(),/^# Shots\n\nBefore !\[\[Pasted image \d{14}( \d+)?\.png\]\]after/,`${kind}: Ctrl+V of a real clipboard image`);checks.push(`${kind}: Ctrl+V with a real clipboard screenshot inserts it`);}
  // 7. A refused file says so.
  await open();await send('paste',{files:[[Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64'),'image/svg+xml','x.svg']]});await p.waitForTimeout(800);
  const said=await p.evaluate(()=>document.getElementById('notice').textContent);assert.match(said,/Notes can add PNG.*not one/,`${kind}: refused file says why (${said})`);assert.equal(await doc(),START,`${kind}: nothing inserted for a refused file`);
  checks.push(`${kind}: an SVG is refused with: ${said}`);
  assert.deepEqual(errors,[],`${kind}: no page errors`);checks.push(`${kind}: no page or editor errors`);
  await c.close();
 }
 await b.close();console.log(checks.join('\n'));console.log('PASS');
})().catch(e=>{console.error(e);process.exit(1);});
