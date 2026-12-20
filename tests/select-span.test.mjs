// Two-tap "select from here to here" (notes#109): start -> end, end -> start, cancel, and the start mark surviving edits.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {EditorState, EditorSelection} from '@codemirror/state';
import {spanStart, startAt, markSpan, clearSpan} from '../editor/select-span.mjs';

const DOC = 'first line\nsecond line\nthird line\nfourth line';
const fresh = (caret) => EditorState.create({doc: DOC, selection: EditorSelection.cursor(caret), extensions: [spanStart]});
const moveTo = (s, at) => s.update({selection: EditorSelection.cursor(at)}).state;
const step = (s, spec) => s.update(spec).state;

test('start then end selects from the mark to the caret and clears the mark', () => {
  let s = fresh(DOC.indexOf('second'));
  s = step(s, markSpan(s));
  assert.equal(startAt(s), DOC.indexOf('second'));
  assert.ok(s.selection.main.empty, 'the first tap does not move or widen the caret');
  s = moveTo(s, DOC.indexOf('fourth'));
  assert.equal(startAt(s), DOC.indexOf('second'), 'moving the caret keeps the mark');
  s = step(s, markSpan(s));
  assert.equal(startAt(s), null);
  const r = s.selection.main;
  assert.equal(s.sliceDoc(r.from, r.to), 'second line\nthird line\n');
});

test('end before start selects the same span backwards', () => {
  let s = fresh(DOC.indexOf('fourth'));
  s = step(s, markSpan(s));
  s = moveTo(s, DOC.indexOf('second'));
  s = step(s, markSpan(s));
  const r = s.selection.main;
  assert.equal(s.sliceDoc(r.from, r.to), 'second line\nthird line\n');
  assert.equal(r.head, DOC.indexOf('second'), 'the caret end stays where the person is');
});

test('cancel clears the mark and leaves the caret where it was', () => {
  let s = fresh(3);
  assert.equal(clearSpan(s), null, 'nothing to cancel without a mark');
  s = step(s, markSpan(s));
  s = moveTo(s, 20);
  s = step(s, clearSpan(s));
  assert.equal(startAt(s), null);
  assert.deepEqual([s.selection.main.anchor, s.selection.main.head], [20, 20]);
  s = step(s, markSpan(s));
  assert.equal(startAt(s), 20, 'after a cancel the next tap starts again');
});

test('the mark stays on the same character through typing before it, after it and over it', () => {
  const at = DOC.indexOf('third');
  let s = fresh(at);
  s = step(s, markSpan(s));
  s = step(s, {changes: {from: 0, insert: 'NEW '}});
  assert.equal(s.sliceDoc(startAt(s), startAt(s) + 5), 'third');
  s = step(s, {changes: {from: s.doc.length, insert: '\nmore'}});
  assert.equal(s.sliceDoc(startAt(s), startAt(s) + 5), 'third');
  s = step(s, {changes: {from: startAt(s) - 4, to: startAt(s) - 1, insert: ''}});
  assert.equal(s.sliceDoc(startAt(s), startAt(s) + 5), 'third', 'deleting text right before it');
  s = step(s, {changes: {from: 0, to: s.doc.length, insert: 'short'}});
  assert.ok(startAt(s) >= 0 && startAt(s) <= s.doc.length, 'replacing everything keeps it inside the text');
  s = moveTo(s, 5);
  s = step(s, markSpan(s));
  assert.equal(startAt(s), null);
});

test('a new document (another note) starts with no mark', () => {
  let s = fresh(2);
  s = step(s, markSpan(s));
  assert.equal(startAt(EditorState.create({doc: 'other', extensions: [spanStart]})), null);
});

test('the button is the last control of the formatting bar and Back, Reading and the note menu use it', () => {
  const app = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const bar = app.match(/for\(const kind of \[([^\]]+)\]\)\$\('formatting'\)\.append\(fmt\[kind\]\);/);
  assert.match(bar[1], /'span'$/, 'span is appended last');
  assert.doesNotMatch(app.slice(bar.index + bar[0].length), /\$\('formatting'\)\.append\(/, 'nothing is appended after it');
  assert.match(app, /\['span','Start selection','span'\]/);
  assert.match(app, /function goBack\(\)\{\n if\(\$\('sheet'\)\.open\)\{closeSheet\(\);return true;\}\n if\(state\.search\)\{[^\n]*\n if\(spanPending\(\)\)\{cancelSpan\(\);return true;\}/, 'Back: sheet, then Search, then the pending start');
  assert.match(app, /canGoBack:\(\)=>!!\(\$\('sheet'\)\.open\|\|state\.search\|\|spanPending\(\)\|\|shown\(\)\)/, 'canGoBack agrees with goBack');
  assert.match(app, /const spanPending=\(\)=>editor\.spanStart!==null&&!!state\.note&&!state\.read;/);
  assert.match(app, /if\(!state\.note\)cancelSpan\(false\)/, 'leaving the note (folder, notebook switch) drops the start');
  assert.match(app, /if\(mark!==null&&!state\.read\)editor\.spanAt\(map\(mark\)\)/, 'a merge keeps the start on its text');
  assert.match(app, /if\(state\.read\)cancelSpan\(false\)/);
  assert.equal((app.match(/\.\.\.spanItems\(\)/g) || []).length, 2, 'both note menus offer it');
});
