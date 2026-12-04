# Incision – instructions for agents and developers

incision.dev is the studio site of **Incision**, the parent brand under which Veilatch, Veymica and every
future product are built. Static site, no build step, served by Cloudflare Pages **from the repository root**;
a push to `main` deploys production.

## Incision standards – read first (same section in every Incision repository)

- `docs/INCISION_ENGINEERING_STANDARDS.md` is the shared technical standard of all Incision projects. Follow it;
  where this file and the standard disagree, the standard wins unless an exception below gives a reason.
- **Never work on one project in isolation.** When you find a problem or make an improvement that could apply to
  other Incision projects, check them and apply it there too (one pull request per repository), unless a
  recorded reason says otherwise. Repositories: github.com/jasnos/incision, github.com/jasnos/Veilatch,
  github.com/jasnos/Veymica, github.com/jasnos/FloaTime – usually cloned side by side (`../Veilatch`,
  `../Veymica`, `../FloaTime`).
- Standardise mechanisms (naming, layout, tooling, metadata, deployment), not identities: each product keeps
  its own look, features and business rules. No cross-repository dependencies – shared tools are copied.
- Site changes go through a branch and a pull request (production deploys from `main`).
- **This repository holds the canonical copy** of the standard and of the shared tools (`tools/icons/`,
  `tools/standards/`). Change them here, then `tools/standards/sync.sh` and a pull request in each sibling.

## This repository

```
index.html          the home page (English; Polish copy is switched in place by assets/site.js, ?lang=pl)
apps/index.html     the catalogue of every Incision app (/apps/)
floatime/           FloaTime's product page (/floatime/): index.html, floatime.css, floatime.js (its EN/PL copy
                    and demo), assets/ (images drawn by tools/floatime/render.sh), download/ (the published DMG)
404.html            required – without it Cloudflare Pages answers unknown paths with the home page and 200
assets/site.js      behaviour of every page and the shared EN/PL copy (I18N; pages add theirs in INCISION_PAGE_I18N)
assets/apps.js      app data – home cards, catalogue, footers, "More apps" all come from it (see its top comment)
assets/releases.js  published app versions – written by tools/release/publish.py, never by hand
assets/apps/*       app icons for the cards
favicon.svg         source of every web icon; the rest is generated (see below)
site.webmanifest, robots.txt, sitemap.xml, _headers, _redirects
docs/  tools/       standards and shared tools (publicly reachable, marked noindex – never put secrets here)
```

- **New app:** an entry in `assets/apps.js`. An app with its own domain needs nothing else; an app hosted here
  gets a folder like `floatime/` (copy it), an entry in `sitemap.xml`, then `web_icons.py sync`.
- **New app release hosted here** (FloaTime): build and notarize it in the app repository
  (`NOTARY_PROFILE=… ./build.sh release`), then `python3 -I tools/release/publish.py floatime <dmg>` – it checks
  the signature, notarization and Gatekeeper, copies the DMG to `floatime/download/`, points the stable
  `/floatime/download/FloaTime.dmg` at it and updates version, requirements, size and checksum everywhere.
  Update the release notes on the page, `tools/floatime/render.sh` if the dials changed, and open a pull request.
  `publish.py check` runs with the other checks before every commit.

- Web icons: edit only `favicon.svg`, then `python3 -I tools/icons/web_icons.py build`. Never edit the
  `<!-- web-icons -->` block or the manifest icons by hand. `web_icons.py check` before committing a site change;
  `web_icons.py check-live https://incision.dev` after deploying.
- Preview: `python3 -m http.server 8767`, then http://localhost:8767 (absolute `/…` paths need a server).
- Because the site is served from the repository root, every committed file is public. Exception to the
  standard's `site/` layout, recorded in its §2; moving needs a Cloudflare dashboard change at the same time.
- Commit messages: English, `Area: what changed` (e.g. `Site: …`, `Web icons: …`, `Docs: …`).
