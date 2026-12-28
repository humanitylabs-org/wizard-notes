// Task-owned, bounded last-known MY notes only. Not an offline sync engine or a
// platform cache: drafts stay in drafts.js and are never evicted by this file.
export const CACHE_KEY='notes.open.v1';
export const MAX_BYTES=384*1024, MAX_NOTES=12, MAX_TREE=4000, MAX_AGE=24*60*60*1000;
const bytes=text=>new TextEncoder().encode(text).byteLength;
export const validPath=p=>typeof p==='string'&&p.length<=1024&&!p.includes('\\')&&!p.includes('\0')&&p.split('/').every(s=>s&&!s.startsWith('.'));
export const note=n=>n&&validPath(n.path)&&n.path.endsWith('.md')&&typeof n.content==='string'&&typeof n.rev==='string'&&typeof n.title==='string';
export function treeValue(nodes){
 let count=0;
 const walk=(list,depth=0)=>{
  if(!Array.isArray(list)||depth>32)throw Error('Invalid tree');
  return list.map(n=>{
   if(++count>MAX_TREE||!n||!validPath(n.path)||typeof n.name!=='string'||!['note','folder'].includes(n.type))throw Error('Invalid entry');
   const v={path:n.path,name:n.name,type:n.type,modified:Number(n.modified)||0};
   if(n.type==='folder')v.children=walk(n.children,depth+1);
   return v;
  });
 };
 return walk(nodes);
}
// Saved settings are small (512 KB for the whole app in the shell). This copy is only for a quick open and is also in
// the saved copy (offline.js), so when anything else doesn't fit, it goes and the write is tried once more (notes#120).
export const roomy=storage=>Object.freeze({
 getItem:key=>storage.getItem(key),removeItem:key=>storage.removeItem(key),
 setItem(key,value){try{storage.setItem(key,value);}catch(e){if(key===CACHE_KEY||storage.getItem(CACHE_KEY)===null)throw e;storage.removeItem(CACHE_KEY);storage.setItem(key,value);}},
});
export function openCache(storage,now=()=>Date.now()){
 let value={version:1,tree:[],treeAt:0,notes:[]};
 try{
  const text=storage.getItem(CACHE_KEY);
  if(text&&text.length<=MAX_BYTES&&bytes(text)<=MAX_BYTES){const raw=JSON.parse(text);if(raw.version===1){
   if(now()-raw.treeAt<MAX_AGE&&raw.treeAt<=now()){value.tree=treeValue(raw.tree);value.treeAt=raw.treeAt;}
   value.notes=(Array.isArray(raw.notes)?raw.notes:[]).filter(n=>note(n)&&now()-n.at<MAX_AGE&&n.at<=now()).slice(0,MAX_NOTES);
  }}
 }catch{} // Restricted storage, malformed/expired data: ordinary network cold open.
 const persist=()=>{
  try{
   let text=JSON.stringify(value);
   while(bytes(text)>MAX_BYTES&&value.notes.length){value.notes.pop();text=JSON.stringify(value);}
   if(bytes(text)>MAX_BYTES){value.tree=[];value.treeAt=0;text=JSON.stringify(value);}
   storage.setItem(CACHE_KEY,text);
  }catch{} // Cache quota must never change, clear, or report success for a draft.
 };
 const forget=prefix=>{value.notes=value.notes.filter(n=>n.path!==prefix&&!n.path.startsWith(prefix+'/'));persist();};
 return Object.freeze({
  tree:()=>value.tree,
  get:path=>{const n=value.notes.find(n=>n.path===path&&now()-n.at<MAX_AGE);return n?{path:n.path,title:n.title,content:n.content,rev:n.rev}:null;},
  put:n=>{if(!note(n)||bytes(n.content)>128*1024)return;value.notes=[{path:n.path,title:n.title,content:n.content,rev:n.rev,at:now()},...value.notes.filter(v=>v.path!==n.path)].slice(0,MAX_NOTES);persist();},
  setTree:children=>{try{
   const tree=treeValue(children),paths=new Set();
   const walk=list=>{for(const n of list){if(n.type==='note')paths.add(n.path);if(n.children)walk(n.children);}};walk(tree);
   value.tree=tree;value.treeAt=now();value.notes=value.notes.filter(n=>paths.has(n.path));persist();
  }catch{}},
  forget,
 });
}

