# 13 — Handoff visuale di produzione (documento vincolante)

## 0. Scopo di questo documento e stato del progetto

**Le iterazioni di sviluppo della homepage sono sospese.** Struttura dei contenuti e funzionalità (`06-homepage-architecture.md`, `07-final-copy.md`) sono approvate e non cambiano. Il problema non è più "cosa dire", è "come deve apparire esattamente, pixel per pixel" — e su questo i due cicli di redesign già eseguiti (`docs/qa/visual-v2-cycle-1/`, `docs/qa/visual-v2-cycle-2/`) dimostrano che lasciare a Codex margine di interpretazione grafica produce sistematicamente gli stessi errori (elencati al punto 2).

Questo documento **blocca** (non suggerisce) 10 cose:

1. la struttura definitiva a 8 macro-sezioni;
2. i contenuti definitivi (già scritti in `07-final-copy.md`, qui solo referenziati);
3. altezza e proporzioni di ogni sezione;
4. la griglia a 1440px;
5. la posizione esatta di testo, dispositivi e personaggi;
6. i livelli di sfondo/piano intermedio/primo piano;
7. gli asset necessari per ogni scena;
8. gli asset **mancanti** da produrre prima che Codex riparta;
9. la composizione mobile, sezione per sezione;
10. gli elementi che Codex non deve più inventare via CSS.

**Nessun nuovo lavoro sulla homepage (codice) deve iniziare finché gli asset elencati al punto 8 non esistono come file reali e finché non esiste un mockup visuale (Figma/immagine statica) approvato per almeno Hero, Voce, Buonanotte e CTA finale.** Un nuovo prompt a Codex che si limiti a chiedere "migliora la scenografia" senza questi asset riprodurrebbe gli stessi errori: non va scritto.

### Nota su un cambiamento rispetto a `06-homepage-architecture.md`

`06` definiva 9 sezioni numerate. L'implementazione attuale (cycle 2) ha di fatto già collassato la sezione 5 "Valori" in coda alla sezione 4 "Storie" (nello screenshot il titolo "Piccole storie, grandi valori" appare attaccato in fondo al blocco storie, senza una scena propria). Questo documento **formalizza** quella scelta invece di combatterla: **8 macro-sezioni**, con Valori come blocco di chiusura dentro la sezione Storie. Vedi punto 1.

---

## 1. Struttura definitiva — 8 macro-sezioni

| # | Nome | Sezione `06` corrispondente |
|---|---|---|
| 0 | Header (persistente, non conteggiato) | Header |
| 1 | Hero | 1 |
| 2 | Leggi, ascolta, registra | 2 |
| 3 | La voce del genitore | 3 |
| 4 | Fiabe classiche e libri illustrati **+ chiusura Valori** | 4 + 5 |
| 5 | Modalità buonanotte | 6 |
| 6 | Quattro lingue | 7 |
| 7 | Fiabella in azione + Per i genitori (unite) | 8 |
| 8 | CTA finale | 9 |
| — | Footer (persistente, non conteggiato) | Footer |

Testi, eyebrow, H1/H2, microcopy: **usare esclusivamente quanto scritto in `07-final-copy.md`**, nessuna parafrasi. Non è più una decisione aperta.

---

## 2. Errori rilevati nello screenshot attuale (cycle 2) — da eliminare, non da attenuare

Fonte analizzata: `docs/qa/visual-v2-cycle-2/fiabella-1440.jpg` (pagina intera), `frames-1440/01-hero.jpg` → `09-final.jpg`, `fiabella-1600.jpg`, `fiabella-390.jpg`. Ogni voce sotto è verificata visivamente sullo screenshot reale, non teorica.

