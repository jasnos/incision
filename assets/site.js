/* Incision – page behaviour for every page: language switch, app cards, catalogue, release details, small niceties.
   Content lives in assets/apps.js (apps, studio details), assets/releases.js (published versions, written by
   tools/release/publish.py) and in I18N below (copy shared by every page). A page with copy of its own defines
   window.INCISION_PAGE_I18N = { en: {…}, pl: {…} } in a script loaded before this one. */
(function () {
  "use strict";

  var APPS = window.INCISION_APPS || [];
  var RELEASES = window.INCISION_RELEASES || {};
  var STUDIO = window.INCISION_STUDIO || {};

  var I18N = {
    en: {
      "title": "Incision – Precision by design. Privacy by default.",
      "skip": "Skip to apps",
      "skip.main": "Skip to content",
      "nav.apps": "Apps", "nav.studio": "Studio", "nav.founder": "Founder", "nav.contact": "Contact",
      "hero.eyebrow": "Independent software studio",
      "hero.h1a": "Precision by design.", "hero.h1b": "Privacy by default.",
      "hero.lede": "An independent studio. Built for Mac.",
      "hero.sub": "Incision makes focused, native Mac apps that keep your computer – and everything on it – yours.",
      "hero.cta1": "See the apps", "hero.cta2": "Get in touch",
      "hero.m1": "Native macOS apps", "hero.m2": "Your data stays on your Mac", "hero.m3": "Crafted in Poland",
      "apps.kicker": "Apps",
      "apps.h2": "Software with a clear job.",
      "apps.p": "Each Incision app does one thing well, runs natively on your Mac and keeps your data where it belongs – with you.",
      "apps.all": "All apps",
      "apps.allLink": "Browse all apps",
      "apps.next.b": "More is on the workbench.",
      "apps.next.t": "New apps join the family when they are ready – not before.",
      "apps.next.a": "Ask what's next",
      "status.soon": "Coming soon", "status.beta": "Public beta", "status.available": "Available now",
      "more.kicker": "More apps by Incision",
      "release.arch.universal": "Apple silicon and Intel",
      "studio.kicker": "Studio",
      "studio.h2": "Cut to the essential.",
      "studio.p": "An incision is a precise cut – nothing more than needed. That is how we build: remove what gets in the way, and finish what is left.",
      "p1.t": "Native, never wrapped",
      "p1.d": "Real macOS apps that live in the menu bar, respect the system and feel at home on your Mac from the first launch.",
      "p2.t": "Your data stays yours",
      "p2.d": "No account to create and no cloud holding your files. What our apps record and protect stays on your own disk.",
      "p3.t": "Independent by design",
      "p3.d": "A small studio with no ads to sell and no data to mine. The only people our software answers to are the ones who use it.",
      "p4.t": "Honest about what it does",
      "p4.d": "Standard formats, visible indicators, no lock-in. If you ever leave, your files open without us.",
      "founder.kicker": "Founder",
      "founder.role": "Founder & developer, Incision",
      "founder.quote": "I started Incision to make the kind of software I want on my own Mac: quiet, precise and entirely on the user's side.",
      "footer.motto": "Cut to the essential.",
      "footer.tag": "Independent software studio. Built for Mac.",
      "footer.apps": "Apps", "footer.studio": "Studio", "footer.principles": "Principles",
      "footer.founder": "Founder", "footer.contact": "Contact", "footer.allApps": "All apps",
      "footer.maker": "Made by",
      "footer.makerRole": "Designs, builds & supports every app",
      "footer.crafted": "Crafted in Poland.",
      "footer.note": "No cookies. No trackers. Just software."
    },
    pl: {
      "title": "Incision – Precyzja z założenia. Prywatność domyślnie.",
      "skip": "Przejdź do aplikacji",
      "skip.main": "Przejdź do treści",
      "nav.apps": "Aplikacje", "nav.studio": "Studio", "nav.founder": "Założyciel", "nav.contact": "Kontakt",
      "hero.eyebrow": "Niezależne studio software'owe",
      "hero.h1a": "Precyzja z założenia.", "hero.h1b": "Prywatność domyślnie.",
      "hero.lede": "Niezależne studio. Stworzone dla Maca.",
      "hero.sub": "Incision tworzy wyspecjalizowane, natywne aplikacje dla Maca, dzięki którym Twój komputer – i wszystko, co na nim masz – pozostaje Twoje.",
      "hero.cta1": "Zobacz aplikacje", "hero.cta2": "Napisz do nas",
      "hero.m1": "Natywne aplikacje macOS", "hero.m2": "Twoje dane zostają na Twoim Macu", "hero.m3": "Stworzone w Polsce",
      "apps.kicker": "Aplikacje",
      "apps.h2": "Oprogramowanie z jasnym zadaniem.",
      "apps.p": "Każda aplikacja Incision robi jedną rzecz dobrze, działa natywnie na Twoim Macu i trzyma Twoje dane tam, gdzie ich miejsce – u Ciebie.",
      "apps.all": "Wszystkie aplikacje",
      "apps.allLink": "Zobacz wszystkie aplikacje",
      "apps.next.b": "Kolejne projekty są już na warsztacie.",
      "apps.next.t": "Nowe aplikacje dołączają do rodziny, gdy są gotowe – nie wcześniej.",
      "apps.next.a": "Zapytaj, co dalej",
      "status.soon": "Już wkrótce", "status.beta": "Publiczna beta", "status.available": "Dostępna",
      "more.kicker": "Więcej aplikacji Incision",
      "release.arch.universal": "Apple silicon i Intel",
      "studio.kicker": "Studio",
      "studio.h2": "Wycinamy to, co zbędne.",
      "studio.p": "Incision to precyzyjne cięcie – nic ponad to, co potrzebne. Tak właśnie pracujemy: usuwamy to, co przeszkadza, i dopracowujemy to, co zostaje.",
      "p1.t": "Natywne, bez dróg na skróty",
      "p1.d": "Prawdziwe aplikacje macOS, które mieszkają w pasku menu, szanują system i od pierwszego uruchomienia czują się na Macu jak u siebie.",
      "p2.t": "Twoje dane zostają u Ciebie",
      "p2.d": "Bez zakładania konta i bez chmury przechowującej Twoje pliki. To, co nasze aplikacje nagrywają i chronią, zostaje na Twoim dysku.",
      "p3.t": "Niezależne z założenia",
      "p3.d": "Małe studio, które nie sprzedaje reklam i nie handluje danymi. Nasze oprogramowanie odpowiada tylko przed tymi, którzy z niego korzystają.",
      "p4.t": "Uczciwe wobec użytkownika",
      "p4.d": "Standardowe formaty, widoczne wskaźniki, żadnego uwiązania. Jeśli kiedyś odejdziesz, Twoje pliki otworzą się bez nas.",
      "founder.kicker": "Założyciel",
      "founder.role": "Założyciel i programista, Incision",
      "founder.quote": "Incision powstało, bo chcę tworzyć takie oprogramowanie, jakie sam chcę mieć na Macu: ciche, precyzyjne i w całości po stronie użytkownika.",
      "footer.motto": "Wycinamy to, co zbędne.",
      "footer.tag": "Niezależne studio software'owe. Stworzone dla Maca.",
      "footer.apps": "Aplikacje", "footer.studio": "Studio", "footer.principles": "Zasady",
      "footer.founder": "Założyciel", "footer.contact": "Kontakt", "footer.allApps": "Wszystkie aplikacje",
      "footer.maker": "Autor",
      "footer.makerRole": "Projektuje, tworzy i wspiera każdą aplikację",
      "footer.crafted": "Stworzone w Polsce.",
      "footer.note": "Bez cookies. Bez trackerów. Po prostu oprogramowanie."
    }
  };

  // Page copy (and a page title) on top of the shared copy.
  var PAGE = window.INCISION_PAGE_I18N || {};
  Object.keys(PAGE).forEach(function (l) {
    I18N[l] = I18N[l] || {};
    Object.keys(PAGE[l]).forEach(function (k) { I18N[l][k] = PAGE[l][k]; });
  });

  var lang = "en";
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  var RIGHT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
  function pick(value) { return value && typeof value === "object" ? (value[lang] || value.en || "") : (value || ""); }
  function external(url) { return /^https?:\/\//.test(url || ""); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];   // only ever used with the static icons defined in this file
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }


  /* ---------- Release details (assets/releases.js) ---------- */
  var MONTHS_PL = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
  var MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var MACOS = { "11": "Big Sur", "12": "Monterey", "13": "Ventura", "14": "Sonoma", "15": "Sequoia", "26": "Tahoe" };

  function releaseValue(r, key) {
    var major = String(r.minimumSystemVersion || "").split(".")[0];
    switch (key) {
      case "size":
        var mb = (r.size / 1e6).toFixed(1).replace(/\.0$/, "");
        return (lang === "pl" ? mb.replace(".", ",") : mb) + " MB";
      case "date":
        var d = String(r.date).split("-").map(Number);
        return lang === "pl" ? d[2] + " " + MONTHS_PL[d[1] - 1] + " " + d[0] : d[2] + " " + MONTHS_EN[d[1] - 1] + " " + d[0];
      case "min-macos": return major;
      case "min-macos-name": return MACOS[major] || "";
      default: return r[key] == null ? "" : String(r[key]);
    }
  }

  function renderReleases() {
    var fallback = document.body.getAttribute("data-app");
    document.querySelectorAll("[data-release]").forEach(function (node) {
      var r = RELEASES[node.getAttribute("data-app") || fallback];
      if (r) node.textContent = releaseValue(r, node.getAttribute("data-release"));
    });
    document.querySelectorAll("[data-release-href]").forEach(function (a) {
      var r = RELEASES[a.getAttribute("data-app") || fallback];
      if (r) a.setAttribute("href", r.url);
    });
  }

  /* "Free · macOS 13+" – the price from apps.js, the minimum macOS from the app's release. */
  function appNote(app) {
    var r = app.release && RELEASES[app.release];
    var os = r ? "macOS " + releaseValue(r, "min-macos") + "+" : (app.platform || "");
    return [pick(app.price), os].filter(Boolean).join(" · ");
  }


  /* ---------- Card thumbnail: a small mock-up built from app.preview ---------- */
  var ICONS = {
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    usb: '<rect x="9" y="2" width="6" height="6" rx="1"/><path d="M7 8h10v6a5 5 0 01-10 0zM12 19v3"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>',
    note: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z"/>',
    camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/>',
    folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
    fingerprint: '<path d="M5.5 15c.3-1 .5-2 .5-3a6 6 0 0112 0c0 1.5-.1 3-.4 4.5M8.5 19c.7-2 1-4 1-7a2.5 2.5 0 015 0c0 3-.3 5-1 7M12 12c0 3-.4 5.5-1.3 8"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.lock) + "</svg>";
  }

  function clockThumb(app, pv) {
    var lines = [];
    for (var i = 0; i < 7; i++) lines.push(el("i", { "class": "tw-line" }));
    return el("div", { "class": "app-thumb app-thumb-clock", "aria-hidden": "true" }, [
      el("div", { "class": "tw tw-doc" }, [
        el("div", { "class": "tw-bar" }, [el("i"), el("i"), el("i"), el("b", { text: pick(pv.heading) })]),
        el("div", { "class": "tw-body" }, lines)
      ]),
      el("div", { "class": "tw-clock" }, [el("img", { src: pv.image, alt: "", width: "164", height: "70", loading: "lazy" })])
    ]);
  }

  function appThumb(app) {
    var pv = app.preview;
    if (!pv) return null;
    if (pv.type === "clock") return clockThumb(app, pv);
    var pop = pv.popup || {};
    var popup = pop.type === "lock"
      ? el("div", { "class": "tp tp-lock" }, [
          el("span", { "class": "tp-lockico", html: icon("lock") }),
          el("strong", { text: pick(pop.title) }),
          el("p", {}, [el("span", { html: icon(pop.icon || "fingerprint") }), document.createTextNode(pick(pop.text))])
        ])
      : el("div", { "class": "tp tp-alert" }, [
          el("div", { "class": "tp-top" }, [
            el("img", { src: app.icon, alt: "", width: "18", height: "18" }),
            el("b", { text: app.name }),
            el("span", { text: pick(pop.time) })
          ]),
          el("strong", { text: pick(pop.title) }),
          el("p", { text: pick(pop.text) })
        ]);
    return el("div", { "class": "app-thumb", "aria-hidden": "true" }, [
      el("div", { "class": "tw" }, [
        el("div", { "class": "tw-bar" }, [el("i"), el("i"), el("i"), el("b", { text: app.name })]),
        el("div", { "class": "tw-body" }, [
          el("div", { "class": "tw-head" }, [
            el("strong", { text: pick(pv.heading) }),
            pv.badge ? el("span", { "class": "tw-badge", text: pick(pv.badge) }) : null
          ])
        ].concat((pv.rows || []).map(function (r) {
          return el("div", { "class": "tw-row" }, [
            el("span", { "class": "tw-ico", html: icon(r.icon) }),
            el("span", { text: pick(r.label) })
          ]);
        })))
      ]),
      pv.popup ? popup : null
    ]);
  }

  /* ---------- Home page: app cards ---------- */
  function appCard(app) {
    var status = app.status || "soon";
    return el("a", { "class": "app", href: app.url, "aria-label": app.name + " – " + pick(app.category) + " (" + app.domain + ")" }, [
      appThumb(app),
      el("div", { "class": "app-head" }, [
        el("img", { "class": "app-icon", src: app.icon, alt: "", width: "60", height: "60", loading: "lazy" }),
        el("div", {}, [
          el("h3", { "class": "app-name", text: app.name }),
          el("p", { "class": "app-cat", text: pick(app.category) })
        ]),
        el("span", { "class": "status", "data-status": status, text: t("status." + status) })
      ]),
      el("p", { "class": "app-tagline", text: pick(app.tagline) }),
      el("p", { "class": "app-desc", text: pick(app.description) }),
      el("ul", { "class": "chips" }, (pick(app.highlights) || []).map(function (h) { return el("li", { text: h }); })),
      el("div", { "class": "app-foot" }, [
        el("span", { "class": "go" }, [
          el("span", { "class": "domain", text: app.domain }),
          el("span", { html: external(app.url) ? ARROW : RIGHT })
        ]),
        el("span", { "class": "platform", text: app.platform || "" })
      ])
    ]);
  }

  function nextTile() {
    return el("div", { "class": "app-next" }, [
      el("span", { "class": "plus", "aria-hidden": "true", text: "+" }),
      el("span", {}, [el("b", { text: t("apps.next.b") }), document.createTextNode(" " + t("apps.next.t"))]),
      STUDIO.email ? el("a", { href: "mailto:" + STUDIO.email, text: t("apps.next.a") + " →" }) : null
    ]);
  }

  function glow(container, selector) {
    container.querySelectorAll(selector).forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  function columns(n) { return n <= 1 ? 1 : (n === 2 || n === 4) ? 2 : 3; }

  function renderApps() {
    var grid = document.getElementById("app-grid");
    if (!grid) return;
    grid.textContent = "";
    // 1 app → one column, 2 or 4 → two columns, otherwise three.
    grid.className = "apps cols-" + columns(APPS.length);
    APPS.forEach(function (app) { grid.appendChild(appCard(app)); });
    grid.appendChild(nextTile());
    glow(grid, ".app");
  }

  /* ---------- Catalogue (/apps/) and "More apps" on product pages ---------- */
  function catalogCard(app, headingTag) {
    var status = app.status || "soon";
    var ext = external(app.url);
    return el("article", { "class": "cat" }, [
      el("div", { "class": "cat-head" }, [
        el("img", { "class": "cat-icon", src: app.icon, alt: "", width: "64", height: "64", loading: "lazy" }),
        el("span", { "class": "status", "data-status": status, text: t("status." + status) })
      ]),
      el(headingTag || "h2", { "class": "cat-name", text: app.name }),
      el("p", { "class": "cat-cat", text: pick(app.category) }),
      el("p", { "class": "cat-sum", text: pick(app.summary) || pick(app.description) }),
      el("p", { "class": "cat-note", text: appNote(app) }),
      el("a", { "class": "cat-cta", href: app.url }, [
        el("span", { text: pick(app.cta) || app.domain }),
        el("span", { html: ext ? ARROW : RIGHT })
      ])
    ]);
  }

  function renderCatalog() {
    var grid = document.getElementById("catalog");
    if (grid) {
      grid.textContent = "";
      grid.className = "catalog cols-" + columns(APPS.length);
      APPS.forEach(function (app) { grid.appendChild(catalogCard(app, "h2")); });
      glow(grid, ".cat");
      var next = document.getElementById("catalog-next");
      if (next) { next.textContent = ""; next.appendChild(nextTile()); }
    }
    var more = document.getElementById("more-apps");
    if (more) {
      var skip = more.getAttribute("data-exclude");
      var others = APPS.filter(function (a) { return a.id !== skip; });
      more.textContent = "";
      more.className = "catalog catalog-more cols-" + columns(others.length);
      others.forEach(function (app) { more.appendChild(catalogCard(app, "h3")); });
      glow(more, ".cat");
    }
  }

  function renderFooterApps() {
    var list = document.getElementById("footer-apps");
    if (!list) return;
    list.textContent = "";
    APPS.forEach(function (app) { list.appendChild(el("li", {}, [el("a", { href: app.url, text: app.name })])); });
    list.appendChild(el("li", {}, [el("a", { href: "/apps/", text: t("footer.allApps") })]));
  }

  /* ---------- Studio details (e-mail, legal name, founder links) ---------- */
  function renderStudio() {
    if (STUDIO.email) {
      document.querySelectorAll("[data-mail]").forEach(function (a) { a.href = "mailto:" + STUDIO.email; });
      document.querySelectorAll("[data-mail-text]").forEach(function (s) { s.textContent = STUDIO.email; });
    }
    var legal = document.getElementById("legal-name");
    if (legal && STUDIO.legalName) legal.textContent = STUDIO.legalName;
    var tax = document.getElementById("tax-id");
    if (tax && STUDIO.taxId) tax.textContent = " · " + STUDIO.taxId;
    var year = document.getElementById("year");
    if (year) year.textContent = String(Math.max(2026, new Date().getFullYear()));

    var links = (STUDIO.founder && STUDIO.founder.links) || [];
    var inSection = document.getElementById("founder-links");
    var inFooter = document.getElementById("maker-links");
    links.forEach(function (l) {
      if (!l || !l.url) return;
      if (inSection) inSection.appendChild(el("a", { "class": "link-arrow", href: l.url, rel: "me noopener" }, [
        el("span", { text: l.label }), el("span", { html: ARROW })
      ]));
      if (inFooter) inFooter.appendChild(el("li", {}, [el("a", { href: l.url, rel: "me noopener", text: l.label })]));
    });
  }

  /* ---------- Language ---------- */
  function setLang(next, remember) {
    lang = I18N[next] ? next : "en";
    document.documentElement.lang = lang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (node) { node.textContent = t(node.getAttribute("data-i18n")); });
    // data-i18n-attr="alt:key; aria-label:key2" – translated attributes.
    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      node.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2) node.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    renderApps();
    renderCatalog();
    renderFooterApps();
    renderReleases();
    if (remember) { try { localStorage.setItem("incision-lang", lang); } catch (e) { /* private mode */ } }
    document.dispatchEvent(new CustomEvent("incision:lang", { detail: lang }));
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && I18N[q]) return q;
    try { var saved = localStorage.getItem("incision-lang"); if (saved && I18N[saved]) return saved; } catch (e) { /* ignore */ }
    return "en"; // English by default; Polish only after picking it with the switch
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  var nav = document.getElementById("nav");
  function onScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  renderStudio();
  setLang(initialLang(), false);
})();
