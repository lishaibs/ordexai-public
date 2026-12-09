// Builds the solution, integration and knowledge-center pages from Markdown:
//   node _tools/build-content.js                 → writes the pages into the site + updates sitemap.xml
//   node _tools/build-content.js --check         → runs every check, writes nothing
//   node _tools/build-content.js --out DIR [--extra DRAFTS_DIR]
//        → local preview: copies the site to DIR and builds there, optionally with drafts kept OUTSIDE the repo
//
// Sources:   _content/<area>/<slug>.md  → /<area>/<slug>/index.html   (index.md → /<area>/index.html)
//            _content/en/… → /en/…, _content/es/… → /es/… (English and Spanish; interface strings in _tools/content/i18n.js).
//            English and Spanish pages name the Hebrew page they correspond to in "ref" (e.g. ref: solutions/sku-matching),
//            which links the language versions (hreflang, the language links in the footer, sitemap alternates).
// Templates: _templates/ (head, header, footer, a11y, contact, solution, article, hub)
// Assets:    assets/content.css, assets/content.js
// Folders starting with "_" are not published by GitHub Pages, but they ARE public on GitHub: no drafts or notes here.
//
// The build stops (exit 1) on: a missing required field, a broken internal link, an orphan page, more than one H1,
// a duplicate title or meta description, a meta description outside 25–160 characters, an FAQ question repeated
// on two pages, draft: true, an integration page without status, and direct-ingestion wording on a page that is not live.
// English and Spanish pages also stop the build on any Hebrew text and on links into another language's pages.
'use strict';
const fs = require('fs');
const path = require('path');
const { frontMatter, sections, markdown, inline, esc, setLabels } = require('./content/markdown');
const CFG = require('./content/config');
const I18N = require('./content/i18n');
const LANGS = Object.keys(I18N);

const REPO = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1]; };
const CHECK_ONLY = args.includes('--check');
const OUT = opt('--out') ? path.resolve(opt('--out')) : REPO;
const EXTRA = opt('--extra') ? path.resolve(opt('--extra')) : null;
if (EXTRA && OUT === REPO) { console.error('--extra (drafts) needs --out: drafts are never written into the repo'); process.exit(1); }

const errors = [], warnings = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

/* ---------- read sources ---------- */
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.md') ? [p] : [];
  });
}
const sources = [...walk(path.join(REPO, '_content')).map(f => ({ f, root: path.join(REPO, '_content'), extra: false })),
  ...(EXTRA ? walk(EXTRA).map(f => ({ f, root: EXTRA, extra: true })) : [])];

const KINDS = ['audience', 'capability', 'integration'];
// The 10-block solution template. req: required, opt: optional, no: not used, per page kind.
const BLOCKS = [
  { id: 'hero', n: 1, name: 'פתיחה', integration: 'req', audience: 'req', capability: 'req' },
  { id: 'problem', n: 2, name: 'הבעיה היום', integration: 'req', audience: 'req', capability: 'req' },
  { id: 'example', n: 3, name: 'דוגמה מהשטח', integration: 'req', audience: 'req', capability: 'req' },
  { id: 'how', n: 4, name: 'איך זה עובד', integration: 'req', audience: 'req', capability: 'req' },
  { id: 'erp-fit', n: 5, name: 'התאמה למערכת', integration: 'req', audience: 'no', capability: 'no' },
  { id: 'requirements', n: 6, name: 'מה נדרש מכם', integration: 'req', audience: 'opt', capability: 'opt' },
  { id: 'exceptions', n: 7, name: 'טיפול בחריגים', integration: 'req', audience: 'opt', capability: 'req' },
  { id: 'faq', n: 8, name: 'שאלות נפוצות', integration: 'req', audience: 'req', capability: 'req' },
  { id: 'reading', n: 9, name: 'קריאה נוספת', auto: true },
  { id: 'contact', n: 10, name: 'פנייה', auto: true },
];
const REQUIRED = {
  common: ['type', 'title', 'description', 'h1', 'lead', 'updated', 'whatsapp_text'],
  solution: ['kind', 'kicker', 'nav_title', 'summary'],
  article: ['kicker', 'published', 'nav_title', 'summary', 'related'],
  hub: ['kicker', 'nav_title', 'summary'],
};

