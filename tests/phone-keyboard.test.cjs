// Return at the top of a note on an Android phone (notes#133, after #66 and #110), through the keyboard's own path.
// Runs in `npm test`: starts app/server.py on a scratch vault and drives the real page in Chrome as a phone. Input goes
// in the way a phone keyboard's does (the browser's IME channel: re-open the word at the caret, commit text), never as
// made-up events: the keyboard keeps its own copy of the text and the caret (EditContext), and that copy was the bug.
// Chrome: QA_CHROME, or one installed on this machine. Without one it is skipped here but fails in CI.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('fs'),os=require('os'),path=require('path'),http=require('http'),net=require('net'),{spawn}=require('child_process');
const {chromium}=require('playwright-core');
const ROOT=path.join(__dirname,'..'),CHROME=[process.env.QA_CHROME,'/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium'].find(p=>p&&fs.existsSync(p));
const para=i=>`Paragraph ${i} begins here. This is an older sentence number ${i} that goes on for a while so that it wraps across several lines on a phone screen. It ends here.`;
const LONG=Array.from({length:25},(_,i)=>para(i+1)).join('\n\n')+'\n';
const UA='Mozilla/5.0 (Linux; Android 15; SM-S938B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
// What Notes uses of the shell's shared client (wizard-ux web/core/app-client.js), which is not in this repo.
const CLIENT=`window.WizardApp={ready(){},theme:{get(){},onChange(){}},back:{push:()=>()=>{},register(){}},update:{hold:()=>({release(){}})},share:{async text(){}},titlebar:{set:async()=>{}}};`;

const freePort=()=>new Promise(done=>{const s=net.createServer().listen(0,'127.0.0.1',()=>{const {port}=s.address();s.close(()=>done(port));});});
async function until(what,ask,ms=20000){const end=Date.now()+ms;let last;do{last=await ask();if(last)return last;await new Promise(r=>setTimeout(r,60));}while(Date.now()<end);throw new Error('Timed out: '+what);}

async function startNotes(){
 const data=fs.mkdtempSync(path.join(os.tmpdir(),'notes-keyboard-')),port=await freePort(),base=`http://127.0.0.1:${port}`;
 const server=spawn('python3',['app/server.py'],{cwd:ROOT,env:{...process.env,HOST:'127.0.0.1',PORT:String(port),DATA_DIR:data,PYTHONDONTWRITEBYTECODE:'1'},stdio:'ignore'});
 const headers={'Content-Type':'application/json',Origin:base},at=name=>base+'/api/note?path='+encodeURIComponent(name);
 await until('Notes starts',()=>fetch(base+'/healthz').then(r=>r.ok,()=>false));
 return {base,
  async put(name,content){const r=await fetch(at(name)),had=r.ok?await r.json():null;
   const w=await fetch(had?at(name):base+'/api/note',{method:had?'PUT':'POST',headers,body:JSON.stringify({path:name,content,...(had?{rev:had.rev}:{})})});assert.ok(w.ok,'note written');},
  saved:async name=>(await (await fetch(at(name))).json()).content,
  stop(){server.kill();fs.rmSync(data,{recursive:true,force:true});}};
}

// A phone with Notes open. `caret` is where Notes has it, `told` where the keyboard has it.
async function phone(browser,notes){
 const context=await browser.newContext({viewport:{width:412,height:844},hasTouch:true,isMobile:true,userAgent:UA,serviceWorkers:'block'}),p=await context.newPage(),cdp=await context.newCDPSession(p);
 await context.route('**/wizard-os-home/core/app-client.js',r=>r.fulfill({contentType:'application/javascript',body:CLIENT}));
 await context.route('**/wizard-os-home/core/app-identity.js',r=>r.fulfill({contentType:'application/javascript',body:''}));
 const screen=async open=>{await p.setViewportSize({width:412,height:open?520:844});await p.waitForTimeout(200);};
 const state=()=>p.evaluate(async()=>{const {EditorView}=await import('./vendor/live-preview.js'),c=document.querySelector('#source .cm-content'),v=EditorView.findFromDOM(c),k=c.editContext;
  return {caret:v.state.selection.main.head,told:k.selectionStart,sameText:k.text===v.state.doc.toString(),text:v.state.doc.toString(),scroll:Math.round(document.getElementById('main').scrollTop),body:document.activeElement===c};});
 const me={p,state,
  async start(){await p.goto(notes.base);await p.locator('#tree').getByText('Long',{exact:true}).waitFor();},
  async open(name,text){if(await p.evaluate(()=>document.getElementById('sidebar').inert))await p.locator('#back').click();
   await p.locator('#tree').getByText(name,{exact:true}).click();await until(name+' opens',async()=>(await state()).text===text);await p.waitForTimeout(400);},
  async tap(x,y){await p.touchscreen.tap(x,y);await p.waitForTimeout(200);await screen(true);},
  async closeKeyboard(){await p.evaluate(()=>document.activeElement.blur());await screen(false);},
  type:text=>cdp.send('Input.insertText',{text}),
  // Write a letter in paragraph 11 and put the keyboard away: the old caret lower down.
  async editLow(){await p.evaluate(()=>{document.getElementById('main').scrollTop=1500;});await p.waitForTimeout(300);await me.tap(150,300);await me.type('z');
   await until('typed',async()=>(await state()).text.length===LONG.length+1);const s=await state();assert.ok(s.caret>1000,'the old caret is mid-note');await me.closeKeyboard();return s.text;},
  async toTop(){const move=(type,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:y===undefined?[]:[{x:200,y}]});
   for(let k=0;k<12&&(await state()).scroll>0;k++){await move('touchStart',150);for(let i=1;i<=12;i++)await move('touchMove',150+i*30);await move('touchEnd');await p.waitForTimeout(200);}
   assert.equal((await state()).scroll,0,'scrolled to the top');},
  // Android keyboards re-open the word at the caret they were told before the next key.
  async word(){const w=await p.evaluate(()=>{const c=document.querySelector('#source .cm-content');if(document.activeElement!==c)return null;const k=c.editContext,at=k.selectionStart;let from=at,to=at;
    while(from>0&&/\w/.test(k.text[from-1]))from--;while(to<k.text.length&&/\w/.test(k.text[to]))to++;return {text:k.text.slice(from,to),at:at-from,from,to};});
   if(w?.text){await cdp.send('Input.imeSetComposition',{text:w.text,selectionStart:w.at,selectionEnd:w.at,replacementStart:w.from,replacementEnd:w.to});await p.waitForTimeout(80);}},
  async enter(how){if(how==='word'){await me.word();await p.keyboard.press('Enter');}else await me.type('\n');await p.waitForTimeout(150);},
  close:()=>context.close()};
 return me;
}

