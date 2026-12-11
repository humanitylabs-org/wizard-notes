// Paste as Markdown (notes#89): each clipboard path, in its order.
import test from 'node:test';
import assert from 'node:assert/strict';
import {pasteMarkdown, htmlToMarkdown, decodeMarker} from '../editor/paste-markdown.mjs';

const SRC = '## Plan\n\n- first item\n  - nested item\n- second with **bold**\n\n1. one\n2. two\n\nSee [the docs](https://example.com/docs).';
// What wizard-ux chat-kit richParts() writes for SRC today (captured from the real chat Copy).
const WIZARD_HTML = '<h2>Plan</h2><div><div>\u2022 first item<div><div>&nbsp;&nbsp;&nbsp;\u2022 nested item</div></div></div><div>\u2022 second with <strong>bold</strong></div></div><div><div>1. one</div><div>2. two</div></div><p>See <a href="https://example.com/docs">the docs</a>.</p>';
const WIZARD_TEXT = 'Plan\n\u2022 first item\n\u2022 nested item\n\u2022 second with bold\n1. one\n2. two\n\nSee the docs.';
const b64 = s => Buffer.from(s, 'utf8').toString('base64');

test('1. text/markdown wins and is inserted as is', () => {
  assert.equal(pasteMarkdown({markdown: SRC, html: WIZARD_HTML, text: WIZARD_TEXT}), SRC);
  assert.equal(pasteMarkdown({markdown: 'a\r\nb', html: '', text: 'x'}), 'a\nb');
});

test('2. the wizard-markdown marker in text/html gives the exact source, UTF-8 included', () => {
  const src = '# Hi 👋\n\n- ไทย **ตัวหนา**\n- café';
  const html = '<meta charset="utf-8"><h1>Hi 👋</h1><div><div>• ไทย</div></div><!--wizard-markdown:' + b64(src) + '-->';
  assert.equal(decodeMarker(html), src);
  assert.equal(pasteMarkdown({html, text: 'Hi 👋\n• ไทย'}), src);
  // A broken marker falls through to the HTML conversion.
  assert.equal(pasteMarkdown({html: '<b>x</b><!--wizard-markdown:@@@-->', text: 'x'}), '**x**');
});

test('3. Wizard HTML without the marker converts to Markdown', () => {
  assert.equal(pasteMarkdown({html: WIZARD_HTML, text: WIZARD_TEXT}), SRC);
  // Chrome wraps clipboard HTML in a fragment; a loose item keeps its marker on its line.
  assert.equal(pasteMarkdown({html: '<html><body><!--StartFragment--><div><div><p>• a</p></div><div><p>• b</p></div></div><!--EndFragment--></body></html>', text: '• a\n• b'}), '- a\n\n- b');
  // Deeper nesting: 3 nbsp per level become 2 spaces.
  assert.equal(htmlToMarkdown('<div><div>• a<div><div>&nbsp;&nbsp;&nbsp;1. b<div><div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• c</div></div></div></div></div></div>').markdown, '- a\n  1. b\n    - c');
});

test('3. ordinary HTML: headings, inline marks, links, code, tables, lists, quotes', () => {
  const html = '<h1>T</h1><p>a <b>b</b> <em>c</em> <code>d</code> <del>e</del> <a href="https://x.org/a b">f</a> <a href="javascript:alert(1)">g</a></p>' +
    '<ul>\n <li>one\n  <ol start="3"><li>three</li><li>four</li></ol></li>\n <li>two</li></ul>' +
    '<pre><code>x = 1\n  • not a bullet\n</code></pre>' +
    '<table><thead><tr><th align="right">A</th><th>B|C</th></tr></thead><tbody><tr><td>1</td><td><code>2</code></td></tr></tbody></table>' +
    '<blockquote><p>q1</p><p>q2</p></blockquote><hr>';
  assert.equal(pasteMarkdown({html, text: 'plain'}), [
    '# T', '', 'a **b** *c* `d` ~~e~~ [f](https://x.org/a%20b) g', '',
    '- one', '  3. three', '  4. four', '- two', '',
    '```', 'x = 1', '  • not a bullet', '```', '',
    '| A | B\\|C |', '| ---: | --- |', '| 1 | `2` |', '',
    '> q1', '>', '> q2', '', '---'].join('\n'));
});

test('3. HTML with no Markdown in it leaves the paste to the editor', () => {
  // Google Docs wraps everything in a non-bold <b>; code editors send white-space: pre divs.
  assert.equal(pasteMarkdown({html: '<b style="font-weight:normal" id="docs-internal-guid-1"><p><span>Plain doc</span></p></b>', text: 'Plain doc'}), null);
  assert.equal(pasteMarkdown({html: '<div style="white-space: pre;"><div><span>def f():</span></div><div><span>    return 1</span></div></div>', text: 'def f():\n    return 1'}), null);
  assert.equal(pasteMarkdown({html: '<p>just words</p>', text: 'just words'}), null);
});

test('4. plain text with • bullets becomes a Markdown list', () => {
  assert.equal(pasteMarkdown({text: '• a\n\u00a0\u00a0\u00a0• b\n  • c\nx • y\n1. kept'}), '- a\n  - b\n  - c\nx • y\n1. kept');
  assert.equal(pasteMarkdown({html: '', text: WIZARD_TEXT}), 'Plan\n- first item\n- nested item\n- second with bold\n1. one\n2. two\n\nSee the docs.');
});

test('ordinary plain text is left to the editor unchanged', () => {
  assert.equal(pasteMarkdown({text: 'hello\nworld'}), null);
  assert.equal(pasteMarkdown({text: '- already markdown\n* star'}), null);
  assert.equal(pasteMarkdown({}), null);
  assert.equal(pasteMarkdown({markdown: 'same', text: 'same'}), null);
});