const pages = sources.map(({ f, root, extra }) => {
  const rel = path.relative(root, f).split(path.sep).join('/');
  const where = (extra ? '[drafts] ' : '_content/') + rel;
  const { data, body } = frontMatter(fs.readFileSync(f, 'utf8'));
  const slug = rel.replace(/\.md$/, '');
  const url = '/' + (slug.endsWith('index') ? slug.replace(/index$/, '') : slug + '/');
  const lang = /^(en|es)\//.test(rel) ? rel.slice(0, 2) : 'he';
  const L = I18N[lang];
  const area = Object.keys(L.areas).find(k => url.startsWith(L.areas[k].url)) || null;
  return { where, rel, data, body, url, out: url.slice(1) + 'index.html', extra, lang, L, area, ref: lang === 'he' ? (data.ref || slug) : data.ref };
});

for (const p of pages) {
  const d = p.data;
  if (d.draft === true && !p.extra) fail(p.where, 'draft: true. Drafts stay outside the repo (the repo, its branches and history are public)');
  for (const k of [...REQUIRED.common, ...(REQUIRED[d.type] || [])]) if (d[k] === undefined || d[k] === '' || (Array.isArray(d[k]) && !d[k].length)) fail(p.where, `missing required field "${k}"`);
  if (!REQUIRED[d.type]) fail(p.where, `type must be solution, article or hub (got "${d.type}")`);
  if (p.lang !== 'he' && !d.ref) fail(p.where, 'missing required field "ref" (the Hebrew page this page corresponds to, e.g. solutions/sku-matching)');
  if (d.type === 'solution') {
    if (!KINDS.includes(d.kind)) fail(p.where, `kind must be audience, capability or integration (got "${d.kind}")`);
    if (d.kind === 'integration') {
      if (!d.system) fail(p.where, 'integration page without "system"');
      if (!d.status) fail(p.where, 'integration page without "status" (no default: live, onboarding or file)');
      else if (!p.L.status[d.status]) fail(p.where, `unknown status "${d.status}"`);
    }
  }
  const A = p.L.areas;
  if (d.type === 'solution' && p.area !== 'solutions' && p.area !== 'integrations') fail(p.where, `solution pages live under ${A.solutions.url} or ${A.integrations.url}`);
  if (d.type === 'article' && p.area !== 'guides') fail(p.where, `articles live under ${A.guides.url}`);
  if (d.type === 'hub' && !p.area) fail(p.where, 'hub pages live in one of the areas: ' + Object.values(A).map(a => a.url).join(', '));
}
if (errors.length) finish();

