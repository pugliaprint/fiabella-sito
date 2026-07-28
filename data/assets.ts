import { characters } from "./characters";

export type Asset = { src: string; width: number; height: number; label: string };

export const assets = {
  brand: {
    appIcon: { src: "/brand/fiabella-app-icon.png", width: 1254, height: 1254, label: "Icona Fiabella" },
    icon32: "/brand/fiabella-icon-32.png",
    icon48: "/brand/fiabella-icon-48.png",
    icon180: "/brand/fiabella-icon-180.png",
    icon192: "/brand/fiabella-icon-192.png",
    icon512: "/brand/fiabella-icon-512.png",
    openGraph: "/brand/fiabella-og-1200x630.jpg",
  },
  backgrounds: {
    hero: "/backgrounds/hero-regno-fiabella.webp",
    heroMobile: "/backgrounds/hero-regno-fiabella-mobile.webp",
    appShowcase: "/backgrounds/app-showcase.webp",
    heroLayered: "/backgrounds/hero-regno-layered.png",
    voiceLayered: "/backgrounds/voice-garden-layered.png",
    bedtimeLayered: "/backgrounds/bedtime-night-layered.png",
  },
  scenes: {
    hero: { src: "/backgrounds/hero-regno-layered.png", width: 1536, height: 1024, label: "Il Regno di Fiabella al crepuscolo" },
    modes: { src: "/scenes/un_angolo_di_lettura_da_favola.png", width: 1672, height: 941, label: "Un angolo di lettura incantato" },
    voice: { src: "/backgrounds/voice-garden-layered.png", width: 1536, height: 1024, label: "Giardino incantato rosa e viola al tramonto" },
    bedtime: { src: "/backgrounds/bedtime-night-layered.png", width: 1536, height: 1024, label: "Radura notturna stellata nel Regno di Fiabella" },
    languages: { src: "/scenes/un_avventura_fiabesca_tra_fiori_e_castelli.png", width: 1672, height: 941, label: "Un'avventura tra fiori e castelli" },
    parents: { src: "/scenes/paesaggio_incantato_nel_sorgere_del_sole.png", width: 1672, height: 941, label: "Il Regno di Fiabella alla luce del mattino" },
    final: { src: "/backgrounds/hero-regno-layered.png", width: 1536, height: 1024, label: "Il castello di Fiabella sotto un cielo stellato" },
  },
  grounds: {
    meadow: "/grounds/isola_di_prato_galleggiante_fantasy.png",
    twilight: "/grounds/piattaforma_magica_al_tramonto.png",
    stage: "/grounds/palco_incantato_con_lanterne_e_fiori.png",
  },
  sections: {
    heroVisual: {
      src: "/sections/hero-fiabella-tablet-magico.png",
      width: 1536,
      height: 1024,
      label: "Il tablet di Fiabella tra Guizzino e Nocciolina, sotto la luna e un albero incantato",
    },
    voice: {
      src: "/sections/fiabella-voce-che-conoscono.png",
      width: 1536,
      height: 1024,
      label: "Un tablet con una fiaba illustrata, un microfono dorato e Fiocco l'unicorno nel giardino incantato",
    },
    bedtime: {
      src: "/sections/fiabella-buonanotte.png",
      width: 1536,
      height: 1024,
      label: "Guizzino addormentato sotto una coperta stellata accanto al tablet in Modalita buonanotte, con Lina e una lanterna",
    },
    finalCta: {
      src: "/sections/fiabella-cta-finale.png",
      width: 1536,
      height: 1024,
      label: "Guizzino, Nocciolina, Fiocco, Lina, Stella e le principesse sul sentiero illuminato del Regno di Fiabella",
    },
    languages: {
      src: "/sections/fiabella-lingue-bandiere.png",
      width: 1536,
      height: 1024,
      label: "Gaia, Lucy e Gioia attorno a un libro luminoso, con i medaglioni delle quattro lingue",
    },
    parents: {
      src: "/sections/fiabella-genitori-libro-magico.png",
      width: 1536,
      height: 1024,
      label: "Un libro illustrato aperto con Stella e il racconto della buonanotte",
    },
  },
  modeIcons: {
    read: "/icons/icon-leggi.png",
    listen: "/icons/icon-ascolta.png",
    record: "/icons/icon-registra.png",
  },
  modeVisuals: {
    read: {
      src: "/sections/leggi-insieme-fiabella.png",
      width: 1536,
      height: 1024,
      label: "Genitore e bambino sfogliano insieme le pagine illustrate di una fiaba",
    },
    record: {
      src: "/sections/registra-la-tua-voce-fiabella.png",
      width: 1536,
      height: 1024,
      label: "Un genitore registra la propria voce per raccontare una fiaba di Fiabella",
    },
    listen: {
      src: "/sections/ascolta-fiabella.png",
      width: 1536,
      height: 1024,
      label: "Un bambino ascolta la voce registrata di un genitore raccontare una fiaba",
    },
  },
  app: {
    home: {
      src: "/app/fiabella-home-ipad.png",
      width: 2732,
      height: 2048,
      label: "Schermata della home dell'app Fiabella su tablet",
    },
  },
  badges: {
    appStore: "/badges/app-store.svg",
    googlePlay: "/badges/google-play.png",
  },
  characters,
  promos: {
    recording: { src: "/screenshots/promo-registrazione-voce.webp", width: 2048, height: 946, label: "Interfaccia di registrazione della voce nell'app Fiabella, con Fiocco l'unicorno" },
    stories: { src: "/screenshots/promo-fiabe-e-libri.webp", width: 2048, height: 946, label: "Fiabe e libri illustrati nell'app Fiabella" },
    bedtime: { src: "/screenshots/promo-modalita-buonanotte.webp", width: 2048, height: 946, label: "Schermo scuro della Modalità buonanotte nell'app Fiabella, con Lina e Guizzino" },
    languages: { src: "/screenshots/promo-quattro-lingue.webp", width: 2048, height: 946, label: "Storie di Fiabella in quattro lingue" },
  },
} as const;

export const promoAssets: Asset[] = Object.values(assets.promos);
