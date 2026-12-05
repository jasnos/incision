/* FloaTime page – its copy in English and Polish (read by /assets/site.js) and the demo animation.
   Version, requirements and download address come from /assets/releases.js (tools/release/publish.py);
   labels quoted from the app (menus, countdown lines) are the app's own wording. */
window.INCISION_PAGE_I18N = {
  en: {
    "title": "FloaTime – a free floating clock for Mac, by Incision",
    "ft.crumb": "Apps",
    "ft.iconAlt": "FloaTime app icon",
    "ft.by": "by Incision",
    "ft.lede": "A free floating clock for Mac",
    "ft.sub": "A small clock that stays above your windows, lets your clicks pass straight through it, rings an alarm at the time you choose and shows how much time is left until you finish.",
    "ft.download": "Download for Mac",
    "ft.free": "Free · disk image",
    "ft.notesLink": "Release notes",
    "rel.version": "Version", "rel.macos": "macOS", "rel.orLater": "or later",

    "demo.alt": "Animation: the FloaTime clock is dragged over a document, switched in its menu from the Glass face to Analog and then to Segment, made larger by its corner, and locked from its menu; text under the clock is then selected, and from the menu bar the clock's background is faded out and its glyphs switched to dark, leaving bare dark digits over the text.",
    "demo.app": "Editor", "demo.m1": "File", "demo.m2": "Edit", "demo.m3": "Format",
    "demo.file": "Launch plan.txt",
    "demo.h": "Launch plan – Friday",
    "demo.p1": "Final check of the release build, the download page and the notes for the team. Everything else waits until Monday.",
    "demo.p2a": "Agenda for the call:",
    "demo.target": "ship the release notes by 9:30",
    "demo.p2b": ", then answer the open questions from support and agree on the next steps.",
    "demo.p3": "Owner of each item writes one line in this file before the end of the day.",
    "demo.p4": "Links, files and contacts are in the shared folder.",
    "menu.appearance": "Appearance", "menu.opacity": "Opacity", "menu.timer": "Alarm & Timer", "menu.finish": "Finish at…",
    "menu.lock": "Lock Position (Click-Through)", "menu.hide": "Hide Clock", "menu.settings": "Settings…",
    "menu.analog": "Analog", "menu.segment": "Segment", "menu.seconds": "Show Seconds", "menu.hand": "Second Hand",
    "menu.light": "Light Glyphs", "menu.dark": "Dark Glyphs", "menu.larger": "Larger", "menu.smaller": "Smaller",
    "menu.defaultSize": "Default Size",
    "menu.edit": "Edit Clock", "menu.restore": "Restore Position", "menu.about": "About FloaTime", "menu.quit": "Quit FloaTime",
    "menu.digits": "Digits", "menu.background": "Background",
    "menu.d100": "Digits 100 %", "menu.d75": "Digits 75 %", "menu.d50": "Digits 50 %", "menu.d25": "Digits 25 %",
    "menu.resetSegment": "Reset Segment to Defaults",
    "demo.kicker": "See it work",
    "demo.h2": "Make it yours. Then work right through it.",
    "demo.s1t": "Drag it over your work",
    "demo.s1": "It snaps to edges and corners and never takes focus from the app you're typing in.",
    "demo.s2t": "Pick a face",
    "demo.s2": "Minimal, Glass, Analog or Segment, under Appearance in the clock's menu.",
    "demo.s3t": "Resize it from any corner",
    "demo.s3": "Drag one of the four handles; the opposite corner stays put. Each face remembers its own size.",
    "demo.s4t": "Lock its position",
    "demo.s4": "Lock Position (Click-Through) in the clock's menu. Edit Clock in the menu bar, or ⌃⌥⌘F, brings it back.",
    "demo.s5t": "Select text right under it",
    "demo.s5": "Clicks, text selection and drag and drop go to the window underneath.",
    "demo.s6t": "Fade out the background",
    "demo.s6": "Opacity › Background, also from the menu bar while it is locked. On a light page, Dark Glyphs keep the bare digits crisp.",
    "demo.pause": "Pause animation", "demo.play": "Play animation",
    "demo.note": "The clock faces are drawn by FloaTime 1.1's own rendering code; the window, menus and pointer are illustrations.",

    "alarm.kicker": "Alarm at a time",
    "alarm.h2": "An alarm at the time you choose.",
    "alarm.p": "Choose Alarm at a time from the clock's menu or the menu bar. Large hours and minutes, each with its own arrows – or just type them. Before you start it, FloaTime tells you whether it rings today or tomorrow, and how long until then.",
    "alarm.1": "The clock shows it under the time – “Alarm 10:00” – so you can see at a glance that it is set.",
    "alarm.2": "At 10:00: a banner that stays until you dismiss it, a sound, or both. Exactly once – also when the clock is hidden or locked.",
    "alarm.3": "If the Mac slept through it, a banner tells you when it wakes.",
    "alarm.clock": "/floatime/assets/alarm-clock-en.jpg",
    "alarm.clockAlt": "Segment clock showing 09:18 with “Alarm 10:00” underneath.",
    "alarm.editor": "/floatime/assets/alarm-editor-en.png",
    "alarm.editorAlt": "FloaTime's alarm editor: 10:00 in large digits, with arrows above and below the hours and the minutes, and “Rings today at 10:00 – in 42 min.”",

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

    "feat.kicker": "Also in FloaTime",
    "feat.h2": "Small, and complete.",
    "feat.1t": "Resize from any corner", "feat.1": "Four handles appear when you point at the clock; the opposite corner stays put.",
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
    "notes.h": "What's new in 1.1",
    "notes.1": "Resize from any corner: a handle appears in each corner while the pointer is over the clock, and the opposite corner stays put.",
    "notes.2": "A new time editor for Alarm at a time, Finish at… and the custom timer: large hours and minutes in the middle, each with its own arrows (hold to repeat), AM/PM in 12-hour mode, and keyboard control – arrows to change and switch, digits to type.",
    "notes.3": "Segment: the digits are centred exactly in the clock.",
    "notes.prev": "1.0 (4 December 2026): first release.",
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
    "ft.sub": "Mały zegar, który zostaje nad oknami, przepuszcza kliknięcia do aplikacji pod nim, dzwoni o wybranej godzinie i pokazuje, ile czasu zostało do końca.",
    "ft.download": "Pobierz na Maca",
    "ft.free": "Bezpłatnie · obraz dysku",
    "ft.notesLink": "Informacje o wydaniu",
    "rel.version": "Wersja", "rel.macos": "macOS", "rel.orLater": "lub nowszy",

    "demo.alt": "Animacja: zegar FloaTime zostaje przeciągnięty nad dokument, w jego menu tarcza Glass zmienia się na Analogowy, a potem na Segmentowy, zegar zostaje powiększony za narożnik i zablokowany z menu, tekst pod nim zostaje zaznaczony, a na koniec z menu na pasku menu tło zegara znika, a cyfry zmieniają się na ciemne – nad tekstem zostają same ciemne cyfry.",
    "demo.app": "Edytor", "demo.m1": "Plik", "demo.m2": "Edycja", "demo.m3": "Format",
    "demo.file": "Plan premiery.txt",
    "demo.h": "Plan premiery – piątek",
    "demo.p1": "Ostatnie sprawdzenie wersji, strony pobierania i notatek dla zespołu. Cała reszta czeka do poniedziałku.",
    "demo.p2a": "Plan rozmowy:",
    "demo.target": "opublikować informacje o wydaniu do 9:30",
    "demo.p2b": ", potem odpowiedzieć na otwarte pytania z pomocy technicznej i ustalić kolejne kroki.",
    "demo.p3": "Osoba odpowiedzialna za każdy punkt dopisuje tu jedną linijkę do końca dnia.",
    "demo.p4": "Linki, pliki i kontakty są we wspólnym folderze.",
    "menu.appearance": "Wygląd", "menu.opacity": "Przezroczystość", "menu.timer": "Alarm i minutnik", "menu.finish": "Zakończ o…",
    "menu.lock": "Zablokuj pozycję (przepuszczaj kliknięcia)", "menu.hide": "Ukryj zegar", "menu.settings": "Ustawienia…",
    "menu.analog": "Analogowy", "menu.segment": "Segmentowy", "menu.seconds": "Pokaż sekundy", "menu.hand": "Sekundnik",
    "menu.light": "Jasne cyfry", "menu.dark": "Ciemne cyfry", "menu.larger": "Większy", "menu.smaller": "Mniejszy",
    "menu.defaultSize": "Domyślny rozmiar",
    "menu.edit": "Edytuj zegar", "menu.restore": "Przywróć pozycję", "menu.about": "O FloaTime", "menu.quit": "Zakończ FloaTime",
    "menu.digits": "Cyfry", "menu.background": "Tło",
    "menu.d100": "Cyfry 100 %", "menu.d75": "Cyfry 75 %", "menu.d50": "Cyfry 50 %", "menu.d25": "Cyfry 25 %",
    "menu.resetSegment": "Przywróć domyślne dla stylu Segmentowy",
    "demo.kicker": "Zobacz, jak działa",
    "demo.h2": "Ustaw go po swojemu. Pracuj dalej – przez niego.",
    "demo.s1t": "Przeciągnij go nad swoją pracę",
    "demo.s1": "Przyciąga się do krawędzi i narożników i nie odbiera fokusu aplikacji, w której piszesz.",
    "demo.s2t": "Wybierz tarczę",
    "demo.s2": "Minimal, Glass, Analogowy lub Segmentowy – w podmenu Wygląd w menu zegara.",
    "demo.s3t": "Zmień rozmiar za dowolny narożnik",
    "demo.s3": "Przeciągnij jeden z czterech uchwytów – przeciwległy narożnik zostaje w miejscu. Każda tarcza pamięta swój rozmiar.",
    "demo.s4t": "Zablokuj jego pozycję",
    "demo.s4": "Zablokuj pozycję (przepuszczaj kliknięcia) w menu zegara. Edytuj zegar w pasku menu lub ⌃⌥⌘F przywraca go do edycji.",
    "demo.s5t": "Zaznacz tekst tuż pod nim",
    "demo.s5": "Kliknięcia, zaznaczanie tekstu i przeciąganie plików trafiają do okna pod zegarem.",
    "demo.s6t": "Wycisz tło",
    "demo.s6": "Przezroczystość › Tło, także z paska menu, gdy zegar jest zablokowany. Na jasnej stronie Ciemne cyfry zostają wyraźne.",
    "demo.pause": "Wstrzymaj animację", "demo.play": "Odtwórz animację",
    "demo.note": "Tarcze zegara rysuje kod renderujący FloaTime 1.1; okno, menu i kursor są ilustracją.",

    "alarm.kicker": "Alarm o godzinie",
    "alarm.h2": "Alarm o godzinie, którą wybierzesz.",
    "alarm.p": "Wybierz Alarm o godzinie z menu zegara lub z paska menu. Duże godziny i minuty, każde z własnymi strzałkami – albo po prostu je wpisz. Zanim go uruchomisz, FloaTime powie, czy zadzwoni dziś, czy jutro, i za ile.",
    "alarm.1": "Zegar pokazuje go pod godziną – „Alarm 10:00” – więc od razu widać, że jest ustawiony.",
    "alarm.2": "O 10:00: baner, który zostaje, aż go zamkniesz, dźwięk albo oba. Dokładnie raz – także gdy zegar jest ukryty lub zablokowany.",
    "alarm.3": "Jeśli Mac przespał tę chwilę, po wybudzeniu powie Ci o tym baner.",
    "alarm.clock": "/floatime/assets/alarm-clock-pl.jpg",
    "alarm.clockAlt": "Zegar segmentowy pokazuje 09:18, a pod spodem „Alarm 10:00”.",
    "alarm.editor": "/floatime/assets/alarm-editor-pl.png",
    "alarm.editorAlt": "Edytor alarmu FloaTime: 10:00 dużymi cyframi, ze strzałkami nad i pod godzinami i minutami, oraz „Zadzwoni dziś o 10:00 – za 42 min.”",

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

    "feat.kicker": "Także w FloaTime",
    "feat.h2": "Mały, a kompletny.",
    "feat.1t": "Rozmiar za dowolny narożnik", "feat.1": "Po najechaniu na zegar w każdym rogu pojawia się uchwyt; przeciwległy narożnik zostaje w miejscu.",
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
    "notes.h": "Nowości w wersji 1.1",
    "notes.1": "Zmiana rozmiaru za dowolny narożnik: gdy kursor jest nad zegarem, w każdym rogu pojawia się uchwyt, a przeciwległy narożnik zostaje w miejscu.",
    "notes.2": "Nowy edytor czasu dla Alarmu o godzinie, Zakończ o… i własnego minutnika: duże godziny i minuty pośrodku, każde z własnymi strzałkami (przytrzymanie powtarza), AM/PM w trybie 12-godzinnym i obsługa klawiaturą – strzałkami zmieniasz i przełączasz, cyfry wpisujesz.",
    "notes.3": "Segmentowy: cyfry są dokładnie wyśrodkowane w zegarze.",
    "notes.prev": "1.0 (4 grudnia 2026): pierwsze wydanie.",
    "priv.h": "Prywatność",
    "priv.p": "FloaTime działa offline. Nie ma konta, nie łączy się z siecią i nie zbiera żadnych danych; ustawienia zostają w preferencjach macOS na Twoim Macu.",
    "help.h": "Pomoc",
    "help.p": "Pytanie, pomysł albo błąd? Napisz na",
    "help.p2": " – każdą wiadomość czyta osoba, która tworzy FloaTime."
  }
};

