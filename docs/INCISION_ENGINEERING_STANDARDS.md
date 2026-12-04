# Incision engineering standards

Shared technical standards for every Incision project: the studio site (incision.dev) and every product
(Veilatch – veilatch.com, Veymica – veymica.com, FloaTime – incision.dev/floatime/, and every product that
follows).

- **Canonical copy:** `docs/INCISION_ENGINEERING_STANDARDS.md` in **github.com/jasnos/incision**. Every other
  Incision repository carries an identical copy at the same path, so the rules travel with each repository even
  when it is cloned alone. Edit the canonical copy only, then propagate it (§10). A copy that differs from the
  canonical one is a bug.
- **Standard version:** 4 (2026-12-04). Raise it with every change and add a line to §13.

---

## 1. The ecosystem rule

Incision is the parent brand and the studio; every product is built under it. Projects share technical,
architectural, organisational and visual foundations wherever that is justified.

1. **Never work on one project in isolation.** A problem, flaw or optimisation found in one project is checked in
   all the others. A universal improvement is applied everywhere it applies – in the same change set, one pull
   request per repository.
2. **One problem, one solution.** Projects do not solve the same technical problem in different ways without a
   stated reason. Naming, directory layout, asset generation, configuration, metadata, implementation patterns and
   deployment procedures are unified.
3. **The best existing solution is the template.** When one project does something better, it becomes the
   candidate standard for all – after checking it really is better, not just newer.
