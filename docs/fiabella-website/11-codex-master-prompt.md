# 11 — Master prompt operativo per Codex

> Questo è il prompt da consegnare a Codex. È autosufficiente, ma Codex può e deve consultare anche i file `01`-`10` nella stessa cartella `docs/fiabella-website/` per il dettaglio completo di ogni punto. Tutte le decisioni di prodotto, contenuto, struttura e direzione creativa sono già prese in questo documento: non re-inventarle, non chiedere "come vuoi che sia" — implementa esattamente quanto specificato. Dove manca un dato reale, segui la regola: non inventare, segnala la domanda aperta nel riepilogo finale invece di indovinare.

---

## 0. Contesto e ruolo

Stai ricostruendo la homepage italiana del sito ufficiale di **Fiabella**, un'app mobile (iOS/Android) per la routine della buonanotte dei bambini 3-7 anni. Il progetto sito è Next.js 15 (App Router) + TypeScript + Tailwind + Motion, nel repository `C:\Users\crilo\Desktop\Fiabella`. Lavori solo dentro questo repository. Il repository dell'app (`C:\Users\crilo\Desktop\Favole bambini`) è una fonte di asset reali da cui **copiare** file (indicato esplicitamente sotto), non un progetto da modificare.

## 1. Cos'è Fiabella (fatti verificati, non marketing generico)

Fiabella è l'app per il rito della buonanotte: fiabe classiche illustrate e libri illustrati originali da leggere insieme, ascoltare e — la funzione distintiva del prodotto — **registrare con la propria voce di genitore**, pagina per pagina, per farla riascoltare al bambino ogni sera anche quando il genitore non è presente. Non esiste alcuna narrazione professionale o sintetica: l'unica voce possibile in modalità ascolto è quella registrata dal genitore stesso. Le registrazioni restano sempre e solo sul dispositivo (mai caricate online).