/* ---------- Demo: a 33-second timeline drawn frame by frame on the real layout ----------
   The pointer drags the clock over the document, switches it to Analog and then Segment in its menu
   (Appearance), makes it larger by a corner handle, locks it, selects the text under it and finally fades the
   clock's background out with Opacity › Background in the menu bar menu (the clock is locked by then) and switches
   it to Dark Glyphs, which keep the bare digits readable over the white page.
   Every position is measured from the page (text, menus) on each resize and language change, so the clock
   lands on the highlighted phrase and the pointer on the menu items, whatever the width and language. */
(function () {
  "use strict";
  var wrap = document.getElementById("demo");
  if (!wrap) return;
  var screen = wrap.querySelector(".demo-screen");
  var clock = document.getElementById("demo-clock");
  var pointer = screen.querySelector(".demo-cursor");
  var menu = document.getElementById("demo-menu");
  var sub = document.getElementById("demo-sub");
  var target = document.getElementById("demo-target");
  var status = document.getElementById("demo-status");
  var mbmenu = document.getElementById("demo-mbmenu");
  var opac = document.getElementById("demo-opacity");
  var steps = wrap.querySelectorAll(".demo-steps li");
  var toggle = document.getElementById("demo-toggle");
  var still = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  if (!clock || !sub || !mbmenu || !opac || !status) return;   // an older cached page keeps its still picture
  var segImg = clock.querySelector(".face-segment");
  var bgTrack = opac.querySelector("#demo-bg .ds-track"), bgVal = opac.querySelector("#demo-bg small");

  // Each face at FloaTime's size 1, in points: width, height, corner radius (DialRenderer.layout, as printed by
  // tools/floatime/render.sh – the images, all at 09:18, are Glass at size 1.6, Analog at 1.2 and Segment at 1.6).
  var FACES = { glass: [102.5, 43.75, 21.875], analog: [105.83, 105.83, 47.92], segment: [120, 52.5, 12] };
  var SIZE = { glass: 1.35, analog: 1.05 };   // the size setting of each face (Segment's is fitted in layout)
  var T = 33.6;                               // loop length, s
  var STILL_AT = 21;                          // the frame shown without motion: locked over the selected text
  var STEPS = [0, 5, 11.3, 14.8, 17.2, 21.1]; // when each step in the list starts
  var PRESS = [[1.9, 4.6], [5.1, 5.3], [7.1, 7.3], [9, 9.2], [10.9, 11.1], [12.5, 14.6], [15.5, 15.7], [16.8, 17], [18.4, 20.6],
               [22.1, 22.3], [24.8, 27], [29.4, 29.6]];
  // Context menus: open, close, submenu open (0 = none), the face that is current while it is open.
  var MENUS = [[5.3, 7.3, 6.3, "glass"], [9.2, 11.1, 10.1, "analog"], [15.7, 17, 0, "segment"]];
  var FACE_AT = [[7.3, "analog"], [11.1, "segment"]];   // the clicks in the Appearance submenu
  var RESIZE = [12.7, 14.4], LOCK_AT = 17, SELECT = [18.6, 20.4];
  // The menu bar menu (open, close) with its Opacity and Appearance submenus (open, close); the Background slider
  // is dragged from 92 % (Segment's default) to 0 between BG[0] and BG[1]; Dark Glyphs is chosen at DARK_AT.
  var MB = [22.3, 29.6], OP = [23.5, 28.2], AP = [28.4, 29.6], BG = [25, 26.8], BG_DEFAULT = 0.92, DARK_AT = 29.6;
  // ResizeMath.handleSize: 16 pt, smaller on a small clock.
  function handlePt(wPt, hPt) { return Math.min(16, Math.max(7, Math.min(wPt, hPt) * 0.3)); }

  var G = null;   // geometry for the current width and language

  function ease(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function add(a, b) { return { x: a.x + b.x, y: a.y + b.y }; }
  function within(t, iv) { return t >= iv[0] && t < iv[1]; }
  function rel(node) {
    var x = 0, y = 0;
    while (node && node !== screen) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
    return { x: x, y: y };
  }
  function relTo(node, box) {   // offset of a node inside a menu
    var x = 0, y = 0;
    while (node && node !== box) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
    return { x: x, y: y };
  }
  function items(box) {
    return Array.prototype.map.call(box.querySelectorAll("span"), function (el) {
      return { el: el, x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
    });
  }
  // The submenu as it looks with a face current: its checkmarks, and Second Hand only for Analog.
  function subState(face) {
    var tone = face === "analog" ? "dark" : "light";   // StyleAppearance.defaults
    sub.classList.toggle("is-analog", face === "analog");
    Array.prototype.forEach.call(sub.querySelectorAll("span"), function (el) {
      var f = el.getAttribute("data-face"), t = el.getAttribute("data-tone");
      el.classList.toggle("is-checked", (f && f === face) || (t && t === tone) || false);
    });
  }

  function layout() {
    var W = screen.clientWidth, H = screen.clientHeight;
    if (!W || !H) return;
    var k = Math.min(220, Math.max(84, 0.17 * W)) / 164;   // px per point
    function face(name, s) { var f = FACES[name]; return { w: f[0] * s * k, h: f[1] * s * k, r: f[2] * s * k }; }
    var bar = 0.032 * W, edge = 4;                          // menu bar height (3.2cqw); menus keep off the edges

    // The phrase. Segment ends up centred on it, narrower than it so the selection shows on both sides.
    var o = rel(target), tw = target.offsetWidth, th = target.offsetHeight;
    var mid = { x: o.x + tw / 2, y: o.y + th / 2 };
    var s2 = Math.min(1.3, 0.75 * tw / (FACES.segment[0] * k)), s1 = s2 / 1.5;
    var seg1 = face("segment", s1), seg2 = face("segment", s2);
    var corner = { x: mid.x - seg2.w / 2, y: mid.y - seg2.h / 2 };       // top left stays put while resizing
    var c1 = { x: corner.x + seg1.w / 2, y: corner.y + seg1.h / 2 };      // a face change keeps the centre
    var glass = face("glass", SIZE.glass), analog = face("analog", SIZE.analog);
    var c0 = { x: W - 20 * k - glass.w / 2, y: bar + 20 * k + glass.h / 2 }; // first launch: top right, 20 pt in

    // Menus: measured as they are, then placed as macOS places them.
    var mItems = items(menu), mW = menu.offsetWidth, mH = menu.offsetHeight;
    var sItems = {}, sSize = {};
    ["glass", "analog", "segment"].forEach(function (f) {
      subState(f);
      sItems[f] = items(sub);
      sSize[f] = { w: sub.offsetWidth, h: sub.offsetHeight };
    });
    function openMenu(at) {      // top left at the pointer; to the left or upwards where it does not fit
      var x = at.x + 1, y = at.y + 1;
      if (x + mW > W - edge) x = Math.max(edge, at.x - mW);
      if (y + mH > H - edge) y = Math.max(bar + 2, at.y - mH);
      return { x: x, y: y };
    }
    function openSub(m, parent, f) {   // beside the menu, first item level with its parent item
      var s = sSize[f], first = sItems[f][0];
      var x = m.x + mW - 3, y = m.y + parent.y - first.y;
      if (x + s.w > W - edge) x = m.x - s.w + 3;
      if (y + s.h > H - edge) y = H - edge - s.h;
      return { x: Math.max(edge, x), y: Math.max(bar + 2, y) };
    }
    function on(box, it, fx) { return { x: box.x + it.x + it.w * fx, y: box.y + it.y + it.h / 2 }; }
    function byKey(list, key) {
      return list.filter(function (it) {
        return it.el.getAttribute("data-i18n") === key || it.el.getAttribute("data-face") === key || it.el.getAttribute("data-key") === key;
      })[0];
    }
    var appearance = byKey(mItems, "menu.appearance"), lock = byKey(mItems, "menu.lock");

    // The pointer's path: [time, x, y]; it eases from one point to the next.
    var P = [], menus = [];
    function go(t, p) { P.push([t, p.x, p.y]); }
    var grab = { x: glass.w * 0.18, y: glass.h * 0.12 };   // where the pointer holds the clock, from its centre
    var g0 = add(c0, grab), g1 = add(c1, grab);
    go(0, { x: 0.62 * W, y: 0.97 * H }); go(0.5, { x: 0.62 * W, y: 0.97 * H });
    go(1.9, g0); go(2.2, g0); go(4.5, g1);                                  // 1. drag it over the document

    function pickFace(i, from, name) {                                   // 2. Appearance › a face
      var t = MENUS[i], list = sItems[t[3]];
      var m = openMenu(from), s = openSub(m, appearance, t[3]);
      menus[i] = { m: m, s: s };
      var a = on(m, appearance, 0.4), b = on(s, byKey(list, name), 0.4);
      go(t[0] + 0.2, from); go(t[2] - 0.2, a);                                       // onto Appearance
      go(t[2] + 0.1, a); go(t[2] + 0.5, { x: b.x, y: s.y + list[0].y + list[0].h / 2 }); // across into the submenu
      go(t[1] - 0.25, b);                                                             // down to the face
      return b;
    }
    var p = pickFace(0, g1, "analog");
    var onAnalog = { x: c1.x + analog.w * 0.2, y: c1.y + analog.h * 0.22 };
    go(8.3, p); go(8.9, onAnalog);
    p = pickFace(1, onAnalog, "segment");

    // The bottom-right handle's centre (1 pt in) before and after; the top-left corner stays put.
    var hs1 = handlePt(seg1.w / k, seg1.h / k), hs2 = handlePt(seg2.w / k, seg2.h / k);
    var h1 = { x: corner.x + seg1.w - (1 + hs1 / 2) * k, y: corner.y + seg1.h - (1 + hs1 / 2) * k };
    var h2 = { x: corner.x + seg2.w - (1 + hs2 / 2) * k, y: corner.y + seg2.h - (1 + hs2 / 2) * k };
    go(11.4, p); go(12.4, h1); go(RESIZE[0], h1); go(RESIZE[1], h2);         // 3. resize by the corner

    var onSeg = { x: mid.x + seg2.w * 0.2, y: mid.y + seg2.h * 0.12 };        // 4. lock from the menu
    var m3 = openMenu(onSeg);
    menus[2] = { m: m3, s: null };
    var l = on(m3, lock, 0.35);
    go(14.9, h2); go(15.4, onSeg); go(15.9, onSeg); go(16.65, l);

    var from = { x: o.x, y: mid.y }, to = { x: o.x + tw, y: mid.y };          // 5. select the phrase
    go(17.3, l); go(18.3, from); go(SELECT[0], from); go(SELECT[1], to);

    // 6. The menu bar menu (under the status item, kept on screen) › Opacity › Background slider down to 0.
    var st = rel(status), stP = { x: st.x + status.offsetWidth / 2, y: st.y + status.offsetHeight / 2 };
    var bItems = items(mbmenu), bW = mbmenu.offsetWidth, bH = mbmenu.offsetHeight;
    var b = { x: Math.max(edge, Math.min(st.x, W - edge - bW)), y: bar + 1 };
    var opItem = byKey(bItems, "menu.opacity");
    var oW = opac.offsetWidth, oH = opac.offsetHeight, oItems = items(opac);
    var ox = b.x + bW - 3;
    if (ox + oW > W - edge) ox = b.x - oW + 3;
    var o2 = { x: Math.max(edge, ox), y: Math.min(H - edge - oH, b.y + opItem.y - opac.firstElementChild.offsetTop) };
    var tr = relTo(bgTrack, opac);
    var track = { x: o2.x + tr.x, y: o2.y + tr.y + bgTrack.offsetHeight / 2, w: bgTrack.offsetWidth };
    var k92 = { x: track.x + BG_DEFAULT * track.w, y: track.y }, k0 = { x: track.x, y: track.y };
    var onOp = on(b, opItem, 0.45), rest = { x: 0.84 * W, y: 0.8 * H };
    go(21.1, to); go(22, stP); go(22.6, stP); go(OP[0] - 0.2, onOp); go(OP[0] + 0.2, onOp);
    go(24.1, { x: o2.x + oW * 0.75, y: Math.min(onOp.y, o2.y + oH - 4) }); go(24.6, k92);   // across into the submenu
    go(BG[0], k92); go(BG[1], k0); go(27.2, k0);                                         // drag the knob to 0 %
    // Appearance › Dark Glyphs, in the submenu that opens beside the menu bar menu.
    var appItem = byKey(bItems, "menu.appearance"), aList = sItems.segment, aW = sSize.segment.w, aH = sSize.segment.h;
    var ax = b.x + bW - 3;
    if (ax + aW > W - edge) ax = b.x - aW + 3;
    var aS = { x: Math.max(edge, ax), y: Math.max(bar + 2, Math.min(H - edge - aH, b.y + appItem.y - aList[0].y)) };
    var onApp = on(b, appItem, 0.45), dark = on(aS, byKey(aList, "menu.dark"), 0.4);
    go(OP[1] - 0.1, onApp); go(AP[0] + 0.1, onApp);
    go(28.9, { x: aS.x + aW * 0.75, y: Math.min(onApp.y, aS.y + aH - 4) }); go(29.3, dark); go(DARK_AT, dark);
    go(30.6, rest); go(T, rest);                                                         // the menu closes; move away

    G = { k: k, P: P, menus: menus, mItems: mItems, sItems: sItems, appearance: appearance, c0: c0, c1: c1,
          corner: corner, grab: grab, glass: glass, analog: analog, s1: s1, s2: s2, h1: h1, h2: h2, from: from, to: to,
          b: b, bItems: bItems, opItem: opItem, o: o2, oItems: oItems, track: track, appItem: appItem, aS: aS,
          tip: parseFloat(getComputedStyle(pointer).width) * 1.5 / 16 };   // the arrow's tip (1.5 in its 16-unit box)
    draw(still.matches ? STILL_AT : t);
  }

  function pointAt(t) {
    var P = G.P, i = 0;
    while (i < P.length - 2 && t >= P[i + 1][0]) i++;
    var a = P[i], b = P[i + 1];
    var e = ease(clamp01((t - a[0]) / (b[0] - a[0] || 1)));
    return { x: a[1] + (b[1] - a[1]) * e, y: a[2] + (b[2] - a[2]) * e };
  }

  var hotMenu = null, hotSub = null, hotBar = null, hotOp = null, hotApp = null;
  function under(list, box, p) {
    var found = null;
    list.forEach(function (it) {
      var x = box.x + it.x, y = box.y + it.y;
      if (p.x >= x && p.x < x + it.w && p.y >= y && p.y < y + it.h) found = it.el;
    });
    return found;
  }
  function light(current, found) {
    if (found !== current) {
      if (current) current.classList.remove("is-hot");
      if (found) found.classList.add("is-hot");
    }
    return found;
  }
  function place(el, x, y) { el.style.left = x.toFixed(1) + "px"; el.style.top = y.toFixed(1) + "px"; }

  function draw(t) {
    if (!G) return;
    var p = pointAt(t);
    var fade = t < 0.4 ? t / 0.4 : t > T - 0.7 ? (T - t) / 0.7 : 1;

    // The clock: face, size and place.
    var name = "glass";
    FACE_AT.forEach(function (f) { if (t >= f[0]) name = f[1]; });
    var c, size;
    if (name === "glass") {
      size = G.glass;
      c = t < PRESS[0][0] ? G.c0 : t < PRESS[0][1] ? { x: p.x - G.grab.x, y: p.y - G.grab.y } : G.c1;
    } else if (name === "analog") {
      size = G.analog; c = G.c1;
    } else {
      // While resizing, the size follows the pointer (as ClockController.trackResize: the larger ratio).
      var f = t < RESIZE[0] ? 0 : t >= RESIZE[1] ? 1 : clamp01((p.x - G.h1.x) / (G.h2.x - G.h1.x));
      var s = G.s1 + (G.s2 - G.s1) * f;
      size = { w: FACES.segment[0] * s * G.k, h: FACES.segment[1] * s * G.k, r: FACES.segment[2] * s * G.k };
      c = { x: G.corner.x + size.w / 2, y: G.corner.y + size.h / 2 };
    }
    var x = c.x - size.w / 2, y = c.y - size.h / 2;
    if (clock.getAttribute("data-face") !== name) clock.setAttribute("data-face", name);
    place(clock, x, y);
    clock.style.width = size.w.toFixed(1) + "px";
    clock.style.height = size.h.toFixed(1) + "px";
    clock.style.setProperty("--pt", G.k.toFixed(3) + "px");
    clock.style.setProperty("--r", size.r.toFixed(1) + "px");
    clock.style.setProperty("--hs", handlePt(size.w / G.k, size.h / G.k).toFixed(2));

    // Segment's background opacity: the default until the slider is dragged, then wherever its knob is.
    var bg = t < BG[0] ? BG_DEFAULT : t >= BG[1] ? 0 : Math.min(BG_DEFAULT, clamp01((p.x - G.track.x) / G.track.w));
    segImg.style.opacity = (bg / BG_DEFAULT).toFixed(3);
    clock.classList.toggle("is-fading", bg < BG_DEFAULT - 0.005);
    clock.classList.toggle("is-dark", t >= DARK_AT);
    bgTrack.style.setProperty("--v", bg.toFixed(3));
    var pct = Math.round(bg * 100) + " %";
    if (bgVal.textContent !== pct) bgVal.textContent = pct;
    clock.style.opacity = fade;

    // Menus: open at once, fade out on close, the item under the pointer lit.
    var open = null, a = 0, subOpen = false;
    MENUS.forEach(function (m, i) {
      if (t >= m[0] && t < m[1] + 0.18) { open = i; a = t < m[1] ? 1 : 1 - (t - m[1]) / 0.18; subOpen = m[2] && t >= m[2]; }
    });
    var M = open === null ? null : G.menus[open];
    menu.style.opacity = M ? a : 0;
    sub.style.opacity = M && subOpen ? a : 0;
    if (M) {
      place(menu, M.m.x, M.m.y);
      if (subOpen) { subState(MENUS[open][3]); place(sub, M.s.x, M.s.y); }
    }
    if (!M || t < MENUS[open][1]) {   // while a menu fades out, the chosen item stays lit
      // The parent item stays lit while its submenu is open.
      hotMenu = light(hotMenu, !M ? null : subOpen ? G.appearance.el : under(G.mItems, M.m, p));
      hotSub = light(hotSub, subOpen ? under(G.sItems[MENUS[open][3]], M.s, p) : null);
    }

    // The menu bar menu and its submenus, the status item highlighted while it is open. (The Appearance
    // submenu is the same element as the clock menu's, which is closed by then.)
    var bOpen = t >= MB[0] && t < MB[1] + 0.18, bA = t < MB[1] ? 1 : 1 - (t - MB[1]) / 0.18;
    var oOpen = bOpen && within(t, OP), aOpen = bOpen && t >= AP[0];
    mbmenu.style.opacity = bOpen ? bA : 0;
    opac.style.opacity = oOpen ? bA : 0;
    status.classList.toggle("is-open", bOpen && t < MB[1]);
    if (bOpen) { place(mbmenu, G.b.x, G.b.y); if (oOpen) place(opac, G.o.x, G.o.y); }
    if (aOpen) { subState("segment"); place(sub, G.aS.x, G.aS.y); sub.style.opacity = bA; }
    if (!bOpen || t < MB[1]) {
      hotBar = light(hotBar, !bOpen ? null : oOpen ? G.opItem.el : aOpen ? G.appItem.el : under(G.bItems, G.b, p));
      hotOp = light(hotOp, oOpen ? under(G.oItems, G.o, p) : null);
      hotApp = light(hotApp, aOpen ? under(G.sItems.segment, G.aS, p) : null);
    }

    // Hover outline and handles: over the clock (or in its menu) until it is locked.
    var locked = t >= LOCK_AT && t < T;
    var over = p.x >= x && p.x <= x + size.w && p.y >= y && p.y <= y + size.h;
    clock.classList.toggle("is-hover", !locked && (over || !!M) && fade === 1);

    // The pointer.
    var pressed = PRESS.some(function (iv) { return within(t, iv); });
    place(pointer, p.x - G.tip, p.y - G.tip);
    pointer.style.transform = pressed ? "scale(.88)" : "none";
    pointer.style.opacity = fade;

    // The selection follows the pointer across the phrase.
    var sel = t < SELECT[0] ? 0 : t >= SELECT[1] ? 1 : clamp01((p.x - G.from.x) / (G.to.x - G.from.x));
    target.style.backgroundSize = (sel * 100).toFixed(2) + "% 100%";
    target.style.setProperty("--sel", "rgba(179, 212, 255, " + (t > T - 0.7 ? fade : 1).toFixed(3) + ")");

    // The step being shown (not in the still frame).
    var step = -1;
    if (!still.matches) STEPS.forEach(function (s, i) { if (t >= s) step = i; });
    Array.prototype.forEach.call(steps, function (li, i) { li.classList.toggle("is-on", i === step); });
  }

  // The clock: runs while visible and not paused; time does not jump after a pause or a hidden tab.
  var t = 0, last = 0, raf = 0;
  function running() { return G && !still.matches && !wrap.classList.contains("paused") && !wrap.classList.contains("offscreen"); }
  function tick(now) {
    raf = 0;
    if (!running()) { last = 0; return; }
    if (last) t = (t + Math.min(0.25, (now - last) / 1000)) % T;   // a long gap is not played back
    last = now;
    draw(t);
    raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf && running()) raf = requestAnimationFrame(tick); }

  function relayout() { layout(); kick(); }
  if (window.ResizeObserver) new ResizeObserver(relayout).observe(screen);
  window.addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  document.addEventListener("incision:lang", function () { requestAnimationFrame(relayout); });
  if (still.addEventListener) still.addEventListener("change", relayout);
  relayout();

  // Pause / play (WCAG 2.2.2), and no work while the demo is off screen.
  function label() {
    var paused = wrap.classList.contains("paused");
    toggle.setAttribute("aria-pressed", String(paused));
    var span = toggle.querySelector("span");
    span.setAttribute("data-i18n", paused ? "demo.play" : "demo.pause");
    var dict = window.INCISION_PAGE_I18N[document.documentElement.lang] || window.INCISION_PAGE_I18N.en;
    span.textContent = dict[paused ? "demo.play" : "demo.pause"];
  }
  toggle.addEventListener("click", function () { wrap.classList.toggle("paused"); label(); kick(); });
  document.addEventListener("incision:lang", label);
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { wrap.classList.toggle("offscreen", !e.isIntersecting); });
      kick();
    }).observe(wrap);
  }
})();
