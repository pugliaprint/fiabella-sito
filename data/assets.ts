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
  },
  scenes: {
    hero: { src: "/scenes/fiabella_un_mondo_di_storie_magiche.png", width: 1586, height: 992, label: "Il Regno di Fiabella al crepuscolo" },
    modes: { src: "/scenes/un_angolo_di_lettura_da_favola.png", width: 1672, height: 941, label: "Un angolo di lettura incantato" },
    voice: { src: "/scenes/la_magia_della_voce_e_della_storia.png", width: 1672, height: 941, label: "La magia della voce e della storia" },
    bedtime: { src: "/scenes/magia_della_buonanotte_con_fiabella.png", width: 1672, height: 941, label: "La notte stellata della buonanotte di Fiabella" },
    languages: { src: "/scenes/un_avventura_fiabesca_tra_fiori_e_castelli.png", width: 1672, height: 941, label: "Un'avventura tra fiori e castelli" },
    parents: { src: "/scenes/paesaggio_incantato_nel_sorgere_del_sole.png", width: 1672, height: 941, label: "Il Regno di Fiabella alla luce del mattino" },
    final: { src: "/scenes/la_magia_di_fiabella_sta_arrivando.png", width: 1672, height: 941, label: "Il castello di Fiabella sotto un cielo stellato" },
  },
  grounds: {
    meadow: "/extracted/isola_di_prato_galleggiante_fantasy.png",
    twilight: "/extracted/piattaforma_magica_al_tramonto.png",
    stage: "/extracted/palco_incantato_con_lanterne_e_fiori.png",
  },
  modeIcons: {
    read: "/icons/icon-leggi.png",
    listen: "/icons/icon-ascolta.png",
    record: "/icons/icon-registra.png",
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
