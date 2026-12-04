/* FloaTime page – its copy in English and Polish (read by /assets/site.js) and the demo animation's geometry.
   Version, requirements and download address come from /assets/releases.js (tools/release/publish.py);
   labels quoted from the app (menus, countdown lines) are the app's own wording. */
window.INCISION_PAGE_I18N = {
  en: {
    "title": "FloaTime – a free floating clock for Mac, by Incision",
    "ft.crumb": "Apps",
    "ft.iconAlt": "FloaTime app icon",
    "ft.by": "by Incision",
    "ft.lede": "A free floating clock for Mac",
    "ft.sub": "A small clock that stays above your windows, lets your clicks pass straight through it and shows how much time is left until you finish.",
    "ft.download": "Download for Mac",
    "ft.free": "Free · disk image",
    "ft.notesLink": "Release notes",
    "rel.version": "Version", "rel.macos": "macOS", "rel.orLater": "or later",

    "demo.alt": "Animation: the FloaTime clock is dragged over a document, its position is locked from its menu, and text under the clock is then selected.",
    "demo.app": "Editor", "demo.m1": "File", "demo.m2": "Edit", "demo.m3": "Format",
    "demo.file": "Launch plan.txt",
    "demo.h": "Launch plan – Friday",
    "demo.p1": "Final check of the release build, the download page and the notes for the team. Everything else waits until Monday.",
    "demo.p2a": "Agenda for the call:",
    "demo.target": "ship the release notes by 14:30",
    "demo.p2b": ", then answer the open questions from support and agree on the next steps.",
    "demo.p3": "Owner of each item writes one line in this file before the end of the day.",
    "demo.p4": "Links, files and contacts are in the shared folder.",
    "menu.appearance": "Appearance", "menu.opacity": "Opacity", "menu.timer": "Alarm & Timer", "menu.finish": "Finish at…",
    "menu.lock": "Lock Position (Click-Through)", "menu.hide": "Hide Clock", "menu.settings": "Settings…",
    "demo.kicker": "See it work",
    "demo.h2": "Put it anywhere. Then work right through it.",
    "demo.s1t": "Drag it over your work",
    "demo.s1": "It snaps to edges and corners and never takes focus from the app you're typing in.",
    "demo.s2t": "Lock its position",
    "demo.s2": "Lock Position (Click-Through) in the clock's menu. Edit Clock in the menu bar, or ⌃⌥⌘F, brings it back.",
    "demo.s3t": "Select text right under it",
    "demo.s3": "Clicks, text selection and drag and drop go to the window underneath.",
    "demo.pause": "Pause animation", "demo.play": "Play animation",
    "demo.note": "The clock is drawn by FloaTime 1.0's own rendering code; the window and pointer are illustrations.",

    "faces.kicker": "Clock faces",
    "faces.h2": "Four faces. Same time, different character.",
    "faces.p": "Switch faces from the clock's menu. Each keeps its own size, digit and background opacity, and light or dark glyphs.",
    "faces.minimal": "Digits with a soft shadow and no background. The default.",
    "faces.glass": "Digits on a translucent capsule that blurs what is behind it.",
    "faces.analog.t": "Analog",
    "faces.analog": "A simple dial with clear hands and an optional second hand.",
    "faces.segment.t": "Segment",
    "faces.segment": "FloaTime's own seven-segment desk-clock display.",
    "faces.minimal.alt": "Minimal face: 10:09 in white digits with a soft shadow, no background.",
    "faces.glass.alt": "Glass face: 10:09 on a translucent capsule.",
    "faces.analog.alt": "Analog face: a white dial with hands at 10:09.",
    "faces.segment.alt": "Segment face: 10:09 in glowing aqua seven-segment digits.",

    "finish.kicker": "Finish at…",
    "finish.h2": "Know how long you have left.",
    "finish.p": "Choose Finish at… and the time your meeting or task ends. The clock keeps showing the time, with the time left underneath – no mental arithmetic.",
    "finish.menuLabel": "The FloaTime menu during a session",
    "finish.menuCap": "In the menu bar menu",
    "finish.menuInfo": "Finish at 14:30 · 12 min left",
    "finish.menuEnd": "End Session",
    "finish.img1": "/floatime/assets/finish-1-en.jpg",
    "finish.img2": "/floatime/assets/finish-2-en.jpg",
    "finish.img3": "/floatime/assets/finish-3-en.jpg",
    "finish.alt1": "Glass clock showing 14:18 with “12 min left” underneath.",
    "finish.alt2": "Glass clock showing 14:26 with “4 min left” in amber.",
    "finish.alt3": "Glass clock showing 14:32 with “+02:15 over” in red.",
    "finish.t1": "Finish at 14:30 – 12 minutes to go.",
    "finish.t2": "The last five minutes change colour.",
    "finish.t3": "Overtime, with a “+” and the word “over” – not colour alone – until you end the session.",

    "feat.kicker": "Also in 1.0",
    "feat.h2": "Small, and complete.",
    "feat.1t": "Alarm at a time", "feat.1": "Before you confirm, it tells you whether it rings today or tomorrow.",
    "feat.2t": "Timer", "feat.2": "In 5, 15 or 30 minutes, or any duration you choose.",
    "feat.3t": "Signalled once", "feat.3": "A banner, a sound or both. A deadline that passed while the Mac slept is reported as missed.",
    "feat.4t": "Opacity per face", "feat.4": "Digits and background set separately for each face, with light or dark glyphs.",
    "feat.5t": "Remembers your displays", "feat.5": "Keeps its display and corner, and goes back when a disconnected display returns.",
    "feat.6t": "Every desktop", "feat.6": "On every Space and, if you want, over full-screen apps. 12- or 24-hour time, optional seconds.",

    "dl.h2": "Download FloaTime",
    "dl.free": "Free. No account, no subscription, no licence key.",
    "dl.version": "Version", "dl.build": "build", "dl.date": "Released", "dl.req": "Requires", "dl.cpu": "Processor",
    "dl.file": "File", "dl.sec": "Security", "dl.secv": "Signed with Developer ID and notarized by Apple",
    "dl.install": "Install",
    "dl.i1a": "Open", "dl.i1b": "from your Downloads folder.",
    "dl.i2": "Drag FloaTime onto the Applications folder in the window that opens.",
    "dl.i3": "Open FloaTime from Applications. The clock appears in the top-right corner, and its icon in the menu bar – FloaTime has no Dock icon.",
    "dl.login": "To start it with your Mac, turn on Open at login in FloaTime's Settings. To remove it, quit FloaTime from its menu bar menu and move it from Applications to the Bin.",
    "notes.h": "What's new in 1.0",
    "notes.p": "First release.",
    "notes.1": "Floating clock above your windows, on every desktop and over full-screen apps; menu bar app with no Dock icon.",
    "notes.2": "Four faces – Minimal, Glass, Analog and Segment – with opacity, glyphs and size for each.",
    "notes.3": "Drag, resize and snap without taking focus; lock with click-through; Edit Clock and ⌃⌥⌘F to get it back.",
    "notes.4": "Alarm, timer and Finish at… with time left and overtime; signalled once, also across sleep and relaunch.",
    "notes.5": "Remembers style, size, position and display. English and Polish.",
    "priv.h": "Privacy",
    "priv.p": "FloaTime works offline. It has no account, makes no network connections and collects no data; your settings stay in the macOS preferences on your Mac.",
    "help.h": "Help",
    "help.p": "Questions, ideas or a bug? Write to",
    "help.p2": " – every message is read by the person who builds FloaTime."
  },
  pl: {
    "title": "FloaTime – bezpłatny pływający zegar dla Maca, od Incision",
    "ft.crumb": "Aplikacje",
    "ft.iconAlt": "Ikona aplikacji FloaTime",
    "ft.by": "by Incision",
    "ft.lede": "Bezpłatny pływający zegar dla Maca",
    "ft.sub": "Mały zegar, który zostaje nad oknami, przepuszcza kliknięcia do aplikacji pod nim i pokazuje, ile czasu zostało do końca.",
    "ft.download": "Pobierz na Maca",
    "ft.free": "Bezpłatnie · obraz dysku",
    "ft.notesLink": "Informacje o wydaniu",
    "rel.version": "Wersja", "rel.macos": "macOS", "rel.orLater": "lub nowszy",

    "demo.alt": "Animacja: zegar FloaTime zostaje przeciągnięty nad dokument, jego pozycja zostaje zablokowana z menu, a potem tekst pod zegarem zostaje zaznaczony.",
    "demo.app": "Edytor", "demo.m1": "Plik", "demo.m2": "Edycja", "demo.m3": "Format",
    "demo.file": "Plan premiery.txt",
    "demo.h": "Plan premiery – piątek",
    "demo.p1": "Ostatnie sprawdzenie wersji, strony pobierania i notatek dla zespołu. Cała reszta czeka do poniedziałku.",
    "demo.p2a": "Plan rozmowy:",
    "demo.target": "opublikować informacje o wydaniu do 14:30",
    "demo.p2b": ", potem odpowiedzieć na otwarte pytania z pomocy technicznej i ustalić kolejne kroki.",
    "demo.p3": "Osoba odpowiedzialna za każdy punkt dopisuje tu jedną linijkę do końca dnia.",
    "demo.p4": "Linki, pliki i kontakty są we wspólnym folderze.",
    "menu.appearance": "Wygląd", "menu.opacity": "Przezroczystość", "menu.timer": "Alarm i minutnik", "menu.finish": "Zakończ o…",
    "menu.lock": "Zablokuj pozycję (przepuszczaj kliknięcia)", "menu.hide": "Ukryj zegar", "menu.settings": "Ustawienia…",
    "demo.kicker": "Zobacz, jak działa",
    "demo.h2": "Postaw go gdziekolwiek. Pracuj dalej – przez niego.",
    "demo.s1t": "Przeciągnij go nad swoją pracę",
    "demo.s1": "Przyciąga się do krawędzi i narożników i nie odbiera fokusu aplikacji, w której piszesz.",
    "demo.s2t": "Zablokuj jego pozycję",
    "demo.s2": "Zablokuj pozycję (przepuszczaj kliknięcia) w menu zegara. Edytuj zegar w pasku menu lub ⌃⌥⌘F przywraca go do edycji.",
    "demo.s3t": "Zaznacz tekst tuż pod nim",
    "demo.s3": "Kliknięcia, zaznaczanie tekstu i przeciąganie plików trafiają do okna pod zegarem.",
    "demo.pause": "Wstrzymaj animację", "demo.play": "Odtwórz animację",
    "demo.note": "Zegar rysuje kod renderujący FloaTime 1.0; okno i kursor są ilustracją.",

    "faces.kicker": "Tarcze zegara",
    "faces.h2": "Cztery tarcze. Ta sama godzina, inny charakter.",
    "faces.p": "Tarczę zmienisz w menu zegara. Każda ma własny rozmiar, krycie cyfr i tła oraz jasne lub ciemne cyfry.",
    "faces.minimal": "Cyfry z delikatnym cieniem, bez tła. Styl domyślny.",
    "faces.glass": "Cyfry na półprzezroczystej kapsule, która rozmywa to, co za nią.",
    "faces.analog.t": "Analogowy",
    "faces.analog": "Prosta tarcza z wyraźnymi wskazówkami i opcjonalnym sekundnikiem.",
    "faces.segment.t": "Segmentowy",
    "faces.segment": "Własny siedmiosegmentowy wyświetlacz FloaTime, jak w zegarze na biurko.",
    "faces.minimal.alt": "Tarcza Minimal: 10:09 białymi cyframi z delikatnym cieniem, bez tła.",
    "faces.glass.alt": "Tarcza Glass: 10:09 na półprzezroczystej kapsule.",
    "faces.analog.alt": "Tarcza analogowa: biała tarcza ze wskazówkami na 10:09.",
    "faces.segment.alt": "Tarcza segmentowa: 10:09 świecącymi, turkusowymi cyframi siedmiosegmentowymi.",

    "finish.kicker": "Zakończ o…",
    "finish.h2": "Wiesz, ile czasu Ci zostało.",
    "finish.p": "Wybierz Zakończ o… i godzinę, o której kończy się spotkanie lub zadanie. Zegar dalej pokazuje godzinę, a pod nią – ile zostało. Bez liczenia w pamięci.",
    "finish.menuLabel": "Menu FloaTime w trakcie sesji",
    "finish.menuCap": "W menu na pasku menu",
    "finish.menuInfo": "Koniec o 14:30 · zostało 12 min",
    "finish.menuEnd": "Zakończ sesję",
    "finish.img1": "/floatime/assets/finish-1-pl.jpg",
    "finish.img2": "/floatime/assets/finish-2-pl.jpg",
    "finish.img3": "/floatime/assets/finish-3-pl.jpg",
    "finish.alt1": "Zegar Glass pokazuje 14:18, a pod spodem „zostało 12 min”.",
    "finish.alt2": "Zegar Glass pokazuje 14:26 i bursztynowe „zostało 4 min”.",
    "finish.alt3": "Zegar Glass pokazuje 14:32 i czerwone „+02:15 po czasie”.",
    "finish.t1": "Koniec o 14:30 – zostało 12 minut.",
    "finish.t2": "Ostatnie pięć minut zmienia kolor.",
    "finish.t3": "Nadgodziny, ze znakiem „+” i słowami „po czasie” – nie tylko kolorem – aż zakończysz sesję.",

    "feat.kicker": "Także w wersji 1.0",
    "feat.h2": "Mały, a kompletny.",
    "feat.1t": "Alarm o godzinie", "feat.1": "Zanim zatwierdzisz, mówi, czy zadzwoni dziś, czy jutro.",
    "feat.2t": "Minutnik", "feat.2": "Za 5, 15 lub 30 minut albo po dowolnym czasie.",
    "feat.3t": "Sygnał dokładnie raz", "feat.3": "Baner, dźwięk lub oba. Termin, który minął, gdy Mac spał, jest oznaczony jako przegapiony.",
    "feat.4t": "Krycie dla każdej tarczy", "feat.4": "Osobno cyfry i tło dla każdej tarczy, do tego jasne lub ciemne cyfry.",
    "feat.5t": "Pamięta monitory", "feat.5": "Pamięta monitor i narożnik, i wraca, gdy odłączony monitor zostanie podłączony.",
    "feat.6t": "Każde biurko", "feat.6": "Na każdym biurku (Space) i – jeśli chcesz – nad aplikacjami na pełnym ekranie. Format 12 lub 24 h, opcjonalne sekundy.",

    "dl.h2": "Pobierz FloaTime",
    "dl.free": "Bezpłatnie. Bez konta, subskrypcji i klucza licencyjnego.",
    "dl.version": "Wersja", "dl.build": "kompilacja", "dl.date": "Wydano", "dl.req": "Wymaga", "dl.cpu": "Procesor",
    "dl.file": "Plik", "dl.sec": "Bezpieczeństwo", "dl.secv": "Podpisany certyfikatem Developer ID i notaryzowany przez Apple",
    "dl.install": "Instalacja",
    "dl.i1a": "Otwórz", "dl.i1b": "z folderu Pobrane.",
    "dl.i2": "Przeciągnij FloaTime do folderu Aplikacje w oknie, które się otworzy.",
    "dl.i3": "Otwórz FloaTime z folderu Aplikacje. Zegar pojawi się w prawym górnym rogu, a jego ikona w pasku menu – FloaTime nie ma ikony w Docku.",
    "dl.login": "Aby uruchamiać go razem z Makiem, włącz Otwieraj przy logowaniu w ustawieniach FloaTime. Aby go usunąć, zakończ FloaTime z menu na pasku menu i przenieś go z Aplikacji do Kosza.",
    "notes.h": "Nowości w wersji 1.0",
    "notes.p": "Pierwsze wydanie.",
    "notes.1": "Pływający zegar nad oknami, na każdym biurku i nad aplikacjami na pełnym ekranie; aplikacja w pasku menu, bez ikony w Docku.",
    "notes.2": "Cztery tarcze – Minimal, Glass, Analogowy i Segmentowy – z kryciem, kolorem cyfr i rozmiarem dla każdej.",
    "notes.3": "Przeciąganie, skalowanie i przyciąganie bez odbierania fokusu; blokada z przepuszczaniem kliknięć; Edytuj zegar i ⌃⌥⌘F, by go przywrócić.",
    "notes.4": "Alarm, minutnik i Zakończ o… z pozostałym czasem i nadgodzinami; sygnał dokładnie raz, także po uśpieniu i ponownym uruchomieniu.",
    "notes.5": "Pamięta styl, rozmiar, pozycję i monitor. Polski i angielski.",
    "priv.h": "Prywatność",
    "priv.p": "FloaTime działa offline. Nie ma konta, nie łączy się z siecią i nie zbiera żadnych danych; ustawienia zostają w preferencjach macOS na Twoim Macu.",
    "help.h": "Pomoc",
    "help.p": "Pytanie, pomysł albo błąd? Napisz na",
    "help.p2": " – każdą wiadomość czyta osoba, która tworzy FloaTime."
  }
};

