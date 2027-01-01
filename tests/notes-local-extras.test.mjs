// notes-local extras (notes#73, switch notes-local-extras): the ported notes-local modules (sources, open-cache,
// reconcile), Insert current date, and that switch off keeps the old code paths.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {MINE,visibleSources,splitFrontmatter,pageTitle,buildTree,landing,linkedNote,linkedPage,resolveLink,copyTarget,agentNotes} from '../web/sources.js';
import {openCache,CACHE_KEY,MAX_NOTES,MAX_AGE,MAX_BYTES} from '../web/open-cache.js';
import {merge3,mergeKeepMine,planSync,mapCaret,createRecover,RECOVER_KEY,RECOVER_MAX_ITEMS} from '../web/reconcile.js';
const root=new URL('../',import.meta.url).pathname,source=fs.readFileSync(root+'web/app.js','utf8');
const memory=()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),m};};

test('sources: only well-formed agents are listed, private ones locked',()=>{
 assert.equal(MINE,'');
 assert.deepEqual(visibleSources({sources:[{id:'scout',label:' Scout ',privacy:'standard'},{id:'Bad id',label:'x'},{id:'ledger',label:'Ledger',privacy:'private'},{id:'nolabel',label:'  '},null]}),
  [{id:'scout',label:'Scout',privacy:'standard',locked:false},{id:'ledger',label:'Ledger',privacy:'private',locked:true}]);
 assert.deepEqual(visibleSources(null),[]);
});
test('sources: page title from frontmatter, else heading, else file name; a repeated heading is dropped',()=>{
 assert.deepEqual(splitFrontmatter('---\ntitle: "Map"\ntags: a\n---\nbody').meta,[['title','Map'],['tags','a']]);
 const p=pageTitle('index.md','---\ntitle: Scout map\ntags: research\n---\n# Scout map\n\nStart here.');
 assert.equal(p.title,'Scout map');assert.deepEqual(p.meta,[['tags','research']]);assert.equal(p.body,'Start here.');
 assert.equal(pageTitle('ideas/rivers.md','# Rivers\n\nText').title,'Rivers');
 assert.equal(pageTitle('quotes.md','Just text').title,'quotes');
});
test('sources: tree, landing page and links stay inside one notebook',()=>{
 const entries=['ideas/rivers.md','index.md','quotes.md','notes.json','deep/a/b.md'];
 const tree=buildTree(entries);
 assert.deepEqual(tree.map(n=>[n.type,n.path]),[['folder','ideas'],['note','index.md'],['note','quotes.md'],['folder','deep']]);
 assert.equal(tree[3].children[0].children[0].path,'deep/a/b.md');
 assert.equal(landing(entries),'index.md');assert.equal(landing(['x.md','README.md']),'README.md');assert.equal(landing([]),null);
 assert.equal(resolveLink('ideas/rivers','index.md',entries),'ideas/rivers.md');
 assert.equal(resolveLink('quotes|Q','ideas/rivers.md',entries),'quotes.md');
 assert.equal(resolveLink('rivers#top','index.md',entries),'ideas/rivers.md');
 assert.equal(resolveLink('../secret','index.md',entries),null);
 assert.equal(resolveLink('missing','index.md',entries),null);
});
test('sources: Copy to my notes goes to From <agent>/ and never over an existing note',()=>{
 assert.deepEqual(copyTarget('Scout','ideas/rivers.md',[]),{folder:'From Scout',path:'From Scout/rivers.md'});
 assert.equal(copyTarget('Scout','ideas/rivers.md',['From Scout/rivers.md','from scout/rivers 2.md']).path,'From Scout/rivers 3.md');
 assert.equal(copyTarget('A/B','.hidden.md',[]).path,'From A B/hidden.md');
});
test('sources: the client only ever sends GETs to the agent-notes service',async()=>{
 const seen=[];const fetcher=async(url,init)=>{seen.push([url,init?.method||'GET']);return {ok:true,status:200,json:async()=>({sources:[{id:'scout',label:'Scout'}],entries:[]})};};
 const c=agentNotes(fetcher);
 assert.deepEqual(Object.keys(c).sort(),['list','read','search','sources']);assert.ok(Object.isFrozen(c));
 assert.equal((await c.sources()).length,1);await c.list('scout');await c.read('scout','a b.md');await c.search('scout','x y');
 assert.deepEqual(seen.map(s=>s[1]),['GET','GET','GET','GET']);
 assert.deepEqual(seen.map(s=>s[0]),['/wizard/v1/agent-notes','/wizard/v1/agent-notes/scout','/wizard/v1/agent-notes/scout/read?path=a%20b.md','/wizard/v1/agent-notes/scout/search?q=x%20y']);
 const down=agentNotes(async()=>{throw new Error('offline');});assert.deepEqual(await down.sources(),[]);
 await assert.rejects(agentNotes(async()=>({ok:false,status:404,json:async()=>({})})).read('x','a.md'),/not available/);
});
test('open cache: keeps the last notes, bounded, and expires them',()=>{
 let now=1_000_000;const s=memory(),c=openCache(s,()=>now);
 for(let i=0;i<MAX_NOTES+3;i++)c.put({path:'n'+i+'.md',title:'n'+i,content:'text '+i,rev:'r'+i});
 assert.equal(c.get('n0.md'),null);assert.deepEqual(c.get('n'+(MAX_NOTES+2)+'.md'),{path:'n'+(MAX_NOTES+2)+'.md',title:'n'+(MAX_NOTES+2),content:'text '+(MAX_NOTES+2),rev:'r'+(MAX_NOTES+2)});
 const again=openCache(s,()=>now);assert.equal(again.get('n5.md').content,'text 5');
 now+=MAX_AGE+1;assert.equal(openCache(s,()=>now).get('n5.md'),null);
 assert.ok(s.getItem(CACHE_KEY).length<=MAX_BYTES);
});
test('open cache: the tree is cached, notes gone from it are dropped, bad data is ignored',()=>{
 const s=memory(),c=openCache(s);c.put({path:'a.md',title:'a',content:'A',rev:'1'});c.put({path:'b.md',title:'b',content:'B',rev:'1'});
 c.setTree([{path:'a.md',name:'a',type:'note',modified:1}]);assert.equal(c.get('b.md'),null);assert.equal(c.get('a.md').content,'A');
 assert.deepEqual(openCache(s).tree(),[{path:'a.md',name:'a',type:'note',modified:1}]);
 c.put({path:'../x.md',title:'x',content:'',rev:'1'});c.put({path:'.hidden/x.md',title:'x',content:'',rev:'1'});assert.equal(c.get('../x.md'),null);
 s.setItem(CACHE_KEY,'{not json');assert.deepEqual(openCache(s).tree(),[]);
 const full={getItem:()=>null,setItem(){throw new Error('quota');}};assert.doesNotThrow(()=>openCache(full).put({path:'a.md',title:'a',content:'A',rev:'1'}));
});
test('reconcile: different lines merge, the same lines ask, Keep my version lets my lines win',()=>{
 const base='alpha\nbravo\ncharlie\ndelta\necho';
 assert.equal(merge3(base,base.replace('alpha','alpha mine'),base.replace('echo','echo theirs')),'alpha mine\nbravo\ncharlie\ndelta\necho theirs');
 const mine=base.replace('bravo','bravo mine'),theirs=base.replace('bravo','bravo theirs').replace('echo','echo theirs');
 assert.equal(merge3(base,mine,theirs),null);
 assert.equal(mergeKeepMine(base,mine,theirs),'alpha\nbravo mine\ncharlie\ndelta\necho theirs');
 assert.equal(mergeKeepMine(base,base,theirs),theirs);assert.equal(mergeKeepMine(1,'',''),null);
 assert.deepEqual(planSync({rev:'1',content:'a',saved:'a'},{rev:'2',content:'b'}),{action:'adopt',content:'b'});
 assert.deepEqual(planSync({rev:'1',content:'x\nb',saved:'a\nb'},{rev:'2',content:'a\nb'}).action,'merge');
 assert.deepEqual(planSync({rev:'1',content:'mine',saved:'a'},{rev:'2',content:'theirs'}),{action:'conflict'});
 assert.equal(mapCaret('hello world','hello big world',8),12);
});
test('reconcile: Recovered text keeps set-aside text, bounded and deduplicated',()=>{
 let t=0;const s=memory(),r=createRecover(s,()=>++t);
 assert.equal(r.add({path:'a.md',title:'a',kind:'saved',content:'old'}),true);assert.equal(r.add({path:'a.md',title:'a',kind:'saved',content:'old'}),true);
 assert.equal(r.count(),1);
 for(let i=0;i<RECOVER_MAX_ITEMS+5;i++)r.add({path:'b.md',title:'b',kind:'draft',content:'v'+i});
 assert.equal(r.count(),RECOVER_MAX_ITEMS);assert.equal(r.list()[0].content,'v'+(RECOVER_MAX_ITEMS+4));
 r.remove(r.list()[0].id);assert.equal(r.count(),RECOVER_MAX_ITEMS-1);
 assert.equal(createRecover({getItem:()=>null,setItem(){throw new Error('quota');}}).add({path:'a',content:'x'}),false);
 assert.ok(JSON.parse(s.getItem(RECOVER_KEY)).length<=RECOVER_MAX_ITEMS);
});
test('Insert current date: # YYYY.MM.DD of the device date, on its own line, caret after it',()=>{
 const fn=source.slice(source.indexOf('function transformText('),source.indexOf('function continueList('));
 const ctx=vm.createContext({});vm.runInContext(fn,ctx);const d=new Date(),day=d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0');
 assert.deepEqual({...ctx.transformText('before\nafter',6,6,'date')},{text:'before\n# '+day+'\nafter',start:7+2+day.length,end:7+2+day.length});
 assert.equal(ctx.transformText('',0,0,'date').text,'# '+day);
 assert.equal(ctx.transformText('a\n\nb',2,2,'date').text,'a\n# '+day+'\nb');
 assert.equal(ctx.transformText('abc',1,2,'date').text,'a\n# '+day+'\nc');
});
test('on for everyone (notes#73): no switch, no off path',()=>{
 assert.doesNotMatch(source,/extras\(\)|notes-local-extras|switchOn\('auto-merge'\)/);
 assert.match(source,/const hit=n\?\{path:n\.path,title:n\.title,content:n\.saved,rev:n\.rev\}:cache\.get\(path\);/);
 assert.match(source,/async function resolveConflict\(n\)\{return mergeSheet\(n\);\}/);
 assert.match(source,/async function loadSources\(\)\{const list=await notebooks\.sources\(\);/);
 assert.match(source,/bar\.hidden=!on;/);
 assert.match(source,/state\.tree=t\.children;cache\.setTree\(t\.children\)/);
 assert.match(source,/\$\('formatting'\)\.prepend\(fmt\.date\);/);
 assert.match(fs.readFileSync(root+'web/index.html','utf8'),/<div id="source-bar" hidden><\/div>/);
 assert.doesNotMatch(fs.readFileSync(root+'app/server.py','utf8'),/'id': 'notes-local-extras'|'id': 'auto-merge'/);
 // Agent pages never reach the owner's save path: no write call names the agent-notes service.
 assert.doesNotMatch(source,/agent-notes[^\n]*method:'(PUT|POST|DELETE)'/);
});

// wizard-os#2017: a link from the agent's tools names one of the owner's own notes; only a well-formed vault path opens.
test('sources: a linked note is read from the address only when well formed',()=>{
 assert.equal(linkedNote('#note=Ideas/%C3%9Cn%C3%AF%20%26%2050%25%20%231.md'),'Ideas/Ünï & 50% #1.md');
 for(const bad of ['','#','#note=','#note=a.png','#note=../secret.md','#note=a/../b.md','#note=/etc/x.md','#note=%E0%A4%A.md','#other=a.md'])assert.equal(linkedNote(bad),null,bad);
});
// wizard-agent-service#996: a Look up source link names one agent note; only a well-formed agent and page open.
test('sources: a linked agent page is read from the address only when well formed',()=>{
 assert.deepEqual(linkedPage('?source=philosopher&note=ideas%2Fsovereignty-of-mind-thesis.md'),{source:'philosopher',note:'ideas/sovereignty-of-mind-thesis.md'});
 for(const bad of ['','?note=a.md','?source=philosopher','?source=Bad%20Id&note=a.md','?source=p&note=..%2Fsecret.md','?source=p&note=a%2F..%2Fb.md','?source=p&note=%2Fetc%2Fx.md','?source=p&note=run.sh'])assert.equal(linkedPage(bad),null,bad);
});
