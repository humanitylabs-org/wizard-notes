// Offline reading (notes#117): the saved copy a pinned Notes opens from with no connection is capped, newest first,
// follows the notes list, and reads a damaged copy as empty.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {MAX_NOTES,MAX_BYTES,empty,withNote,withTree,without,clean,savedLine,savedCopy} from '../web/offline.js';

const note=(i,size=10)=>({path:`n${i}.md`,title:`n${i}`,content:'x'.repeat(size),rev:'r'+i});
const tree=paths=>paths.map(p=>({path:p,name:p.replace(/\.md$/,''),type:'note',modified:1}));

test('keeps at most MAX_NOTES notes and drops the oldest first',()=>{
  let c=empty();
  for(let i=0;i<MAX_NOTES+7;i++)c=withNote(c,note(i),1000+i);
  assert.equal(c.notes.length,MAX_NOTES);
  assert.equal(c.notes[0].path,`n${MAX_NOTES+6}.md`);
  assert.ok(!c.notes.some(n=>n.path==='n0.md'||n.path==='n6.md'));
  assert.ok(c.notes.some(n=>n.path==='n7.md'));
});

test('opening a note again moves it to the front instead of adding a second copy',()=>{
  let c=withNote(withNote(empty(),note(1),1),note(2),2);
  c=withNote(c,{...note(1),content:'newer'},3);
  assert.deepEqual(c.notes.map(n=>[n.path,n.content]),[['n1.md','newer'],['n2.md','xxxxxxxxxx']]);
});

test('the whole copy stays under MAX_BYTES',()=>{
  let c=empty();
  for(let i=0;i<40;i++)c=withNote(c,note(i,200*1024),i);
  assert.ok(Buffer.byteLength(JSON.stringify(c))<=MAX_BYTES);
  assert.ok(c.notes.length<40&&c.notes.length>0);
  assert.equal(c.notes[0].path,'n39.md');
});

test('a too large note or a bad entry is not kept',()=>{
  assert.equal(withNote(empty(),note(1,300*1024),1).notes.length,0);
  assert.equal(withNote(empty(),{path:'../x.md',title:'x',content:'',rev:'r'},1).notes.length,0);
  assert.equal(withNote(empty(),{path:'a.txt',title:'a',content:'',rev:'r'},1).notes.length,0);
});

test('the notes list is kept with its time and drops notes that are no longer in it',()=>{
  let c=withNote(withNote(empty(),note(1),1),note(2),2);
  c=withTree(c,tree(['n2.md']),50);
  assert.equal(c.treeAt,50);assert.deepEqual(c.tree.map(n=>n.path),['n2.md']);
  assert.deepEqual(c.notes.map(n=>n.path),['n2.md']);
  assert.equal(withTree(c,[{path:'.hidden',name:'x',type:'note'}],60),c,'a bad list leaves the copy as it was');
});

test('a moved or deleted folder leaves the copy',()=>{
  const c=withNote(withNote(empty(),{...note(1),path:'a/n1.md'},1),{...note(2),path:'ab.md'},2);
  assert.deepEqual(without(c,'a').notes.map(n=>n.path),['ab.md']);
});

test('a damaged or older stored copy reads as empty',()=>{
  assert.deepEqual(clean(null),empty());
  assert.deepEqual(clean({v:2,tree:[],notes:[]}),empty());
  assert.deepEqual(clean({v:1,tree:'nope',treeAt:1,notes:[{path:1}]}),empty());
  const good=withTree(withNote(empty(),note(3),5),tree(['n3.md']),6);
  assert.deepEqual(clean(JSON.parse(JSON.stringify(good))),good);
});

test('the quiet line says when the copy is from',()=>{
  const now=new Date(2026,11,21,15,0).getTime();
  const todayLine=savedLine(new Date(2026,11,21,9,5).getTime(),now);
  assert.match(todayLine,/^Saved copy from .*09.05.*\. Changes wait for the connection\.$/);
  assert.doesNotMatch(todayLine,/Dec/);
  assert.match(savedLine(new Date(2026,11,18,9,5).getTime(),now),/Dec.*09.05/);
  assert.equal(savedLine(0),'Saved copy on this device. Changes wait for the connection.');
});

test('with no storage the copy still works for this visit and never throws',async()=>{
  const c=savedCopy(undefined,()=>7);await c.ready;
  c.setTree(tree(['n1.md']));c.put(note(1));await c.flush();
  assert.equal(c.get('n1.md').content,'xxxxxxxxxx');assert.equal(c.get('n1.md').at,7);assert.equal(c.treeAt(),7);
});

test('the worker keeps every file the page loads',()=>{
  const sw=readFileSync(new URL('../web/sw.js',import.meta.url),'utf8'),html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
  const config=JSON.parse(sw.slice(sw.indexOf('{',sw.indexOf('WIZ_OFFLINE_CONFIG')),sw.indexOf('};')+1));
  assert.equal(config.prefix,'wizard-notes-');
  for(const src of [...html.matchAll(/(?:src|href)="\.?\/?([^"]+)"/g)].map(m=>m[1]))
    assert.ok(config.shell.includes(src)||config.shell.includes('/'+src),src+' is not kept for offline');
  for(const file of config.shell.filter(f=>/^[a-z].*\.js$/.test(f))){
    const code=readFileSync(new URL('../web/'+file,import.meta.url),'utf8');
    for(const m of code.matchAll(/from '\.\/([^']+)'/g))assert.ok(config.shell.includes(m[1]),m[1]+' (imported by '+file+') is not kept for offline');
  }
});