/* ---------- helpers ---------- */
const abs = u => CFG.site + u;
const waHref = text => `https://wa.me/${CFG.waNumber}?text=${encodeURIComponent(text)}`;
const byUrl = new Map(pages.map(p => [p.url, p]));
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const tpl = name => fs.readFileSync(path.join(REPO, '_templates', name + '.html'), 'utf8');
// {{name}} is escaped, {{{name}}} is raw, {{> partial}} includes _templates/partial.html; names may be dotted (L.areas.guides.url).
function render(name, vars) {
  let s = tpl(name);
  for (let i = 0; i < 3; i++) s = s.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (m, n) => tpl(n).replace(/\n$/, ''));
  const val = k => { const v = k.split('.').reduce((o, x) => (o == null ? undefined : o[x]), vars); if (v === undefined || typeof v === 'object') throw new Error(`template ${name}: no value for ${k}`); return String(v); };
  s = s.replace(/^[ \t]*\{\{\{\s*([\w.]+)\s*\}\}\}[ \t]*\n/gm, (m, k) => (val(k) === '' ? '' : m));   // an empty value on its own line: no blank line
  s = s.replace(/\{\{\{\s*([\w.]+)\s*\}\}\}/g, (m, k) => val(k));
  return s.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (m, k) => esc(val(k)));
}
function crumbs(p) {
  const list = [{ name: 'OrdexAI', url: p.L.home }];
  if (p.data.type !== 'hub') list.push(p.L.areas[p.area]);
  list.push({ name: p.data.nav_title, url: p.url });
  return list;
}
const crumbsHtml = (list, L) => `<nav class="cp-crumbs" aria-label="${esc(L.crumbsAria)}"><ol>${list.map((c, i) => i === list.length - 1
  ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.url}">${esc(c.name)}</a></li>`).join('')}</ol></nav>`;
const crumbsLd = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.url) })) });

const ORG = { '@type': 'Organization', '@id': CFG.site + '/#organization', name: 'OrdexAI', url: CFG.site + '/', logo: { '@type': 'ImageObject', url: CFG.site + '/assets/ordexai-icon-512.png' } };
function authorLd(L) {
  const a = { '@type': 'Person', name: L.author.name, jobTitle: L.author.role, worksFor: { '@id': ORG['@id'] } };
  if (CFG.author.linkedin) a.sameAs = [CFG.author.linkedin];
  return a;
}
const linkedinLink = L => CFG.author.linkedin
  ? `<a href="${esc(CFG.author.linkedin)}" target="_blank" rel="noopener noreferrer me">${esc(L.linkedin)}</a>` : '';
if (!CFG.author.linkedin) warn('_tools/content/config.js', 'author.linkedin is empty: articles and the authority block are built without the LinkedIn link and Article.author.sameAs');

/* ---------- articles index (generated + hand-written) ---------- */
const extArticles = CFG.externalArticles.map(a => {
  const file = path.join(REPO, a.file);
  if (!fs.existsSync(file)) { fail('config externalArticles', `${a.file} not found`); return null; }
  const html = fs.readFileSync(file, 'utf8');
  return { ...a, external: true, lang: 'he', L: I18N.he, links: [...html.matchAll(/href="([^"#]+)/g)].map(m => normLink(m[1], a.url)).filter(Boolean) };
}).filter(Boolean);

function normLink(href, from) {
  if (/^(mailto:|tel:|#|data:|javascript:)/.test(href)) return null;
  if (href.startsWith(CFG.site)) href = href.slice(CFG.site.length) || '/';
  if (/^https?:\/\//.test(href)) return null;
  const u = new URL(href, 'https://x' + from);
  return u.pathname;
}

/* ---------- render ---------- */
function bodyLinks(html, from) { return [...html.matchAll(/href="([^"]+)"/g)].map(m => normLink(m[1], from)).filter(Boolean); }

function readingCards(items) {
  return `<div class="cp-cards">${items.map(it => `<a class="cp-card" href="${it.url}"><span class="cp-card-k">${esc(it.kicker)}</span><strong>${esc(it.title)}</strong><span class="cp-card-d">${esc(it.summary)}</span></a>`).join('')}</div>`;
}
const cardOf = p => p.external
  ? { url: p.url, kicker: p.kicker, title: p.title, summary: p.description }
  : { url: p.url, kicker: p.data.type === 'solution' ? p.L.kind[p.data.kind] : p.data.kicker, title: p.data.nav_title, summary: p.data.summary };

const statusTag = (d, L) => {
  if (d.kind !== 'integration') return '';
  const s = L.status[d.status];
  return `<p class="cp-status cp-status-${d.status}"><span class="cp-status-l">${esc(s.label)}</span>${esc(s.text(d.system))}</p>`;
};

function authorityBlock(p) {
  const d = p.data, L = p.L, A = L.author;
  if (d.type === 'article') {
    return `<aside class="cp-author" aria-label="${esc(L.authorAria)}"><div class="cp-author-av" aria-hidden="true">${esc(A.name[0])}</div><div><p class="cp-author-n">${esc(A.name)} · ${esc(A.role)}</p><p>${esc(A.bio)}</p>${CFG.author.linkedin ? `<p>${linkedinLink(L)}</p>` : ''}</div></aside>`;
  }
  if (d.authority) {
    return `<section class="cp-sec cp-sec-tint" aria-labelledby="authority-h"><div class="cp-wrap"><div class="cp-authority"><div class="cp-author-av" aria-hidden="true">${esc(A.name[0])}</div><div>
      <h2 id="authority-h">${inline(d.authority_title || L.authorityTitle)}</h2>
      <p>${inline(d.authority)}</p>
      <p class="cp-authority-links"><a class="cp-btn cp-btn-wa" href="${waHref(d.authority_whatsapp || d.whatsapp_text)}" target="_blank" rel="noopener noreferrer">${esc(L.authorityBtn)}</a>${CFG.author.linkedin ? ' ' + linkedinLink(L) : ''}</p>
    </div></div></div></section>`;
  }
  return '';
}

const rendered = new Map();
const faqIndex = new Map();
function addFaq(q, where) {
  const k = strip(q).replace(/^[¿¡]+/, '').replace(/[?؟.!\s]+$/, '').replace(/\s+/g, ' ').toLowerCase();
  if (faqIndex.has(k) && faqIndex.get(k) !== where) fail(where, `FAQ question also appears on ${faqIndex.get(k)}: "${k}"`);
  faqIndex.set(k, where);
}
// the home page FAQ counts too, in each language
for (const f of ['index.html', 'en/index.html', 'es/index.html']) {
  const home = fs.readFileSync(path.join(REPO, f), 'utf8');
  for (const m of home.matchAll(/<summary>([\s\S]*?)<\/summary>/g)) addFaq(m[1], f);
}

const articles = lang => [...pages.filter(p => p.data.type === 'article'), ...extArticles].filter(a => a.lang === lang);
const solutionsOf = (kind, lang) => pages.filter(p => p.data.type === 'solution' && p.data.kind === kind && p.lang === lang);

function hubList(name, p) {
  const where = p.where;
  const [what, kind] = name.split(':');
  let items;
  if (what === 'articles') items = articles(p.lang).sort((a, b) => String(b.data ? b.data.published : b.published).localeCompare(String(a.data ? a.data.published : a.published)));
  else if (what === 'solutions') items = solutionsOf(kind, p.lang);
  else if (what === 'integrations') items = solutionsOf('integration', p.lang);
  else { fail(where, `unknown list [[list:${name}]]`); return ''; }
  if (!items.length) return name === 'integrations' ? '' : '';
  return readingCards(items.map(cardOf));
}

function solutionBlocks(p) {
  const d = p.data;
  const { intro, sections: secs } = sections(p.body);
  if (strip(intro)) fail(p.where, 'text before the first "## … {#block}" heading: every section must be a template block');
  const order = BLOCKS.map(b => b.id);
  let last = -1;
  const seen = new Set();
  for (const s of secs) {
    const b = BLOCKS.find(x => x.id === s.id);
    if (!b || b.auto || b.id === 'hero') { fail(p.where, `"## ${strip(s.title)}" needs a block id: {#${BLOCKS.filter(x => !x.auto && x.id !== 'hero').map(x => x.id).join('|#')}}`); continue; }
    if (b[d.kind] === 'no') fail(p.where, `block ${b.n} (${b.id}) is only for integration pages`);
    if (order.indexOf(b.id) < last) fail(p.where, `block ${b.id} is out of template order`);
    last = order.indexOf(b.id);
    seen.add(b.id);
  }
  for (const b of BLOCKS) if (!b.auto && b.id !== 'hero' && b[d.kind] === 'req' && !seen.has(b.id)) fail(p.where, `missing required block ${b.n} "${b.name}" ({#${b.id}})`);
  return secs.map((s, i) => {
    let html = s.html;
    if (s.id === 'how') html = html.replace(/<ol>/, '<ol class="cp-steps">');
    if (s.id === 'faq') {
      const qs = [...html.matchAll(/<h3>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3>|$)/g)];
      if (qs.length < 3 || qs.length > 5) fail(p.where, `FAQ needs 3–5 questions (### …), found ${qs.length}`);
      qs.forEach(m => addFaq(m[1], p.where));
      html = `<div class="cp-faq">${qs.map(m => `<details><summary>${m[1]}</summary><div class="cp-ans">${m[2].trim()}</div></details>`).join('')}</div>`;
    }
    const tint = i % 2 ? ' cp-sec-tint' : '';
    const wide = s.id === 'example' ? ' cp-wrap-wide' : '';
    return `  <section class="cp-sec cp-b-${s.id}${tint}" id="${s.id}" aria-labelledby="${s.id}-h">
    <div class="cp-wrap${wide}">
      <h2 id="${s.id}-h">${s.title}</h2>
${html}    </div>
  </section>`;
  }).join('\n');
}

