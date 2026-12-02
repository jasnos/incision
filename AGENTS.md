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
  github.com/jasnos/Veymica – usually cloned side by side (`../Veilatch`, `../Veymica`).
- Standardise mechanisms (naming, layout, tooling, metadata, deployment), not identities: each product keeps
  its own look, features and business rules. No cross-repository dependencies – shared tools are copied.
- Site changes go through a branch and a pull request (production deploys from `main`).
- **This repository holds the canonical copy** of the standard and of the shared tools (`tools/icons/`,
  `tools/standards/`). Change them here, then `tools/standards/sync.sh` and a pull request in each sibling.

## This repository

```
index.html          the page (English; Polish copy is switched in place by assets/site.js, ?lang=pl)
404.html            required – without it Cloudflare Pages answers unknown paths with the home page and 200
assets/site.js      page behaviour and the EN/PL copy (I18N)
assets/apps.js      app cards and studio details – add a new product here (see the comment at its top)
assets/apps/*.svg   app marks for the cards
favicon.svg         source of every web icon; the rest is generated (see below)
site.webmanifest, robots.txt, sitemap.xml, _headers, _redirects
docs/  tools/       standards and shared tools (publicly reachable, marked noindex – never put secrets here)
```

- Web icons: edit only `favicon.svg`, then `python3 -I tools/icons/web_icons.py build`. Never edit the
  `<!-- web-icons -->` block or the manifest icons by hand. `web_icons.py check` before committing a site change;
  `web_icons.py check-live https://incision.dev` after deploying.
- Preview: `python3 -m http.server 8767`, then http://localhost:8767 (absolute `/…` paths need a server).
- Because the site is served from the repository root, every committed file is public. Exception to the
  standard's `site/` layout, recorded in its §2; moving needs a Cloudflare dashboard change at the same time.
- Commit messages: English, `Area: what changed` (e.g. `Site: …`, `Web icons: …`, `Docs: …`).
