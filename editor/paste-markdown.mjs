// Paste as Markdown (notes#89). The chat Copy button puts readable text (• bullets, no # or **) and
// formatted HTML on the clipboard, which suits email and chat apps; Notes wants the Markdown back.
// pasteMarkdown() picks the best clipboard flavour, in this order:
//   1. text/markdown, as is;
//   2. the exact source Wizard embeds in text/html as <!--wizard-markdown:BASE64--> (UTF-8);
//   3. text/html converted to Markdown (Wizard's flattened "• " / "N. " rows included);
//   4. text/plain with "• " lines turned into "- ".
// It returns null when the paste should stay CodeMirror's own (ordinary plain text), so that case
// behaves exactly as before. No DOM is needed: the HTML is read with a small tolerant parser.

const MARKER = /<!--\s*wizard-markdown:([A-Za-z0-9+/=_\-\s]+?)\s*-->/;
const NBSP = '\u00a0';

export function decodeMarker(html) {
  const m = MARKER.exec(String(html || ''));
  if (!m) return null;
  try {
    const b64 = m[1].replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', {fatal: true}).decode(bytes);
  } catch (_) { return null; }
}

// A line that starts with "• " (or "N. "), after nbsp/space indentation: 3 nbsp become 2 spaces.
const indentOf = lead => {
  const nb = (lead.match(/\u00a0/g) || []).length, sp = lead.length - nb;
  return ' '.repeat(sp + Math.round(nb / 3) * 2);
};
function bulletLines(text, ordered) {
  let fenced = null;
  return text.split('\n').map(line => {
    // Lines inside a ``` fence stay as they are.
    const f = /^ {0,3}(`{3,}|~{3,})/.exec(line);
    if (f && (!fenced || (f[1][0] === fenced[0] && f[1].length >= fenced.length))) { fenced = fenced ? null : f[1]; return line; }
    if (fenced) return line;
    const b = /^([ \u00a0]*)•[ \u00a0]+/.exec(line);
    if (b) return indentOf(b[1]) + '- ' + line.slice(b[0].length);
    const o = ordered && /^([ \u00a0]*)(\d{1,9}[.)])[ \u00a0]+/.exec(line);
    if (o) return indentOf(o[1]) + o[2] + ' ' + line.slice(o[0].length);
    return line;
  }).join('\n');
}

// Wizard's flattened rows carry no gap between a bullet list and a numbered list that follows it (or
// the other way round); put the blank line back so each reads as its own list.
function splitLists(md) {
  const kind = l => /^\d{1,9}[.)] /.test(l) ? 'ol' : /^- /.test(l) ? 'ul' : null, out = [];
  let prev = null, fenced = false;
  for (const l of md.split('\n')) {
    if (/^(`{3,}|~{3,})/.test(l)) fenced = !fenced;
    const k = fenced ? null : kind(l);
    if (prev && k && prev !== k) out.push('');
    out.push(l); prev = k;
  }
  return out.join('\n');
}

