// Unsaved drafts kept on this device (notes#120). The shell gives an app 512 KB of saved settings in all, and a draft
// holds the note's text twice, so drafts live in Notes' own IndexedDB (the `wizard-notes-offline-v1` database of
// offline.js, own key). A small instant copy also goes into saved settings: it is written at once, so the last words
// survive a reload that beats the database. Each copy carries a time; the newest one wins on opening.
import {openDb,tx} from './offline.js';
export const KEY='notes.drafts.v2', LEGACY='notes.drafts', DB_KEY='drafts', QUICK_MAX=48*1024;
const list=v=>Array.isArray(v)?v.filter(d=>d&&typeof d.path==='string'&&typeof d.content==='string'):[];
const copy=v=>v&&Number.isFinite(v.at)&&(v.big===true||Array.isArray(v.drafts))?v:null;
const size=drafts=>drafts.reduce((n,d)=>n+d.path.length+d.content.length+(d.saved?.length||0)+2*(d.title?.length||0),0);
// The one quiet line for the save-status spot: nothing while all is well.
export const keptText=({quick,deep,big})=>!deep&&(big||!quick)?'Not kept offline':quick?'':'Drafts kept on this device';
export function draftStore(storage,{idb=globalThis.indexedDB,now=()=>Date.now(),onKept=()=>{}}={}){
 const read=key=>{try{return JSON.parse(storage.getItem(key)||'null');}catch{return null;}};
 const db=(async()=>{if(!idb)throw Error('No storage');return openDb(idb);})();
 const first=copy(read(KEY)),legacy=list(read(LEGACY));
 const stored=db.then(d=>tx(d,'readonly',s=>s.get(DB_KEY))).then(copy).catch(()=>null);
 let last=first?.at||0,next=null,writing=null;
 stored.then(v=>{last=Math.max(last,v?.at||0);});
 async function write(){
  await stored; // never write over the copy an opening Notes still has to read
  while(next){const {value,quick,big}=next;next=null;let deep=true;
   try{const d=await db;await tx(d,'readwrite',s=>s.put(value,DB_KEY));}catch{deep=false;}
   if(deep||quick)try{storage.removeItem(LEGACY);}catch{}
   onKept(keptText({quick,deep,big}));}
 }
 return Object.freeze({
  // What saved settings alone hold, for when the database is slow to answer.
  quick:first&&!first.big?list(first.drafts):first?[]:legacy,
  async load(){const deep=await stored;
   if(first&&!first.big&&(!deep||first.at>=deep.at))return list(first.drafts);
   return deep?list(deep.drafts):legacy;},
  // Always the whole set of unsaved notes; an empty set clears both copies.
  save(drafts){last=Math.max(now(),last+1);const value={at:last,drafts},big=size(drafts)>QUICK_MAX;let quick=true;
   try{storage.setItem(KEY,JSON.stringify(big?{at:last,big}:value));}catch{quick=false;}
   next={value,quick,big};writing??=write().finally(()=>{writing=null;});return writing;},
 });
}
