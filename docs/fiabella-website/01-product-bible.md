# 01 — Product Bible di Fiabella

Fonte: repository app `C:\Users\crilo\Desktop\Favole bambini` (letto direttamente: `src/data/*`, `src/lib/*`, `src/components/*`, `src/data/i18n/*`), repository sito `C:\Users\crilo\Desktop\Fiabella`, cartelle `resources/`, `appstore-screenshots/`. Nessun dato inventato: dove l'informazione non è verificabile dal codice è segnalato esplicitamente.

## Cos'è Fiabella

Fiabella è un'app mobile (iOS + Android, Capacitor su base React) pensata per il **rito della buonanotte**: un genitore e un bambino aprono insieme una fiaba classica illustrata o un libro illustrato originale, la leggono, la ascoltano, e — la funzione che distingue davvero Fiabella — **il genitore può registrare la propria voce pagina per pagina** e farla riascoltare al bambino ogni sera, anche quando non è fisicamente presente.

Non è un catalogo di audiolibri con voci professionali sintetiche o doppiatori: **l'unica "voce narrante" possibile in Fiabella è quella del genitore stesso.** Questo è il cuore emotivo del prodotto e va comunicato come tale, non come una funzione accessoria.

## Architettura reale (per context, non da esporre al pubblico)

- React + Vite + Tailwind, applicazione client-side al 100%, nessun backend proprietario.
- Persistenza locale via IndexedDB (registrazioni vocali, preferenze).
- Capacitor per il porting nativo iOS/Android.
- Tutti i contenuti (testi e immagini `.webp`) sono **bundlati nel binario a build time**: l'app funziona offline, nessuna storia viene scaricata da internet.
- Multilingua reale: italiano, inglese, francese, spagnolo — sia interfaccia sia testo narrativo di ogni storia (file dati paralleli per lingua).
- Acquisti in-app gestiti da RevenueCat (nessun prezzo hardcoded nel codice: i prezzi mostrati arrivano dallo store al momento dell'acquisto).
- Unici servizi esterni collegati: RevenueCat (acquisti) e Firebase Cloud Messaging (notifiche push). Nessun SDK di analytics, pubblicità o tracciamento nel progetto.

## A chi è rivolta

Il posizionamento comunicato dal prodotto stesso (copy App Store, contenuti) è **bambini 3-7 anni**, con i genitori come reale acquirente e utente attivo (sono loro a registrare la voce, gestire l'abbonamento, impostare lingua e profilo). Nota di precisione: le `ageRange` nei dati reali variano storia per storia — i libri illustrati originali sono tutti `3-6`, le fiabe classiche vanno da `3-7` (Cappuccetto Rosso, Tre Porcellini) fino a `6-12` (La Piccola Fiammiferaia). La fascia "3-7 anni" resta corretta come messaggio macro di posizionamento per il sito, senza dichiarare precisione clinica per singola storia.

## Il problema che risolve

Non è "intrattenere i bambini". È **rendere possibile e più semplice il rito della lettura della buonanotte**, in tre situazioni reali:
1. Il genitore è presente e vuole un momento di lettura/ascolto condiviso, senza schermi passivi da guardare (l'esperienza è pensata per essere guardata/ascoltata insieme, non un video).
2. Il genitore non può essere fisicamente presente una sera (viaggio di lavoro, turno, un secondo figlio da mettere a letto) ma vuole che il bambino senta comunque la sua voce, non quella di uno sconosciuto o di una sintesi vocale.
3. Il momento prima di dormire richiede un rituale che si spenga gradualmente (Modalità buonanotte: lo schermo si oscura ma la voce del genitore continua) invece di uno stimolo visivo che tiene svegli.

## Perché un genitore dovrebbe scaricarla — motivazioni reali, verificabili nel prodotto

1. **La voce del genitore, non un'estranea**: nessuna app concorrente nota risolve il "quando non ci sono" mantenendo la voce autentica del genitore — qui è l'unica narrazione esistente, per scelta di prodotto, non per limite tecnico da nascondere.
2. **Contenuto curato e stabile**: 10 fiabe classiche + 13 libri illustrati originali, tutti con una morale esplicita, immagini coerenti in stile, disponibili offline, in 4 lingue.
3. **Pensato per lo spegnimento serale**, non per l'attivazione: Modalità buonanotte oscura lo schermo mantenendo solo l'audio, il contrario della logica "tieni il bambino incollato allo schermo" di molte app per bambini.

## Cosa NON è Fiabella (per evitare promesse false nel sito)

- Non è un audiolibro con narrazione professionale integrata: senza una registrazione del genitore, la modalità Ascolto è semplicemente disattivata.
- Non ha profili multipli per famiglie con più figli (un solo profilo bambino per dispositivo).
- Non ha preferiti né ricerca.
- Non ha un promemoria "ora della nanna" attivabile (il codice esiste in libreria ma non è raggiungibile da nessuna schermata: non va presentato come funzione disponibile).
- Non è disponibile come sito/app web pubblica funzionante: `fiabella.vercel.app` (build web dell'app) mostra solo un invito a scaricare da store se non gira dentro l'app nativa — è distribuita solo via App Store/Google Play.

## Valori e tono da trasmettere

Ogni storia del catalogo (vedi `03-stories-and-characters.md`) porta una morale esplicita e concreta: condivisione, coraggio, pazienza, gentilezza, accettazione delle proprie differenze, collaborazione, cura dell'ambiente. Il sito deve trattare queste morali come contenuto reale e verificabile, non come parole vuote di marketing — sono scritte, letteralmente, nei testi delle storie.

Il tono di voce per il sito: caldo, concreto, mai infantile verso il genitore (il genitore è un adulto a cui ci si rivolge con rispetto, non con "wow" e punti esclamativi eccessivi), rassicurante su privacy/sicurezza (le registrazioni non lasciano mai il dispositivo), mai iperbolico su risultati educativi non dimostrabili.

## Headline attuale: "Ogni sera, una nuova magia."

Valutazione: da mantenere come headline/tagline ricorrente. È coerente con il prodotto reale (contenuto ampio, uso quotidiano/serale) e ha un tono adatto. Il rischio nel sito attuale non è la frase in sé ma il fatto che **non è seguita da una dimostrazione immediata del prodotto** (vedi `04-current-site-audit.md`): la promessa resta astratta finché l'utente non vede l'interfaccia reale. Nella nuova Hero, la headline va abbinata a un dispositivo con schermata reale visibile fin dal primo schermo.

## Proposta di valore

- **Primaria**: registra la tua voce, il tuo bambino la riascolta ogni sera anche quando non ci sei — la fiaba diventa un ricordo permanente e riascoltabile.
- **Secondaria**: un catalogo curato di fiabe classiche e libri illustrati originali, con una morale per ogni storia, utilizzabile offline in 4 lingue.

## Obiezioni dei genitori e risposte da dare nel sito

| Obiezione | Risposta basata su fatti reali |
|---|---|
| "È un'altra app che tiene mio figlio incollato allo schermo" | Modalità buonanotte spegne lo schermo mantenendo solo la voce registrata; l'uso previsto è condiviso, non passivo/da parcheggio. |
| "Le mie registrazioni vocali dove finiscono?" | Restano esclusivamente sul dispositivo (IndexedDB locale), non vengono mai caricate online — dato verificato nel codice, dichiarabile con sicurezza. |
| "Perché pagare un abbonamento per delle fiabe?" | Alcuni contenuti sono gratuiti da subito (2 fiabe classiche + 1 libro illustrato); il resto è visibile in anteprima (5 pagine) prima di decidere; abbonamento con 3 giorni di prova gratuita. |
| "Funziona quando siamo in viaggio senza connessione?" | Sì, tutti i contenuti sono scaricati con l'app, nessuna storia richiede internet per essere letta o ascoltata. |
| "Mio figlio può comprare cose per sbaglio?" | Parental gate (domanda matematica) protegge sia l'apertura del paywall sia la gestione dell'abbonamento. |

## Parole da usare / da evitare

**Usare**: voce, ricordo, rito, insieme, ogni sera, morale, curato/a, offline, gratuito da subito, prova gratuita.
**Evitare**: promesse pedagogiche non dimostrate ("migliora il linguaggio", "sviluppa l'intelligenza"), superlativi vuoti ("la migliore app di sempre"), linguaggio da app "educativa/didattica" scolastica, toni infantili rivolti al genitore ("Ciao mamme e papà!! 🎉").
