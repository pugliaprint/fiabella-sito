# Fiabella — Guida asset per Codex

## Regole generali

- Copiare la cartella `public` nella root del progetto Next.js.
- Copiare `data/assets.ts` nella cartella `data` del progetto.
- Usare `next/image` per tutti gli asset raster.
- Non inserire testi dentro le immagini, salvo le quattro grafiche promozionali già approvate.
- Il nome `Fiabella` accanto all'icona va composto come testo HTML/CSS, non ricreato dentro un'immagine.
- I personaggi nella cartella `characters` sono PNG con trasparenza e possono essere sovrapposti a sfondi, card e colline.

## Asset principali

### Brand
- `/brand/fiabella-app-icon.png`: icona/logo ufficiale fornito dal proprietario.
- `/brand/fiabella-og-1200x630.jpg`: anteprima social.
- `/brand/fiabella-icon-32.png`, `48`, `180`, `192`, `512`: favicon e icone web.

### Personaggi
- `guizzino.png`: hero, guida del sito e modalità buonanotte.
- `nocciolina.png`: libri illustrati e valori educativi.
- `fiocco.png`: registrazione della voce e funzione ascolto.
- `lina.png`: sezioni lente, serali e buonanotte.
- `gaia-lucy-gioia.png`: amicizia, emozioni e storie estive.
- `stella.png`: personaggio marino e decorazione delle sezioni.
- `principesse-gruppo.png`: varietà delle storie e universo narrativo.

### Sfondi
- `hero-regno-fiabella.webp`: hero desktop con ampio spazio per titolo e CTA.
- `hero-regno-fiabella-mobile.webp`: variante mobile.
- `app-showcase.webp`: sezione panoramica dedicata alle funzioni dell'app.

### Grafiche promozionali
Le quattro immagini in `screenshots` non sono screenshot grezzi dell'app: sono composizioni promozionali App Store già approvate. Usarle in un carosello, in card 16:9 o nella sezione “Scopri Fiabella”. Non inserirle dentro un ulteriore mockup di dispositivo.

## Indicazioni di layout

- Hero desktop: testo al centro-destra, personaggi già presenti a sinistra.
- Nelle sezioni successive preferire sfondi CSS, colline SVG e gradienti; sovrapporre i PNG dei personaggi.
- Non mostrare più di due personaggi isolati nella stessa sezione, tranne i gruppi già composti.
- Aggiungere ombre CSS leggere sotto i PNG invece di modificarli.
- Animazioni: massimo 8–16 px di movimento verticale, lente e disattivabili con `prefers-reduced-motion`.
