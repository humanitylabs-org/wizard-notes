// Offline reading (notes#117): the saved copy a pinned Notes opens from when Wizard can't be reached.
// It lives in Notes' WizOffline replica (IndexedDB `wizard-notes-offline-v1`, the shared offline kit's database, kept
// by the app's own worker sw.js), under its own key so the kit's snapshot and outbox stay untouched. Read-only for
// now: nothing is queued, nothing is written back. Capped: the notes list plus the newest opened notes, oldest first
// out, so it never grows without limit.
import {note as isNote,treeValue} from './open-cache.js';
export const PREFIX='wizard-notes-', DB=PREFIX+'offline-v1', KEY='saved-copy';
export const MAX_NOTES=50, MAX_NOTE_BYTES=256*1024, MAX_BYTES=4*1024*1024;
const bytes=text=>new TextEncoder().encode(text).byteLength;
export const empty=()=>({v:1,tree:[],treeAt:0,notes:[]});
const notePaths=tree=>{const out=new Set(),walk=list=>{for(const n of list){if(n.type==='note')out.add(n.path);if(n.children)walk(n.children);}};walk(tree);return out;};
// Newest first; drop the oldest until both caps hold. A copy that is still too big loses its list last.
export function capped(copy){
 const v={v:1,tree:copy.tree,treeAt:copy.treeAt,notes:[...copy.notes].sort((a,b)=>b.at-a.at).slice(0,MAX_NOTES)};
 while(v.notes.length&&bytes(JSON.stringify(v))>MAX_BYTES)v.notes.pop();
 if(bytes(JSON.stringify(v))>MAX_BYTES){v.tree=[];v.treeAt=0;}
 return v;
}
export function withNote(copy,n,at){
 if(!isNote(n)||bytes(n.content)>MAX_NOTE_BYTES)return copy;
 return capped({...copy,notes:[{path:n.path,title:n.title,content:n.content,rev:n.rev,at},...copy.notes.filter(v=>v.path!==n.path)]});
}
export function withTree(copy,children,at){
 let tree;try{tree=treeValue(children);}catch{return copy;}
 const keep=notePaths(tree);
 return capped({...copy,tree,treeAt:at,notes:copy.notes.filter(n=>keep.has(n.path))});
}
export function without(copy,prefix){return {...copy,notes:copy.notes.filter(n=>n.path!==prefix&&!n.path.startsWith(prefix+'/'))};}
// A stored value from an older or damaged copy reads as empty, never as an error.
export function clean(raw){
 try{
  if(!raw||raw.v!==1)return empty();
  const v=empty();
  if(Array.isArray(raw.tree)&&Number.isFinite(raw.treeAt)){v.tree=treeValue(raw.tree);v.treeAt=raw.treeAt;}
  v.notes=(Array.isArray(raw.notes)?raw.notes:[]).filter(n=>isNote(n)&&Number.isFinite(n.at));
  return capped(v);
 }catch{return empty();}
}
// "Saved copy from 14:05." today, "from Mon 21 Dec, 14:05." before that.
export function savedLine(at,now=Date.now()){
 if(!at)return 'Saved copy on this device. Changes wait for the connection.';
 const d=new Date(at),today=new Date(now).toDateString()===d.toDateString();
 const time=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
 const when=today?time:d.toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'})+', '+time;
 return 'Saved copy from '+when+'. Changes wait for the connection.';
}
// The kit's own schema (offline-kit.js openReplica): either side may create the database first.
export function openDb(idb){
 return new Promise((resolve,reject)=>{
  const r=idb.open(DB,1);
  r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains('outbox'))db.createObjectStore('outbox',{keyPath:'seq',autoIncrement:true});if(!db.objectStoreNames.contains('meta'))db.createObjectStore('meta');};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Storage blocked'));
 });
}
export const tx=(db,mode,fn)=>new Promise((resolve,reject)=>{const t=db.transaction('meta',mode),req=fn(t.objectStore('meta'));let out;if(req)req.onsuccess=()=>{out=req.result;};t.oncomplete=()=>resolve(out);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('Storage unavailable'));});
// Restricted storage (private window, sandboxed frame) quietly keeps nothing: Notes then works online as before.
export function savedCopy(idb=globalThis.indexedDB,now=()=>Date.now()){
 let value=empty(),chain=Promise.resolve();
 const db=(async()=>{if(!idb)throw Error('No storage');return openDb(idb);})();
 const ready=db.then(d=>tx(d,'readonly',s=>s.get(KEY))).then(raw=>{value=clean(raw);return value;}).catch(()=>value);
 const change=fn=>{chain=chain.then(()=>ready).then(async()=>{const next=fn(value);if(next===value)return;value=next;await tx(await db,'readwrite',s=>s.put(value,KEY));}).catch(()=>{});return chain;};
 return Object.freeze({
  ready,
  tree:()=>value.tree, treeAt:()=>value.treeAt,
  get:path=>{const n=value.notes.find(n=>n.path===path);return n?{path:n.path,title:n.title,content:n.content,rev:n.rev,at:n.at}:null;},
  put:n=>change(v=>withNote(v,n,now())),
  setTree:children=>change(v=>withTree(v,children,now())),
  forget:prefix=>change(v=>without(v,prefix)),
  flush:()=>chain,
 });
}
