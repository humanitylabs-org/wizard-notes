// Paste or drop images (notes#92): which clipboards become a picture, the picture on the caret line, and the names.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {imageFiles,imageOnly} from '../editor/paste-markdown.mjs';
import {previewModel} from '../editor/live-preview-model.mjs';

const file=(type,name='image.png')=>({type,name,size:10});
test('image files come from files, or from items when files is empty',()=>{
  assert.deepEqual(imageFiles({files:[file('image/png'),file('text/plain','a.txt')]}).map(f=>f.type),['image/png']);
  const f=file('image/jpeg','a.jpg');
  assert.deepEqual(imageFiles({files:[],items:[{kind:'string',type:'text/html'},{kind:'file',type:'image/jpeg',getAsFile:()=>f}]}),[f]);
  assert.deepEqual(imageFiles(null),[]);
});
test('only an image-only clipboard becomes a picture; words with a picture stay a text paste',()=>{
  assert.equal(imageOnly([file('image/png')],''),true);
  assert.equal(imageOnly([file('image/png')],'  \n'),true);
  assert.equal(imageOnly([file('image/png')],'some words'),false);
  assert.equal(imageOnly([],''),false);
});
test('with paste-images on, an embed on the caret line keeps its source and shows its picture after it',()=>{
  const t='Before ![[Pasted image 20261215122930.png]]after\nnext',end=t.indexOf('after'),image=()=>true;
  const off=previewModel(t,[{from:end,to:end}],{image});
  assert.equal(off.replacements.filter(r=>r.kind.startsWith('image')).length,0,'switch off: source only on the caret line (as before)');
  const on=previewModel(t,[{from:end,to:end}],{image,imageOnCaret:true});
  assert.deepEqual(on.replacements.filter(r=>r.kind.startsWith('image')).map(r=>[r.kind,r.from,r.to]),[['image-after',end,end]]);
  const away=previewModel(t,[{from:t.length,to:t.length}],{image,imageOnCaret:true});
  assert.deepEqual(away.replacements.filter(r=>r.kind.startsWith('image')).map(r=>[r.kind,r.from,r.to]),[['image',7,end]],'off the caret line: the picture replaces the source, as before');
});
const source=fs.readFileSync(new URL('../web/app.js',import.meta.url),'utf8');
const ctx=vm.createContext({switchOn:()=>false});
vm.runInContext(source.slice(source.indexOf('function pasteImages('),source.indexOf('async function addImages(')),ctx);
test('a screenshot gets Obsidian\'s name in local time; a dropped file keeps its own',()=>{
  const now=new Date(2026,11,15,12,29,30);
  assert.equal(ctx.pastedName(file('image/png'),'paste',now),'Pasted image 20261215122930.png');
  assert.equal(ctx.pastedName(file('image/jpeg','IMG_1.jpeg'),'paste',now),'Pasted image 20261215122930.jpg');
  assert.equal(ctx.pastedName(file('image/png','holiday.png'),'drop',now),'holiday.png');
});
test('refused files say why in plain words',()=>{
  assert.match(ctx.imageRefusal(file('image/svg+xml','logo.svg')),/^Notes can add PNG, JPEG, GIF, WebP, AVIF or BMP pictures; logo.svg is not one\.$/);
  assert.equal(ctx.imageRefusal({...file('image/png'),size:26e6}),'That image is over 25 MB, too large to add.');
  assert.equal(ctx.imageRefusal(file('image/webp','a.webp')),'');
});
