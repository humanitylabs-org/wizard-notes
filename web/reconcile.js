// Edits from two devices (issue humanitylabs-org/wizard-notes#29). Pure helpers, no DOM, no network.
// merge3: line-based three-way merge. base = the saved text the draft started from,
// mine = the draft, theirs = the newest saved text. Returns the merged text, or null
// when both sides changed the same lines (the conflict sheet then asks). Neither side is ever dropped.

function lcsPairs(a,b){
 // Map of a-index -> b-index for a longest common subsequence. Common head/tail lines are paired
 // directly so a long note with a small edit stays cheap. null = too large to compare safely.
 let lo=0;const at=new Map();
 while(lo<a.length&&lo<b.length&&a[lo]===b[lo]){at.set(lo,lo);lo++;}
 let ea=a.length,eb=b.length;const tail=[];
 while(ea>lo&&eb>lo&&a[ea-1]===b[eb-1]){ea--;eb--;tail.push([ea,eb]);}
 const A=a.slice(lo,ea),B=b.slice(lo,eb),n=A.length,m=B.length;
 if(n&&m){
  if(n*m>2.5e6)return null;
  const t=Array.from({length:n+1},()=>new Uint32Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)t[i][j]=A[i]===B[j]?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);
  let i=0,j=0;
  while(i<n&&j<m){if(A[i]===B[j]){at.set(lo+i,lo+j);i++;j++;}else if(t[i+1][j]>=t[i][j+1])i++;else j++;}
 }
 for(const [i,j] of tail)at.set(i,j);
 return at;
}
const same=(x,y)=>x.length===y.length&&x.every((v,k)=>v===y[k]);
export function merge3(base,mine,theirs){
 if(typeof base!=='string'||typeof mine!=='string'||typeof theirs!=='string')return null;
 if(mine===theirs||theirs===base)return mine;
 if(mine===base)return theirs;
 const B=base.split('\n'),M=mine.split('\n'),T=theirs.split('\n'),bm=lcsPairs(B,M),bt=lcsPairs(B,T);
 if(!bm||!bt)return null;
 const out=[];let b=0,m=0,t=0;
 for(let i=0;i<=B.length;i++){
  const end=i===B.length;
  if(!end&&!(bm.has(i)&&bt.has(i)))continue; // only base lines both sides kept are anchors
  const mi=end?M.length:bm.get(i),ti=end?T.length:bt.get(i),cb=B.slice(b,i),cm=M.slice(m,mi),ct=T.slice(t,ti);
  if(same(cm,cb))out.push(...ct);else if(same(ct,cb)||same(cm,ct))out.push(...cm);else return null;
  if(!end)out.push(B[i]);
  b=i+1;m=mi+1;t=ti+1;
 }
 return out.join('\n');
}

// Store Notes (notes#73): "Keep my version" in the merge sheet. Same anchors as merge3, but where both sides changed
// the same lines the draft's lines win; changes made elsewhere to other lines are still kept. null = too large.
export function mergeKeepMine(base,mine,theirs){
 if(typeof base!=='string'||typeof mine!=='string'||typeof theirs!=='string')return null;
 const easy=merge3(base,mine,theirs);if(easy!==null)return easy;
 const B=base.split('\n'),M=mine.split('\n'),T=theirs.split('\n'),bm=lcsPairs(B,M),bt=lcsPairs(B,T);
 if(!bm||!bt)return null;
 const out=[];let b=0,m=0,t=0;
 for(let i=0;i<=B.length;i++){
  const end=i===B.length;
  if(!end&&!(bm.has(i)&&bt.has(i)))continue;
  const mi=end?M.length:bm.get(i),ti=end?T.length:bt.get(i),cb=B.slice(b,i),cm=M.slice(m,mi),ct=T.slice(t,ti);
  out.push(...(same(cm,cb)?ct:cm));
  if(!end)out.push(B[i]);
  b=i+1;m=mi+1;t=ti+1;
 }
 return out.join('\n');
}

// What to do when the server copy (latest) is not the revision this note was opened at.
//   none     same revision, nothing to do
//   adopt    the note body is untouched: take the saved text as is
//   merge    the draft and the saved text touched different lines: keep both (content = merged text)
//   conflict the same lines changed (or the base is unknown): ask, never guess
export function planSync(n,latest){
 if(!latest||typeof latest.content!=='string'||typeof latest.rev!=='string')return {action:'none'};
 if(latest.rev===n.rev)return {action:'none'};
 if(n.content===n.saved)return {action:'adopt',content:latest.content};
 const m=merge3(n.saved,n.content,latest.content);
 return m===null?{action:'conflict'}:{action:'merge',content:m};
}

// Where the caret should sit after the text under it was replaced: stay beside the text it was next to.
export function mapCaret(oldText,newText,pos){
 let p=0;while(p<oldText.length&&p<newText.length&&oldText[p]===newText[p])p++;
 let s=0;while(s<oldText.length-p&&s<newText.length-p&&oldText[oldText.length-1-s]===newText[newText.length-1-s])s++;
 const at=pos<=p?pos:pos>=oldText.length-s?pos+newText.length-oldText.length:Math.min(pos,newText.length);
 return Math.max(0,Math.min(at,newText.length));
}

// Text that was set aside when the owner picked another version. Kept on this device so nothing is ever lost;
// shown under "Recovered text". Bounded: oldest entries go first, and an entry is refused (false) if it cannot be kept.
export const RECOVER_KEY='notes.recover.v1';
export const RECOVER_MAX_ITEMS=30,RECOVER_MAX_BYTES=900*1024;
export function createRecover(storage,now=()=>Date.now()){
 const read=()=>{try{const v=JSON.parse(storage.getItem(RECOVER_KEY)||'[]');return Array.isArray(v)?v.filter(i=>i&&typeof i.id==='string'&&typeof i.content==='string'):[];}catch{return [];}};
 const bytes=s=>new TextEncoder().encode(s).byteLength;
 return Object.freeze({
  list:()=>read().sort((a,b)=>b.at-a.at),
  count:()=>read().length,
  add({path,title,kind,content}){
   if(typeof content!=='string'||!content)return true; // nothing to keep
   let items=read();
   if(items.some(i=>i.path===path&&i.kind===kind&&i.content===content))return true;
   const item={id:now().toString(36)+Math.random().toString(36).slice(2,8),at:now(),path:String(path||''),title:String(title||''),kind:kind==='saved'?'saved':'draft',content};
   items=[item,...items].slice(0,RECOVER_MAX_ITEMS);
   let text=JSON.stringify(items);
   while(bytes(text)>RECOVER_MAX_BYTES&&items.length>1){items.pop();text=JSON.stringify(items);}
   if(bytes(text)>RECOVER_MAX_BYTES)return false;
   try{storage.setItem(RECOVER_KEY,text);return read().some(i=>i.id===item.id);}catch{return false;}
  },
  remove(id){const items=read().filter(i=>i.id!==id);try{storage.setItem(RECOVER_KEY,JSON.stringify(items));}catch{}}
 });
}

