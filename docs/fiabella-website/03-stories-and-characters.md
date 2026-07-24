# 03 — Storie e personaggi (inventario reale)

Fonte: `src/data/classicTales.js`, `src/data/books.js` e varianti `.en/.fr/.es.js` nel repository app. Copertine reali verificate su disco in `public/classic/<id>/cover.webp` e `public/books/<id>/cover.webp` (nessun testo stampato nell'immagine: il titolo è sovrapposto via codice con il font **Baloo 2** peso 800). Fiabe classiche: 30 pagine ciascuna. Libri illustrati: 40 pagine ciascuno.

## Fiabe classiche — 10 titoli (`public/classic/`)

| id | Titolo IT | Sottotitolo IT | Gratis | Copertina reale |
|---|---|---|---|---|
| `cappuccetto-rosso` | Cappuccetto Rosso | e il lupo del bosco | ✅ | `public/classic/cappuccetto-rosso/cover.webp` |
| `tre-porcellini` | I Tre Porcellini | e il lupo cattivo | ✅ | `public/classic/tre-porcellini/cover.webp` |
| `cenerentola` | Cenerentola | e la scarpina di cristallo | no | `public/classic/cenerentola/cover.webp` |
| `hansel-gretel` | Hansel e Gretel | e la casetta di marzapane | no | `public/classic/hansel-gretel/cover.webp` |
| `musicanti-brema` | I Musicanti di Brema | quattro amici coraggiosi | no | `public/classic/musicanti-brema/cover.webp` |
| `vestiti-imperatore` | I Vestiti Nuovi dell'Imperatore | e i vestiti invisibili | no | `public/classic/vestiti-imperatore/cover.webp` |
| `brutto-anatroccolo` | Il Brutto Anatroccolo | diventa un cigno | no | `public/classic/brutto-anatroccolo/cover.webp` |
| `soldatino-stagno` | Il Soldatino di Stagno | e la ballerina di carta | no | `public/classic/soldatino-stagno/cover.webp` |
| `piccola-fiammiferaia` | La Piccola Fiammiferaia | e i sogni di luce | no | `public/classic/piccola-fiammiferaia/cover.webp` |
| `pollicina` | Pollicina | piccola come un pollice | no | `public/classic/pollicina/cover.webp` |

(Tutti i percorsi sono relativi al repository app `C:\Users\crilo\Desktop\Favole bambini\public\classic\...`, non ancora presenti nel repository del sito — vedi `08-asset-map.md` per l'operazione di copia necessaria.)

## Libri illustrati originali — 13 titoli (`public/books/`)

| id | Titolo IT | Protagonista | Gratis | Copertina reale |
|---|---|---|---|---|
| `guizzino` | Guizzino - Il gufetto coraggioso | Guizzino (gufetto) | no | `public/books/guizzino/cover.webp` |
| `nocciolina` | Nocciolina - la scoiattolina generosa | Nocciolina (scoiattola) | no | `public/books/nocciolina/cover.webp` |
| `gina-zeno` | Gina la giraffa e Zeno la zebra | Gina e Zeno | no | `public/books/gina-zeno/cover.webp` |
| `unicorno-miele` | L'unicorno e le parole di miele | Fiocco (unicorno) | no | `public/books/unicorno-miele/cover.webp` |
| `lina-fiore-luna` | Lina e il fiore di luna | Lina (lumachina) | no | `public/books/lina-fiore-luna/cover.webp` |
| `lulu-stellina` | Lulù e la stellina impigliata | Lulù (leprotta) | no | `public/books/lulu-stellina/cover.webp` |
| `cappellino-stelle` | Il cappellino di stelle | Timo (topolino) | no | `public/books/cappellino-stelle/cover.webp` |
| `tobia` | Il grande talento del piccolo Tobia | Tobia (topolino) | no | `public/books/tobia/cover.webp` |
| `stella-barriera` | La stella e la Grande Barriera | Stella (stella marina) | ✅ | `public/books/stella-barriera/cover.webp` |
| `gaia-onde-gentili` | Gaia e il segreto delle onde gentili | Gaia, Gioia, Lucy | no | `public/books/gaia-onde-gentili/cover.webp` |
| `sole-luna` | La vera storia del sole e della luna | Sole e Luna | no | `public/books/sole-luna/cover.webp` |
| `leo-tea-pietra-sorriso` | Leo, Tea e la Pietra del Sorriso | Leo e Tea (dinosauri) | no | `public/books/leo-tea-pietra-sorriso/cover.webp` |
| `6-principesse-colori` | Le 6 Principesse e il Segreto dei Colori | Le sei principesse | no | `public/books/6-principesse-colori/cover.webp` |

## Morali reali (dal testo delle storie, non inventate)

- **Guizzino**: superare la paura del buio scoprendone la bellezza, grazie all'aiuto di un'amica.
- **Nocciolina**: condividere rende felici; parte egoista, impara la generosità grazie agli amici.
- **Gina e Zeno**: ognuno ama ciò che lo rende speciale (accettazione delle proprie differenze).
- **L'unicorno e le parole di miele (Fiocco)**: il potere consolante delle parole gentili.
- **Lina e il fiore di luna**: la pazienza regala i frutti più belli.
- **Lulù e la stellina impigliata**: chiedere aiuto non è debolezza, è un modo bellissimo per fare le cose insieme.
- **Il cappellino di stelle**: sbagliare aiuta a imparare, ogni errore può far nascere un'idea nuova.
- **Il grande talento del piccolo Tobia**: ogni creatura ha qualcosa di speciale da offrire.
- **La stella e la Grande Barriera**: rispetto e responsabilità verso il mare e l'ambiente.
- **Gaia e il segreto delle onde gentili**: il coraggio si trova dentro di noi, basta un piccolo passo alla volta.
- **La vera storia del sole e della luna**: giorno e notte imparano a volersi bene, nessuno dei due è più importante.
- **Leo, Tea e la Pietra del Sorriso**: stare arrabbiati fa perdere tempo, la riconciliazione guarisce.
- **Le 6 Principesse e il Segreto dei Colori**: "l'amicizia vera è la magia più forte di tutte" (frase letterale nel testo).

## Schede dei personaggi selezionati per il sito

### Guizzino
- Storia: `guizzino` — "Guizzino - Il gufetto coraggioso"
- Cos'è: un piccolo gufo dal piumaggio blu pastello, occhi giallo ambra. **Non è uno scoiattolo.**
- Carattere: timido, ha paura del buio; supera la paura grazie alla topolina Mimi.
- Valore: coraggio, scoperta della bellezza nel buio/nella notte.
- Uso consigliato nel sito: guida della Hero e della Modalità buonanotte (il suo tema — paura del buio superata — è narrativamente perfetto per la sezione notturna).

### Nocciolina
- Storia: `nocciolina` — "Nocciolina - la scoiattolina generosa"
- Cos'è: una scoiattolina dalla coda soffice.
- Carattere: **parte egoista** (non condivide le sue nocciole), impara la generosità nel corso della storia — attenzione a non descriverla come "generosa fin dall'inizio" nei testi del sito, il titolo è un traguardo, non un tratto di partenza.
- Valore: condivisione, amicizia.
- Uso consigliato: sezione valori/morali, libri illustrati.

### Fiocco
- Storia: `unicorno-miele` — "L'unicorno e le parole di miele" (il nome "Fiocco" non è nel titolo italiano ma compare nel testo e nei titoli EN/FR/ES).
- Cos'è: un piccolo unicorno bianco con criniera dorata.
- Carattere: gentile, consola gli amici con parole gentili.
- Valore: il potere delle parole gentili.
- Uso consigliato: sezione registrazione vocale (la sua storia parla letteralmente del potere della voce/parole gentili — coerenza narrativa forte con la funzione di registrazione).
- Attenzione: esiste anche una **lucciola secondaria** chiamata Lina nella stessa storia — personaggio diverso dalla Lina protagonista di `lina-fiore-luna`, da non confondere in fase di scrittura.

### Lina
- **Esistono due personaggi con questo nome**, da tenere distinti nel sito:
  1. Lina protagonista di `lina-fiore-luna` — una **lumachina** paziente che coltiva un fiore di luna insieme a un pettirosso e una fata. Valore: la pazienza.
  2. Lina secondaria in `unicorno-miele` — una lucciola, personaggio di supporto.
- Il personaggio da usare come "Lina" nel sito (coerente con l'asset `public/characters/lina.png` già presente) è la lumachina protagonista. Uso consigliato: sezione buonanotte/lentezza/pazienza.

### Gaia, Lucy e Gioia
- Storia: `gaia-onde-gentili` — "Gaia e il segreto delle onde gentili"
- Cosa sono: **tre bambine umane** (unico libro del catalogo con protagoniste umane, tutti gli altri hanno protagonisti animali/fantastici).
- Carattere: Gaia ha paura dell'acqua/del mare; Lucy (occhiali rossi) e Gioia (canta, raccoglie conchiglie) la accompagnano passo dopo passo.
- Valore: il coraggio si trova dentro di sé, un passo alla volta, con il sostegno di chi ci vuole bene.
- Uso consigliato: sezione lingue/mondo (gruppo di amiche, buona per un tono universale) o valori/coraggio.

### Stella
- Storia: `stella-barriera` — "La stella e la Grande Barriera" (**libro gratuito**, ottimo per un CTA "prova gratis subito").
- Cos'è: una stella marina rosa che vive nella barriera corallina, con l'amico cavalluccio marino Milo.
- Carattere: curiosa, inizialmente ingenua (scambia i rifiuti per tesori), poi diventa responsabile e "guardiana della barriera".
- Valore: rispetto dell'ambiente marino.
- Uso consigliato: sezione "prova gratis"/contenuti gratuiti, o decorazione generale (colore rosa distintivo, buon accento cromatico).

### Le sei principesse
- Storia: `6-principesse-colori` — "Le 6 Principesse e il Segreto dei Colori"
- Nomi confermati: **Luce** (capelli d'oro, mantello rosso), **Gemma** (lanterna di pietra), **Onda** (acqua), **Terra** (paletta d'oro), **Fiamma** (torcia di fuoco), **Vento** (aria, liberata dalle altre da una bolla di sapone).
- Carattere collettivo: ciascuna ha un elemento/potere associato, collaborano superando ostacoli.
- Valore: "l'amicizia vera è la magia più forte di tutte" — frase testuale della storia, utilizzabile come citazione reale nel sito.
- Uso consigliato: chiusura/CTA finale (gruppo scenografico, il libro più recente e visivamente più ricco del catalogo).

## Nota per Codex

Non usare mai le immagini isolate dei personaggi (`public/characters/*.png`, tutte marcate nel codice del sito come "rendering provvisorio in attesa degli scontorni definitivi") al posto delle copertine reali delle storie. Le copertine vere esistono già, senza testo stampato, pronte per essere copiate nel progetto sito (vedi `08-asset-map.md`).
