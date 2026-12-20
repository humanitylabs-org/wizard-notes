// notes-local features (notes#70, on for everyone since its switch-default): the pure parts, and that the switch is gone.
// The browser acceptance for all five asks is tests/notes-local.browser.cjs.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=__dirname+'/../',source=fs.readFileSync(root+'web/app.js','utf8');
const context=vm.createContext({});vm.runInContext(source.slice(source.indexOf('function transformText('),source.indexOf('function format(')),context);
const enter=text=>{const r=context.continueList(text,text.length,text.length);return r&&[r.text,r.start];};
test('Enter on an empty nested bullet moves it out one level, to its parent item',()=>{
 assert.deepEqual(enter('- top\n  - '),['- top\n- ',8]);
 assert.deepEqual(enter('- a\n  - b\n    - '),['- a\n  - b\n  - ',14]);
 assert.deepEqual(enter('1. first\n   - '),['1. first\n2. ',12],'under a numbered item it becomes the next number');
 assert.deepEqual(enter('- a\n\t- [ ] '),['- a\n- [ ] ',10],'a task stays a task, a tab is one level');
 assert.deepEqual(enter('- a\n  - b\n  continued\n  - '),['- a\n  - b\n  continued\n- ',24],'continuation lines are skipped');
 // An item with text after the caret is not empty: the notes#66 rule (a new item above) still holds.
 assert.equal(context.continueList('- a\n  - x',8,8).text,'- a\n  - \n  - x');
});
test('only an empty top-level bullet drops its marker',()=>{for(const text of ['- ','1. ','- [ ] ','- a\n- '])assert.equal(enter(text)[0],text.slice(0,text.lastIndexOf('\n')+1));});
test('Move line uses CodeMirror move.line (never an input event, so no autocapitalising)',()=>{
 assert.match(source,/createLiveEditor\(\$\('source'\),\{transform:transformText,continueList,/);
 const lp=fs.readFileSync(root+'editor/live-preview.mjs','utf8');
 assert.match(lp,/import \{[^}]*moveLineUp, moveLineDown\} from '@codemirror\/commands'/);
 assert.match(lp,/const moveLine=dir=>\{[^}]*\(dir<0\?moveLineUp:moveLineDown\)\(view\)/);
 assert.match(lp,/tr\.isUserEvent\('input'\)&&!tr\.isUserEvent\('input\.autocap'\)/,'autocap only follows input events');
 assert.match(fs.readFileSync(root+'web/vendor/live-preview.js','utf8'),/move\.line/,'vendor bundle rebuilt with move line');
 assert.match(source,/if\(kind==='up'\|\|kind==='down'\)editor\.moveLine\(kind==='up'\?-1:1\)/);
});
test('on for everyone: bullet-first bar with Move line, name on top, tools at the bottom, filled carets, Rearrange; no switch left',()=>{
 assert.doesNotMatch(source,/parity|BAR_OFF|'⌄'/);
 assert.match(source,/for\(const kind of \['bullet','checkbox','indent','outdent','up','down','undo','redo','numbered','bold','italic','link','span'\]\)\$\('formatting'\)\.append\(fmt\[kind\]\)/);
 assert.match(source,/side\.prepend\(side\.querySelector\('\.vault-footer'\)\);side\.append\(side\.querySelector\('\.vault-tools'\)\)/);
 assert.match(source,/n\.type==='folder'\?\(expanded\.has\(n\.path\)\?'▾':'▸'\):''/);assert.match(source,/state\.rearrange=!!on;/);
 assert.match(fs.readFileSync(root+'web/index.html','utf8'),/<button id="rearrange"[^>]*"false">/);
 const css=fs.readFileSync(root+'web/styles.css','utf8');assert.doesNotMatch(css,/html\.parity/);assert.match(css,/#sidebar \.vault-footer\{padding:0 8px 14px\}/);
 assert.doesNotMatch(fs.readFileSync(root+'app/server.py','utf8'),/'id': 'notes-local-parity'/);
});
test('rearrange drops: a folder never goes into itself, and dropping where it already is does nothing',()=>{
 const fn=source.slice(source.indexOf('function dropTarget('),source.indexOf('async function moveInto('));
 const rows=[{path:'A',type:'folder'},{path:'A/B',type:'folder'},{path:'A/n.md',type:'note'},{path:'top.md',type:'note'}];
 const mk=r=>({dataset:{path:r.path,type:r.type},closest:s=>s==='.entry'?mk(r):null});
 const tree={contains:()=>true,querySelectorAll:()=>rows.map(mk),querySelector:()=>({bar:true})};
 const ctx=vm.createContext({$:()=>tree,parent:p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'',document:{elementFromPoint:(x)=>x==='bar'?{closest:s=>s==='.rearrange-bar'?{}:null}:mk(rows[x])}});
 vm.runInContext(fn,ctx);const drop=(at,item)=>ctx.dropTarget(at,0,item)?.folder??null;
 assert.equal(drop(0,{path:'top.md'}),'A');assert.equal(drop(2,{path:'top.md'}),'A','a note row means its folder');
 assert.equal(drop(0,{path:'A/n.md'}),null,'already there');assert.equal(drop('bar',{path:'top.md'}),null,'already at the top');
 assert.equal(drop('bar',{path:'A/n.md'}),'','to the top level');assert.equal(drop(1,{path:'A'}),null,'not into itself');
});
