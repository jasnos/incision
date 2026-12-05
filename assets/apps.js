/* ==========================================================================
   Incision – portfolio & studio data
   --------------------------------------------------------------------------
   TO ADD A NEW APP:
     1. Put its icon in assets/apps/<id>.svg (or .png, square, min. 128 px).
     2. Copy one of the objects in INCISION_APPS below and edit the fields.
     3. Save. The app appears automatically on the home page (#apps), in the catalogue (/apps/), in the
        footers and in "More apps by Incision" on product pages – no HTML changes.
   The order of the array is the order everywhere.

   url:     the product page – its own domain ("https://veilatch.com/") or a page on this site
            ("/floatime/", a folder with index.html; copy floatime/ as the template).
   domain:  the address shown on the cards.
   summary: one concrete sentence for the catalogue: what the app is for.
   cta:     the catalogue button – say what the visitor will find after the click.
   price:   short note next to the platform ("Free", "14-day free trial").
   release: optional; the id of the app's record in assets/releases.js (version, macOS, download),
            written by tools/release/publish.py. Pages show it through data-release elements.

   preview: optional. Draws the mock-up at the top of the card: a window with a
            heading, an optional badge and up to three rows, plus a floating
            popup of type "alert" (notification) or "lock" (lock prompt).
            Row icons: lock, usb, monitor, photo, note, chat, camera, folder,
            fingerprint. Leave "preview" out and the card shows no mock-up.
            type "clock" instead draws a document window with the app's floating clock (image).

   status:  "soon"      → "Coming soon"
            "beta"      → "Public beta"
            "available" → "Available now"
   Texts that differ per language are { en: "...", pl: "..." }.
   ========================================================================== */