| Errore | Dove si vede, concretamente |
|---|---|
| **Ovali verdi/generici sotto i personaggi** | Sotto il tablet in Hero; sotto l'unicorno in sez. 2; sotto il gufo (viola) e la lumaca (oro) in Buonanotte; sotto le 3 bambine in Lingue; piattaforma verde sotto i 5 personaggi nella CTA finale. È un pattern ripetuto meccanicamente in **6 punti diversi**, sempre la stessa ellisse piatta, indipendentemente dal contesto luce/scena. |
| **Personaggi sospesi o appoggiati in modo innaturale** | L'unicorno (Fiocco) in sez. 3 galleggia su una nuvoletta bianca scollegata dal bordo della card sopra; la stella (Stella) nel carosello sez. 7 galleggia su un'ombra grigia isolata sotto il carosello, senza relazione con nessun elemento; le sei principesse in sez. 4 sono appoggiate su una struttura a "staccionata"/scaletta beige fluttuante nel vuoto accanto allo scaffale copertine. |
| **Nuvole bianche casuali** | Frammento di nuvola bianca in alto a destra in sez. 2 (tagliata dal bordo, senza motivo compositivo); nuvola bianca in alto a destra in sez. 6 Lingue; forme chiare a "nuvola" nella transizione tra Buonanotte e Lingue, scollegate dal cielo stellato sopra. |
| **Separatori ondulati ripetuti** | La stessa curva a "onda singola" separa quasi ogni sezione (tra Hero/Modi, Modi/Voce, Voce/Storie, Buonanotte/Lingue, Genitori/CTA finale) — è lo stesso motivo CSS riusato 6-8 volte lungo tutta la pagina, non una scenografia diversa per ogni transizione come richiesto in `05-brand-and-visual-direction.md` ("forme organiche coerenti con l'illustrazione del brand, non geometrie a blocchi" — qui è diventato comunque un blocco, solo con un bordo ondulato). |
| **Icone lineari incompatibili con lo stile 3D** | In sez. 2 "Leggi/Ascolta/Registra": il libro aperto e il microfono sono icone a contorno sottile (stroke line-art), stridenti accanto ai personaggi renderizzati in 3D pittorico pieno (gufo, unicorno) nella stessa vista. |
| **Card bianche in stile SaaS** | Sez. 2: tre righe/box bianchi con angoli arrotondati e ombra leggera, identiche a un pricing-table generico. Sez. 7 "Per i genitori": tre colonne bianche numerate 01/02/03, stesso pattern. Le due grafiche promozionali in sez. 3 e sez. 7-carosello sono inoltre incorniciate dentro un ulteriore **box bianco arrotondato stile "card prodotto"**, che è l'errore descritto nel punto successivo. |
| **Grandi fondi piatti** | Sez. 2 "Leggi/Ascolta/Registra": sfondo crema piatto, nessuna scenografia. Sez. 7 "Per i genitori" (blocco rassicurazioni): sfondo crema piatto, nessuna profondità. Sez. 6 "Lingue": sfondo lilla piatto senza ambientazione. In un sito il cui concept guida è "un viaggio nel Regno di Fiabella" (`05`), tre sezioni su otto non hanno alcuna scena. |
| **Uso delle immagini promozionali come normali screenshot** | Le 4 grafiche `public/screenshots/promo-*.webp` (già complete: logo + headline + personaggio + mockup integrato) sono reincorniciate dentro un ulteriore box bianco con bordi arrotondati in sez. 3 "Voce" e sez. 7 "Carosello" — esattamente la cosa vietata esplicitamente in `08-asset-map.md` ("non vanno mai inserite in un secondo mockup"). |
| **Copertine troppo piccole** | Nello scaffale sez. 4, le copertine reali (l'asset più importante e meglio disponibile del progetto) occupano una porzione minore della scena rispetto alla cornice ad arco che le contiene; su mobile (390px) si riducono ulteriormente, mentre l'arco decorativo mantiene le sue proporzioni. |
| **Valori rappresentati con elementi generici / sezione collassata** | Nello screenshot attuale la sezione Valori non mostra le 6 coppie valore↔storia previste in `07-final-copy.md`: si vede solo il titolo "Piccole storie, grandi valori" incollato in fondo alla sezione Storie, senza contenuto visibile sotto. Che il trattamento precedente fosse "cerchi generici" o che ora sia "sezione vuota", il risultato è lo stesso: **nessuna prova concreta del valore associato a una storia reale**, il punto centrale richiesto in `06`. |
| **CTA finale attraversata dalla barra bianca** | Nel frame `09-final.jpg`, l'header sticky (sfondo crema/rosa chiaro opaco) resta identico anche sopra la scena notturna stellata della CTA finale: taglia orizzontalmente la testa del gufo e la parte alta dell'illustrazione del castello. L'header non ha una variante scura per le sezioni notturne (Hero all'apertura, Buonanotte, CTA finale). |
| **Header o navigazione duplicati** | Nello screenshot cumulativo (`fiabella-1440.jpg`) l'header "Fiabella / Le storie / Come funziona / Per i genitori / IT / Scarica l'app" appare stampato in cima a **ognuna delle 8 sezioni**, come se fossero 8 header distinti impilati. Va verificato dal vivo con uno scroll continuo nel browser (potrebbe essere solo un artefatto del metodo di cattura screenshot-per-sezione usato in QA, che riprende l'header sticky a ogni frame) — ma **prima di dichiarare chiuso il ciclo va confermato che nella pagina reale esista un solo `<header>` nel DOM**, non una ripetizione per sezione. |
| **Personaggi finali su piattaforma verde** | CTA finale: i 5 personaggi (Guizzino, Nocciolina, Fiocco, Lina, Stella) sono allineati su un'unica piattaforma verde ellittica piena larghezza, incoerente con la scena notturna di castello e cielo stellato sopra di loro (nessun terreno notturno, nessuna coerenza di luce tra personaggi e sfondo). **Mancano inoltre le sei principesse**, esplicitamente richieste come parte del gruppo finale sia in `06` che in `07` (alt text: "Guizzino, Nocciolina, Fiocco, Lina, Stella e le sei principesse davanti al castello") — nello screenshot compaiono solo 5 figure singole, il gruppo principesse è assente. |
| **Scale e illuminazioni incoerenti** | Tra sezioni: Hero ha luce calda al crepuscolo, sez. 2/6/7 hanno sfondo piatto senza luce propria, Buonanotte ha luce notturna coerente, poi si torna a un piatto lilla in Lingue — nessuna progressione di luce come richiesto in `05` ("crepuscolo → notte → luce diurna genitori → notte finale"). Sul piano dei personaggi: Gaia/Lucy/Gioia (sez. 6) sono le uniche protagoniste **umane** del catalogo (confermato in `03-stories-and-characters.md` — non è un errore di casting), ma il loro rendering (pelle e luce fotorealistiche, resa "foto 3D lucida") è visibilmente di qualità/stile diverso dal resto del cast (gufo, unicorno, scoiattola, lumaca, stella marina, reso in stile pittorico "peluche"): è uno scarto di stile che un visitatore nota, non solo una differenza di soggetto. |