/* ---------- Demo: places the pointer path on the real text layout, pause/play ---------- */
(function () {
  "use strict";
  var wrap = document.getElementById("demo");
  if (!wrap) return;
  var screen = wrap.querySelector(".demo-screen");
  var target = document.getElementById("demo-target");
  var menu = document.getElementById("demo-menu");
  var lock = document.getElementById("demo-lock");
  var toggle = document.getElementById("demo-toggle");

  // The animation reads these custom properties (percentages of the screen), so the clock always lands on the
  // highlighted phrase, whatever the language and width.
  function pct(v, of) { return (v / of * 100).toFixed(2) + "%"; }
  function offset(node) {
    var x = 0, y = 0;
    while (node && node !== screen) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
    return { x: x, y: y };
  }
  function layout() {
    var W = screen.clientWidth, H = screen.clientHeight;
    if (!W || !H) return;
    var o = offset(target), w = target.offsetWidth, h = target.offsetHeight;
    var s = screen.style;
    s.setProperty("--sx", pct(o.x, W));
    s.setProperty("--ex", pct(o.x + w, W));
    s.setProperty("--tx", pct(o.x + w * 0.62, W));
    s.setProperty("--ty", pct(o.y + h / 2, H));
    // Menu opens down and to the right of the pointer, or upwards if there is no room.
    var below = (o.y + h / 2) / H + menu.offsetHeight / H + 0.04 < 0.98;
    screen.classList.toggle("menu-up", !below);
    var m = offset(lock);
    s.setProperty("--lx", pct(m.x + lock.offsetWidth * 0.35, W));
    s.setProperty("--ly", pct(m.y + lock.offsetHeight / 2, H));
  }
  if (window.ResizeObserver) new ResizeObserver(layout).observe(screen);
  window.addEventListener("load", layout);
  document.addEventListener("incision:lang", function () { requestAnimationFrame(layout); });
  layout();

  // Pause / play (WCAG 2.2.2), and no work while the demo is off screen.
  function label() {
    var paused = wrap.classList.contains("paused");
    toggle.setAttribute("aria-pressed", String(paused));
    var span = toggle.querySelector("span");
    span.setAttribute("data-i18n", paused ? "demo.play" : "demo.pause");
    var dict = window.INCISION_PAGE_I18N[document.documentElement.lang] || window.INCISION_PAGE_I18N.en;
    span.textContent = dict[paused ? "demo.play" : "demo.pause"];
  }
  toggle.addEventListener("click", function () { wrap.classList.toggle("paused"); label(); });
  document.addEventListener("incision:lang", label);
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { wrap.classList.toggle("offscreen", !e.isIntersecting); });
    }).observe(wrap);
  }
})();