window.INCISION_APPS = [
  {
    id: "floatime",
    name: "FloaTime",
    url: "/floatime/",
    domain: "incision.dev/floatime",
    icon: "/assets/apps/floatime.png",
    platform: "macOS",
    status: "available",
    release: "floatime",
    category: {
      en: "Time & Focus",
      pl: "Czas i skupienie"
    },
    tagline: {
      en: "A small clock above your windows – and the time left until you finish.",
      pl: "Mały zegar nad oknami – i czas, który został do końca."
    },
    summary: {
      en: "A clock that floats above your windows, rings at the time you choose and counts down to the time you need to finish.",
      pl: "Zegar, który unosi się nad oknami, dzwoni o wybranej godzinie i odlicza czas do godziny, o której chcesz skończyć."
    },
    description: {
      en: "FloaTime puts a small clock anywhere on your screen, lets clicks pass straight through it, rings an alarm at the time you choose and shows how many minutes are left until a meeting or task ends.",
      pl: "FloaTime stawia mały zegar w dowolnym miejscu ekranu, przepuszcza kliknięcia do okien pod nim, dzwoni o wybranej godzinie i pokazuje, ile minut zostało do końca spotkania lub zadania."
    },
    highlights: {
      en: ["Four clock faces", "Click-through lock", "Alarm & Finish at…", "Free, no account"],
      pl: ["Cztery tarcze", "Kliknięcia przez zegar", "Alarm i Zakończ o…", "Bezpłatny, bez konta"]
    },
    cta: { en: "See FloaTime", pl: "Poznaj FloaTime" },
    price: { en: "Free", pl: "Bezpłatna" },
    preview: {
      type: "clock",
      image: "/floatime/assets/demo-clock.png",
      heading: { en: "Meeting notes", pl: "Notatki ze spotkania" }
    }
  },
  {
    id: "veilatch",
    name: "Veilatch",
    url: "https://veilatch.com/",
    domain: "veilatch.com",
    icon: "/assets/apps/veilatch.svg",
    platform: "macOS",
    status: "available",
    cta: { en: "Visit veilatch.com", pl: "Przejdź na veilatch.com" },
    price: { en: "14-day free trial", pl: "14 dni za darmo" },
    summary: {
      en: "Locks the Mac apps you choose behind your password, Touch ID or Apple Watch, and keeps private files in encrypted vaults.",
      pl: "Blokuje wybrane aplikacje na Macu hasłem, Touch ID lub Apple Watch, a prywatne pliki trzyma w szyfrowanych sejfach."
    },
    category: {
      en: "Privacy & App Protection",
      pl: "Prywatność i ochrona aplikacji"
    },
    tagline: {
      en: "Your apps and files, behind a latch only you can open.",
      pl: "Twoje aplikacje i pliki za zasuwą, którą otworzysz tylko Ty."
    },
    description: {
      en: "Veilatch locks the Mac apps you choose behind your password, Touch ID or Apple Watch, and keeps your private files in encrypted vaults.",
      pl: "Veilatch blokuje wybrane aplikacje na Macu Twoim hasłem, Touch ID lub Apple Watch, a prywatne pliki trzyma w szyfrowanych sejfach."
    },
    highlights: {
      en: ["App Lock", "Touch ID & Apple Watch", "AES-256 vaults", "No account, no cloud"],
      pl: ["Blokada aplikacji", "Touch ID i Apple Watch", "Sejfy AES-256", "Bez konta, bez chmury"]
    },
    preview: {
      heading: { en: "Protected apps", pl: "Chronione aplikacje" },
      rows: [
        { icon: "photo", label: { en: "Photos", pl: "Zdjęcia" } },
        { icon: "note",  label: { en: "Notes", pl: "Notatki" } },
        { icon: "chat",  label: { en: "Messages", pl: "Wiadomości" } }
      ],
      popup: {
        type: "lock",
        icon: "fingerprint",
        title: { en: "Photos is locked", pl: "Zdjęcia są zablokowane" },
        text: { en: "Unlock with Touch ID", pl: "Odblokuj przez Touch ID" }
      }
    }
  },
  {
    id: "veymica",
    name: "Veymica",
    url: "https://veymica.com/",
    domain: "veymica.com",
    icon: "/assets/apps/veymica.svg",
    platform: "macOS",
    status: "soon",
    cta: { en: "Get notified at veymica.com", pl: "Zapisz się na veymica.com" },
    price: { en: "Coming soon", pl: "Już wkrótce" },
    summary: {
      en: "Watches your Mac's camera, login screen, USB ports and remote access, and alerts your iPhone when someone tries to get in.",
      pl: "Pilnuje kamery, ekranu logowania, portów USB i zdalnego dostępu do Maca i powiadamia Twój iPhone, gdy ktoś próbuje się dostać."
    },
    category: {
      en: "Security & Monitoring",
      pl: "Bezpieczeństwo i monitoring"
    },
    tagline: {
      en: "Know what happens at your Mac – even when you're away.",
      pl: "Wiedz, co dzieje się przy Twoim Macu – nawet gdy Cię nie ma."
    },
    description: {
      en: "Veymica watches the camera, the login screen and the USB ports, takes a photo of anyone who tries to get in and sends it straight to your iPhone.",
      pl: "Veymica pilnuje kamery, ekranu logowania i portów USB, robi zdjęcie każdemu, kto próbuje się dostać, i od razu wysyła je na Twój iPhone."
    },
    highlights: {
      en: ["Live camera", "Motion detection", "Access alerts", "Remote screen freeze"],
      pl: ["Kamera na żywo", "Wykrywanie ruchu", "Alerty dostępu", "Zdalne zamrożenie ekranu"]
    },
    preview: {
      heading: { en: "Activity", pl: "Aktywność" },
      badge: { en: "Monitoring active", pl: "Monitoring aktywny" },
      rows: [
        { icon: "lock",    label: { en: "Failed unlock attempt", pl: "Nieudana próba odblokowania" } },
        { icon: "usb",     label: { en: "USB device connected", pl: "Podłączono urządzenie USB" } },
        { icon: "monitor", label: { en: "Remote access detected", pl: "Wykryto zdalny dostęp" } }
      ],
      popup: {
        type: "alert",
        time: { en: "now", pl: "teraz" },
        title: { en: "Failed unlock attempt", pl: "Nieudana próba odblokowania" },
        text: { en: "Someone typed a wrong password on your Mac.", pl: "Ktoś wpisał błędne hasło na Twoim Macu." }
      }
    }
  }
];

/* --------------------------------------------------------------------------
   Studio & founder details. Empty values are simply not shown.
   Add personal profiles to founder.links to promote the personal brand –
   they appear in the Founder section and in the footer (with rel="me").
   -------------------------------------------------------------------------- */
window.INCISION_STUDIO = {
  email: "hello@incision.dev",
  legalName: "Incision Wojciech Jasnos",
  taxId: "",                       // e.g. "NIP 000-000-00-00" – shown in the footer when set
  founder: {
    name: "Wojciech Jasnos",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/wojciechjasnos/" },
      { label: "X",        url: "https://x.com/wojciechjasnos" },
      { label: "Facebook", url: "https://www.facebook.com/wjasnos" }
    ]
  }
};
