// Minimal, dependency-free Markdown → HTML for the content pages (_content/**/*.md).
// Supports exactly what the templates need, nothing more:
//   front matter (--- key: value / key: followed by "- item" lines ---)
//   ## Heading {#block-id}   ### Heading   paragraphs   - lists   1. lists   > notes   | tables |   ---
//   **bold**  *italic*  `code`  [text](url)
//   ```example … ``` (the WhatsApp → catalog → approved order demo, see renderExample)
//   [[list:name]] on its own line (filled in by the build: hub lists)
'use strict';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function frontMatter(src) {
  src = src.replace(/\r\n/g, '\n');
  if (!src.startsWith('---\n')) return { data: {}, body: src };
  const end = src.indexOf('\n---\n', 4);
  if (end < 0) throw new Error('front matter is not closed with ---');
  const data = {};
  let listKey = null;
  for (const raw of src.slice(4, end).split('\n')) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const item = raw.match(/^\s+-\s+(.*)$/);
    if (item && listKey) { data[listKey].push(unquote(item[1])); continue; }
    const kv = raw.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) throw new Error('cannot read front matter line: ' + raw);
    const [, k, v] = kv;
    if (v === '') { data[k] = []; listKey = k; continue; }
    listKey = null;
    data[k] = v === 'true' ? true : v === 'false' ? false : unquote(v);
  }
  return { data, body: src.slice(end + 5) };
}
const unquote = v => (/^(["']).*\1$/.test(v.trim()) ? v.trim().slice(1, -1) : v.trim());

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (m, c) => `\u0000${codes.push(esc(c)) - 1}\u0000`);
  s = esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => {
      const ext = /^https?:\/\//.test(u) && !u.startsWith('https://www.ordexai.com');
      return `<a href="${u}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${t}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${codes[i]}</code>`);
}

// ```example
// customer: מעונות הגפן            (chat title)
// in: text message                 (one or more; also "voice: 0:18 | transcript" and "photo: caption")
// line: written | catalog item | SKU | quantity [| tag]
// ask: question | option | option…
// answer: the option the customer tapped
// result: the approved outcome
// note: footnote (e.g. "names and SKUs are fictitious")
// ```
// Interface labels of the example figure, per language (set by the build before each page: setLabels(i18n[lang].example)).
let LBL = null;
const setLabels = l => { LBL = l; };

function renderExample(text) {
  if (!LBL) throw new Error('example labels not set (setLabels)');
  const rows = text.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.match(/^([a-z]+):\s*(.*)$/);
    if (!m) throw new Error('example: cannot read line: ' + l);
    return { k: m[1], parts: m[2].split('|').map(p => p.trim()) };
  });
  const get = k => rows.filter(r => r.k === k);
  const one = k => (get(k)[0] || { parts: [''] }).parts;
  const customer = one('customer')[0] || LBL.customer;
  const time = one('time')[0] || '08:12';
  const chat = [];
  for (const r of rows) {
    if (r.k === 'in') chat.push(`<div class="ex-msg in"><p>${inline(r.parts.join(' | '))}</p><span class="ex-t">${esc(time)}</span></div>`);
    if (r.k === 'voice') chat.push(`<div class="ex-msg in ex-voice"><span class="ex-play" aria-hidden="true"></span><span class="ex-wave" aria-hidden="true"></span><span class="ex-len">${esc(r.parts[0])}</span><p class="ex-tr"><span class="ex-lbl">${esc(LBL.voice)}</span> ${inline(r.parts.slice(1).join(' | '))}</p></div>`);
    if (r.k === 'photo') chat.push(`<div class="ex-msg in ex-photo"><span class="ex-ph" aria-hidden="true"></span><p><span class="ex-lbl">${esc(LBL.photo)}</span> ${inline(r.parts.join(' | '))}</p></div>`);
    if (r.k === 'ask') chat.push(`<div class="ex-msg out"><p>${inline(r.parts[0])}</p><div class="ex-btns">${r.parts.slice(1).map(o => `<span>${inline(o)}</span>`).join('')}</div></div>`);
    if (r.k === 'answer') chat.push(`<div class="ex-msg in ex-pick"><p>${inline(r.parts[0])}</p></div>`);
  }
  const lines = get('line');
  if (!lines.length || !chat.length || !get('result').length) throw new Error('example needs at least one "in"/"voice"/"photo", one "line" and a "result"');
  const tr = lines.map(({ parts: [w, item, sku, qty, tag] }) =>
    `<tr><td>${inline(w || '')}</td><td>${inline(item || '')}${tag ? ` <span class="ex-tag">${inline(tag)}</span>` : ''}</td><td dir="ltr" class="ex-sku">${esc(sku || '')}</td><td>${inline(qty || '')}</td></tr>`).join('\n');
  const note = get('note').map(r => `<p class="ex-note">${inline(r.parts.join(' | '))}</p>`).join('');
  return `<figure class="ex" aria-label="${esc(LBL.figure)}">
  <div class="ex-chat"><div class="ex-head"><span class="ex-av" aria-hidden="true">${esc(customer.trim()[0] || '')}</span><b>${esc(customer)}</b></div><div class="ex-wall">${chat.join('')}</div></div>
  <div class="ex-side">
    <div class="ex-step">${esc(LBL.step)}</div>
    <div class="ex-tbl" tabindex="0" role="region" aria-label="${esc(LBL.table)}"><table><thead><tr>${LBL.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>
${tr}
    </tbody></table></div>
    <div class="ex-result"><span aria-hidden="true">✓</span><p>${inline(one('result').join(' | '))}</p></div>
  </div>
  ${note ? `<figcaption>${note}</figcaption>` : ''}
</figure>`;
}