4. **Identity stays individual.** Each product keeps its own visual identity, features, character and business
   needs. Differences that are technically, functionally or commercially justified are kept and written down
   (in the project's README or AGENTS.md), not flattened.
5. **No needless coupling.** Shared rules, not shared runtime: no cross-repository dependencies, packages or
   build steps. Shared tools are small, dependency-free scripts *copied* into each repository (§10).
6. **Reasonable standardisation, not copy-paste.** Every rule here has a reason next to it; a rule whose reason
   does not apply to a project is not forced on it – the exception is recorded instead.

## 2. Repositories and layout

| Repository | Site | Site root (Pages build output) | Notes |
|---|---|---|---|
| jasnos/incision | incision.dev | repository root | Studio site only. Canonical home of this document and the shared tools. |
| jasnos/Veilatch | veilatch.com | `site/` | macOS app + site + licence Worker (`license-worker/`). |
| jasnos/Veymica | veymica.com | `site/` | macOS app + site. `Resources/web/` is the app's own web panel, not the site. |
| jasnos/FloaTime (private) | incision.dev/floatime/ | none – the page is `floatime/` in jasnos/incision | macOS app only. Page and DMG are published on incision.dev (`tools/release/publish.py` there); exception recorded in its AGENTS.md. |

```
<repo>/
├── AGENTS.md                         agent/developer instructions (CLAUDE.md imports it)
├── CLAUDE.md                         "@AGENTS.md" – one source for every coding agent
├── docs/INCISION_ENGINEERING_STANDARDS.md   this document (identical in every repo)
├── site/                             the website = Cloudflare Pages build output (no build step)
│   ├── index.html, 404.html, pl/…    pages (English default, Polish under /pl/)
│   ├── favicon.svg + web icons       §4, at the site root
│   ├── site.webmanifest, robots.txt, sitemap.xml, _headers, _redirects
│   ├── assets/                       style.css, main.js, logo SVGs, og-image*.jpg
│   └── README.md                     how the site is edited, generated and deployed
└── tools/
    ├── icons/                        shared: web icon build + validation (§4, §8)
    ├── og/                           Open Graph card rendering (per project)
    └── site/                         per-project page generators (footer sync, Polish page…)
```

- **A product with its own domain uses `site/`; a product without one gets a page on incision.dev** (a folder
  like `floatime/` plus an entry in `assets/apps.js`) and no `site/`, and records that in its AGENTS.md.
- **New projects use `site/`.** incision.dev predates the rule and is served from the repository root, which
  makes repository files (`AGENTS.md`, `docs/`, `tools/`) publicly reachable; `_headers` marks them `noindex`.
  Moving it to `site/` needs the Pages build output directory changed in the Cloudflare dashboard *in the same
  step* as the move – do it deliberately, not as a side effect.
- File names: lower-case, hyphen-separated (`og-image-pl.jpg`, `favicon-32x32.png`); sizes as `<w>x<h>`.
- Shared tools live under `tools/<area>/`, start with a comment naming their canonical copy, and use only what
  macOS and the Python standard library provide (`python3 -I …`, `swift …`). No npm/pip dependencies for site
  tooling.

## 3. Hosting baseline (Cloudflare Pages)

- Every site is a static Cloudflare Pages project connected to its GitHub repository. **A push to `main` deploys
  production**, so site changes go through a branch and a pull request; the branch gets a Pages preview
  deployment, which is where changes are checked before merging.
- **`404.html` is mandatory** in the site root. Without it Cloudflare Pages switches to single-page-app mode and
  answers *every* unknown path – `/favicon.svg`, `/robots.txt`, `/missing.png` – with the home page and HTTP 200
  (soft 404s: browsers and crawlers get HTML where they expect an image, a manifest or a text file).
- `robots.txt` (allow all + sitemap) and `sitemap.xml` exist on every site.
- `_headers` holds the shared web-icon block (§7) plus project rules; `_redirects` holds the shared block of old
  icon addresses plus project rules. Scripts that write these files must only replace their own lines
  (Veilatch `tools/release/publish.sh` rewrites just the `/download/Veilatch.pkg` rule).
- Content types: `.ico` image/vnd.microsoft.icon · `.svg` image/svg+xml · `.png` image/png · `.jpg` image/jpeg ·
  `.webmanifest` application/manifest+json. Pages serves these by default; `_headers` states the icon and
  manifest ones explicitly. `X-Content-Type-Options: nosniff` and `Referrer-Policy` come from Pages – keep them.
- `www.` currently answers 200 with the same content as the apex (no redirect); `rel="canonical"` points to the
  apex. A 301 from `www` to the apex is a zone-level Cloudflare rule (Redirect Rules / Bulk Redirects) – it cannot
  be expressed in `_redirects`. Browsers keep separate favicon caches per host.
- Cloudflare Email Address Obfuscation rewrites `mailto:` links in served HTML; the served page therefore differs
  from the repository file. Expected, not a deployment problem.

## 4. Web icons

### 4.1 What each kind of image is for

| Kind | Where it is shown | Shape and background | Source / tool |
|---|---|---|---|
| Browser favicon (ICO, SVG, PNG 16/32) | tabs, bookmarks, history, Safari sidebar & start page | **the logo tile: rounded, transparent corners** | `site/favicon.svg` → `tools/icons` |
| Apple Touch Icon 180 | iOS home screen, Safari Favourites/start page, macOS "Add to Dock" | the same rounded tile (the shape proven in Safari Favourites) | same |
| Manifest icons 192/512 (`purpose: any`) | Android shortcuts, browser app lists | the same rounded tile | same |
| Maskable icons | Android adaptive icons of *installed* web apps | mark inside the 80 % safe zone | **not used** – marketing sites are not installable (`display: browser`); add only with a real web app |
| Native macOS app icon | Dock, Finder, App Switcher | Apple's grid: rounded tile with transparent surround | each app's own generator (`scripts/make_icon.swift`, `Resources/make_icon.swift`) – out of scope here |
| Logo on the page | site header, footers, sibling links | rounded tile (`assets/icon.svg`), transparent corners are fine on the page | brand files (`Resources/brand`, `Resources/web/icon.svg`) |
| Open Graph image | link previews (X, Facebook, LinkedIn, iMessage, Slack, WhatsApp) | 1200×630 JPEG, < 300 KB | `tools/og/` |

A favicon is **not** the app icon and **not** the logo: it is a small UI glyph that browsers place on their own
backgrounds (light, dark, tinted), sometimes on a contrast plate of their own.

### 4.2 Files and public URLs (identical on every site)

```
/favicon.svg            the only hand-edited source – the logo tile (rounded, transparent corners)
/favicon.ico            16, 32, 48 px · 32-bit · PNG-compressed entries · classic, unversioned fallback address
/favicon-16x16.png
/favicon-32x32.png
/apple-touch-icon.png   180×180
/icon-192x192.png       manifest
/icon-512x512.png       manifest
/site.webmanifest
```

A separate 48 px PNG is not published: the 48 px image lives in `favicon.ico`, and no browser asks for a
48 px PNG link.

### 4.3 Design rules

- `favicon.svg` = the product mark **unchanged** (geometry, proportions, colours) on the **logo tile**: a
  full-size background `<rect>` in the brand tile colour (`#0f1020` for the current family) with the logo's
  rounding (`rx="28"` on the 128 grid), **transparent outside the rounding**. In practice it is the logo SVG with
  explicit `width`/`height`.
- **Not full-bleed.** A square, edge-to-edge dark tile was tried (standard v1) and Safari 26 then drew a light
  backing behind every site's favicon – white corners on all three, including Veymica, which had looked right
  with the rounded tile (§6). The rounded tile with transparent corners is the proven shape.
- Transparency only outside the rounding; the rim is anti-aliased in the tile colour – no white or light mattes,
  fringes or added outlines; no extra outer padding beyond what the mark already has on its own grid.
- Do not lighten brand colours or alter a mark to please one browser's undocumented heuristics.
- SVG: SVG namespace, square `viewBox="0 0 N N"`, explicit equal `width`/`height`, self-contained (no external
  images, fonts, stylesheets or scripts; no `<text>`), under 4 KB.
- Rasters are drawn **from the vectors at each target size** (never downscaled from a large bitmap), sRGB,
  8-bit RGBA, metadata stripped (only `IHDR`, `sRGB`, `IDAT`, `IEND`), deterministic bytes.

### 4.4 `<head>` – one block on every page

Written by `tools/icons/web_icons.py`; never edited by hand. Every page of a site carries the identical block
(root-relative URLs, so it is valid on sub-pages and on `404.html` served at any path):

```html
<!-- web-icons: written by tools/icons/web_icons.py – do not edit by hand -->
<link rel="icon" href="/favicon.ico?v=<hash>" sizes="16x16 32x32 48x48">
<link rel="icon" href="/favicon-16x16.png?v=<hash>" type="image/png" sizes="16x16">
<link rel="icon" href="/favicon-32x32.png?v=<hash>" type="image/png" sizes="32x32">
<link rel="icon" href="/favicon.svg?v=<hash>" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=<hash>" sizes="180x180">
<link rel="manifest" href="/site.webmanifest">
<!-- /web-icons -->
```

Why this shape:
- The ICO link has **no `type`**: an unrecognised `type` makes a browser skip the link, and the server already
  sends the right type. Its `sizes` lists what the file really holds – not `any`, which would make Chromium
  prefer the ICO over the SVG.
- The SVG is declared **last**: browsers that pick the last suitable icon (Firefox) take the SVG; Chromium prefers
  the scalable icon anyway; Safari picks among them. Since every candidate is rendered from the same
  `favicon.svg`, whichever a browser chooses looks the same – that, not the order, is the real guarantee.
- No `mask-icon`, no `msapplication-*`, no `shortcut icon`: obsolete.
- Nothing else in `<head>` may declare icons or a manifest (the validator fails on stray tags).

### 4.5 `site.webmanifest`

```json
{
  "id": "/",
  "name": "<Product>",
  "short_name": "<Product>",
  "description": "<one sentence>",
  "lang": "en",
  "start_url": "/",
  "scope": "/",
  "display": "browser",
  "background_color": "#0b0c12",
  "theme_color": "#0b0c12",
  "icons": [ …written by web_icons.py: 192, 512, svg – all "purpose": "any" ]
}
```

- `display: "browser"`: the sites are marketing pages, not installable apps. No service worker, no offline
  mode. A product that really is a web app changes this deliberately (and adds maskable icons with a verified
  safe zone).
- `theme_color` equals `<meta name="theme-color">`; `background_color` equals the page background.

## 5. Page metadata

Every indexable page carries, in this order: `charset`, `viewport`, `<title>`, `description`, `canonical`,
`hreflang` alternates (en, pl, x-default) where a translation exists, `theme-color`, `color-scheme`
(`dark` for the current family), the web-icons block, then the social tags:

```
og:type · og:site_name · og:url (= canonical) · og:title · og:description
og:image · og:image:secure_url · og:image:type · og:image:width · og:image:height · og:image:alt
og:locale · og:locale:alternate
twitter:card = summary_large_image · twitter:image · twitter:image:alt   (+ twitter:title/description/creator where set)
```

- OG images: dedicated 1200×630 JPEGs (`assets/og-image.jpg`, `og-image-pl.jpg` for Polish pages), under
  300 KB (WhatsApp), absolute HTTPS URLs. Sub-pages reuse the home image of their language and its alt text.
  Never replace them with square icons.
- `noindex` pages: `404.html` keeps the social tags (harmless); transactional pages (`thanks/`, `activate/`)
  have no social tags on purpose – they read purchase data from the address and must not be shared.
- After changing an OG image, re-scrape: Facebook Sharing Debugger, LinkedIn Post Inspector.

## 6. Browser compatibility rules

- Follow web standards; never depend on one browser's undocumented behaviour, and never try to force UI a site
  cannot control.
- **Safari (macOS 26 Tahoe, iOS 26)** – what is known and what is not:
  - Favourites / start page tiles use `apple-touch-icon`; the rounded tile displays correctly there.
  - The sidebar in "Large" mode shows page thumbnails, not icons – browser behaviour, accepted.
  - Safari keeps its **own favicon cache**, independent of HTTP caching; a stale or placeholder icon (a letter
    monogram) can survive deploys. Resetting it is a client-side step (§8.3); a new icon URL helps but is not
    guaranteed to refresh every stored icon.
  - In dark appearance Safari draws a light rounded backing behind favicons it judges too dark against its UI;
    the backing shows as white corners. The heuristic is undocumented. Observed on 2026-12-02 (Safari 26):
    - rounded tile, transparent corners, large bright mark (Veymica) → no backing;
    - the same tile with a small, mostly white-on-dark mark (Incision) → backing;
    - an opaque square, dark to the edges (all three sites, standard v1) → backing on all three;
    - white pixels baked into the corners (Veilatch before v1) → white corners regardless.
    So: keep the rounded tile with transparent corners; a mark that still triggers the backing needs a
    deliberate, brand-approved favicon variant (more visible mark or lighter tile) – decided per product, never
    by lightening brand colours silently.
- Playwright/WebKit or any engine test is **not** a substitute for checking Safari's own UI (sidebar, start
  page, tabs); that needs a manual check in Safari.

