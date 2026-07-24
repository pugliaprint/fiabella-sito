# 08 — Mappa asset reali

Regola fondamentale (dal brief): **usare esclusivamente percorsi realmente presenti nei repository. Nessun file inventato, nessuna immagine stock.** I due repository coinvolti sono distinti:

- Repo sito: `C:\Users\crilo\Desktop\Fiabella` (dove lavora Codex)
- Repo app: `C:\Users\crilo\Desktop\Favole bambini` (fonte di copertine e screenshot non ancora presenti nel sito)

## Asset già presenti e pronti nel repo sito (`public/`)

### Brand
| File | Uso |
|---|---|
| `public/brand/fiabella-app-icon.png` | icona/logo ufficiale |
| `public/brand/fiabella-icon-{32,48,180,192,512}.png` | favicon, icone dispositivi |
| `public/brand/fiabella-og-1200x630.jpg` | anteprima social (Open Graph) |

### Sfondi
| File | Uso |
|---|---|
| `public/backgrounds/hero-regno-fiabella.webp` | Hero desktop |
| `public/backgrounds/hero-regno-fiabella-mobile.webp` | Hero mobile |
| `public/backgrounds/app-showcase.webp` | sezione "in azione" |

### Personaggi (PNG trasparenti, provvisori secondo i commenti nel codice — unici disponibili oggi)
| File | Personaggio |
|---|---|
| `public/characters/guizzino.png` | Guizzino |
| `public/characters/nocciolina.png` | Nocciolina |
| `public/characters/fiocco.png` | Fiocco |
| `public/characters/lina.png` | Lina |
| `public/characters/gaia-lucy-gioia.png` | Gaia, Lucy e Gioia |
| `public/characters/stella.png` | Stella |
| `public/characters/principesse-gruppo.png` | Le sei principesse |

### Grafiche promozionali (già composte: logo + headline + personaggio + mockup dispositivo integrato)
| File | Contenuto mostrato |
|---|---|
| `public/screenshots/promo-registrazione-voce.webp` | schermata di registrazione + Fiocco |
| `public/screenshots/promo-fiabe-e-libri.webp` | libreria fiabe classiche + Nocciolina |
| `public/screenshots/promo-modalita-buonanotte.webp` | scena buonanotte + Guizzino |
| `public/screenshots/promo-quattro-lingue.webp` | schermata profilo/lingue + Stella |

**Regola vincolante**: queste 4 immagini contengono già un dispositivo. **Non vanno mai inserite in un secondo mockup**. Vanno usate come immagine intera (carosello, card 16:9, sezione dedicata).

### Materiale di riferimento (NON da renderizzare nel sito)
`public/references/*-reference.png` — riferimenti interni, esclusi dal rendering pubblico.

### Cartella duplicata da NON usare come fonte
`fiabella-codex-assets-v1/` (in root del repo sito) è un pacchetto di consegna/staging con copia identica di `public/`, `data/assets.ts`, `docs/ASSET-GUIDE.md`. **Fonte di verità = solo `public/` e `data/` nella root del progetto**, non questa cartella duplicata. Segnalare all'utente come candidata alla rimozione (decisione sua, non di Codex — vedi `10-acceptance-criteria.md`).

## Copertine reali — GIÀ COPIATE nel repo sito (2026-07-24)

