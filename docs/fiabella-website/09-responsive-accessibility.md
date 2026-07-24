# 09 — Responsive, accessibilità, performance

## Breakpoint obbligatori da verificare (screenshot a ciascuna larghezza)

360px · 390px · 768px · 1024px · 1280px · 1440px · 1600px

Il breakpoint principale già in uso nel CSS attuale (820px per il collasso nav/grid) resta valido come soglia strutturale, ma **la verifica visiva va fatta su tutte le 7 larghezze sopra elencate**, non solo sul breakpoint di codice.

## Regole responsive

- Il mobile va progettato intenzionalmente per ogni sezione (vedi composizioni desktop/mobile specificate in `06-homepage-architecture.md`), non ottenuto impilando automaticamente le colonne del desktop.
- Nessun personaggio va tagliato dal bordo del viewport in nessuna larghezza: se lo spazio non basta, ridimensionare l'immagine, non ritagliarla con `overflow:hidden` in modo da perdere parti del soggetto.
- Nessun titolo (h1/h2) deve mai andare sotto una dimensione illeggibile né uscire dal viewport orizzontalmente — usare `clamp()` per la dimensione del font, come già fatto correttamente altrove nel progetto app (es. `EndScreenOverlay.jsx`, pattern riusabile: `clamp(min, preferito, max)`).
- Le due `StoryRail`/carousel di copertine devono restare scrollabili orizzontalmente su mobile con `scroll-snap`, senza causare overflow orizzontale della pagina intera.
- Il carosello screenshot (`PromoCarousel.tsx`) deve restare utilizzabile a swipe su touch e con frecce/dot su desktop.

## Accessibilità

- **HTML semantico**: `<header>`, `<main>`, `<section>` con heading gerarchico corretto (un solo `<h1>` in Hero, `<h2>` per ogni sezione successiva), `<footer>`.
- **Contrasto**: testo su sfondo notte (`--night #17143a`) deve rispettare almeno WCAG AA (contrasto ≥4.5:1 per testo normale, ≥3:1 per testo grande) — verificare in particolare i testi in `--ink`/`--lilac` su sfondi scuri, che nel CSS attuale rischiano contrasto insufficiente in alcune combinazioni.
- **Navigazione da tastiera**: tutti i link, bottoni, tab lingua, dot del carosello devono essere raggiungibili con Tab e attivabili con Invio/Spazio, in ordine logico.
- **Focus visibile**: outline visibile e coerente con la palette (es. oro `--gold`) su ogni elemento interattivo, mai `outline:none` senza sostituto.
- **Touch target**: minimo 44×44px per bottoni, badge store, tab lingua, dot carosello, frecce prev/next.
- **Slider/carosello accessibile**: `PromoCarousel` e le `StoryRail` devono avere ruoli/aria-label coerenti (es. `role="region"` con `aria-label`, `aria-live` opzionale per il cambio slide, pulsanti prev/next con `aria-label` testuale, non solo icona).
- **Reduced motion**: `prefers-reduced-motion: reduce` deve disattivare/ridurre drasticamente tutte le animazioni (twinkle, reveal, autoplay carosello, pulsazione microfono) — pattern già presente in `Reveal.tsx` e nel CSS globale, da mantenere e verificare che copra anche le nuove sezioni ricostruite.
- **Alt text**: ogni immagine (personaggi, copertine, screenshot, sfondi con significato informativo) deve avere `alt` descrittivo reale (vedi testi in `07-final-copy.md`); le immagini puramente decorative (stelle, texture) vanno marcate `alt=""`/`aria-hidden`.

## Performance

- **Lazy loading**: tutte le immagini sotto la piega (tutto tranne Hero) devono usare `next/image` con caricamento lazy di default; l'immagine Hero va invece prioritaria (`priority`) per evitare ritardo del primo contenuto visibile.
- **Nessun layout shift**: ogni immagine deve avere dimensioni (width/height o aspect-ratio) dichiarate esplicitamente — pattern già presente in `Character.tsx` (calcolo `aspectRatio` da width/height), da estendere a tutte le nuove immagini (copertine, screenshot).
- **Immagini responsive**: usare `sizes` appropriato su `next/image` per servire risoluzioni adeguate a mobile vs desktop, specialmente per le grafiche promozionali (1672×941) che su mobile non devono essere scaricate a piena risoluzione.
- **JavaScript limitato**: mantenere l'uso minimale di JS lato client già presente (Motion solo per reveal/carosello, nessuna libreria pesante aggiuntiva non necessaria).
- **Font**: se si introduce Baloo 2 (vedi `08-asset-map.md`), caricarlo come font locale self-hosted (`next/font/local`) con `font-display: swap`, non da CDN esterno.
- **Build e lint puliti**: `npm run lint` e `npm run build` devono completare senza errori né warning critici prima di considerare il lavoro concluso.