// Returns { html, headings: [{level, text, id}], links: [href], blocks: [id] }
function markdown(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [], headings = [];
  let i = 0;
  const isBlockStart = l => /^(#{1,4}\s|[-*]\s|\d+\.\s|>\s?|\|.*\||```|---\s*$|\[\[list:)/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^```(\w+)?\s*$/))) {
      const kind = m[1] || '';
      const buf = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) buf.push(lines[i++]);
      if (i >= lines.length) throw new Error('unclosed ``` block');
      i++;
      if (kind === 'example') out.push(renderExample(buf.join('\n')));
      else out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if ((m = l.match(/^(#{1,4})\s+(.*?)\s*(?:\{#([\w-]+)\})?\s*$/))) {
      const level = m[1].length, text = m[2], id = m[3] || null;
      headings.push({ level, text: text.replace(/[*`]/g, ''), id });
      out.push({ heading: true, level, id, html: `<h${level}${id ? ` id="${id}"` : ''}>${inline(text)}</h${level}>` });
      i++; continue;
    }
    if ((m = l.match(/^\[\[list:([\w:-]+)\]\]\s*$/))) { out.push(`[[list:${m[1]}]]`); i++; continue; }
    if (/^---\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<aside class="note">${buf.join(' ').split(/\s{2,}|\n/).map(p => `<p>${inline(p)}</p>`).join('')}</aside>`);
      continue;
    }
    if (/^\|.*\|\s*$/.test(l)) {
      const buf = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) buf.push(lines[i++]);
      const cells = r => r.trim().slice(1, -1).split('|').map(c => c.trim());
      if (buf.length < 2 || !/^\|[\s:|-]+\|$/.test(buf[1].trim())) throw new Error('table needs a header row and a --- row');
      const [head, , ...body] = buf;
      out.push(`<div class="tbl" tabindex="0" role="region" aria-label="${esc(cells(head).join(', '))}"><table><thead><tr>${cells(head).map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${cells(r).map((c, j) => j === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^([-*]|\d+\.)\s/.test(l)) {
      const ordered = /^\d+\./.test(l);
      const items = [];
      while (i < lines.length && (/^([-*]|\d+\.)\s/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        if (/^\s{2,}\S/.test(lines[i])) items[items.length - 1] += ' ' + lines[i].trim();
        else items.push(lines[i].replace(/^([-*]|\d+\.)\s+/, ''));
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) buf.push(lines[i++].trim());
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out;
}

// Splits rendered output into sections at each "## … {#id}" heading.
// Returns { intro: html, sections: [{id, title, html}] }.
function sections(src) {
  const parts = markdown(src);
  const res = { intro: '', sections: [], headings: [] };
  let cur = null;
  for (const p of parts) {
    if (typeof p === 'object' && p.heading) {
      res.headings.push(p);
      if (p.level === 2) {
        cur = { id: p.id, title: p.html.replace(/^<h2[^>]*>|<\/h2>$/g, ''), html: '' };
        res.sections.push(cur);
        continue;
      }
      if (cur) cur.html += p.html + '\n'; else res.intro += p.html + '\n';
      continue;
    }
    if (cur) cur.html += p + '\n'; else res.intro += p + '\n';
  }
  return res;
}

module.exports = { frontMatter, markdown, sections, inline, esc, setLabels };
