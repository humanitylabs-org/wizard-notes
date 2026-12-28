// Where the person is in Notes, so a reload comes back to it (notes#123): the open note or agent page, the folder, read
// or edit mode, the first line in view and the list position. Only paths and positions, never text.
// The window's own copy wins: the history entry, or in the shell's sandboxed window (reloaded at its original address,
// so with a new entry) its session storage. When the whole shell reloads, the window is made new and both are gone;
// then the copy on this device counts, for as long as the quick-open copy does.
import {MAX_AGE,validPath} from './open-cache.js';
export const KEY='notes.place.v1', STATE='notesPlace';
const num=v=>Number.isFinite(v)?v:0, path=v=>validPath(v)?v:null;
export function placeValue(raw){
 if(!raw||typeof raw!=='object')return null;
 const source=/^[a-z][a-z0-9-]{0,30}$/.test(raw.source||'')?raw.source:null,s=raw.spot;
 return {note:source?null:path(raw.note),source,page:source?path(raw.page):null,folder:path(raw.folder)||'',read:raw.read===true,drawer:raw.drawer===true,
  list:Math.max(0,num(raw.list)),spot:s&&Number.isInteger(s.at)&&s.at>=0?{at:s.at,off:num(s.off),read:s.read===true,part:num(s.part)}:null,at:num(raw.at)};
}
export function placeStore({storage,session=null,history=globalThis.history,now=()=>Date.now()}){
 const read=get=>{try{return placeValue(get());}catch{return null;}};
 return Object.freeze({
  load(){
   const own=read(()=>history.state?.[STATE])||(session&&read(()=>JSON.parse(session.getItem(KEY))));if(own)return own;
   const kept=read(()=>JSON.parse(storage.getItem(KEY)));return kept&&kept.at<=now()&&now()-kept.at<MAX_AGE?kept:null;
  },
  save(place){
   const value={...place,at:now()},text=JSON.stringify(value);
   for(const put of [()=>history.replaceState({...history.state,[STATE]:value},''),()=>session?.setItem(KEY,text),()=>storage.setItem(KEY,text)])try{put();}catch{} // refused storage: the others still count
  },
 });
}
