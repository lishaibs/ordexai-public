# ordexai.com — marketing site

Static GitHub Pages site served at **`www.ordexai.com`** (repo `lishaibs/ordexai-public`; not the order page — that lives in the separate `ordexai-order-page` repo at `order.ordexai.com`). The site is marketing only: it has no backend and no database connection.

## Contents
| File | Purpose |
|------|---------|
| `index.html` | Home / landing page (HE + EN toggle, animated WhatsApp demo, FAQ, contact form) |
| `whatsapp-orders-guide.html` | Hebrew guide "איך מפסיקים להקליד הזמנות מוואטסאפ: 3 דרכים" (catalog link vs. WhatsApp Business catalog vs. AI), written to be cited by search engines and AI answers |
| `en/index.html` | English home page (US spelling), no film for now. **Generated from `index.html`** by `node _tools/build-langs.js` |
| `es/index.html` | Spanish (Rioplatense, voseo) home page, for Spanish speakers anywhere; no country names in the copy. **Generated from `index.html`** by `node _tools/build-langs.js` |
| `es/accesibilidad.html` | Spanish accessibility statement |
| `es/privacidad.html` | Spanish privacy policy (contact form + service; Argentina, Uruguay, EU/Spain, Mexico, Chile, Colombia, Peru) |
| `privacy-policy.html` | Privacy policy (Privacy Protection Law 1981 + Amendment 13) |
| `accessibility.html` | Accessibility statement (IS 5568 / WCAG 2.0 AA) |
| `404.html` | Branded "page not found" (GitHub Pages serves it for any missing path, so its URLs are root-absolute) |
| `favicon.svg`, `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png` | Browser / home-screen icons (speech-bubble "Ai" mark) |
| `assets/ordexai-logo.png` | Logo, 400 px wide |
| `assets/og-image.jpg` | 1200×630 link-preview image for WhatsApp, LinkedIn, Facebook and X |
| `assets/ordexai-icon-512.png` | Square logo for search engines (structured data) |
| `robots.txt`, `sitemap.xml` | Crawl hints; the sitemap lists every language version of the home page, and `build-content.js` adds the content pages |
| `solutions/`, `integrations/`, `guides/`, `en/solutions/` …, `es/soluciones/` … | Content pages in Hebrew, English and Spanish. **Generated** from `_content/**/*.md` by `node _tools/build-content.js`; see *Content pages* below |
| `assets/content.css`, `assets/content.js` | Shared style, accessibility widget and contact form for the content pages (the guide loads them for the widget) |
| `CNAME` | Custom domain → `www.ordexai.com` (do not change without updating DNS) |
| `_tools/faq-jsonld.js` | Regenerates the home page structured data from the visible FAQ. Not published (Jekyll skips `_` folders) |
| `_tools/build-langs.js`, `_tools/lang/en.js`, `_tools/lang/es.js` | Build `en/` and `es/` from `index.html` (same structure, CSS and script; per-language head, Hebrew → target dictionary, UI strings, a11y menu, form, media). Run `node _tools/build-langs.js` after ANY change to `index.html`. The build fails if Hebrew is left anywhere but the language menu, so a new Hebrew string needs an entry in each `lang/*.js` |
| `_tools/scene.js` | The before → after order scene (four orders; Hebrew, English, Spanish data). `node _tools/scene.js` rewrites it in `index.html`; `build-langs.js` uses it for the other pages |
| `assets/home/` | Home media: films (`ordexai-film.mp4` Hebrew, `ordexai-film.es.mp4` Spanish), captions (`.he.vtt`, `.es.vtt`), posters, hero note photos (`note-he`, `note-es`, `note-en` once it exists). `assets/og-image-en.jpg` is the English link preview |

All pages are **self-contained**: inline CSS/JS, no build step, no external runtime. The only third-party requests are Google Fonts (CSS + font files) and FormSubmit.co (contact-form submissions to `info@ordexai.com`), both allow-listed in each page's Content-Security-Policy.

## How the home page works
- **Language:** Hebrew `/`, English `/en/`, Spanish `/es/`, all with the same globe language menu. On a first visit to `/`, a small script in `<head>` picks one from the visitor's **device** (time zone + browser language): Israel → Hebrew, Spanish-speaking South America or a Spanish browser → `/es/`, elsewhere → `/en/`. There's no IP lookup or third-party call. A choice made in the language menu is stored (`localStorage` key `ordex_lang`) and always wins; `?lang=en` / `?lang=es` links (including the old `/?lang=en` address) go to `/en/` or `/es/`; `/en/` and `/es/` never redirect; crawlers are never redirected from `/`, so search engines index every version through hreflang.
- **Phone format:** Hebrew shows `055-665-4664`; English and Spanish show `+972 55-665-4664`.
- **WhatsApp buttons:** every link marked `data-wa` is rebuilt per language with a pre-filled first message (`WA_TEXT` in the script). The number is `WA_NUMBER`.
- **Demos:** the hero phone (text, voice, photo → order received) plays once; the before → after scene processes four orders one by one and loops, with a pause button. OS "reduce motion" keeps them playing as fades only (the thinking ring still turns); the a11y menu's "stop animations" shows the final frames. The scene timeline engine is the `Scene()` function in the page script; pages without JS show the final frame.
- **Colors:** use the design-system tokens. For text on light backgrounds use `--teal-ink` (not `--wa-dark`, which fails AA as small text); for text on the green buttons use `--on-wa` (white on `#25d366` is 2:1).

