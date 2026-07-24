# 06 — Architettura definitiva della homepage

9 macro-sezioni + header + footer. Ogni sezione è specificata per essere implementabile senza ulteriori decisioni creative da parte di Codex.

---

## 0. Header (persistente, non conta tra le 9 sezioni)
- **Obiettivo**: navigazione minima, sempre accessibile, non invasiva.
- **Contenuto**: logo+wordmark Fiabella (link a `#hero`), 3 link ancora (Le storie, Come funziona, Per i genitori), CTA "Scarica l'app" (ancora a CTA finale o store link diretto).
- **Comportamento**: sfondo trasparente su Hero, diventa opaco/blur allo scroll (pattern già presente in `Header.tsx`, da mantenere).
- **Mobile**: menu a comparsa (hamburger), già presente nel CSS attuale a breakpoint 820px — mantenere.

---

## 1. Hero — "L'ingresso nel Regno di Fiabella"
- **Obiettivo**: in meno di 5 secondi comunicare cos'è l'app, mostrandola realmente in uso.
- **Titolo**: "Ogni sera, una nuova magia."
- **Sottotitolo**: "Fiabe classiche e libri illustrati da leggere, ascoltare e raccontare con la propria voce. Ogni sera, insieme."
- **Nota bene su "ascoltare"**: nel testo pubblico non scrivere mai "ascolta la narrazione" senza specificare che è la voce del genitore — per non generare l'aspettativa di un audiolibro professionale che non esiste.
- **Funzione dell'app presentata**: panoramica generale + prima prova concreta dell'interfaccia reale.
- **Asset reali**: sfondo `public/backgrounds/hero-regno-fiabella.webp` (desktop) / `hero-regno-fiabella-mobile.webp` (mobile), già presenti nel progetto sito. Dispositivo: screenshot reale UI landscape da copiare dal repo app (equivalente aggiornato di `appstore-screenshots/ipad-1-home.png` — vedi `08-asset-map.md` per il percorso preciso e l'avviso sulla data dello screenshot).
- **Personaggi**: Guizzino e Nocciolina, posizionati come guide ai lati del dispositivo, non sopra.
- **Composizione desktop**: sfondo panoramico crepuscolo/castello a tutta larghezza; a sinistra o al centro-sinistra headline + sottotitolo + CTA store; a destra (o centrata sotto al testo) il dispositivo tablet orizzontale con schermata reale, leggermente inclinato in prospettiva, con Guizzino/Nocciolina a fianco in primo piano.
- **Composizione mobile**: sfondo verticale dedicato (`hero-regno-fiabella-mobile.webp`), testo sopra, dispositivo sotto in scala ridotta ma leggibile (non tagliato), personaggi ridimensionati senza essere rimossi.
- **CTA**: badge App Store + Google Play ufficiali, link reali (`https://apps.apple.com/app/id6781650956`, `https://play.google.com/store/apps/details?id=com.fiabella.app`).
- **Microcopy sotto i badge**: "Gratis da scaricare · alcune fiabe sempre gratuite · 3 giorni di prova sull'abbonamento".
- **Animazione**: twinkle leggero delle stelle di sfondo, fade-in di testo e dispositivo in sequenza (testo prima, dispositivo 150ms dopo).
- **Transizione**: dissolve verso la sezione successiva con orizzonte/collina curva, non un taglio netto.
- **Altezza indicativa**: piena viewport (100vh) su desktop, min-height ridotto su mobile per non forzare scroll eccessivo prima del contenuto.
- **Priorità visiva**: massima.

---

## 2. Leggi, ascolta, registra — "Un rito in tre gesti"
- **Obiettivo**: spiegare le 3 modalità reali d'uso, dando peso maggiore a "registra" (funzione distintiva).
- **Titolo**: "Un piccolo rito, tre modi di viverlo."
- **Testo**: "Sfogliate insieme le pagine, lasciatevi accompagnare dall'ascolto, oppure regalate alla storia la voce più familiare che conoscete."
- **3 blocchi, non identici**:
  - "Leggi insieme" — "Sfogliate le pagine illustrate a ritmo vostro, senza fretta." (peso normale)
  - "Ascolta" — "Riascoltate le voci che avete registrato, ogni volta che volete." (peso normale)
  - "Registra la tua voce" — "La tua voce, pagina dopo pagina: la storia diventa un ricordo che resta." (peso maggiore: card più grande o evidenziata, coerente con `is-featured` già presente nel codice attuale ma da rendere davvero distintiva, non solo un bordo diverso)
- **Asset reali**: nessuna immagine complessa richiesta qui, solo iconografia semplice coerente con la palette (microfono per "registra", libro aperto per "leggi", onda/altoparlante per "ascolta") — disegnata in stile piatto coerente col brand, non emoji generiche.
- **Composizione desktop**: 3 colonne asimmetriche (es. 30/30/40%) invece di griglia uniforme.
- **Composizione mobile**: stack verticale, "Registra la tua voce" per prima (priorità narrativa) o comunque visivamente distinta con colore di sfondo diverso.
- **CTA**: nessuna propria, la sezione introduce quella successiva (link "Scopri la registrazione ↓").
- **Animazione**: reveal in sequenza (stagger) dei 3 blocchi.
- **Transizione**: leggero cambio di sfondo verso i toni della sezione voce.
- **Altezza indicativa**: media (~60vh desktop).
- **Priorità visiva**: alta.

---

## 3. La voce del genitore — sezione principale, non un dettaglio
- **Obiettivo**: dimostrare concretamente come funziona la registrazione, con dettagli reali dell'interfaccia.
- **Titolo**: "La voce che conoscono. La storia che ameranno."
- **Testo**: "Registra la tua voce mentre racconti, pagina dopo pagina. Il tuo bambino potrà riascoltarla ogni sera, anche quando non ci sei." (frase basata su copy App Store reale già approvata, adattata al web)
- **Dettagli concreti da mostrare** (fedeli al comportamento reale): indicatore microfono con pulsazione, badge "pagine registrate" (es. "12/30"), pulsante di riascolto immediato — **non disegnare una waveform come se fosse uno screenshot reale**, l'interfaccia reale non ne ha una; se si vuole un elemento sonoro grafico, va reso esplicitamente decorativo/stilizzato, non spacciato per UI autentica.
- **Asset reali**: `public/screenshots/promo-registrazione-voce.webp` (grafica promozionale completa, già mostra mockup+personaggio+testo — usare così com'è, es. come immagine principale della sezione, senza reincorniciarla) oppure — se si preferisce uno screenshot "nudo" da incorniciare ad hoc con i dettagli sopra — uno screenshot reale della UI di registrazione da recuperare dal repo app (assente ad oggi nelle cartelle esportate; segnalare come richiesta se necessario, non inventare).
- **Personaggio**: Fiocco (coerenza narrativa: la sua storia parla del potere delle parole gentili).
- **Composizione desktop**: split asimmetrico con il visual dominante (60%) e testo (40%), non 50/50 come le altre sezioni minori.
- **Composizione mobile**: visual sopra, testo sotto, Fiocco in primo piano non tagliato.
- **CTA**: nessun bottone store qui (troppo presto nel racconto); eventuale micro-link "Scopri il catalogo delle storie ↓".
- **Animazione**: pulsazione dell'icona microfono coerente con quella reale in-app.
- **Transizione**: verso i toni più chiari/naturali della sezione storie.
- **Altezza indicativa**: alta (~85-100vh desktop) — proporzionata alla sua importanza reale.
- **Priorità visiva**: massima, seconda solo alla Hero.

---

## 4. Fiabe classiche e libri illustrati
- **Obiettivo**: mostrare l'ampiezza reale del catalogo (23 storie) con copertine vere, distinguendo le due categorie.
- **Titolo**: "Fiabe classiche e libri illustrati originali."
- **Testo**: "Le fiabe che conosci da sempre, e nuove storie originali nate per Fiabella. Ogni pagina, una morale da scoprire insieme."
- **Contenuto**: due file/carousel orizzontali distinti — "Fiabe classiche" (10 copertine reali, `public/classic/<id>/cover.webp`) e "Libri illustrati originali" (13 copertine reali, `public/books/<id>/cover.webp`) — percorsi da copiare nel sito (vedi `08-asset-map.md`). Titolo storia leggibile sotto ogni copertina (le copertine reali non hanno testo stampato, va aggiunto via codice, idealmente con lo stesso font Baloo 2 usato in-app per coerenza).
- **Badge "Gratis"** visibile sulle 3 copertine gratuite (`cappuccetto-rosso`, `tre-porcellini`, `stella-barriera`).
- **Personaggio decorativo**: le sei principesse (gruppo) o Nocciolina, in angolo, non sopra le copertine.
- **Composizione desktop**: due righe scrollabili orizzontalmente (o griglia se si preferisce non-scroll), copertine in formato verticale libro (proporzione reale ~3:4).
- **Composizione mobile**: scroll orizzontale con snap, copertine leggibili a piena dimensione minima 120-140px di larghezza.
- **CTA**: nessuna store CTA qui; eventuale "Scopri tutte le storie" se in futuro esisterà una pagina dedicata (oggi non esiste, non promettere un link che non porta a nulla di reale — se non c'è una pagina interna, il link va omesso o rimandare al download app).
- **Animazione**: reveal a comparsa scalettata delle copertine.
- **Transizione**: verso toni più caldi (valori/morali).
- **Altezza indicativa**: alta (~90vh desktop, contenuto ricco).
- **Priorità visiva**: alta.

---

## 5. Valori e morali
- **Obiettivo**: dimostrare che ogni storia porta un valore concreto, non un elenco astratto.
- **Titolo**: "Piccole storie, grandi valori."
- **Testo**: "Ogni fiaba nasconde una morale vera. Un'occasione per parlarne insieme, dopo l'ultima pagina."
- **Contenuto**: 4-6 coppie valore + storia reale (es. "Pazienza — Lina e il fiore di luna", "Coraggio — Gaia e il segreto delle onde gentili", "Condivisione — Nocciolina", "Amicizia — Le 6 Principesse e il Segreto dei Colori"), non un elenco di sole parole.
- **Personaggio**: Nocciolina o Lina.
- **Composizione desktop**: griglia leggera 2×3 o 3×2, ogni riquadro con nome valore + titolo storia collegata + micro-copertina piccola.
- **Composizione mobile**: stack a 2 colonne o singola colonna scrollabile.
- **CTA**: nessuna.
- **Animazione**: reveal semplice.
- **Transizione**: verso il blu notte della sezione buonanotte.
- **Altezza indicativa**: media (~60vh).
- **Priorità visiva**: media.

---

## 6. Modalità buonanotte — scena immersiva
- **Obiettivo**: far percepire fisicamente il momento di spegnimento serale, non un banner blu con testo.
- **Titolo**: "Quando arriva la sera, Fiabella si spegne piano."
- **Testo**: "La Modalità buonanotte oscura lo schermo mantenendo solo la voce che il tuo bambino conosce. Un rituale che si spegne con dolcezza, non di colpo."
- **Dettaglio reale da rispettare**: disponibile solo in ascolto e solo se esiste già una registrazione — se il sito vuole accennarlo, farlo con leggerezza ("il passo naturale dopo aver registrato la tua voce"), non come limite da nascondere né da super-enfatizzare in negativo.
- **Asset reali**: `public/screenshots/promo-modalita-buonanotte.webp` (grafica promozionale completa) come visual principale.
- **Personaggi**: Lina + Guizzino (entrambi già associati a questa sezione nel codice attuale, scelta narrativamente valida: Guizzino ha superato la paura del buio, Lina rappresenta la calma/pazienza).
- **Composizione desktop**: scena a piena larghezza, cielo stellato con profondità, dispositivo/visual centrale o leggermente decentrato, testo sovrapposto con buon contrasto (non relegato a metà colonna stretta come oggi).
- **Composizione mobile**: stessa scena in verticale, testo leggibile sopra o sotto lo scatto, senza tagliare i personaggi.
- **CTA**: nessuna.
- **Animazione**: stelle che si accendono progressivamente, leggero dimmer della sezione stessa all'ingresso in viewport.
- **Transizione**: risalita di luminosità verso la sezione lingue.
- **Altezza indicativa**: alta (~90vh), deve "pesare" come una scena, non come una fascia.
- **Priorità visiva**: alta.

---

## 7. Quattro lingue
- **Obiettivo**: comunicare l'ampiezza multilingua con eleganza.
- **Titolo**: "Le storie viaggiano lontano."
- **Testo**: "Italiano, inglese, francese e spagnolo: la stessa magia, in quattro lingue diverse."
- **Contenuto**: selettore pillole IT/EN/FR/ES (pattern già corretto nel sito attuale) con una frase di apertura della stessa storia che cambia lingua al tap/hover (già implementato in `LanguageStory.tsx`, da mantenere).
- **Personaggi**: Gaia, Lucy e Gioia (gruppo, già associato, scelta valida — tono universale/amicizia).
- **Composizione desktop**: split, pillole+quote a sinistra, personaggi a destra.
- **Composizione mobile**: stack, pillole sopra, quote sotto, personaggi in scala ridotta.
- **CTA**: nessuna.
- **Animazione**: transizione di testo (`phraseIn`, già presente) al cambio lingua.
- **Transizione**: verso la sezione "in azione"/genitori.
- **Altezza indicativa**: media (~55vh).
- **Priorità visiva**: media.

---

## 8. Fiabella in azione + sezione genitori (unite)
- **Obiettivo**: unire la dimostrazione pratica dell'app (screenshot aggiuntivi) con la rassicurazione diretta ai genitori, evitando la ripetizione del pattern "3 card" già usato in sezione 2.
- **Titolo**: "Pensata per i più piccoli. Pensata per voi."
- **Testo**: "Un'interfaccia semplice per i bambini dai 3 ai 7 anni, pensata per essere gestita con fiducia dai genitori."
- **Contenuto**: 
  - Riga di screenshot reali aggiuntivi (`public/screenshots/promo-fiabe-e-libri.webp`, `promo-quattro-lingue.webp`, eventuali altri) in carosello o griglia.
  - 3 rassicurazioni concrete, non in card identiche alla sezione 2 ma in formato lista/riga con icona: "Le registrazioni restano sul tuo dispositivo, non vengono mai caricate online" · "Un controllo genitori protegge acquisti e abbonamento" · "Funziona anche offline, perfetta per i viaggi".
- **Personaggio**: Stella (già associato agli screenshot nel codice attuale).
- **Composizione desktop**: carosello screenshot sopra, riga di rassicurazioni sotto (layout diverso dalle card della sezione 2, es. lista orizzontale con separatori sottili).
- **Composizione mobile**: carosello scrollabile, rassicurazioni impilate.
- **CTA**: nessuna store CTA qui (arriva nella sezione finale).
- **Animazione**: carosello con autoplay lento, pausa al hover/focus, rispetto di `prefers-reduced-motion` (pattern già presente in `PromoCarousel.tsx`, da mantenere).
- **Transizione**: verso il buio della CTA finale.
- **Altezza indicativa**: alta (~80vh, contiene due blocchi).
- **Priorità visiva**: media-alta.

---

## 9. CTA finale — "Il castello è ancora acceso"
- **Obiettivo**: chiusura emozionale e memorabile, ultima spinta al download.
- **Titolo**: "La prossima storia sta per cominciare."
- **Testo**: "Porta il Regno di Fiabella nella vostra routine della buonanotte."
- **Chiusura**: "Ogni sera, una nuova magia." (ripresa della headline, colore oro, elemento di chiusura del cerchio narrativo).
- **Asset reali**: cielo notturno stellato, silhouette di castello (coerente con hero/icona app).
- **Personaggi**: gruppo misto — Guizzino, Nocciolina, Fiocco, Lina, Stella, le sei principesse (selezione dei personaggi più rappresentativi, non necessariamente tutti e 7+6, un allineamento leggibile di 5-6 figure).
- **Composizione desktop**: scena a piena larghezza, testo centrato, personaggi allineati alla base come "photo di gruppo" davanti al castello.
- **Composizione mobile**: stessa scena compressa in verticale, personaggi ridimensionati ma non tagliati/eliminati.
- **CTA**: badge App Store + Google Play ufficiali con link reali (stessi della Hero).
- **Animazione**: twinkle stelle, leggero fade-in dei personaggi in sequenza.
- **Transizione**: chiude in footer.
- **Altezza indicativa**: alta (~90vh).
- **Priorità visiva**: massima.

---

## Footer
- Logo, copyright reale ("© 2026 Fiabella. Tutti i diritti riservati."), link: Privacy (`https://fiabella.vercel.app/privacy.html`, unico link legale reale oggi disponibile — verificato nel codice app), Contatti (`mailto:pugliaprint@gmail.com`, verificato in `storeLinks.js` dell'app). Le voci "Termini"/"Supporto"/"Social" restano **domanda aperta** (vedi `10-acceptance-criteria.md`): non linkare a `href="#"` come oggi, o ometterle finché non esiste una destinazione reale.