// ---------- a small HTML reader (enough for clipboard HTML) ----------
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const SKIP = new Set(['script', 'style', 'head', 'title', 'template', 'noscript', 'button', 'svg', 'iframe', 'video', 'audio', 'select', 'textarea']);
const ENT = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: NBSP, mdash: '—', ndash: '–', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', bull: '•', middot: '·', copy: '©', reg: '®', trade: '™', times: '×', euro: '€'};
export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
    if (e[0] === '#') {
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try { return String.fromCodePoint(n); } catch (_) { return all; }
    }
    return ENT[e.toLowerCase()] ?? all;
  });
}
const attrsOf = src => {
  const out = {};
  for (const m of src.matchAll(/([^\s=\/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) out[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '');
  return out;
};
export function parseHtml(html) {
  const root = {tag: '#root', attrs: {}, children: []}, stack = [root];
  const top = () => stack[stack.length - 1];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/\s*([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s=\/>"']+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  let at = 0, m;
  const text = s => { if (s) top().children.push({text: decodeEntities(s)}); };
  while ((m = re.exec(html))) {
    text(html.slice(at, m.index)); at = re.lastIndex;
    if (m[1]) {
      const tag = m[1].toLowerCase(), i = stack.map(n => n.tag).lastIndexOf(tag);
      if (i > 0) stack.length = i;
    } else if (m[2]) {
      const tag = m[2].toLowerCase(), node = {tag, attrs: attrsOf(m[3] || ''), children: []};
      // <li> / <p> / cells close an open sibling of the same kind, like a browser would.
      if (tag === 'li' || tag === 'p' || tag === 'tr' || tag === 'td' || tag === 'th') {
        const stop = tag === 'li' ? ['ul', 'ol'] : tag === 'tr' ? ['table', 'tbody', 'thead', 'tfoot'] : tag === 'p' ? ['div', 'li', 'td', 'th', 'blockquote', 'body'] : ['tr', 'table'];
        const same = tag === 'td' || tag === 'th' ? ['td', 'th'] : [tag];
        for (let i = stack.length - 1; i > 0 && !stop.includes(stack[i].tag); i--) if (same.includes(stack[i].tag)) { stack.length = i; break; }
      }
      top().children.push(node);
      if (SKIP.has(tag) && !m[4] && !VOID.has(tag)) {
        // Skip raw content up to the matching close tag.
        const close = new RegExp('</\\s*' + tag + '\\s*>', 'i'), rest = html.slice(at), c = close.exec(rest);
        at = c ? at + c.index + c[0].length : html.length; re.lastIndex = at;
      } else if (!m[4] && !VOID.has(tag)) stack.push(node);
    }
  }
  text(html.slice(at));
  return root;
}

// ---------- HTML -> Markdown ----------
const SOFT = '\u0001', HARD = '\u0002';
const BLOCK = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'main', 'nav', 'aside', 'figure', 'figcaption', 'address', 'dl', 'dt', 'dd', 'body', 'html', 'center', 'form', 'fieldset', 'details', 'summary']);
const PARA = new Set(['p', 'figure', 'dl', 'details']);
const MARKDOWN_TAGS = /^(h[1-6]|strong|b|em|i|a|code|pre|ul|ol|li|table|blockquote|hr|del|s|strike)$/;
const isPre = node => /white-space\s*:\s*(pre|pre-wrap|break-spaces)\b/i.test(node.attrs?.style || '');
const boldOff = node => /font-weight\s*:\s*(normal|[1-4]00)\b/i.test(node.attrs?.style || '');
const textOf = node => node.text !== undefined ? node.text : node.tag === 'br' ? '\n' : SKIP.has(node.tag) ? '' : node.children.map(textOf).join('');
const tidy = s => s.replace(/[ \t]*[\u0001\u0002][\u0001\u0002 \t]*/g, m => m.includes(HARD) ? '\n\n' : '\n').replace(/^\n+|\s+$/g, '').replace(/\n{3,}/g, '\n\n');
const wrapInline = (mark, body) => {
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(body);
  return m[2] ? m[1] + mark + m[2] + mark + m[3] : body;
};
function safeHref(href) {
  try { const u = new URL(href); return /^(https?|mailto):$/.test(u.protocol) ? u.href : null; } catch (_) { return null; }
}
const fence = code => { let f = '```'; while (code.includes(f)) f += '`'; return f; };

function render(node, ctx) {
  if (node.text !== undefined) {
    if (ctx.pre) return node.text.replace(/\r\n?/g, '\n');
    return node.text.replace(/[ \t\r\n\f]+/g, ' ');
  }
  const tag = node.tag, kids = (c = ctx) => node.children.map(ch => render(ch, c)).join('');
  if (SKIP.has(tag) || tag === 'img') return '';
  if (tag === 'br') return ctx.pre ? '\n' : ctx.cell ? ' ' : '\n';
  const pre = ctx.pre || isPre(node), inner = pre !== ctx.pre ? {...ctx, pre} : ctx;
  const hm = /^h([1-6])$/.exec(tag);
  if (hm) return HARD + '#'.repeat(+hm[1]) + ' ' + kids(inner).replace(/\s+/g, ' ').trim() + HARD;
  switch (tag) {
    case 'strong': case 'b': return boldOff(node) ? kids(inner) : wrapInline('**', kids(inner));
    case 'em': case 'i': return wrapInline('*', kids(inner));
    case 'del': case 's': case 'strike': return wrapInline('~~', kids(inner));
    case 'code': {
      if (ctx.pre || ctx.code) return textOf(node);
      const t = textOf(node).replace(/\n/g, ' ');
      if (!t) return '';
      const ticks = (t.match(/`+/g) || ['']).reduce((a, b) => Math.max(a, b.length), 0) + 1, f = '`'.repeat(ticks);
      return f + (t.startsWith('`') || t.endsWith('`') ? ' ' + t + ' ' : t) + f;
    }
    case 'pre': {
      const code = textOf(node).replace(/\r\n?/g, '\n').replace(/\n$/, ''), f = fence(code);
      return HARD + f + '\n' + code + '\n' + f + HARD;
    }
    case 'a': {
      const body = kids(inner), href = safeHref(node.attrs.href || '');
      if (!href || !body.trim()) return body;
      return '[' + body.trim() + '](' + href.replace(/[ ()]/g, c => encodeURIComponent(c)) + ')';
    }
    case 'hr': return HARD + '---' + HARD;
    case 'blockquote': {
      const body = tidy(kids({...inner, cell: false}));
      return HARD + body.split('\n').map(l => l ? '> ' + l : '>').join('\n') + HARD;
    }
    case 'ul': case 'ol': {
      let n = Number.parseInt(node.attrs.start, 10); if (!Number.isFinite(n)) n = 1;
      const items = [];
      for (const ch of node.children) {
        if (ch.text !== undefined) { if (ch.text.trim()) items.push(ch.text.trim()); continue; }
        if (ch.tag !== 'li') { const r = tidy(render(ch, inner)); if (r) items.push(r); continue; }
        const v = Number.parseInt(ch.attrs.value, 10); if (Number.isFinite(v)) n = v;
        const marker = tag === 'ol' ? (n++) + '. ' : '- ', pad = ' '.repeat(marker.length);
        const body = tidy(ch.children.map(c => render(c, {...inner, li: true})).join(''));
        items.push(marker + body.split('\n').map((l, i) => i === 0 || !l ? l : pad + l).join('\n'));
      }
      const b = ctx.li ? SOFT : HARD; // a list nested in an item stays tight
      return b + items.join('\n') + b;
    }
    case 'li': return SOFT + '- ' + kids(inner) + SOFT; // a stray item outside a list
    case 'table': return HARD + table(node, inner) + HARD;
    case 'tr': case 'thead': case 'tbody': case 'tfoot': return SOFT + kids(inner) + SOFT;
    case 'td': case 'th': return ' ' + kids({...inner, cell: true}) + ' ';
  }
  if (BLOCK.has(tag)) {
    const b = PARA.has(tag) ? HARD : SOFT;
    return b + kids(inner) + b;
  }
  return kids(inner);
}

function table(node, ctx) {
  const rows = [];
  const walk = n => { for (const c of n.children || []) { if (c.tag === 'tr') rows.push(c); else if (c.tag && c.tag !== 'table') walk(c); } };
  walk(node);
  const grid = rows.map(r => r.children.filter(c => c.tag === 'td' || c.tag === 'th'));
  const width = Math.max(0, ...grid.map(r => r.length));
  if (!width) return '';
  const cell = c => tidy(render({...c, tag: 'span'}, {...ctx, cell: true})).replace(/\n+/g, ' ').replace(/\|/g, '\\|').trim();
  const line = cells => '| ' + Array.from({length: width}, (_, i) => cells[i] ?? '').join(' | ') + ' |';
  const align = grid[0].map(c => { const a = (c.attrs.align || (/text-align\s*:\s*(\w+)/i.exec(c.attrs.style || '') || [])[1] || '').toLowerCase(); return a === 'center' ? ':---:' : a === 'right' ? '---:' : a === 'left' ? ':---' : '---'; });
  while (align.length < width) align.push('---');
  return [line(grid[0].map(cell)), line(align), ...grid.slice(1).map(r => line(r.map(cell)))].join('\n');
}

const hasMarkdownTags = n => !!n.tag && (MARKDOWN_TAGS.test(n.tag) || n.children.some(hasMarkdownTags));

export function htmlToMarkdown(html) {
  const body = String(html || '').replace(/^[\s\S]*<!--StartFragment-->|<!--EndFragment-->[\s\S]*$/g, '');
  const root = parseHtml(body);
  const md = tidy(render(root, {pre: false, cell: false})).split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n');
  // Wizard's flattened list rows, then any nbsp left over becomes a plain space.
  return {markdown: splitLists(bulletLines(md, true)).replace(/\u00a0/g, ' '), structured: hasMarkdownTags(root) || /^[ \u00a0]*•[ \u00a0]/m.test(md)};
}

// data: {markdown, html, text} (missing flavours empty). Returns the Markdown to insert, or null to let
// the editor paste text/plain itself.
export function pasteMarkdown(data) {
  const fix = s => String(s || '').replace(/\r\n?/g, '\n');
  const markdown = fix(data?.markdown), html = String(data?.html || ''), text = fix(data?.text);
  if (markdown.trim()) return markdown === text ? null : markdown;
  const source = html ? decodeMarker(html) : null;
  if (source != null) { const s = fix(source); return s === text ? null : s; }
  if (html.trim()) {
    const {markdown: md, structured} = htmlToMarkdown(html);
    if (structured && md.trim()) return md === text ? null : md;
  }
  if (!text) return null;
  const plain = bulletLines(text, false);
  return plain === text ? null : plain;
}

// Image files on a clipboard or a drop (notes#92). Some browsers list them only under items.
export function imageFiles(data){
  const out=[];if(!data)return out;
  for(const f of data.files||[])if(/^image\//.test(f.type))out.push(f);
  if(!out.length)for(const it of data.items||[])if(it.kind==='file'&&/^image\//.test(it.type)){const f=it.getAsFile();if(f)out.push(f);}
  return out;
}
// Only an image-only clipboard becomes a picture: words copied with a picture (a web page) stay today's text paste.
export const imageOnly=(files,text)=>files.length>0&&!String(text||'').trim();