## Search & AI visibility
- Wording follows what buyers type ("קליטת הזמנות מוואטסאפ", "לקוחות קבועים", "בלי הקלדה ידנית"), not only slogans.
- Home page JSON-LD = Organization + WebSite + Service + FAQPage. **After editing the FAQ text, run `node _tools/faq-jsonld.js`** so the FAQ markup matches the page. Add `sameAs` profile links in that script once LinkedIn/G2/YouTube pages exist.
- The guide page carries Article + BreadcrumbList JSON-LD and is listed in `sitemap.xml`.

## Deploy (GitHub Pages)
1. Push these files to the root of the ordexai.com Pages repo (`main` branch).
2. Repo → **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)`.
3. Custom domain is handled by the `CNAME` file (`www.ordexai.com`); the `www` DNS CNAME record already points to GitHub Pages. Keep "Enforce HTTPS" on.

## Editing
Edit the hand-written `.html` files directly. Do not edit the generated pages (`en/`, `es/` and the content pages in `solutions/`, `integrations/`, `guides/`): change their source and rebuild.

## Content pages (solutions, integrations, knowledge center)
Static pages built from Markdown, no CMS and no server:

```
node _tools/faq-jsonld.js               # after editing the Hebrew home FAQ
node _tools/build-content.js            # build the pages and update sitemap.xml
node _tools/build-langs.js              # after ANY change to index.html (also checks that its content links have pages)
node _tools/build-content.js --check    # run the checks only
node _tools/build-content.js --out ../preview --extra ../drafts   # local preview, with drafts kept outside the repo
```

- **Sources:** `_content/<area>/<slug>.md` → `/<area>/<slug>/`; `index.md` is the area's hub page. Areas: `solutions/` (by audience and capability), `integrations/` (ERP systems), `guides/` (knowledge center). The existing `whatsapp-orders-guide.html` keeps its address and is listed in the knowledge center from `_tools/content/config.js`.
- **Languages:** `_content/en/…` → `/en/…` and `_content/es/…` → `/es/…` (Spanish slugs: `soluciones/`, `integraciones/`, `guias/`). Each English or Spanish page names the Hebrew page it corresponds to in `ref:` (for example `ref: solutions/sku-matching`; the guide is `ref: whatsapp-orders-guide`). That links the versions: hreflang tags, the language links in the footer and sitemap alternates. Interface strings (navigation, form, accessibility menu, dates, status wording, the direct-ingestion check) are per language in `_tools/content/i18n.js`. Adapt the text to each market, don't translate word for word: English uses US spelling and NetSuite / Dynamics 365 / Sage / Acumatica as examples, Spanish is Rioplatense voseo with Tango / Bejerman / Odoo / Memory.
- **Templates:** `_templates/` (head, header, footer, a11y, contact, solution, article, hub). Settings are in `_tools/content/config.js`; per-language strings (author name and bio, status wording) in `_tools/content/i18n.js`.
- **Solution pages** follow the 10-block template: sections are `## Heading {#problem}`, `{#example}`, `{#how}`, `{#erp-fit}` (integration pages only), `{#requirements}`, `{#exceptions}`, `{#faq}` (3–5 `### questions`). The hero, further reading and contact blocks are built from the front matter. The example block is a ```` ```example ```` fence (see `_tools/content/markdown.js`).
- **Integration pages** need `system` and `status` (`live`, `onboarding` or `file`; no default, start with `onboarding`). Only `live`, after an order was created at a real customer, may say the order is received directly in the system; the build blocks that wording on any other page.
- **Each page** has its own `whatsapp_text`, so leads from each page can be told apart; the form sends the page name in a hidden field.
- **Blocking checks:** missing required field, broken internal link, orphan page, more than one H1, duplicate title or meta description, meta description outside 25–160 characters, an FAQ question repeated on two pages (the home page included), `draft: true`, integration page without `status`, Hebrew text on an English or Spanish page, and a link from one language's content into another's (the footer language links aside).
- **Public repo:** `_content/` holds only approved, publishable text. Folders starting with `_` are not published by GitHub Pages but are visible on GitHub, and so are branches and history: drafts, plans and internal notes stay outside the repo.
- When an integration page goes live, link its chip in the home page's systems list (`#fit`) to it, then run `node _tools/build-langs.js`.
- The home page's nav and footer link to the content pages. `build-langs.js` points them to each language's own pages (`pages:` in `_tools/lang/en.js` and `es.js`).