Catalogo reale: **10 fiabe classiche** (30 pagine ciascuna) + **13 libri illustrati originali** (40 pagine ciascuno) = 23 storie totali, ognuna con una morale esplicita. 3 storie sono gratuite da subito (`cappuccetto-rosso`, `tre-porcellini`, `stella-barriera`); le altre offrono un'anteprima gratuita di 5 pagine, poi richiedono l'abbonamento Fiabella Premium (piano mensile e annuale, entrambi con 3 giorni di prova gratuita — un solo trial totale indipendentemente dal piano). Altre funzioni reali: Modalità buonanotte (schermo che si oscura mantenendo l'audio, disponibile solo se esiste già una registrazione), 4 lingue (italiano/inglese/francese/spagnolo, sia interfaccia sia testo delle storie), regolazione dimensione testo, parental gate (domanda matematica) a protezione di acquisti/abbonamento, funzionamento completo offline. **Non esistono**: profili multipli, preferiti, ricerca, promemoria "ora della nanna" attivabile dall'utente. Dettaglio completo in `docs/fiabella-website/02-real-features.md`.

Target dichiarato: bambini 3-7 anni, genitori come acquirenti e utenti attivi (registrano la voce, gestiscono l'abbonamento). Tono: caldo, concreto, mai infantile verso l'adulto, rassicurante su privacy, nessuna promessa pedagogica non dimostrabile.

## 2. Decisione sul lavoro da fare: RICOSTRUZIONE, non correzione

Il sito attuale (verificato via codice + screenshot reale) ha problemi strutturali, non estetici superficiali:
- **Hero senza prodotto visibile**: solo illustrazione, nessuna schermata reale dell'app.
- **Copertine sbagliate**: le sezioni storie mostrano ritratti isolati dei personaggi (`public/characters/*.png`) etichettati come se fossero copertine, invece delle 23 copertine reali del catalogo.
- **Sezione voce sottodimensionata**: la funzione più distintiva del prodotto è trattata con lo stesso layout/peso delle sezioni minori.
- **Pattern ripetuto**: card identiche (3 modi di leggere, sezione genitori), fasce colorate intercambiabili senza narrazione, nessuna transizione di luce crepuscolo→notte→giorno→notte.
- **Link morti**: badge store e footer puntano a `href="#"`.
- **CSS accumulato in due passate sovrapposte**, dati narrativi hardcoded nel componente invece che nel content JSON.

**Mantieni**: stack tecnico (Next.js/TS/Tailwind/Motion), palette cromatica di base (vedi sezione 4), asset reali già presenti in `public/`, pattern `Reveal.tsx`/`PromoCarousel.tsx`/`LanguageStory.tsx` come fondamenta tecniche.
**Ricostruisci**: `components/HomePage.tsx` e il relativo CSS in `app/globals.css` secondo l'architettura di sezione 5. Riscrivi il CSS pulito, senza ereditare le due passate sovrapposte esistenti.
**Elimina**: i link `href="#"` (sostituisci con destinazioni reali, sezione 7); i dati storia hardcoded nel componente (sposta in `content/it.json` o in un nuovo file dati dedicato); la cartella `fiabella-codex-assets-v1/` NON va usata come fonte (è un duplicato di staging) — segnalala all'utente come candidata alla rimozione, ma non cancellarla autonomamente senza conferma.

## 3. Asset copertine — già presenti nel repo, nessuna copia da fare

Le 23 copertine reali sono **già dentro questo repository**, non serve accedere al repo dell'app (a cui comunque non avresti accesso):

**Fiabe classiche** in `public/covers/classic/`: `brutto-anatroccolo.webp, cappuccetto-rosso.webp, cenerentola.webp, hansel-gretel.webp, musicanti-brema.webp, piccola-fiammiferaia.webp, pollicina.webp, soldatino-stagno.webp, tre-porcellini.webp, vestiti-imperatore.webp`

**Libri illustrati** in `public/covers/books/`: `6-principesse-colori.webp, cappellino-stelle.webp, gaia-onde-gentili.webp, gina-zeno.webp, guizzino.webp, leo-tea-pietra-sorriso.webp, lina-fiore-luna.webp, lulu-stellina.webp, nocciolina.webp, sole-luna.webp, stella-barriera.webp, tobia.webp, unicorno-miele.webp`

Queste copertine **non hanno testo stampato dentro l'immagine**: il titolo va sovrapposto via HTML/CSS sopra la copertina (font Baloo 2, vedi sezione 4), non l'immagine stessa.

## 4. Direzione creativa e identità visiva

Concetto: la homepage è un **viaggio nel Regno di Fiabella** — crepuscolo (Hero) → biblioteca del regno (storie) → notte piena (buonanotte) → luce più neutra/rassicurante (genitori) → notte stellata di chiusura (CTA finale). La luminosità di sfondo deve seguire questo arco, non alternare sezioni chiare/scure a caso.

**Non deve sembrare**: template SaaS, catalogo a card, sito da asilo, collage promozionale, sequenza di fasce colorate intercambiabili.
**Deve sembrare**: fiaba digitale moderna, prodotto premium, mondo coerente, ambiente affidabile per un adulto e magico per un bambino.

**Palette** (mantieni quella già presente, coerente con l'icona ufficiale):
`--night:#17143a` `--purple:#6844c7` `--lilac:#b89cff` `--gold:#ffd978` `--cream:#fff8ed` `--ink:#292346` — colore `--pink:#f6abd4` riservato ad accenti puntuali (Stella, principesse), non come sfondo di sezione.

**Tipografia**: elimina Georgia/Arial generici. Titoli: un carattere display caldo e arrotondato — riusa **Baloo 2 peso 800** (già bundlato nel repo app in `C:\Users\crilo\Desktop\Favole bambini\src\assets\fonts\Baloo2-800-latin{,-ext}.woff2`, copialo self-hosted nel repo sito e caricalo con `next/font/local`, mai da CDN Google Fonts) per continuità diretta con l'app reale. Corpo testo: sans-serif neutro ad alta leggibilità, minimo 16-17px. Massimo 2 famiglie type totali.

**Personaggi**: overlay PNG trasparenti già in `public/characters/`, mai più di 2 isolati per sezione salvo i gruppi già composti (`gaia-lucy-gioia.png`, `principesse-gruppo.png`). Ruoli assegnati (non intercambiabili): Guizzino+Nocciolina → Hero; Fiocco → sezione voce; Lina+Guizzino → Buonanotte; Gaia/Lucy/Gioia → Lingue; Stella → sezione "in azione"/contenuti gratuiti; le sei principesse → CTA finale (insieme a una selezione degli altri).

**Mockup dispositivo**: solo gli screenshot "nudi" dell'interfaccia reale vanno incorniciati in un dispositivo disegnato (tablet orizzontale — l'app è bloccata in landscape). Le 4 grafiche in `public/screenshots/promo-*.webp` contengono **già** un mockup completo: non vanno mai incorniciate una seconda volta.

Dettaglio esteso: `docs/fiabella-website/05-brand-and-visual-direction.md`.

## 5. Architettura della homepage — 9 sezioni + header + footer

Implementa esattamente queste sezioni, in quest'ordine, ciascuna con titolo/testo definitivo (sezione 6), asset reale assegnato, e composizione desktop/mobile differenziata (non impilare semplicemente il desktop). Dettaglio completo con altezze indicative, animazioni, transizioni: `docs/fiabella-website/06-homepage-architecture.md`.

1. **Header**: logo+wordmark, nav (Le storie / Come funziona / Per i genitori), CTA "Scarica l'app". Trasparente su Hero, opaco/blur allo scroll.
2. **Hero**: sfondo `public/backgrounds/hero-regno-fiabella.webp`/`-mobile.webp`; dispositivo tablet orizzontale con screenshot reale dell'interfaccia (copia da `appstore-screenshots/ipad-1-home.png` nel repo app, o richiedi screenshot aggiornato — vedi domanda aperta in sezione 8); Guizzino+Nocciolina come guide a fianco del dispositivo, mai sopra. CTA store reali.
3. **Leggi, ascolta, registra**: 3 blocchi non identici, "Registra la tua voce" visivamente evidenziato (più grande/distinto), non la stessa card ripetuta 3 volte.
4. **La voce del genitore**: sezione alta e dominante (seconda per importanza dopo la Hero), visual `public/screenshots/promo-registrazione-voce.webp` o screenshot dedicato incorniciato con dettagli reali (badge "pagine registrate", pulsante microfono pulsante — mai una waveform finta spacciata per reale), personaggio Fiocco.
5. **Fiabe classiche e libri illustrati**: due file/carousel di copertine reali (copiate al punto 3), distinte per categoria, titolo sovrapposto via codice, badge "Gratis" sulle 3 storie gratuite.
6. **Valori e morali**: coppie valore+storia reale (es. "Pazienza — Lina e il fiore di luna"), non un elenco astratto di sole parole.
7. **Modalità buonanotte**: scena immersiva a piena larghezza (non una fascia blu stretta), visual `public/screenshots/promo-modalita-buonanotte.webp`, personaggi Lina+Guizzino.
8. **Quattro lingue**: pillole IT/EN/FR/ES (mai bandiere enormi) + citazione che cambia con `LanguageStory.tsx` esistente, personaggi Gaia/Lucy/Gioia.
9. **Fiabella in azione + genitori (sezione unita)**: carosello screenshot promozionali + 3 rassicurazioni concrete in formato lista (non card identiche alla sezione 3): dati locali, parental gate, funziona offline. Personaggio Stella.
10. **CTA finale**: scena notturna, gruppo di personaggi davanti al castello, CTA store reali, chiusura "Ogni sera, una nuova magia." in oro.
11. **Footer**: logo, copyright, link reali (sezione 7).

## 6. Testi definitivi italiani

Usa **esattamente** questi testi (fonte completa con FAQ, alt text, SEO/OG: `docs/fiabella-website/07-final-copy.md`). Non parafrasare liberamente le headline/H2 seguenti:

- SEO title: "Fiabella — Fiabe classiche e libri illustrati per la buonanotte"
- SEO description: "Leggi, ascolta e registra la tua voce nelle fiabe di Fiabella. Fiabe classiche e libri illustrati originali, in 4 lingue, anche offline. Scarica l'app."
- Hero H1: "Ogni sera, una nuova magia." — Sottotitolo: "Fiabe classiche e libri illustrati da leggere, ascoltare e raccontare con la propria voce. Ogni sera, insieme." — nota età: "Pensata per bambini dai 3 ai 7 anni"
- Sezione 3 H2: "Un piccolo rito, tre modi di viverlo." — blocchi: "Leggi insieme" / "Ascolta" / "Registra la tua voce" (evidenziato)
- Sezione 4 H2: "La voce che conoscono. La storia che ameranno." — testo: "Registra la tua voce mentre racconti, pagina dopo pagina. Il tuo bambino potrà riascoltarla ogni sera, anche quando non ci sei."
- Sezione 5 H2: "Fiabe classiche e libri illustrati originali." — testo: "Le fiabe che conosci da sempre, e nuove storie originali nate per Fiabella. Ogni pagina, una morale da scoprire insieme."
- Sezione 6 H2: "Piccole storie, grandi valori." — testo: "Ogni fiaba nasconde una morale vera. Un'occasione per parlarne insieme, dopo l'ultima pagina."
- Sezione 7 H2: "Quando arriva la sera, Fiabella si spegne piano." — testo: "La Modalità buonanotte oscura lo schermo mantenendo solo la voce che il tuo bambino conosce. Un rituale che si spegne con dolcezza, non di colpo."
- Sezione 8 H2: "Le storie viaggiano lontano." — testo: "Italiano, inglese, francese e spagnolo: la stessa magia, in quattro lingue diverse."
- Sezione 9 H2: "Pensata per i più piccoli. Pensata per voi." — testo: "Un'interfaccia semplice per i bambini dai 3 ai 7 anni, pensata per essere gestita con fiducia dai genitori."
- CTA finale H2: "La prossima storia sta per cominciare." — testo: "Porta il Regno di Fiabella nella vostra routine della buonanotte." — chiusura oro: "Ogni sera, una nuova magia."

## 7. Link reali obbligatori (nessun `href="#"` residuo)

- App Store: `https://apps.apple.com/app/id6781650956`
- Google Play: `https://play.google.com/store/apps/details?id=com.fiabella.app`
- Privacy: `https://fiabella.vercel.app/privacy.html`
- Contatti: `mailto:pugliaprint@gmail.com`
- "Termini"/"Supporto"/"Social": nessuna destinazione reale nota — **rimuovile dal footer per ora** invece di lasciarle come link morti, salvo diversa indicazione dell'utente.

## 8. Domande aperte — segnalale nel riepilogo finale, non deciderle da solo

1. Prezzi abbonamento (4,99€/mese, 39,99€/anno) non sono nel codice, solo in memoria di progetto — se li usi in copy, formula in modo che non richieda aggiornamento continuo (es. evita cifre esatte se non confermate) oppure chiedi conferma prima di pubblicare.
2. Dominio di pubblicazione del sito non determinato in questa analisi.
3. Badge store ufficiali Apple/Google (SVG/PNG) non presenti nel repo: usa la risorsa badge ufficiale pubblica per sviluppatori, non ricreare da zero in CSS testuale.
4. Screenshot Hero: quelli disponibili (`ipad-1-home.png`) sono antecedenti all'ultimo aggiornamento grafico delle copertine in-app — validi per stile/layout, non pixel-perfect al 100%.

Elenco completo: `docs/fiabella-website/10-acceptance-criteria.md`.

## 9. Responsive, accessibilità, performance (obbligatori, non opzionali)

Breakpoint da verificare: 360, 390, 768, 1024, 1280, 1440, 1600px. Nessun personaggio tagliato, nessun titolo illeggibile o straripante, nessun overflow orizzontale. HTML semantico, contrasto WCAG AA, navigazione da tastiera completa con focus visibile, touch target ≥44px, caroselli con `aria-label`, `prefers-reduced-motion` rispettato ovunque, `alt` reale su ogni immagine informativa. `next/image` con dimensioni esplicite (no layout shift), lazy loading ovunque tranne Hero (`priority`), font self-hosted. `npm run lint` e `npm run build` puliti. Dettaglio completo: `docs/fiabella-website/09-responsive-accessibility.md`.

## 10. Verifica visiva obbligatoria — non concludere senza averla fatta

1. Avvia il sito in locale (`npm run dev`).
2. Genera screenshot completi della homepage a ciascuna delle 7 larghezze indicate sopra.
3. Confronta ogni screenshot con l'architettura di sezione 5 e i criteri di `docs/fiabella-website/10-acceptance-criteria.md`.
4. Correggi autonomamente ogni scostamento (contenuto tagliato, asset mancante, layout desktop non adattato al mobile, link morto residuo).
5. Ripeti screenshot → confronto → correzione finché il risultato è coerente con la specifica.
6. **La build che compila senza errori non è un criterio sufficiente**: la qualità grafica reale del risultato, verificata via screenshot, è un criterio di accettazione a sé stante.

## 11. Cosa consegnare alla fine

Un riepilogo che indichi: (a) cosa è stato ricostruito rispetto al sito precedente, (b) quali asset sono stati copiati dal repo app e da dove, (c) l'elenco delle domande aperte della sezione 8 non risolte autonomamente, (d) conferma che lint/build/screenshot a tutte le larghezze sono stati eseguiti con esito positivo.