function hubBlocks(p) {
  const { intro, sections: secs } = sections(p.body);
  const fill = html => html.replace(/\[\[list:([\w:-]+)\]\]/g, (m, n) => hubList(n, p));
  const parts = [];
  if (strip(intro)) parts.push({ id: 'intro', title: '', html: intro });
  parts.push(...secs);
  return parts.map(s => ({ ...s, html: fill(s.html) }))
    .filter(s => strip(s.html) || /cp-card/.test(s.html))            // e.g. an integrations list with no pages yet
    .map((s, i) => {
    let html = s.html;
    if (s.id === 'steps') html = html.replace(/<ol>/, '<ol class="cp-steps">');
    const id = s.id || 'sec-' + i;
    return `  <section class="cp-sec${i % 2 ? ' cp-sec-tint' : ''}" id="${id}"${s.title ? ` aria-labelledby="${id}-h"` : ''}>
    <div class="cp-wrap">
${s.title ? `      <h2 id="${id}-h">${s.title}</h2>\n` : ''}${html}    </div>
  </section>`;
  }).join('\n');
}

function articleBody(p) {
  const parts = markdown(p.body);
  const heads = [];
  let n = 0;
  const html = parts.map(x => {
    if (typeof x !== 'object') return x;
    if (x.level === 2) {
      const id = x.id || 'part-' + (++n);
      heads.push({ id, text: strip(x.html) });
      return x.html.replace(/^<h2[^>]*>/, `<h2 id="${id}">`);
    }
    return x.html;
  }).join('\n');
  const toc = heads.length >= 3 ? `<nav class="cp-toc" aria-label="${esc(p.L.tocAria)}"><strong>${esc(p.L.tocTitle)}</strong><ul>${heads.map(h => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join('')}</ul></nav>` : '';
  const words = strip(html).split(' ').length;
  return { html, toc, minutes: Math.max(2, Math.round(words / 180)) };
}

