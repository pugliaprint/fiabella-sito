# 05 — Direzione creativa e identità visiva

## Concetto guida

Il sito è un **viaggio nel Regno di Fiabella**: si entra al crepuscolo (Hero), si esplora la biblioteca del regno (storie), si scende gradualmente verso la notte (buonanotte), si torna alla luce del giorno per parlare ai genitori (sezione genitori), si chiude sotto un cielo stellato (CTA finale). Ogni sezione avanza la luce ambientale della pagina, non è una fascia colorata intercambiabile.

Non deve sembrare: un template SaaS, un catalogo a card, un sito da asilo, un collage promozionale. Deve sembrare: una fiaba digitale moderna e premium, un mondo coerente, un prodotto affidabile per un adulto.

## Palette

Base già presente nel codice del sito e coerente con l'icona ufficiale dell'app (mezzaluna col berretto da notte + libro + castello, tono viola-oro) — da mantenere e raffinare, non reinventare:

| Ruolo | Colore | Hex |
|---|---|---|
| Notte profonda | Night | `#17143a` |
| Viola primario | Purple | `#6844c7` |
| Lilla decorativo | Lilac | `#b89cff` |
| Oro accento (CTA, dettagli preziosi) | Gold | `#ffd978` |
| Crema/carta chiara | Cream | `#fff8ed` |
| Inchiostro testo | Ink | `#292346` |

Il colore Pink (`#f6abd4`, definito ma mai usato nel CSS attuale) può restare riservato ad accenti puntuali (es. Stella, le principesse) ma non come colore di sezione predominante — evitare di aggiungere altri colori "fascia" oltre a questi.

**Principio di transizione**: la luminosità di sfondo deve scendere gradualmente dall'Hero (crepuscolo) verso la Modalità buonanotte (notte piena), poi risalire leggermente per la sezione genitori (rassicurazione, luce più neutra/diurna), per poi tornare alla notte nella CTA finale (chiusura del cerchio narrativo). Non alternare sezioni chiare/scure senza motivo narrativo.

## Tipografia

Problema attuale: solo font di sistema (Georgia + Arial), nessuna identità. Direzione:

- **Titoli (h1/h2/h3)**: un carattere display caldo e arrotondato, coerente con l'anima "fiaba per bambini letta da un adulto" — non infantile-giocattolo, ma amichevole e leggibile. L'app usa già **Baloo 2** peso 800 (bundlato localmente per i titoli sulle copertine, vedi `src/assets/fonts/Baloo2-800-latin{,-ext}.woff2` nel repo app) — riusarlo per i titoli del sito crea continuità diretta di marca tra sito e app reale. In alternativa, un serif display elegante coerente con il wordmark "Fiabella" già usato nella feature graphic ufficiale (`resources/feature-graphic-1024x500.png`) è accettabile, ma va scelto uno solo, non entrambi mescolati come oggi (Georgia generico).
- **Testo corpo**: sans-serif neutro ad alta leggibilità (system font stack o un'unica famiglia web ottimizzata, non Arial puro) — dimensione minima 16-17px, contrasto alto su sfondo notturno.
- **Non usare più di 2 famiglie type totali** (una display per titoli, una sans per corpo/UI).

## Griglia e forme

- Container centrato, larghezza massima coerente con quella già in uso (~1160px), da mantenere.
- Le transizioni tra sezioni non devono essere semplici bordi/fasce dritte: usare forme organiche (colline, orizzonte curvo, silhouette di castello/alberi) coerenti con l'illustrazione del brand, non geometrie a blocchi.
- Le card (dove restano necessarie, es. per "3 modi di leggere") devono avere gerarchia visiva diversa tra loro quando rappresentano funzioni di peso diverso — non 3 riquadri identici quando una delle 3 funzioni (registrazione voce) è oggettivamente più importante.

## Profondità, illuminazione, texture

- Cielo stellato con profondità (stelle piccole/grandi, leggero twinkle rispettoso di `prefers-reduced-motion`) nelle sezioni notturne — pattern già presente nel CSS attuale (`@keyframes twinkle`), da mantenere e estendere.
- Luce calda (oro/ambra) per punti di interesse (finestre del castello, lucciole, candele) coerente con le illustrazioni reali del brand (vedi icona app, feature graphic, hero background esistenti).
- Ombre leggere sotto i personaggi PNG invece di modificare i file immagine (regola già presente in `docs/ASSET-GUIDE.md` del sito, corretta e da mantenere).

## Personaggi

- Overlay PNG con trasparenza (`public/characters/*.png`), mai più di due personaggi isolati nella stessa sezione salvo i gruppi già composti (`gaia-lucy-gioia.png`, `principesse-gruppo.png`).
- Ogni personaggio ha un ruolo narrativo assegnato (vedi `03-stories-and-characters.md`), non è decorazione intercambiabile: Guizzino/Nocciolina in Hero, Fiocco nella sezione voce, Lina/Guizzino in Buonanotte, Gaia-Lucy-Gioia in Lingue/Coraggio, Stella nei contenuti gratuiti, le sei principesse nella CTA finale.

## Dispositivi e mockup

- **Screenshot reali dell'interfaccia** (non le 4 grafiche promozionali già composte) vanno inseriti dentro una cornice dispositivo disegnata ad hoc (tablet orizzontale per la Hero, coerente con l'app che è **bloccata in orientamento landscape** — verificato in `index.html`/`capacitor.config.json` del repo app).
- **Le 4 grafiche promozionali** (`public/screenshots/promo-*.webp`) sono composizioni già complete (logo + headline + personaggio + mockup dispositivo integrato): vanno mostrate così come sono, mai reincorniciate in un secondo dispositivo.

## Stile dei bottoni e CTA

- CTA primarie: oro (`--gold`) su sfondo notte, o viola pieno su sfondo chiaro — mai bottoni testuali generici come gli attuali `.store-button` con `href="#"`.
- Badge store: usare la grafica ufficiale riconoscibile di Apple/Google (badge ufficiali, non ricreazioni testuali), collegati agli URL reali (vedi `08-asset-map.md`).

## Ritmo della pagina

Massimo 8-9 macro-sezioni (vedi `06-homepage-architecture.md`), altezza variabile in base al peso reale del contenuto — non tutte le sezioni devono avere la stessa altezza "standard" come oggi (pattern `.split` ripetuto identico 4 volte). La sezione voce e la sezione storie, essendo le più importanti, devono essere visivamente più alte/ricche delle sezioni minori (valori, genitori).

## Animazioni

- Mantenere `Reveal.tsx` (fade + piccolo movimento verticale al momento in cui la sezione entra in viewport) come pattern base, già implementato e rispettoso di `prefers-reduced-motion`.
- Aggiungere, solo dove narrativamente giustificato: leggero twinkle stelle (già presente), pulsazione dell'icona microfono nella sezione voce (coerente con l'interfaccia reale dell'app, che ha davvero un microfono pulsante), transizione di luce tra sezione e sezione.
- Nessuna animazione decorativa priva di funzione narrativa (regola esplicita da rispettare).
