# 04 — Audit del sito attuale

Fonte: lettura integrale di `app/`, `components/`, `content/it.json`, `data/`, `app/globals.css` nel repository `C:\Users\crilo\Desktop\Fiabella`, incrociata con lo screenshot reale della homepage fornito dall'utente in questa conversazione (12 sezioni visibili, da Header a Footer).

## Decisione

**B — la homepage va ricostruita completamente**, mantenendo: stack tecnico (Next.js App Router, TypeScript, Tailwind, Motion), i contenuti reali già scritti in `content/it.json` dove corretti, e gli asset reali già presenti in `public/`. Il problema non è un dettaglio correggibile qua e là: è l'impianto strutturale (fasce colorate uguali, card ripetute, copertine sbagliate, hero senza prodotto) che va ridisegnato secondo la nuova architettura in `06-homepage-architecture.md`.

## Problemi rilevati, sezione per sezione

### Header
- **Problema**: pillola lingua "IT" statica (non un vero selettore — le altre lingue del sito sono solo stub placeholder, vedi sotto), nav minimale poco distintiva.
- **Gravità**: bassa.
- **Soluzione**: mantenere struttura, rafforzare identità visiva (logo + wordmark coerenti con l'icona app reale).

### Hero
- **Problema più grave del sito**: nessuna interfaccia reale dell'app visibile. Solo illustrazione (Guizzino, Nocciolina, castello) + testo. Il visitatore non capisce entro pochi secondi *come* funziona l'app, solo che "esiste".
- **Gravità**: alta — viola direttamente il requisito "il paesaggio magico non deve nascondere il prodotto".
- **Causa nel codice**: `.hero` in `HomePage.tsx` non include alcun `AssetFrame`/mockup dispositivo, solo `app-ident` testuale e `StoreBadges`.
- **Soluzione**: inserire un tablet/dispositivo orizzontale con una schermata reale dell'app (screenshot autentico, es. equivalente a `appstore-screenshots/ipad-1-home.png` nel repo app — vedi `08-asset-map.md`), con Guizzino e Nocciolina come guide accanto, non al posto del prodotto.

### "Una storia, tre modi di viverla"
- **Problema**: 3 card bianche piatte, identiche nella forma, pattern da landing SaaS generica. Confermato visivamente nello screenshot.
- **Gravità**: media.
- **Soluzione**: mantenere il contenuto (leggi/ascolta/registra è corretto e importante) ma non come 3 card uguali — differenziarle per peso visivo, dato che "Registra la tua voce" è la funzione più distintiva e merita più spazio delle altre due, non lo stesso trattamento.

### Sezione voce/registrazione
- **Problema**: trattata come una sezione "split" uguale a Valori, Buonanotte, Lingue — stesso layout, stesso peso. Nello screenshot appare piccola e poco scenografica, con un mockup minuto sulla sinistra.
- **Gravità**: alta — è la funzione distintiva del prodotto e non riceve un trattamento proporzionato.
- **Causa nel codice**: `.voice.scenic` usa lo stesso componente `AssetFrame` a schema fisso di tutte le altre sezioni "split" (`.split{grid-template-columns:1fr 1fr}`), nessuna differenziazione strutturale.
- **Soluzione**: sezione dedicata, più alta, con dettagli concreti reali (microfono, indicatore REC, badge "pagina per pagina") — vedi `06-homepage-architecture.md`.

### "Fiabe classiche e libri illustrati"
- **Problema più grave dopo l'hero**: le due `StoryRail` mostrano **personaggi isolati** (`guizzino.png`, `nocciolina.png`, `lina.png`, `fiocco.png`, `stella.png`, `princesses.png`) etichettati "Fiaba classica"/"Storia originale", **non le copertine reali delle storie**. Confermato sia nel codice (`HomePage.tsx` righe 13-18: dati hardcoded, non le 10+13 storie reali) sia nello screenshot (cerchi con ritratti di personaggi al posto di copertine libro).
- **Gravità**: molto alta — viola esplicitamente la regola "non usare le immagini isolate dei personaggi come se fossero copertine" e non rappresenta affatto il catalogo reale (23 storie totali, qui ne appaiono solo 5+5 generiche, alcune ripetute tra le due righe).
- **Soluzione**: sostituire con le copertine reali (`public/classic/<id>/cover.webp`, `public/books/<id>/cover.webp`, da copiare nel progetto — vedi `08-asset-map.md`), distinguendo chiaramente le due categorie.

### "Piccole storie, grandi valori"
- **Problema**: 6 pill in griglia 2×3, puro elenco di parole (Gentilezza, Coraggio, ecc.) senza collegamento visivo o narrativo a una storia specifica.
- **Gravità**: media.
- **Soluzione**: collegare almeno alcuni valori a una storia/personaggio reale (es. "Pazienza — Lina e il fiore di luna"), rendendo la sezione una prova concreta invece di una lista astratta.

### Modalità buonanotte
- **Problema**: fascia blu scura con mockup piccolo, non la "scena immersiva" richiesta. Stesso schema `.split` delle altre sezioni.
- **Gravità**: alta.
- **Soluzione**: trattamento scenico dedicato (vedi `06-homepage-architecture.md`), coerente con l'esperienza reale in-app (schermo che si oscura gradualmente, non semplicemente "sfondo blu con testo bianco").

### Quattro lingue
- **Problema**: la sezione stessa è relativamente ben fatta (pillole IT/EN/FR/ES + citazione, niente bandiere enormi — coerente con le linee guida). Il problema è altrove: **le pagine `/en`, `/fr`, `/es` del sito non sono realmente implementate** (`content/en.json`, `fr.json`, `es.json` contengono solo `{"status":"..."}` placeholder, e `app/[locale]/page.tsx` mostra un messaggio "Questa versione sarà disponibile dopo l'approvazione del design italiano" — in italiano, non tradotto). Il sito comunica 4 lingue ma le offre solo per l'app, non per se stesso.
- **Gravità**: media (non blocca il lancio della sola versione italiana, ma va segnalato come incoerenza da risolvere se il sito deve davvero supportare 4 lingue).
- **Soluzione immediata per questa fase**: costruire la homepage definitiva in italiano; il completamento delle altre lingue del sito resta un lavoro separato, esplicitamente fuori scope del prompt Codex di questa fase (va dichiarato, non finto).

### "Fiabella in azione"
- **Problema**: due mockup telefono affiancati su sfondo stellato — corretto come idea, ma piccolo e poco protagonista rispetto al resto della pagina.
- **Gravità**: bassa.

### Sezione genitori
- **Problema**: 3 card piatte, stesso identico pattern della sezione "tre modi di viverla" — ripetizione strutturale che rende la pagina monotona.
- **Gravità**: media.
- **Soluzione**: variare il layout rispetto alle altre sezioni a 3 card.

### CTA finale
- **Problema**: impostazione narrativa corretta (castello, notte, gruppo di personaggi) ma esecuzione piatta secondo lo screenshot; inoltre i bottoni store puntano a `href="#"` (nessun link reale).
- **Gravità**: alta sui link (bug funzionale, non solo estetico) — un utente che clicca "App Store"/"Google Play" oggi non va da nessuna parte.
- **Soluzione**: collegare i link reali (`https://apps.apple.com/app/id6781650956`, `https://play.google.com/store/apps/details?id=com.fiabella.app` — verificati in `src/lib/storeLinks.js` del repo app) e sostituire i bottoni testuali CSS con badge ufficiali riconoscibili.

### Footer
- **Problema**: tutti i link (Supporto, Privacy, Termini, Contatti, Social) puntano a `href="#"` — nessuna pagina reale dietro.
- **Gravità**: alta (funzionale, non estetica) — un footer con link morti su un sito pubblico è un problema di credibilità/fiducia, non solo di grafica.
- **Soluzione minima per questa fase**: collegare almeno "Privacy" al link reale già usato dall'app (`https://fiabella.vercel.app/privacy.html`, verificato in `PaywallModal.jsx` del repo app); per le altre voci senza pagina reale, valutare con l'utente se rimuoverle temporaneamente o crearle (domanda aperta, vedi `10-acceptance-criteria.md`).

## Problemi trasversali (non legati a una sezione)

- **Tipografia**: solo font di sistema (Georgia/Times per i titoli, Arial per il corpo — nessun webfont caricato). Risultato: il sito non condivide alcuna identità tipografica con l'app reale (che usa Baloo 2 per i titoli delle storie) né ha un carattere premium distintivo. Da correggere in `05-brand-and-visual-direction.md`.
- **Personaggi "provvisori"**: i PNG in `public/characters/` sono commentati nel codice stesso (`characters.ts`, `globals.css`) come "rendering neutro finché non arrivano gli scontorni definitivi" — quindi il sito attuale sa già di non essere nella versione grafica finale dei personaggi. Va tenuto presente ma non blocca la ricostruzione strutturale: i file attuali restano gli unici realmente disponibili.
- **CSS accumulato in due passate sovrapposte**: `globals.css` ha un blocco iniziale e poi un secondo blocco esplicitamente commentato "Seconda passata di direzione artistica" che ridefinisce le stesse proprietà — segno di patch successive senza pulizia. Va riscritto pulito nella ricostruzione, non ereditato.
- **Dati narrativi hardcoded nel componente** (`HomePage.tsx` righe 13-18) invece che centralizzati in `content/it.json` come il resto dei testi — incoerenza architetturale da correggere: tutte le stringhe/dati storia devono passare da un'unica fonte.
- **Palette esistente riusabile**: `--night:#17143a`, `--purple:#6844c7`, `--lilac:#b89cff`, `--gold:#ffd978`, `--cream:#fff8ed` sono una base cromatica corretta e coerente con l'icona app reale (viola notturno + oro) — da mantenere come fondamenta, non da reinventare da zero.

## Cosa funziona già e va mantenuto

- La sezione "Quattro lingue" (pillole, non bandiere) è concettualmente corretta.
- La palette cromatica di base (viola notte + oro + crema) è coerente con il brand reale.
- L'uso di `Reveal.tsx` (Motion, rispetto di `prefers-reduced-motion`) è un buon fondamento tecnico da riusare.
- I 4 screenshot promozionali in `public/screenshots/` sono materiale reale di qualità, già pronti — vanno solo usati correttamente (non re-incorniciati in un secondo mockup, vedi `08-asset-map.md`).