## 7. Caching and versioning

- Fixed-name files (`/favicon.ico`, `/favicon.svg`, PNG icons, `site.webmanifest`): `Cache-Control: public,
  max-age=0, must-revalidate` from `_headers` – the same as the pages. **Never a longer `max-age` and never
  `immutable`** on a file whose content can change under the same name (see the Cloudflare rule below).
- Versioning: every icon URL in the head block and the manifest carries `?v=<first 10 hex of SHA-256 of all
  icon files>`; a changed icon is a new URL for every HTTP cache, without renaming files. `/favicon.ico` stays at
  its classic address for clients that request it implicitly.
- `immutable` is reserved for files whose name carries their version (e.g. Veilatch `updates/Veilatch-1.0-45.pkg`).
- **Cloudflare edge cache.** On the custom domains the zone's cache sits in front of Pages, and a Pages deploy
  does **not** purge it. Whatever `max-age` `_headers` gives a cacheable extension (`.ico`, `.png`, `.svg`, `.jpg`,
  `.txt`) is how long the edge may keep serving the *old* file after a deploy – v1's `max-age=86400` kept the old
  unversioned icons for a day (`cf-cache-status: HIT`). With `max-age=0, must-revalidate` the edge revalidates
  with Pages every time. Browsers still receive the zone's Browser Cache TTL (4 h) for those extensions, which is
  harmless because the pages reference versioned URLs.
