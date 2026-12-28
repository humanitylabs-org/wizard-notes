// Where the person was, kept for a reload (notes#123): the window's own copy first, then this device's for a day.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {placeStore,placeValue,KEY,STATE} from '../web/place.js';
import {MAX_AGE} from '../web/open-cache.js';

const settings=()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>{map.set(k,v);}};};
const entry=(state=null)=>({state,replaceState(s){this.state=structuredClone(s);}});
const refuse={getItem(){throw Error('refused');},setItem(){throw Error('refused');}};
const here=(note,more={})=>({note,source:null,page:null,folder:'A',read:false,drawer:false,list:12,spot:{at:40,off:-3.5},...more});
const strip=({at,...p})=>p;

test('a reloaded window gets its own place back, not the one another window saved last',()=>{
  const storage=settings(),one=entry({mine:1}),two=entry();
  placeStore({storage,history:one}).save(here('A/One.md'));
  placeStore({storage,history:two}).save(here('A/Two.md'));
  assert.deepEqual(strip(placeStore({storage,history:one}).load()),here('A/One.md'));
  assert.equal(one.state.mine,1,'the rest of the history entry stays');
});
test('a sandboxed window reloaded with a new history entry uses its session storage',()=>{
  const storage=settings(),session=settings();
  placeStore({storage,session,history:entry()}).save(here('A/One.md',{read:true}));
  placeStore({storage,history:entry()}).save(here('A/Two.md'));
  assert.deepEqual(strip(placeStore({storage,session,history:entry()}).load()),here('A/One.md',{read:true}));
});
test('a new window gets the place kept on this device, for a day',()=>{
  const storage=settings();let t=1e12;const now=()=>t;
  placeStore({storage,history:entry(),now}).save(here(null));
  t+=MAX_AGE-1;assert.deepEqual(strip(placeStore({storage,history:entry(),now}).load()),here(null));
  t+=1;assert.equal(placeStore({storage,history:entry(),now}).load(),null);
});
test('without a device copy (Notes on its own) a reload keeps the place and a new visit starts as usual',()=>{
  const history=entry();placeStore({history}).save(here('A/One.md'));
  assert.equal(placeStore({history}).load().note,'A/One.md');assert.equal(placeStore({history:entry()}).load(),null);
});
test('refused storage never throws, and what still works is used',()=>{
  const history=entry(),store=placeStore({storage:refuse,session:refuse,history});
  assert.equal(store.load(),null);store.save(here('A/One.md'));
  assert.equal(placeStore({storage:refuse,history}).load().note,'A/One.md');
});
test('a damaged or unsafe record is not followed',()=>{
  assert.equal(placeValue('x'),null);
  const p=placeValue({note:'../secret.md',source:'Bad Source',page:'x.md',folder:'.hidden',list:'9',spot:{at:-1}});
  assert.deepEqual(strip(p),{note:null,source:null,page:null,folder:'',read:false,drawer:false,list:0,spot:null});
  assert.equal(placeStore({storage:{getItem:()=>'{',setItem(){}},history:entry({[STATE]:3})}).load(),null);
  assert.equal(KEY,'notes.place.v1');
});