function readingFor(p) {
  const d = p.data;
  let items = [];
  if (d.type === 'article') {
    items = d.related.map(u => {
      const a = byUrl.get(u) || extArticles.find(x => x.url === u);
      if (!a) fail(p.where, `related article ${u} not found`);
      return a;
    }).filter(Boolean);
    if (items.length < 1 || items.length > 2) fail(p.where, 'related: list 1–2 related articles');
    const sol = d.solution ? byUrl.get(d.solution) : null;
    if (d.solution && !sol) fail(p.where, `solution ${d.solution} not found`);
    if (sol) items = [sol, ...items];
    const own = bodyLinks(markdown(p.body).map(x => typeof x === 'object' ? x.html : x).join(''), p.url);
    const A = p.L.areas;
    if (!own.some(u => u.startsWith(A.solutions.url) || u.startsWith(A.integrations.url))) fail(p.where, 'the article text must link to at least one solution or integration page');
    for (const u of d.related) if (!own.includes(u)) warn(p.where, `related article ${u} is listed but not linked from the text`);
  } else if (d.type === 'solution') {
    // articles that link to this page (backlinks), newest first, then one complementary solution page
    const links = a => a.external ? a.links : bodyLinks(markdown(a.body).map(x => typeof x === 'object' ? x.html : x).join(''), a.url);
    items = articles(p.lang).filter(a => links(a).includes(p.url))
      .sort((a, b) => String(b.data ? b.data.published : b.published).localeCompare(String(a.data ? a.data.published : a.published))).slice(0, 3);
    if (items.length < 2) fail(p.where, `further reading: only ${items.length} article(s) link to this page; block 9 needs 2–3`);
    const comp = d.complement ? byUrl.get(d.complement) : pages.find(x => x !== p && x.lang === p.lang && x.data.type === 'solution');
    if (d.complement && !comp) fail(p.where, `complement ${d.complement} not found`);
    if (comp) items.push(comp);
  } else return '';
  if (!items.length) return '';
  return `  <section class="cp-sec cp-reading" id="reading" aria-labelledby="reading-h">
    <div class="cp-wrap">
      <h2 id="reading-h">${esc(d.type === 'article' ? p.L.readingArticle : p.L.readingSolution)}</h2>
      ${readingCards(items.map(cardOf))}
    </div>
  </section>`;
}

/* ---------- language versions (hreflang) ---------- */
// ref → { he: url, en: url, es: url }. Hebrew pages use their path (solutions/sku-matching), the guide its config ref.
const versions = new Map();
for (const x of [...pages, ...extArticles]) {
  if (!x.ref) continue;
  const v = versions.get(x.ref) || {};
  if (v[x.lang]) fail(x.where || x.file, `two ${x.lang} pages with ref "${x.ref}" (${v[x.lang]} and ${x.url})`);
  v[x.lang] = x.url;
  versions.set(x.ref, v);
}
for (const p of pages) if (p.lang !== 'he' && p.ref && !(versions.get(p.ref) || {}).he) fail(p.where, `ref "${p.ref}" does not match any Hebrew page`);
const versionsOf = x => versions.get(x.ref) || { [x.lang]: x.url };
function alternatesHtml(x) {
  const v = versionsOf(x);
  if (Object.keys(v).length < 2) return '';
  return LANGS.filter(l => v[l]).map(l => `  <link rel="alternate" hreflang="${l}" href="${abs(v[l])}">\n`).join('')
    + `  <link rel="alternate" hreflang="x-default" href="${abs(v.he || v.en || x.url)}">\n`;
}
// Language links in the footer: the same page in each language, or that language's home page.
function langsHtml(x) {
  const v = versionsOf(x);
  return `    <nav class="cp-langs" aria-label="${esc(x.L.langsAria)}">${LANGS.map(l => l === x.lang
    ? `<span lang="${l}" aria-current="page">${esc(I18N[l].langName)}</span>`
    : `<a href="${v[l] || I18N[l].home}" lang="${l}" hreflang="${l}">${esc(I18N[l].langName)}</a>`).join('')}</nav>`;
}
const countryField = L => L.country ? `        <div class="cp-field">
          <label for="cf-country">${esc(L.country.label)}</label>
          <input id="cf-country" name="country" type="text" autocomplete="country-name" placeholder="${esc(L.country.placeholder)}">
        </div>
` : '';
const navVars = (x, current) => {
  const nav = k => (x.area === k ? ' aria-current="' + (current ? 'page' : 'true') + '"' : '');
  return { navSolutions: nav('solutions'), navIntegrations: nav('integrations'), navGuides: nav('guides') };
};