- Changed a fixed-name file that was ever served with a longer `max-age` (or an OG image)? Purge those URLs in the
  Cloudflare dashboard (zone ▸ Caching ▸ Configuration ▸ Purge Cache ▸ Custom Purge), apex **and** `www`. `check-live`
  reports an unversioned URL whose bytes differ from the repository.

## 8. Generation and validation

### 8.1 Commands (identical in every repository)

```bash
python3 -I tools/icons/web_icons.py build                      # after editing favicon.svg
python3 -I tools/icons/web_icons.py check                      # before every commit that touches the site
python3 -I tools/icons/web_icons.py check-live https://<host>  # after deploy, and on the Pages preview URL
```

`build` renders every raster from `favicon.svg` (`tools/icons/render.swift`, AppKit), normalises the PNGs,
packs `favicon.ico`, rewrites the manifest icons and every page's head block, then runs `check`. It is
deterministic: running it twice changes nothing. `sync` (part of `build`) is also useful alone after adding a
page – it gives the new page the head block.

`check` fails on: missing files; PNGs that do not decode (CRC, zlib, filters), have the wrong size, carry
metadata, lack sRGB, whose **corner pixels are not fully transparent** (catches white mattes baked into the
corners), whose centre is not opaque, or whose anti-aliased rim is not the tile colour (light fringe); an ICO with a bad header, overlapping or out-of-range entries, sizes
other than 16/32/48, non-32-bit or non-PNG entries; an SVG that is not self-contained, square, sized or
missing its rounded background tile; a manifest missing standard keys, not `display: browser`, or with stale icons; a page without
exactly one current head block or with icon tags outside it.

`check-live` fetches every icon (plain and versioned URL): HTTP 200, expected content type, no `immutable`,
bytes identical to the repository; probes missing paths for real 404s; and checks the home page carries the
current block.

### 8.2 Other checks before merging a site change

- Page generators still produce identical output (Veilatch `tools/site/make_pl.py`, footer sync scripts).
- `git diff` of HTML touches only what the change intends.
- Open the Pages preview in a browser: no console errors, icons and OG tags present (`view-source`).

