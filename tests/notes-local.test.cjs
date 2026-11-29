// notes-local features (notes#70, switch notes-local-parity): the pure parts, plus that switch off keeps the old code paths.
// The browser acceptance for all five asks is tests/notes-local.browser.cjs.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=__dirname+'/../',source=fs.readFileSync(root+'web/app.js','utf8');
const context=vm.createContext({});vm.runInContext(source.slice(source.indexOf('function transformText('),source.indexOf('function format(')),context);
const enter=(text,nest)=>{const r=context.continueList(text,text.length,text.length,nest);return r&&[r.text,r.start];};
test('switch on: Enter on an empty nested bullet moves it out one level, to its parent item',()=>{
 assert.deepEqual(enter('- top\n  - ',true),['- top\n- ',8]);
 assert.deepEqual(enter('- a\n  - b\n    - ',true),['- a\n  - b\n  - ',14]);
 assert.deepEqual(enter('1. first\n   - ',true),['1. first\n2. ',12],'under a numbered item it becomes the next number');
 assert.deepEqual(enter('- a\n\t- [ ] ',true),['- a\n- [ ] ',10],'a task stays a task, a tab is one level');
 assert.deepEqual(enter('- a\n  - b\n  continued\n  - ',true),['- a\n  - b\n  continued\n- ',24],'continuation lines are skipped');
 // An item with text after the caret is not empty: the notes#66 rule (a new item above) still holds.
 assert.equal(context.continueList('- a\n  - x',8,8,true).text,'- a\n  - \n  - x');
});
test('switch on: only an empty top-level bullet drops its marker',()=>{for(const text of ['- ','1. ','- [ ] ','- a\n- '])assert.equal(enter(text,true)[0],text.slice(0,text.lastIndexOf('\n')+1));});
test('switch off: an empty nested bullet ends the list as before',()=>{assert.deepEqual(enter('- top\n  - ',false),['- top\n',6]);assert.deepEqual(enter('- top\n  - '),['- top\n',6]);});
test('the editor gets the switch state; Move line uses CodeMirror move.line (never an input event, so no autocapitalising)',()=>{
 assert.match(source,/continueList:\(text,start,end\)=>continueList\(text,start,end,parity\(\)\)/);
 const lp=fs.readFileSync(root+'editor/live-preview.mjs','utf8');
 assert.match(lp,/import \{[^}]*moveLineUp, moveLineDown\} from '@codemirror\/commands'/);
 assert.match(lp,/const moveLine=dir=>\{[^}]*\(dir<0\?moveLineUp:moveLineDown\)\(view\)/);
 assert.match(lp,/tr\.isUserEvent\('input'\)&&!tr\.isUserEvent\('input\.autocap'\)/,'autocap only follows input events');
 assert.match(fs.readFileSync(root+'web/vendor/live-preview.js','utf8'),/move\.line/,'vendor bundle rebuilt with move line');
 assert.match(source,/if\(kind==='up'\|\|kind==='down'\)editor\.moveLine\(kind==='up'\?-1:1\)/);
});
test('switch off keeps the old bar, sidebar order, carets and no Rearrange; the switch is declared and linked',()=>{
 assert.match(source,/BAR_OFF=\['checkbox','indent','outdent','undo','redo','bullet','numbered','bold','italic','link'\]/);
 assert.match(source,/BAR_ON=\['bullet',/);
 assert.match(source,/fmt\.up\.hidden=fmt\.down\.hidden=!on/);
 assert.match(source,/if\(on\)\{side\.prepend\(foot\);side\.append\(tools\);\}else\{side\.append\(tools,foot\);\}/);
 assert.match(source,/\$\('rearrange'\)\.hidden=!on/);assert.match(source,/state\.rearrange=!!on&&parity\(\)/);
 assert.match(source,/parity\(\)\?\(state\.expanded\.has\(n\.path\)\?'▾':'▸'\):\(state\.expanded\.has\(n\.path\)\?'⌄':'›'\)/);
 assert.match(fs.readFileSync(root+'web/index.html','utf8'),/<button id="rearrange"[^>]*hidden>/);
 for(const rule of fs.readFileSync(root+'web/styles.css','utf8').split('}').filter(r=>/vault-footer\{padding:0 8px 14px|\.chevron\{font-size:var/.test(r)))assert.match(rule,/html\.parity/);
 assert.match(fs.readFileSync(root+'app/server.py','utf8'),/'id': 'notes-local-parity'[^\n]*\n[^\n]*\n\s*'default': False, 'issues': \['humanitylabs-org\/wizard-notes#70'\]/);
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