// How the note came to be on screen; each leaves (or once left) a caret mid-note. Returns the text it then has.
const AGAIN='edited lower down, then opened again';
const STATES={
 async [AGAIN](me,notes){await me.open('Long',LONG);const text=await me.editLow();await until('saved',async()=>await notes.saved('Long.md')===text);
  await me.open('Other','Another note\n');await me.open('Long',text);return text;},
 async 'a newer copy arrived'(me,notes){await me.open('Long',LONG);const typed=await me.editLow();await until('saved',async()=>await notes.saved('Long.md')===typed);await me.p.waitForTimeout(300);
  const text=typed+'\nAdded elsewhere\n';await notes.put('Long.md',text);await until('it shows',async()=>{await me.p.evaluate(()=>{window.dispatchEvent(new Event('focus'));});return (await me.state()).text===text;});return text;},
 async 'after a reload'(me,notes){await me.open('Long',LONG);const text=await me.editLow();await until('saved',async()=>await notes.saved('Long.md')===text);
  await me.p.waitForTimeout(700);await me.p.reload();await until('it is back',async()=>await me.p.locator('#source .cm-content').isVisible()&&(await me.state()).text===text);await me.p.waitForTimeout(400);return text;},
 async 'an unsaved draft came back'(me){await me.p.route('**/api/note?*',r=>r.request().method()==='PUT'?r.fulfill({status:503,contentType:'application/json',body:'{"error":"No"}'}):r.fallback());
  await me.open('Long',LONG);const text=await me.editLow();await me.p.waitForTimeout(900);await me.p.reload();
  await until('the draft is back',async()=>await me.p.locator('#source .cm-content').isVisible()&&(await me.state()).text===text);await me.p.waitForTimeout(400);await me.p.unroute('**/api/note?*');return text;},
};

test('return at the top of a note lands at the tap on an Android phone',{skip:!CHROME&&!process.env.CI&&'no Chrome here (set QA_CHROME)',timeout:200000},async t=>{
 assert.ok(CHROME,'Chrome is installed');
 const notes=await startNotes(),browser=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
 try{
  for(const [name,arrive] of Object.entries(STATES))for(const [spot,how] of [['title','word'],['start of the body','word'],...(arrive===STATES[AGAIN]?[['start of the body','commit'],['first line','word']]:[])])await t.test(`${name}: ${spot}, ${how}`,async()=>{
   await notes.put('Long.md',LONG);await notes.put('Other.md','Another note\n');
   const me=await phone(browser,notes);
   try{
    await me.start();const text=await arrive(me,notes);await me.toTop();
    if(spot==='title'){const b=await me.p.locator('#title').boundingBox();await me.tap(b.x+b.width-20,b.y+b.height/2);}
    else{const b=await me.p.locator('#source .cm-line').first().boundingBox();await me.tap(b.x+(spot==='first line'?140:1),b.y+12);}
    const before=await me.state(),at=spot==='title'?0:before.caret;
    if(spot==='title')assert.equal(before.body,false,'the title has the keyboard');
    else{assert.ok(spot==='first line'?at>0&&at<40:at===0,'the tap put the caret there');assert.equal(before.told,at,'the keyboard was told where the caret is');assert.ok(before.sameText,'the keyboard has this text');}
    for(let k=0;k<3;k++)await me.enter(how);
    const want=text.slice(0,at)+'\n\n\n'+text.slice(at),after=await me.state();
    assert.equal(after.text,want,'three new lines at the tap, nothing else moved');assert.ok(after.caret>=at&&after.caret<=at+3,'the caret stays there');assert.equal(after.told,after.caret);
    assert.ok(Math.abs(after.scroll-before.scroll)<=28,`the view stays put (${before.scroll} -> ${after.scroll})`);
    await me.closeKeyboard();await until('the new lines are saved',async()=>await notes.saved('Long.md')===want);
   }finally{await me.close();}
  });
 }finally{await browser.close();notes.stop();}
});
