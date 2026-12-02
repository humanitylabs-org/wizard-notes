// Pure editor transforms are exercised without mocking the Wizard facade.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(__dirname+'/../web/app.js','utf8');
const context=vm.createContext({});vm.runInContext(source.slice(source.indexOf('function transformText('),source.indexOf('function format(')),context);
const edit=(text,start,end,kind)=>context.transformText(text,start,end,kind);
test('format selection and insert link placeholder',()=>{assert.equal(edit('hello',0,5,'bold').text,'**hello**');assert.equal(edit('',0,0,'link').text,'[[Note]]');assert.equal(edit('hello',0,5,'italic').text,'*hello*');});
test('line lists preserve indent and natural numbering',()=>{assert.equal(edit('  one\ntwo',0,9,'checkbox').text,'  - [ ] one\n- [ ] two');assert.equal(edit('one\ntwo',0,7,'numbered').text,'1. one\n2. two');assert.equal(edit('- one',2,2,'bullet').text,'- one');});
test('indent selection excludes following line at boundary',()=>{assert.equal(edit('one\ntwo\nthree',0,8,'indent').text,'  one\n  two\nthree');assert.equal(edit('  one\n\ttwo',0,10,'outdent').text,'one\ntwo');});
test('Enter continues bullets, ordered lists and unchecked tasks',()=>{for(const [text,want]of [['- one','- one\n- '],['  9. one','  9. one\n  10. '],['- [x] done','- [x] done\n- [ ] ']])assert.equal(context.continueList(text,text.length,text.length).text,want);});
test('empty list item ends list, ordinary paragraph uses native Enter',()=>{for(const text of ['- ','1. ','- [ ] '])assert.equal(context.continueList(text,text.length,text.length).text,'');assert.equal(context.continueList('  1. ',5,5).text,'1. ','an indented empty item moves out one level first (notes#70)');assert.equal(context.continueList('plain',5,5),null);});
test('links: only web/mail/tel URLs open externally; relative .md links are note links',()=>{
 const links=vm.createContext({URL});vm.runInContext(source.slice(source.indexOf('function safeUrl('),source.indexOf('function openLink(')),links);
 assert.equal(links.safeUrl('tel:+66925537070').protocol,'tel:','tel: links call (issue 34, always on)');
 assert.equal(links.safeUrl('https://example.com/a?b=1').href,'https://example.com/a?b=1');assert.equal(links.safeUrl('mailto:a@example.com').protocol,'mailto:');
 for(const bad of ['javascript:alert(1)','data:text/html,x','file:///etc/passwd','/api/note','Other.md'])assert.equal(links.safeUrl(bad),null,bad);
 assert.equal(links.noteLink('Shopping/Cat%20litter%20box.md'),'Shopping/Cat litter box');assert.equal(links.noteLink('Note.md#Heading'),'Note');
 for(const no of ['https://x.example/a.md','page.html','%E0%A4%A.md'])assert.equal(links.noteLink(no),null,no);
});
test('friendly-phone switch (issue 19): off keeps the old bar, confirm delete and nested note menu',()=>{
 const css=fs.readFileSync(__dirname+'/../web/styles.css','utf8'),html=fs.readFileSync(__dirname+'/../web/index.html','utf8');
 // Labels, Today and the empty state only show under html.friendly; the old icons stay in the bar.
 assert.match(css,/\.bar-label\{display:none\}/);for(const id of ['add-folder','sort','collapse'])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/id="today"[^>]*hidden/);assert.match(html,/id="empty" hidden/);
 for(const rule of css.split('}').filter(r=>/\.entry \.more\{display:block/.test(r)))assert.match(rule,/html\.friendly/);
 // Off: Delete asks first and the note menu keeps "Note actions…"; on: one tap with Undo in the toast.
 assert.match(source,/friendly\(\)\?button\('Delete',\(\)=>trash\(n\)\):button\('Delete',\(\)=>\{const body=sheet\('Move to trash\?'\)/);
 assert.match(source,/if\(friendly\(\)\)\{const n=.*return;\}\n b\.append\(button\('Search'.*Note actions…/);
 assert.match(source,/\$\('empty'\)\.hidden=!friendly\(\)/);
});
test('Enter right after a list marker keeps the marker and adds an item (notes#66)',()=>{assert.equal(context.continueList('- one',2,2).text,'- \n- one');assert.equal(context.continueList('1. one\ntwo',3,3).text,'1. \n2. one\ntwo');assert.equal(context.continueList('- \nnext',2,2).text,'\nnext');});