for (const p of pages) {
  const d = p.data, L = p.L;
  setLabels(L.example);
  const list = crumbs(p);
  const usesTrademarks = d.kind === 'integration' || d.trademarks === true || (d.type === 'hub' && p.area === 'integrations');
  const vars = {
    L, source: '_content/' + p.rel, title: d.title, description: d.description, canonical: abs(p.url),
    alternates: alternatesHtml(p), langs: langsHtml(p), ogImage: abs(L.ogImage),
    ogType: d.type === 'article' ? 'article' : 'website', ogTitle: d.og_title || d.h1,
    ...navVars(p, d.type === 'hub'),
    waHref: waHref(d.whatsapp_text), breadcrumbs: crumbsHtml(list, L), kicker: d.kicker, h1: d.h1, lead: d.lead,
    cta: d.cta || L.cta,
    contactTitle: d.contact_title || L.contactTitle,
    contactText: d.contact_text || L.contactText,
    formSubject: L.formSubject + d.nav_title, pageName: d.nav_title + ' (' + p.url + ')', countryField: countryField(L),
    year: String(new Date().getFullYear()),
    trademarks: usesTrademarks ? `<p class="cp-tm">${esc(L.trademarks)}</p>` : '',
    authority: authorityBlock(p), reading: readingFor(p),
  };
  const area = p.lang === 'he' ? { areaServed: 'IL' } : {};
  let graph;
  if (d.type === 'solution') {
    vars.statusTag = statusTag(d, L);
    vars.blocks = solutionBlocks(p);
    graph = [crumbsLd(list), { '@type': 'Service', '@id': abs(p.url) + '#service', name: d.nav_title, serviceType: d.service_type || d.nav_title, description: d.description, url: abs(p.url), inLanguage: p.lang, ...area, provider: { '@id': ORG['@id'] }, audience: d.audience ? { '@type': 'BusinessAudience', audienceType: d.audience } : undefined }];
  } else if (d.type === 'article') {
    const a = articleBody(p);
    vars.body = a.html; vars.toc = a.toc;
    vars.byline = L.byline(esc(L.author.name), linkedinLink(L), d.published, d.updated, a.minutes);
    graph = [{ '@type': 'Article', '@id': abs(p.url) + '#article', headline: d.h1, description: d.description, inLanguage: p.lang, datePublished: d.published, dateModified: d.updated, image: abs(L.ogImage), mainEntityOfPage: abs(p.url), author: authorLd(L), publisher: ORG }, crumbsLd(list)];
  } else {
    vars.blocks = hubBlocks(p);
    graph = [crumbsLd(list), { '@type': 'CollectionPage', '@id': abs(p.url) + '#page', name: d.nav_title, description: d.description, url: abs(p.url), inLanguage: p.lang, isPartOf: { '@id': CFG.site + '/#website' } }];
  }
  vars.jsonld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).split('\n').map(l => '  ' + l).join('\n');
  let html = render(d.type, vars);
  // Plus Jakarta Sans (English, Spanish headings) sets a wide gap before "." and ":" at display size, as on /en/ and /es/
  if (L.dir === 'ltr') {
    const tight = inner => inner.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(/(\p{L})([.:])/gu, '$1<span class="pt">$2</span>')).join('');
    html = html.replace(/(<h[12][^>]*>)([\s\S]*?)(<\/h[12]>)/g, (m, a, inner, b) => a + tight(inner) + b)
      .replace(/(<span class="cp-card-k">[^<]*<\/span><strong>)([^<]*)(<\/strong>)/g, (m, a, inner, b) => a + tight(inner) + b);
  }
  rendered.set(p.url, html);
}

