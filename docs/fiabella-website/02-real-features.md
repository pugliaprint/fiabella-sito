# 02 — Funzioni reali (verificate nel codice sorgente)

Fonte: lettura diretta di `src/components/`, `src/lib/`, `src/utils/`, `src/data/i18n/*.js` nel repository `C:\Users\crilo\Desktop\Favole bambini`. Stato al momento dell'analisi. Legenda: ✅ implementata completa · 🟡 parziale/con limiti · ⛔ non presente · 🚫 presente nel codice ma non da comunicare.

## ✅ Lettura (modalità "Leggi")
- **Cosa permette**: sfogliare una storia a schermo intero, immagine + testo in overlay, swipe touch, tap sulle zone (20% sinistra = pagina precedente, 80% destra = avanti, centro = mostra/nasconde testo), frecce prev/next, selettore rapido di pagina con filmstrip di miniature.
- **Dove**: `BookViewer.jsx`, `ClassicViewer.jsx`, `SlidePickerSheet.jsx`.
- **Beneficio bambino**: autonomia nello sfogliare, ritmo libero, niente autoplay che lo trascina.
- **Beneficio genitore**: può leggere ad alta voce seguendo le pagine insieme al bambino, senza fretta imposta da un timer.
- **Comunicare nel sito**: sì — sezione "Leggi insieme"/Hero.
- **Limiti/precisazioni**: nessun auto-avanzamento a timer in lettura; transizione a dissolvenza tra pagine, non un vero carosello animato.

## ⛔ Narrazione professionale / voce sintetica
- Non esiste alcuna voce narrante integrata (né audio preregistrato professionale, né text-to-speech). L'unico audio riproducibile in modalità Ascolto sono le registrazioni fatte dal genitore.
- **Da NON dichiarare** come "narrazione professionale" o "audiolibro narrato": sarebbe falso. Va sempre presentato come "ascolta con la tua voce registrata".

## ✅ Registrazione voce del genitore — funzione distintiva principale
- **Cosa permette**: registrare la propria voce pagina per pagina mentre si racconta la storia; registrazione continua opzionale che prosegue automaticamente voltando pagina; cancellazione e nuova registrazione senza limiti; anteprima di riascolto immediato; contatore "pagine registrate su totale" visibile nelle librerie.
- **Dove**: `src/utils/recordingStorage.js`, logica in `BookViewer.jsx`/`ClassicViewer.jsx` (modalità `record`).
- **Beneficio bambino**: riascolta la voce familiare quando vuole, anche più volte, anche senza il genitore presente.
- **Beneficio genitore**: lascia un ricordo vocale concreto e riutilizzabile; nessuna competenza tecnica richiesta (un tasto microfono).
- **Comunicare nel sito**: sì, come una delle sezioni più importanti dell'intera homepage — non un dettaglio minore.
- **Limiti/precisazioni**: registrazione **per pagina**, non un unico file per l'intera storia. Nessuna vera onda audio (waveform) durante la registrazione: l'interfaccia reale mostra un pulsante microfono pulsante e un indicatore "REC" lampeggiante, non un grafico a onde — se il sito mostra un'onda audio dev'essere una libertà grafica dichiaratamente decorativa, non uno screenshot spacciato per reale.
- **Dato di fiducia da comunicare, verificato nel codice**: le registrazioni restano **esclusivamente sul dispositivo** (IndexedDB locale), non vengono mai caricate su un server. Nessuna chiamata di rete esiste nel codice di `recordingStorage.js`.

## ✅ Modalità buonanotte
- **Cosa permette**: attivabile solo in modalità Ascolto e solo se esiste già una registrazione per la prima pagina della storia; oscura progressivamente lo schermo (prima vista attenuata con barra di avanzamento, poi "blackout" completamente nero), mentre l'audio della voce registrata continua a scorrere pagina dopo pagina; mantiene lo schermo acceso ma scuro (wake lock) così il device non si blocca da solo.
- **Dove**: `src/components/common/NightModeScreen.jsx`.
- **Beneficio bambino**: si addormenta senza la luce dello schermo negli occhi, mantenendo solo la voce nota.
- **Beneficio genitore**: rituale serale più naturale, non serve restare a spegnere manualmente nulla.
- **Comunicare nel sito**: sì, come scena immersiva dedicata (non una fascia colorata generica).
- **Limiti/precisazioni**: disponibile solo se esiste già almeno una registrazione — va presentata come naturale prosecuzione della funzione di registrazione, non come funzione indipendente.

## ✅ Quattro lingue
- **Cosa permette**: italiano, inglese, francese, spagnolo — cambia sia l'interfaccia sia il testo scritto di ogni storia (esistono file dati narrativi separati per lingua, stessi id/ordine).
- **Dove**: `src/lib/LanguageContext.jsx`, `src/data/i18n/{it,en,fr,es}.js`, `books.*.js`/`classicTales.*.js`.
- **Beneficio bambino**: può ascoltare/leggere la stessa storia familiare in un'altra lingua (utile anche per famiglie bilingue o esposizione precoce).
- **Beneficio genitore**: un'unica app per famiglie con lingue diverse in casa o in viaggio.
- **Comunicare nel sito**: sì.
- **Limiti/precisazioni**: le registrazioni vocali del genitore **non cambiano con la lingua** (sono legate a id-storia + numero pagina, non alla lingua): se il genitore registra in italiano e il bambino guarda in inglese, sentirà comunque la voce del genitore che racconta in italiano mentre legge il testo in inglese. Non presentare come "puoi registrare la tua voce in 4 lingue diverse in automatico" — è tecnicamente possibile solo se il genitore registra manualmente più volte, ma non è una funzione di traduzione automatica della voce.