### 8.3 Manual Safari check (cannot be automated)

1. Merge and wait for the production deploy; run `check-live` against the apex and `www`.
2. Quit Safari and reset its favicon cache (move `~/Library/Safari/Favicon Cache` to the Trash; Safari rebuilds
   it). This clears every site's icon, not only ours.
3. Open each site in light and dark appearance; check the tab, the sidebar (Compact and Large), the start page
   Favourites and a bookmark. Look for white corners, rings, monogram placeholders.
4. iOS Safari: open each site, Share ▸ Add to Home Screen – the icon must be the tile without dark slivers.
5. Record the result (date, Safari/macOS version, pass/fail per site) in the pull request.

## 9. Git and change workflow

- Commit messages follow the repositories' existing convention: `Area: what changed` in English, imperative or
  descriptive, one logical change per commit (`Site: …`, `Web icons: …`, `Docs: …`, `Licence Worker: …`).
- Site changes: branch → pull request → check the Pages preview → merge (production deploy). Same branch name
  in every repository when one change spans several.
- Never force-push, rewrite published history or delete others' branches; never discard uncommitted work.
- Generated files (`pl/index.html` in Veilatch, web icons, head blocks) are regenerated by their tool, not edited.

## 10. Propagating universal changes

1. Change the canonical copy in `jasnos/incision` (this document, `tools/icons/*`).
2. With sibling checkouts next to it (`../Veilatch`, `../Veymica`, `../FloaTime`, …), copy and verify:
   ```bash
   tools/standards/sync.sh            # copies the document (and tools/icons where there is a site/) into ../<sibling>
   tools/standards/sync.sh --check    # only reports copies that differ (exit 1)
   ```
   Without local checkouts, copy the same paths from GitHub; the files are self-contained.
3. In every repository: run `web_icons.py build` if icon rendering changed, `check`, commit, open a pull request.
4. A project that needs an exception records it in its AGENTS.md with the reason; the standard is not edited to
   fit one project unless the reason applies to all.

## 11. Starting a new Incision project

1. Repository layout from §2 (`site/`, `tools/`, `docs/`, `AGENTS.md`, `CLAUDE.md` containing `@AGENTS.md`).
2. Copy this document and `tools/icons/` from `jasnos/incision`; add the project to the table in §2 and to the
   `SIBLINGS` list in `tools/standards/sync.sh`.
3. Make `site/favicon.svg` from the logo tile (§4.3), write `site.webmanifest` (§4.5), run
   `web_icons.py build`.
4. `404.html`, `robots.txt`, `sitemap.xml`, `_headers` and `_redirects` with the shared blocks (§3, §7).
5. Page metadata per §5; OG images 1200×630 via `tools/og/`.
6. Cloudflare Pages: build output `site`, no build command, custom domains apex + www, build watch paths `site/*`.
7. Footer: “An Incision product.” linking incision.dev, "More from Incision" with the siblings and "All apps" →
   incision.dev/apps/; add the new product to incision.dev (`assets/apps.js`, which feeds the home page and the
   catalogue at /apps/) and to the siblings' footers – including products whose page lives on incision.dev.
8. Run every check in §8, then the manual Safari check.

## 12. Constraints that always apply

No changes to brand identity without a reason; no rebuilding pages wholesale; no changes to business
functionality, legal texts, payments, licensing or analytics as a side effect of technical work; no new
dependencies where a small script suffices; no performance, SEO or security regressions; never expose secrets or
configuration values.

## 13. History of this standard

- **1 – 2026-12-02.** First version: ecosystem rule, layout, hosting baseline, web icons (full-bleed favicons from
  one SVG, shared `tools/icons`, head block, manifest, caching, validation), page metadata, propagation and
  new-project procedure.
- **2 – 2026-12-02.** Web icons go back to the rounded logo tile with transparent corners (v1's full-bleed tile made
  Safari 26 show a light backing behind every site's favicon). Validator: transparent corners, opaque centre,
  no light fringe. Safari observations recorded in §6.
- **3 – 2026-12-02.** Icons and manifest revalidate on every request (`max-age=0, must-revalidate`): v1's one-day
  `max-age` let Cloudflare's edge serve old unversioned icons after a deploy. Edge-cache rule and purge step in §7.
- **4 – 2026-12-04.** FloaTime joins: its page and installer live on incision.dev (`floatime/`, catalogue at
  /apps/), so §2 lists it without a `site/` and allows products without their own domain. `sync.sh` covers it
  (document only – no `site/`, no `tools/icons/`), accepts worktrees and fails `--check` for a named sibling that
  is missing. Footers link "All apps" to incision.dev/apps/.