**Errori dallo screenshot NON confermati visivamente in questo ciclo** (elencati dall'utente ma non riscontrati nei file analizzati — vanno comunque tenuti come regola preventiva, non ignorati): valori rappresentati con "cerchi" letterali non sono presenti in questo screenshot (la sezione è piuttosto vuota, vedi sopra); non è possibile in questa analisi confermare se ci sia un secondo `<header>` reale nel DOM o solo un artefatto di cattura — verificare dal vivo prima del prossimo ciclo.

---

## 3-4-5-6. Griglia, altezze, posizioni e livelli — sezione per sezione

**Griglia base a 1440px** (valida per tutte le sezioni, non rinegoziabile):

- Larghezza totale riferimento: **1440px**
- Container centrato: **1160px**
- Margine laterale: **140px** per lato
- Viewport di riferimento per le altezze sotto: **1440×900** (16:10, il caso desktop più comune)
- Font titoli: **Baloo 2, peso 800** (self-hosted, copiato da `src/assets/fonts/Baloo2-800-latin{,-ext}.woff2` nel repo app — vedi `08-asset-map.md`). Font corpo: un solo sans-serif ad alta leggibilità. Non introdurre una terza famiglia.

Per ogni sezione: **altezza minima bloccata a 1440px**, **piani** (sfondo / piano intermedio / primo piano) e **posizione** di testo/dispositivo/personaggi in px rispetto al container 1160px (origine 0,0 = angolo alto-sinistra del container, non del viewport).

### 0. Header — 80px, fisso
- Sfondo: trasparente su Hero (primi 900px di scroll), diventa opaco allo scroll.
- **Bloccato**: serve una **variante scura** (sfondo `--night` semi-trasparente con blur, testo chiaro) per quando l'header è sovrapposto a Hero (prima dello scroll) e alla CTA finale/Buonanotte se mai diventasse sticky-scuro in quei tratti. La versione chiara attuale (crema/rosa) sopra scene notturne è l'errore "barra bianca" del punto 2 — non va riusata sic et simpliciter.
- Logo+wordmark: x=0, y=20, altezza logo 40px. Nav (3 link): centrati a destra, CTA "Scarica l'app": x=1160-160, larghezza 160px.

### 1. Hero — 900px (100vh a 1440×900)
- **Sfondo (piano 1)**: `hero-regno-fiabella.webp`, cover, priorità di caricamento massima.
- **Piano intermedio (piano 2)**: nessuno sfondo aggiuntivo; il castello/collina fa già parte dell'immagine di sfondo.
- **Primo piano (piano 3)**: testo (x=0, y=200, larghezza max 620px) → eyebrow, H1, sottotitolo, nota età, badge store, microcopy, tutto allineato a sinistra. Dispositivo tablet landscape con screenshot reale: x=620, y=180, larghezza 620px, leggermente ruotato (max 6° in prospettiva). Guizzino: ancorato al bordo sinistro del tablet, base a y=620 (altezza scena/erba dello sfondo, **non un'ellisse CSS aggiunta** — l'ombra/base deve già esistere nell'illustrazione dello sfondo o in un asset "ground" dedicato, vedi punto 8). Nocciolina: ancorata al bordo destro del tablet, stessa regola.
- **Divieto esplicito**: nessuna ellisse verde sotto tablet/personaggi che non faccia parte dell'illustrazione di sfondo.

### 2. Leggi, ascolta, registra — 540px (60vh)
- **Sfondo (piano 1)**: **asset scenografico dedicato da produrre** (vedi punto 8) — oggi è un piatto colore crema, va sostituito con un'illustrazione ambientata (es. angolo di cameretta/prato pomeridiano, coerente con la luce "giorno" di questa fase del viaggio).
- **Piano intermedio**: 3 blocchi asimmetrici (30/30/40% larghezza, non card bianche uniformi): "Leggi" e "Ascolta" con peso normale, "Registra" con card più grande, bordo/sfondo distinto (oro/lilla), non solo un bordo diverso.
- **Icone**: 3 micro-illustrazioni pittoriche coerenti con lo stile dei personaggi (libro aperto, nota/altoparlante, microfono) — **non icone a contorno lineare**. Vedi asset da produrre, punto 8.
- **Primo piano**: nessun personaggio isolato necessario in questa sezione.
- **Divieto**: nessun'altra card bianca stile SaaS; nessuna icona line-art.

### 3. La voce del genitore — 820px (≈91vh)
- **Sfondo (piano 1)**: gradiente/scena rosa-lilla già presente, da mantenere ma **rifinita con profondità** (texture leggera, non piatta).
- **Piano intermedio (piano 2)**: `promo-registrazione-voce.webp` usata **per intero, a piena dimensione, senza cornice bianca aggiuntiva** — x=0, y=140, larghezza 740px (60% del container, split asimmetrico 60/40 come da `06`).
- **Primo piano (piano 3)**: testo a x=820, y=100, larghezza 340px (40%). Fiocco (unicorno) ancorato al bordo destro/basso dell'immagine promo, **non sospeso su una nuvoletta bianca isolata** — se serve una base, deve essere un'ombra/pedana coerente con la scena subacquea/notturna già presente nella grafica promo, non un elemento bianco scollegato.
- **Divieto**: nessuna seconda cornice/bezel bianca attorno a `promo-registrazione-voce.webp`.

### 4. Fiabe classiche e libri illustrati + chiusura Valori — 1120px minimo (blocco Storie 760px + blocco Valori 360px)
- **Blocco Storie (760px)**:
  - **Sfondo (piano 1)**: scena "prato delle storie" (verde, già presente), da mantenere.
  - **Piano intermedio (piano 2)**: due file scrollabili di copertine reali (`public/covers/classic/*.webp`, `public/covers/books/*.webp`). Dimensione minima copertina: **168×224px** (rapporto 3:4) per le carte non centrali, **220×293px** per la carta centrale/in evidenza — non ridurre ulteriormente. Titolo storia in Baloo 2 sotto ogni copertina, badge "Gratis" sulle 3 storie gratuite.
  - **Primo piano (piano 3)**: le sei principesse in angolo basso-destro, **in piedi su una base coerente con l'erba della scena di sfondo**, non su una struttura a staccionata/scaletta fluttuante scollegata.
  - **Divieto**: nessuna cornice ad arco che riduca la copertina a meno del 70% dell'altezza disponibile della cornice stessa.
- **Blocco Valori (360px, sfondo verso i toni caldi di transizione)**:
  - Griglia 2×3 (o 3×2) con le 6 coppie reali valore↔storia da `07-final-copy.md` §5, ognuna con **micro-copertina quadrata 96×96px** della storia collegata (ritagliata dalla copertina reale, non un cerchio vuoto/icona generica) + nome valore + titolo storia.
  - **Questo blocco deve esistere ed essere visibile**: nella build attuale è collassato/assente, è un difetto da correggere prima ancora di parlare di estetica.

### 5. Modalità buonanotte — 810px (90vh)
- **Sfondo (piano 1)**: cielo notturno stellato con profondità (stelle piccole/grandi, non solo puntini uniformi) — **asset da rifinire**, oggi è un blu piatto con pochi punti.
- **Piano intermedio (piano 2)**: `promo-modalita-buonanotte.webp` per intero, centrata, x=280, y=120, larghezza 880px.
- **Primo piano (piano 3)**: Guizzino a x=160, y=560; Lina (lumaca) a x=1000, y=560. Base sotto ciascuno: **una pedana coerente con la scena notturna** (pietra, muschio, radice illuminata da luce calda) — non un'ellisse piatta viola/oro CSS.
- **Divieto**: nessuna nuvola bianca nella transizione verso la sezione successiva — se serve una schiarita, deve essere un gradiente di luce, non forme a nuvola scollegate.

### 6. Quattro lingue — 500px (55vh)
- **Sfondo (piano 1)**: **asset scenografico da produrre** — oggi piatto lilla. Ambientazione leggera (es. cielo diurno con nuvole vere disegnate in stile coerente, non frammenti bianchi casuali).
- **Piano intermedio**: pillole IT/EN/FR/ES + citazione a x=0, y=140, larghezza 560px.
- **Primo piano**: Gaia, Lucy, Gioia (asset `gaia-lucy-gioia.png`, gruppo già composto) a x=680, y=100, larghezza 480px, **in piedi su un terreno coerente con lo sfondo scenografico nuovo**, non su un'ellisse verde isolata.
- **Nota aperta**: lo scarto di stile di rendering di questo gruppo (uniche protagoniste umane, resa fotorealistica) rispetto al resto del cast va segnalato all'utente come decisione da prendere (vedi punto 8, voce 10) — Codex non deve provare a "correggerlo" da solo generando nuovi asset.

### 7. Fiabella in azione + Per i genitori — 1000px (carosello 620px + rassicurazioni 380px)
- **Blocco carosello (620px)**: le 4 grafiche promo (`promo-registrazione-voce.webp`, `promo-fiabe-e-libri.webp`, `promo-modalita-buonanotte.webp`, `promo-quattro-lingue.webp`) mostrate **intere, senza bezel/cornice bianca aggiuntiva**, in scorrimento orizzontale con frecce, dot indicator sotto.
- **Blocco rassicurazioni (380px)**: **sfondo scenografico da produrre** (oggi piatto crema) — lista orizzontale con separatori sottili (non 3 card bianche numerate), icona coerente allo stile pittorico per ciascuna delle 3 rassicurazioni reali (`07-final-copy.md` §8). Stella (stella marina) come personaggio decorativo in angolo, non sospesa isolata.
- **Divieto**: nessuna seconda cornice bianca sulle 4 promo; nessuna card numerata 01/02/03 in stile SaaS.

### 8. CTA finale — 900px (100vh)
- **Sfondo (piano 1)**: cielo notturno stellato + silhouette castello, coerente con Hero (chiusura del cerchio narrativo).
- **Piano intermedio (piano 2)**: **terreno/cortile del castello illustrato** (asset da produrre, vedi punto 8) su cui poggiano i personaggi — non un'ellisse verde piena larghezza.
- **Primo piano (piano 3)**: testo centrato x=280, y=140, larghezza 600px (eyebrow, H2, testo, badge store, chiusura oro). Riga personaggi a y=620, allineati come "foto di gruppo": Guizzino, Nocciolina, Fiocco, Lina, Stella **e le sei principesse** (oggi assenti, da reinserire) — 6-8 figure leggibili, non tutte alla stessa scala se lo spazio non basta, ma nessuna omessa.
- **Header sopra questa sezione**: usare la variante scura definita al punto "Header" — non la barra chiara che oggi taglia la scena.

### Footer — ~220px, non vh-based
- Logo, copyright, link Privacy (reale) e Contatti (reale). Termini/Supporto/Social: omessi finché non esiste una destinazione reale (vedi `10-acceptance-criteria.md`, domanda aperta #3) — non placeholder `href="#"`.

---

## 7. Asset necessari per ogni scena (già disponibili, riepilogo da `08-asset-map.md`)

| Sezione | Asset già pronti da usare così come sono |
|---|---|
| Hero | `public/backgrounds/hero-regno-fiabella.webp` (+ `-mobile.webp`), `public/characters/guizzino.png`, `nocciolina.png`, screenshot reale UI (vedi avviso data, punto 8) |
| Voce | `public/screenshots/promo-registrazione-voce.webp`, `public/characters/fiocco.png` |
| Storie | `public/covers/classic/*.webp` (10), `public/covers/books/*.webp` (13), `public/characters/principesse-gruppo.png` |
| Buonanotte | `public/screenshots/promo-modalita-buonanotte.webp`, `public/characters/guizzino.png`, `lina.png` |
| Lingue | `public/characters/gaia-lucy-gioia.png` |
| Azione+Genitori | `public/screenshots/promo-fiabe-e-libri.webp`, `promo-quattro-lingue.webp`, `public/characters/stella.png` |
| CTA finale | tutti i personaggi sopra + `principesse-gruppo.png`, sfondo notturno coerente con Hero |
| Font | Baloo 2 800, da copiare da repo app (vedi `08-asset-map.md`) |

**Regola vincolante invariata**: le 4 grafiche promo contengono già un dispositivo — mai un secondo mockup attorno a loro.

---

## 8. Asset mancanti da produrre PRIMA che Codex riprenda (bloccanti)

Nessuno di questi può essere "inventato in CSS" da Codex — vanno prodotti come file immagine/illustrazione da un designer o generati con strumento di immagine dedicato e poi consegnati come asset statici in `public/`.

1. **Sfondi scenografici** per le 3 sezioni oggi piatte: `scene-modi.webp` (sez. 2), `scene-genitori.webp` (blocco rassicurazioni sez. 7), `scene-lingue.webp` (sez. 6) — coerenti con la progressione di luce di `05-brand-and-visual-direction.md`.
2. **Set di "ground"/pedane illustrate** per i personaggi (erba diurna, pietra/muschio notturna, terreno cortile castello) — a sostituire ogni ellisse CSS oggi presente in Hero, sez. 2, Buonanotte, Lingue, CTA finale. Minimo 3-4 varianti riutilizzabili in base al contesto luce della sezione.
3. **Separatori/transizioni organiche uniche**, almeno 4-5 varianti illustrate (non un'unica onda CSS riusata) per le transizioni tra sezioni.
4. **Set icone 3D pittoriche** per Leggi/Ascolta/Registra (libro aperto, nota/altoparlante, microfono), coerenti in stile e luce con i personaggi.
5. **Micro-copertine quadrate 96×96px** per le 6 coppie valore↔storia del blocco Valori (ritaglio curato delle copertine reali già esistenti, non un nuovo asset da zero).
6. **Screenshot reale aggiornato dell'interfaccia app** per il tablet in Hero — l'attuale `appstore-screenshots/ipad-1-home.png` (repo app) è antecedente all'aggiornamento delle copertine senza testo (2026-07-14) e non è più pixel-perfect. Richiesta da girare all'utente: nuovo screenshot fresco dall'app attuale.
7. **Illustrazione "cortile del castello"** per il piano intermedio della CTA finale, a sostituire l'ellisse verde.
8. **Badge ufficiali Apple/Google** in file SVG o PNG (se non già scaricati localmente) — da collegare ai link reali già noti (`08-asset-map.md`).
9. **Variante scura dell'header** (sfondo notte semi-trasparente con blur, testo chiaro) per la sovrapposizione a Hero/Buonanotte/CTA finale.

### Decisione dell'utente, non produzione tecnica

10. **Stile di rendering di Gaia, Lucy e Gioia**: sono correttamente le uniche protagoniste umane del catalogo (non un errore), ma il loro stile di resa (fotorealistico) stona con lo stile pittorico "peluche" del resto del cast. Va deciso con l'utente se: (a) si rigenerano in uno stile coerente col resto del cast, oppure (b) si accetta lo scarto perché narrativamente giustificato (uniche bambine umane della storia). Codex non deve decidere né generare da solo una nuova versione.

---

## 9. Composizione mobile (390px di riferimento) — separata, non uno stack automatico

Regola generale (già in `09-responsive-accessibility.md`, qui ribadita come vincolo): ogni sezione ha una composizione mobile **progettata**, non ottenuta comprimendo le colonne desktop. Nessun personaggio va mai tagliato dal bordo.

| Sezione | Composizione mobile |
|---|---|
| Hero | Sfondo verticale dedicato (`hero-regno-fiabella-mobile.webp`). Ordine: eyebrow → H1 → sottotitolo → badge store → microcopy → dispositivo (scala ridotta ma leggibile, non tagliato) → Guizzino/Nocciolina ridimensionati ai lati del dispositivo, non rimossi. |
| Modi | Stack verticale, "Registra" per primo con sfondo distinto, poi Leggi/Ascolta. |
| Voce | `promo-registrazione-voce.webp` a piena larghezza sopra, testo sotto, Fiocco in primo piano non tagliato. |
| Storie | Scroll orizzontale con snap, copertine leggibili a minimo 120-140px di larghezza (non oltre questo limite di riduzione). Blocco Valori sotto, 1 colonna. |
| Buonanotte | Stessa scena in verticale, testo sopra o sotto lo scatto, Guizzino/Lina ridimensionati non tagliati. |
| Lingue | Stack: pillole sopra, quote sotto, Gaia/Lucy/Gioia in scala ridotta sotto il testo. |
| Azione+Genitori | Carosello scrollabile a swipe, rassicurazioni impilate una sotto l'altra. |
| CTA finale | Scena compressa in verticale, personaggi ridimensionati in riga ma tutti presenti (incluse le principesse), badge store sotto il testo. |

---

## 10. Elementi che Codex non deve più inventare via CSS

Lista esplicita e vincolante — se un asset richiesto qui non esiste ancora (vedi punto 8), la sezione resta bloccata finché non viene fornito, **non va sostituita con una soluzione CSS improvvisata**:

- Nessuna ellisse/ovale colorata generica come base sotto un personaggio.
- Nessuna forma "onda" CSS riusata identica come separatore tra più sezioni.
- Nessuna icona a contorno lineare (stroke-only) accanto a personaggi 3D pittorici.
- Nessuna card bianca con ombra generica in stile SaaS (né per le 3 modalità, né per le 3 rassicurazioni genitori).
- Nessuna seconda cornice/bezel/device-mockup attorno alle 4 immagini `promo-*.webp` già complete.
- Nessuna nuvola bianca decorativa aggiunta senza uno sfondo scenografico che la contestualizzi.
- Nessun elemento valore rappresentato come cerchio/pallino vuoto senza collegamento a una storia reale.
- Nessun header chiaro/crema sopra scene notturne (Hero iniziale, Buonanotte, CTA finale) senza la variante scura.
- Nessuna composizione mobile ottenuta impilando automaticamente le colonne desktop senza la specifica del punto 9.
- Nessun font oltre a Baloo 2 (titoli) + un sans-serif (corpo) — non introdurre una terza famiglia per "provare".
- Nessun personaggio, storia o dato aggiunto che non sia in `03-stories-and-characters.md` / `07-final-copy.md` / `08-asset-map.md`.
- Nessun link `href="#"` residuo (store badge, footer) — vedi `10-acceptance-criteria.md`.

---

## Prossimo passo (non per Codex)

1. Produrre/commissionare gli asset del punto 8 (bloccanti 1-9).
2. Sciogliere la domanda aperta sul rendering di Gaia/Lucy/Gioia (punto 8, voce 10) con l'utente.
3. Costruire un mockup statico (Figma o immagine) di almeno Hero, Voce, Buonanotte, CTA finale usando gli asset reali prodotti, per validare la direzione visuale **prima** di tornare al codice.
4. Solo a mockup approvato, scrivere un nuovo prompt Codex che referenzi **questo documento** come specifica letterale (posizioni, altezze, piani, asset per file name) invece di lasciare margine creativo.
