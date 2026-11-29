// notes#76 (switch notes-local-extras): Copy in Recovered text, the cut-short notebook notice and the search messages.
// The browser acceptance is tests/notes-local-gaps.browser.cjs; these pin the pieces CI can run without a browser.
const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const app=fs.readFileSync(__dirname+'/../web/app.js','utf8');
const slice=(start,end)=>{const a=app.indexOf(start);assert.ok(a>=0,start);const b=app.indexOf(end,a);assert.ok(b>a,end);return app.slice(a,b);};

async function copy(clipboard){const said=[];const ctx=vm.createContext({navigator:{clipboard},notice:t=>said.push(t)});
 vm.runInContext(slice('async function copyText','\n'),ctx);const line={textContent:''};await ctx.copyText('kept words',line);assert.equal(line.textContent,said[0],'the answer is also shown in the sheet');return said;}

test('Copy puts the text on the clipboard and says Copied.',async()=>{let got;assert.deepEqual(await copy({writeText:async t=>{got=t;}}),['Copied.']);assert.equal(got,'kept words');});
test('Copy without clipboard permission points at Save as a note',async()=>{
 assert.deepEqual(await copy({writeText:async()=>{throw new Error('NotAllowedError');}}),['Could not copy here. Use Save as a note instead.']);
 assert.deepEqual(await copy(undefined),['Could not copy here. Use Save as a note instead.']);});
test('Recovered text items offer Copy, Save as a note and Delete, and the sheet has Done',()=>{
 const s=slice('function recoveredSheet','\n$(\'mode\')');
 for(const label of ["button('Copy'","button('Save as a note'","button('Delete'","button('Done',closeSheet)"])assert.ok(s.includes(label),label);
 assert.ok(!s.includes("button('Remove'"));});
test('a notebook the service cut short says so',()=>{assert.match(slice('async function switchSource','\nasync function openAgentPage'),/if\(r\.truncated\)notice\('Showing the first '\+entries\.length\+' pages of '\+s\.label\+'’s notes\.'\)/);});
test('search failures and empty agent searches say so, only with the switch on',()=>{const s=slice('async function runSearch','\n');
 assert.match(s,/catch\(e\)\{if\(extras\(\)&&seq===searchSeq\)\$\('search-label'\)\.textContent='Search unavailable';notice\(e\.message\);\}/);
 assert.match(s,/agent&&extras\(\)\?'Nothing in '\+sourceLabel\(\)\+'’s notes matches\.':'No notes found\. Try a word from the body\.'/);});
