// Unsaved drafts on this device (notes#120): kept in IndexedDB with a small instant copy, the newest copy wins, and the
// quiet line says only what is true.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {draftStore,keptText,KEY,LEGACY,QUICK_MAX} from '../web/drafts.js';
import {roomy,CACHE_KEY} from '../web/open-cache.js';

// Saved settings with the shell's limit, and just enough IndexedDB for one key/value store.
const settings=(max=512*1024,map=new Map())=>({map,getItem:k=>map.has(k)?map.get(k):null,removeItem:k=>{map.delete(k);},setItem(k,v){let n=k.length+v.length;for(const [a,b] of map)if(a!==k)n+=a.length+b.length;if(n>max)throw new DOMException('full','QuotaExceededError');map.set(k,v);}});
function fakeIdb(data=new Map(),state={}){
 const db={transaction:()=>{const t={objectStore:()=>({get:k=>{const r={};queueMicrotask(()=>{r.result=structuredClone(data.get(k));r.onsuccess?.();});return r;},put:(v,k)=>{if(!state.full)data.set(k,structuredClone(v));return {};}})};setTimeout(()=>state.full?t.onabort():t.oncomplete(),1);return t;}};
 return {data,state,open(){const r={};setTimeout(()=>{r.result=db;r.onsuccess();},1);return r;}};
}
const refuse={getItem:()=>null,removeItem(){},setItem(){throw Error('refused');}};
const draft=(path,content)=>({path,content,rev:'r',title:path,titleDraft:path,saved:'old'});

test('a long draft that never fits saved settings is back after a reload',async()=>{
  const s=settings(),idb=fakeIdb(),long=draft('Long.md','x'.repeat(600*1024));
  await draftStore(s,{idb}).save([long]);
  assert.deepEqual(await draftStore(s,{idb}).load(),[long]);
});
test('the instant copy wins when the database missed the last words',async()=>{
  const s=settings(),idb=fakeIdb(),store=draftStore(s,{idb});
  await store.save([draft('a.md','one')]);
  store.save([draft('a.md','one two')]); // reload before the database wrote it
  const stale=fakeIdb(new Map(idb.data));
  assert.equal((await draftStore(settings(undefined,new Map(s.map)),{idb:stale}).load())[0].content,'one two');
});
test('a saved note is not brought back by an older copy in the database',async()=>{
  const s=settings(),idb=fakeIdb(),store=draftStore(s,{idb});
  await store.save([draft('a.md','x'.repeat(QUICK_MAX+1))]);const before=new Map(idb.data);
  await store.save([]);
  assert.deepEqual(await draftStore(s,{idb:fakeIdb(before)}).load(),[]);
});
test('with saved settings refused the database still keeps drafts',async()=>{
  const idb=fakeIdb(),said=[];await draftStore(refuse,{idb,onKept:t=>said.push(t)}).save([draft('a.md','kept')]);
  assert.equal((await draftStore(refuse,{idb}).load())[0].content,'kept');
  assert.deepEqual(said,['Drafts kept on this device']);
});
test('says Not kept offline only when no storage holds the draft',async()=>{
  const said=[],full=fakeIdb();full.state.full=true;
  await draftStore(refuse,{idb:full,onKept:t=>said.push(t)}).save([draft('a.md','x')]);
  await draftStore(settings(),{idb:null,onKept:t=>said.push(t)}).save([draft('a.md','x')]);
  await draftStore(settings(),{idb:null,onKept:t=>said.push(t)}).save([draft('a.md','x'.repeat(QUICK_MAX+1))]);
  assert.deepEqual(said,['Not kept offline','','Not kept offline']);
  assert.equal(keptText({quick:true,deep:true,big:true}),'');
});
test('drafts an older Notes kept are still found, and its copy goes once they are kept here',async()=>{
  const s=settings(),idb=fakeIdb();s.setItem(LEGACY,JSON.stringify([draft('old.md','mine'),{path:5}]));
  const store=draftStore(s,{idb});assert.deepEqual((await store.load()).map(d=>d.path),['old.md']);
  assert.ok(s.getItem(LEGACY));await store.save([draft('old.md','mine')]);assert.equal(s.getItem(LEGACY),null);
});
test('what saved settings hold is there at once, without waiting for the database',()=>{
  const s=settings();s.setItem(KEY,JSON.stringify({at:5,drafts:[draft('a.md','quick')]}));
  assert.equal(draftStore(s,{idb:{open:()=>({})}}).quick[0].content,'quick');
});
test('a damaged copy reads as no drafts',async()=>{
  const s=settings();s.setItem(KEY,'{"at":1,"drafts":5}');assert.deepEqual(await draftStore(s,{idb:null}).load(),[]);
});
test('the quick-open copy makes room when saved settings are full',()=>{
  const s=settings(1000),r=roomy(s);r.setItem(CACHE_KEY,'x'.repeat(900));r.setItem('notes.sort','y'.repeat(200));
  assert.equal(s.getItem(CACHE_KEY),null);assert.equal(s.getItem('notes.sort').length,200);
  assert.throws(()=>r.setItem('big','z'.repeat(2000)));assert.throws(()=>r.setItem(CACHE_KEY,'z'.repeat(2000)));
});