Le copertine reali delle 23 storie sono già state copiate dal repo app al repo sito, in `public/covers/classic/<id>.webp` e `public/covers/books/<id>.webp`. Codex non deve eseguire alcuna copia cross-repo (non avrebbe comunque accesso al repository dell'app): i file esistono già fisicamente qui.

**Fiabe classiche** (`public/covers/classic/`) — 10 file:
`brutto-anatroccolo.webp`, `cappuccetto-rosso.webp`, `cenerentola.webp`, `hansel-gretel.webp`, `musicanti-brema.webp`, `piccola-fiammiferaia.webp`, `pollicina.webp`, `soldatino-stagno.webp`, `tre-porcellini.webp`, `vestiti-imperatore.webp`

**Libri illustrati** (`public/covers/books/`) — 13 file:
`6-principesse-colori.webp`, `cappellino-stelle.webp`, `gaia-onde-gentili.webp`, `gina-zeno.webp`, `guizzino.webp`, `leo-tea-pietra-sorriso.webp`, `lina-fiore-luna.webp`, `lulu-stellina.webp`, `nocciolina.webp`, `sole-luna.webp`, `stella-barriera.webp`, `tobia.webp`, `unicorno-miele.webp`

Fonte originale (solo per riferimento, non serve più accedervi): `C:\Users\crilo\Desktop\Favole bambini\public\classic\<id>\cover.webp` e `\public\books\<id>\cover.webp`.

**Nota importante**: questi file **non hanno testo stampato dentro l'immagine** (il titolo in-app è sovrapposto via codice con font Baloo 2). Il sito deve replicare lo stesso approccio: copertina pulita + titolo renderizzato via HTML/CSS sopra, mai un'immagine con testo già cotto dentro salvo le 4 grafiche promozionali già esistenti.

**Screenshot reali dell'interfaccia per la Hero** (dispositivo landscape con UI autentica): disponibili nel repo app in `C:\Users\crilo\Desktop\Favole bambini\appstore-screenshots\ipad-1-home.png` e `ipad-2-classiche.png`. **Avviso di data**: questi screenshot risalgono a prima dell'aggiornamento delle copertine "senza testo" (2026-07-14 secondo la cronologia del progetto app) — mostrano ancora copertine con titolo stampato dentro l'immagine, quindi non sono più pixel-perfect rispetto alla versione attuale dell'app. Sono comunque validi per mostrare correttamente **layout, palette, navigazione e stile generale dell'interfaccia** (tema notte/viola, barra di navigazione landscape, card arrotondate). Se si vuole uno screenshot aggiornato al 100%, va richiesto all'utente uno screenshot fresco dall'app attuale — da segnalare come domanda aperta, non da fingere di avere.

## Store badge e link reali

- **App Store**: badge ufficiale Apple "Scarica su App Store" (SVG/PNG ufficiale, non ricreato in CSS) → `https://apps.apple.com/app/id6781650956`
- **Google Play**: badge ufficiale Google "Disponibile su Google Play" → `https://play.google.com/store/apps/details?id=com.fiabella.app`
- Questi badge grafici ufficiali non sono presenti nel repo sito: vanno scaricati dalle risorse badge ufficiali di Apple/Google (badge editoriali di dominio pubblico per lo sviluppatore, non asset da "inventare" graficamente) o quantomeno sostituire gli attuali bottoni testuali CSS con qualcosa di visivamente riconoscibile come badge store — segnalare come richiesta se non disponibili localmente.

## Link legali/contatti reali

- Privacy: `https://fiabella.vercel.app/privacy.html` (verificato in uso reale in `PaywallModal.jsx` del repo app)
- Contatti: `mailto:pugliaprint@gmail.com` (verificato in `storeLinks.js` del repo app)
- Termini/Supporto/Social: nessuna destinazione reale nota — non linkare a `#`, vedi `10-acceptance-criteria.md`.

## Font

- Baloo 2 (peso 800) è già bundlato **nel repo app**, non nel repo sito: `C:\Users\crilo\Desktop\Favole bambini\src\assets\fonts\Baloo2-800-latin{,-ext}.woff2`. Se si sceglie di riusarlo per coerenza di marca (raccomandato, vedi `05-brand-and-visual-direction.md`), va copiato anche questo nel repo sito (es. `public/fonts/` o tramite `next/font/local`) e mai caricato da Google Fonts CDN (per restare coerenti con la filosofia offline-first del brand, anche se il sito web di per sé non necessita di funzionare offline).
