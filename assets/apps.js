/* ==========================================================================
   Incision – portfolio & studio data
   --------------------------------------------------------------------------
   TO ADD A NEW APP:
     1. Put its icon in assets/apps/<id>.svg (or .png, square, min. 128 px).
     2. Copy one of the objects in INCISION_APPS below and edit the fields.
     3. Save. The card appears on the page automatically – no HTML changes.
   The order of the array is the order on the page.

   preview: optional. Draws the mock-up at the top of the card: a window with a
            heading, an optional badge and up to three rows, plus a floating
            popup of type "alert" (notification) or "lock" (lock prompt).
            Row icons: lock, usb, monitor, photo, note, chat, camera, folder,
            fingerprint. Leave "preview" out and the card shows no mock-up.

   status:  "soon"      → "Coming soon"
            "beta"      → "Public beta"
            "available" → "Available now"
   Texts that differ per language are { en: "...", pl: "..." }.
   ========================================================================== */

window.INCISION_APPS = [
  {
    id: "veilatch",
    name: "Veilatch",
    url: "https://veilatch.com/",
    domain: "veilatch.com",
    icon: "assets/apps/veilatch.svg",
    platform: "macOS",
    status: "available",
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
    icon: "assets/apps/veymica.svg",
    platform: "macOS",
    status: "soon",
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