/* ---------- checks on the output ---------- */
const exists = rel => fs.existsSync(path.join(OUT, rel)) || fs.existsSync(path.join(REPO, rel));
function targetFile(pathname) {
  const rel = decodeURIComponent(pathname).replace(/^\//, '');
  if (rel === '' || rel.endsWith('/')) return rel + 'index.html';
  return rel;
}
const htmlOf = url => rendered.get(url) || null;
const allLinked = new Set();
const hubUrls = new Set(pages.filter(p => p.data.type === 'hub').map(p => p.url));
const checkPages = [...pages.map(p => ({ url: p.url, where: p.where, lang: p.lang, html: rendered.get(p.url), gen: p })),
  ...extArticles.map(a => ({ url: a.url, where: a.file, lang: a.lang, html: fs.readFileSync(path.join(REPO, a.file), 'utf8') }))];

for (const c of checkPages) {
  const h1s = (c.html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(c.where, `${h1s} <h1> elements (exactly one allowed)`);
  const ids = new Set([...c.html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const own = c.html.replace(/<nav class="cp-langs"[\s\S]*?<\/nav>/, '').replace(/<link rel="alternate"[^>]*>/g, '');
  if (c.lang !== 'he') {   // English and Spanish pages: no Hebrew anywhere except the language links
    const he = own.match(/[^\s<>"]*[\u0590-\u05FF][^<>"]*/);
    if (he) fail(c.where, `Hebrew text on a ${c.lang} page: "${he[0].trim().slice(0, 60)}"`);
  }
  for (const m of own.matchAll(/<a [^>]*href="([^"]+)"/g)) {     // links into another language's content pages
    const t = normLink(m[1].replace(/&amp;/g, '&'), c.url);
    const tp = t && (byUrl.get(t) || extArticles.find(a => a.url === t));
    if (tp && tp.lang !== c.lang) fail(c.where, `links to ${t}, a ${tp.lang} page (link to the ${c.lang} version)`);
  }
  for (const m of c.html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (href.startsWith('#')) { if (href.length > 1 && !ids.has(href.slice(1))) fail(c.where, `broken anchor ${href}`); continue; }
    const pn = normLink(href, c.url);
    if (!pn) continue;
    const hash = href.includes('#') ? href.split('#')[1] : '';
    const genTarget = rendered.has(pn) ? pn : null;
    if (!genTarget && !exists(targetFile(pn))) { fail(c.where, `broken internal link ${href}`); continue; }
    if (hash && genTarget && !new RegExp(`\\sid="${hash}"`).test(rendered.get(genTarget))) fail(c.where, `broken anchor ${href}`);
    if (hubUrls.has(c.url) && own.includes(m[0])) allLinked.add(pn);
  }
  if (c.gen) {
    const d = c.gen.data;
    const desc = d.description;
    if (desc.length < 25 || desc.length > 160) fail(c.where, `meta description is ${desc.length} characters (25–160)`);
    const live = d.kind === 'integration' && d.status === 'live';
    if (!live) {
      for (const [label, text] of [['title', d.title], ['h1', d.h1], ['description', d.description], ['page text', strip(c.html.replace(/<script[\s\S]*?<\/script>/g, ''))]]) {
        const m = text.match(c.gen.L.directIngestion);
        if (m) fail(c.where, `${label} presents direct ingestion ("${m[0]}") but the page is not an integration page with status: live (D1)`);
      }
    }
  }
}
// orphans: every page except hubs must be linked from a hub; hubs are linked from the site navigation
for (const c of checkPages) if (!hubUrls.has(c.url) && !allLinked.has(c.url)) fail(c.where, `orphan page: no hub page links to ${c.url}`);
for (const l of new Set(pages.map(p => p.lang))) for (const a of Object.values(I18N[l].areas)) if (!rendered.has(a.url)) fail('_content/', `hub ${a.url} is missing (the ${l} navigation links to it)`);

// duplicate titles / descriptions across the whole site
{
  const seenT = new Map(), seenD = new Map();
  const siteFiles = fs.readdirSync(REPO).filter(f => f.endsWith('.html')).concat(['en/index.html', 'es/index.html', 'es/accesibilidad.html', 'es/privacidad.html'].filter(f => fs.existsSync(path.join(REPO, f))));
  const entries = [...siteFiles.map(f => ({ where: f, html: fs.readFileSync(path.join(REPO, f), 'utf8') })),
    ...pages.map(p => ({ where: p.where, html: rendered.get(p.url) }))];
  for (const e of entries) {
    const t = (e.html.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    const dsc = (e.html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
    if (t) { if (seenT.has(t)) fail(e.where, `duplicate <title> (also on ${seenT.get(t)})`); seenT.set(t, e.where); }
    if (dsc) { if (seenD.has(dsc)) fail(e.where, `duplicate meta description (also on ${seenD.get(dsc)})`); seenD.set(dsc, e.where); }
  }
  const wa = new Map();
  for (const p of pages) { const t = p.data.whatsapp_text; if (wa.has(t)) fail(p.where, `whatsapp_text also used on ${wa.get(t)} (each page needs its own, to tell leads apart)`); wa.set(t, p.where); }
}

finish(() => {
  if (CHECK_ONLY) { console.log(`checked ${pages.length} pages: OK`); return; }
  if (OUT !== REPO) copySite(REPO, OUT);
  for (const p of pages) {
    const file = path.join(OUT, p.out);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, rendered.get(p.url));
    console.log('wrote ' + p.out);
  }
  for (const a of extArticles) syncShared(path.join(OUT, a.file), a);
  updateSitemap(path.join(OUT, 'sitemap.xml'));
});

/* ---------- output helpers ---------- */
function copySite(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name.startsWith('_')) continue;
    const s = path.join(from, e.name), d = path.join(to, e.name);
    if (e.isDirectory()) copySite(s, d); else fs.copyFileSync(s, d);
  }
}
// Hand-written pages in the knowledge center (the guide) get the same site header and accessibility widget
// as the generated pages, rendered from _templates/ between build markers, so navigation stays identical.
function syncShared(file, page) {
  const parts = {
    header: render('header', { L: page.L, ...navVars(page, false), waHref: waHref(page.whatsapp_text) }),
    a11y: render('a11y', { L: page.L }),
    alternates: alternatesHtml(page).replace(/\n$/, ''),
    langs: langsHtml(page),
  };
  let html = fs.readFileSync(file, 'utf8');
  const before = html;
  for (const [name, content] of Object.entries(parts)) {
    const a = `<!-- build-content:${name} -->`, b = `<!-- /build-content:${name} -->`;
    if (!html.includes(a) || !html.includes(b)) { warn(path.basename(file), `no ${name} markers; not synced`); continue; }
    html = html.slice(0, html.indexOf(a) + a.length) + '\n' + content.replace(/\n?$/, '\n') + html.slice(html.indexOf(b));
  }
  if (html !== before) { fs.writeFileSync(file, html); console.log('synced the shared parts of ' + path.basename(file)); }
}
// Adds or updates the content pages in sitemap.xml, with their language versions; never removes existing entries.
function updateSitemap(file) {
  let xml = fs.readFileSync(file, 'utf8');
  const entries = [...pages.map(p => ({ x: p, lastmod: p.data.updated })), ...extArticles.map(a => ({ x: a, lastmod: null }))];
  for (const { x, lastmod } of entries) {
    const loc = abs(x.url);
    const re = new RegExp(`  <url>\\s*<loc>${loc.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}</loc>[\\s\\S]*?</url>\\n`);
    const old = (xml.match(re) || [''])[0];
    const mod = lastmod || (old.match(/<lastmod>([^<]*)<\/lastmod>/) || [])[1];
    if (!mod) continue;
    const alts = alternatesHtml(x).split('\n').filter(Boolean).map(l => {
      const [, hl, href] = l.match(/hreflang="([^"]+)" href="([^"]+)"/);
      return `    <xhtml:link rel="alternate" hreflang="${hl}" href="${href}"/>\n`;
    }).join('');
    const entry = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${mod}</lastmod>\n${alts}  </url>\n`;
    xml = old ? xml.replace(re, entry) : xml.replace('</urlset>', entry + '</urlset>');
  }
  fs.writeFileSync(file, xml);
  console.log('updated sitemap.xml');
}

function finish(then) {
  for (const w of warnings) console.warn('warning: ' + w);
  if (errors.length) {
    console.error(`\n${errors.length} problem(s), nothing written:\n  ` + errors.join('\n  '));
    process.exit(1);
  }
  if (then) then();
}
