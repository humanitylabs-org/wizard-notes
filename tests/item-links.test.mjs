// wizard-os#2017: what a link to one of the owner's notes does in the page (#note=<path>, from the agent's tools).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {linkedNote,MINE} from '../web/sources.js';

const src=readFileSync(new URL('../web/app.js',import.meta.url),'utf8');
const code=src.slice(src.indexOf('async function openLinkedNote(){'),src.indexOf("addEventListener('hashchange',openLinkedNote)"));
function page({source='',fail}={}){const log=[];
 const c=vm.createContext({linkedAt:0,Date,linkedNote,MINE,state:{source},location:{hash:'',pathname:'/wizard-notes/',search:''},
  history:{state:null,replaceState(){c.location.hash='';}},closeSheet:()=>log.push('sheet closed'),notice:m=>log.push('notice '+m),
  switchSource:async s=>{log.push('source '+s);c.state.source='';},openNote:async p=>{if(fail)throw fail;log.push('open '+p);}});
 vm.runInContext(code,c);return {log,c,tap:hash=>{c.location.hash=hash;return c.openLinkedNote();}};}

test('a link opens that note once, also from an agent notebook',async()=>{
 const p=page({source:'hermes'});await p.tap('#note=Ideas/My%20plan%20%231.md');
 assert.deepEqual(p.log,['source '+MINE,'sheet closed','open Ideas/My plan #1.md']);assert.equal(p.c.location.hash,'');
 await p.tap('#note=Shopping.md');assert.deepEqual(p.log.slice(3),['sheet closed','open Shopping.md']);});
test('a note that is gone, or cannot be read now, says so',async()=>{
 const gone=page({fail:Object.assign(new Error('x'),{status:404})});await gone.tap('#note=Old.md');assert.match(gone.log.at(-1),/not in Notes any more/);
 const away=page({fail:new Error('Wizard is away.')});await away.tap('#note=Old.md');assert.match(away.log.at(-1),/could not be opened\. Wizard is away/);});
test('nothing else in the address opens a note',async()=>{const p=page();for(const h of ['','#note=../x.md','#other=a.md'])await p.tap(h);assert.deepEqual(p.log,[]);});

test('a read Wizard drops as a link opens is asked again; a write, or a read at any other time, is not',async()=>{
 const ask=src.slice(src.indexOf('let linkedAt=0;'),src.indexOf('async function api(')),drop=()=>new TypeError('Failed to fetch');
 const run=async(answers,method,linked=true)=>{const sent=[],c=vm.createContext({Date,setTimeout:f=>f(),fetch:async()=>{sent.push(1);const a=answers.shift();if(a instanceof Error)throw a;return{text:async()=>{if(a.cut)throw drop();return a;}};}});
  vm.runInContext(ask+(linked?'linkedAt=Date.now();':''),c);return [await c.askNotes('api/note',{method}).then(a=>a.text,e=>e.message),sent.length];};
 assert.deepEqual(await run([drop(),drop(),'note'],'GET'),['note',3]);
 assert.deepEqual(await run([drop(),drop(),drop(),'note'],'GET'),['Failed to fetch',3]);
 assert.deepEqual(await run([{cut:true},'note'],'GET'),['note',2],'also an answer cut half way');
 assert.deepEqual(await run([drop(),'note'],'PUT'),['Failed to fetch',1]);
 assert.deepEqual(await run([drop(),'note'],'GET',false),['Failed to fetch',1]);});