## ✅ Dimensione del testo
- 3 livelli (piccolo/medio/grande), regolabile dal viewer o dal Profilo, persistita tra sessioni.
- **Dove**: `src/lib/FontSizeContext.jsx`.
- **Beneficio**: accessibilità di lettura per bambini più piccoli o genitori che leggono ad alta voce.
- **Comunicare nel sito**: opzionale, dettaglio minore non da headline, può comparire in una lista di funzioni secondarie/FAQ.

## 🟡 Profilo bambino (singolo, non multiplo)
- Un solo profilo per dispositivo: nome, avatar (femminuccia/maschietto), lingua, dimensione testo, stato abbonamento.
- **Dove**: `src/components/account/ProfilePage.jsx`, `src/components/Onboarding.jsx`.
- **Comunicare nel sito**: solo in modo generico ("personalizza il profilo del tuo bambino"), **senza mai affermare "profili multipli per più figli"** — sarebbe falso, non esiste.

## ✅ Parental gate
- Domanda matematica casuale con tastierino numerico custom, protegge apertura paywall e gestione abbonamento.
- **Dove**: `src/components/common/ParentGateModal.jsx`.
- **Comunicare nel sito**: sì, come elemento di rassicurazione per i genitori (sezione genitori/FAQ), non serve enfatizzarlo in Hero.

## ✅ Offline-first
- Tutti i contenuti (immagini, testi) sono bundlati nel binario dell'app, nessuna storia richiede connessione per essere letta/ascoltata/registrata.
- **Comunicare nel sito**: sì, utile per obiezione "viaggi/aereo/zone senza rete".

## 🟡 Screenshot/registrazione schermo bloccati — solo Android
- Attivo solo su Android, solo durante la lettura di una storia (non nel resto dell'app), tramite `FLAG_SECURE` nativo.
- **Comunicare nel sito**: no, è un dettaglio tecnico di protezione contenuti, non un beneficio da vendere al genitore.

## ✅ Abbonamento Fiabella Premium
- **Gratis da subito**: 2 fiabe classiche (Cappuccetto Rosso, I Tre Porcellini) e 1 libro illustrato (La stella e la Grande Barriera), completamente accessibili in lettura, ascolto e registrazione.
- **Anteprima gratuita sulle storie a pagamento**: prime 5 pagine leggibili senza abbonamento; oltre la 5ª pagina, e per ascolto/registrazione, serve Premium.
- **Piani**: mensile e annuale, con **3 giorni di prova gratuita condivisa** (un solo trial totale indipendentemente dal piano scelto, garantito dalla configurazione dello store, non dal codice). I prezzi reali non sono scritti nel codice: vengono mostrati dinamicamente da App Store/Google Play tramite RevenueCat. Valori indicativi noti da configurazione store (da confermare come attuali prima della pubblicazione): 4,99 €/mese, 39,99 €/anno.
- **Comunicare nel sito**: sì, in una sezione o FAQ dedicata, con linguaggio onesto ("alcuni contenuti gratuiti, accesso completo con abbonamento"), mai nascondendo che è un abbonamento ricorrente.

## ⛔ Preferiti — non presente
Nessun meccanismo per salvare storie preferite nel codice. Non promettere questa funzione nel sito.

## ⛔ Ricerca — non presente
Nessuna barra di ricerca o filtro testo tra le storie. Non promettere questa funzione nel sito.

## 🚫 Promemoria "ora della nanna" — codice presente ma non attivabile
Esistono funzioni pronte in `src/lib/bedtimeReminder.js` e stringhe di traduzione, ma **nessuna schermata dell'app le rende raggiungibili dall'utente**. Non è una funzione disponibile oggi: non va presentata nel sito come funzione attiva.

## 🚫 Codice di sblocco nascosto — non da menzionare pubblicamente
Esiste un codice (`UNLOCK_CODE`) per sbloccare Premium gratuitamente via pressione prolungata sull'avatar o parametro URL, pensato per uso interno/test. Non deve comparire in nessuna forma nel sito pubblico.

## Riepilogo funzioni da mettere in evidenza nel sito (in ordine di importanza reale)

1. Registrazione voce del genitore + riascolto (funzione distintiva primaria)
2. Modalità buonanotte (conseguenza naturale della funzione voce)
3. Catalogo: 10 fiabe classiche + 13 libri illustrati originali, ciascuno con una morale
4. Lettura condivisa, offline, senza necessità di connessione
5. Quattro lingue (interfaccia + testo delle storie)
6. Alcuni contenuti gratuiti da subito + prova gratuita 3 giorni sull'abbonamento
