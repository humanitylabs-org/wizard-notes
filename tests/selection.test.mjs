// notes#108: a range selection never turns lines into source under the finger, and Copy gives the words it shows.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EditorState, EditorSelection} from '@codemirror/state';
import {previewModel, shownText} from '../editor/live-preview-model.mjs';
import {revealed} from '../editor/live-preview.mjs';

const doc = 'Pack the **blue bag** today.\n\n- [ ] Book the ~~train~~ bus\n- Call [the hostel](https://example.com/h) about [[Check-in|check in]]\n\n## Day one\n1. Walk to the `harbour`';
const shown = (from, to, active = [], on = true) => shownText(doc, from, to, previewModel(doc, active, {on}).replacements);

test('copy gives the shown words: marks drop out, links give labels, list markers their symbols', () => {
  assert.equal(shown(0, doc.length),
    'Pack the blue bag today.\n\n☐ Book the train bus\n• Call the hostel about check in\n\nDay one\n1. Walk to the harbour');
});

test('a range that starts or ends inside hidden marks copies only the shown part', () => {
  const a = doc.indexOf('**blue'), b = doc.indexOf('bag**') + 5;
  assert.equal(shown(a, b), 'blue bag');
  assert.equal(shown(doc.indexOf('blue'), doc.indexOf('bag') + 3), 'blue bag');
  // half a list marker shows nothing of it
  const line = doc.indexOf('- Call');
  assert.equal(shown(line + 1, line + 6), 'Call');
});

test('a line still revealed (the caret line) copies its source, as it shows', () => {
  const caret = doc.indexOf('Pack') + 2;
  assert.equal(shown(0, 20, [{from: caret, to: caret}]), 'Pack the **blue bag*');
});

test('with tables-and-links off a link shows (and copies) its source', () => {
  const a = doc.indexOf('[the hostel]'), b = doc.indexOf('/h)') + 3;
  assert.equal(shown(a, b, [], false), '[the hostel](https://example.com/h)');
});

const at = (state, spec) => state.update(spec).state;
test('the revealed lines follow a caret but stay put while a range is selected', () => {
  let s = EditorState.create({doc, extensions: [revealed], selection: EditorSelection.cursor(3)});
  assert.deepEqual(s.field(revealed), [{from: 3, to: 3}]);
  const before = s.field(revealed);
  // a long-press picks a word, then the handle drags it over three lines: nothing new turns into source
  s = at(s, {selection: EditorSelection.range(40, 45)});
  s = at(s, {selection: EditorSelection.range(40, 90)});
  s = at(s, {selection: EditorSelection.range(10, 120)});
  assert.equal(s.field(revealed), before);
  // formatting the range (a doc change) keeps the old caret spot, mapped
  s = at(s, {changes: {from: 0, insert: 'X'}, selection: EditorSelection.range(11, 121)});
  assert.deepEqual(s.field(revealed), [{from: 4, to: 4}]);
  // a tap (plain caret) reveals its own line again
  s = at(s, {selection: EditorSelection.cursor(60)});
  assert.deepEqual(s.field(revealed), [{from: 60, to: 60}]);
});
