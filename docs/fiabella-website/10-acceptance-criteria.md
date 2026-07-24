# 10 — Criteri di accettazione

## Criteri funzionali (verificabili)

1. `npm run lint` e `npm run build` completano senza errori nel repo sito.
2. `npm run dev` avvia il sito e la home italiana (`/it`) risponde 200.
3. La Hero mostra un dispositivo con una schermata reale dell'app (non solo illustrazione/testo) fin dal primo viewport, su desktop e mobile.
4. La sezione storie mostra le copertine reali copiate da `08-asset-map.md` (23 storie totali: 10 fiabe classiche + 13 libri illustrati), non le immagini isolate dei personaggi. Le 3 storie gratuite (`cappuccetto-rosso`, `tre-porcellini`, `stella-barriera`) hanno un badge "Gratis" visibile.
5. La sezione voce/registrazione ha un'altezza e un peso visivo maggiori delle sezioni minori (valori, genitori) — verificabile confrontando l'altezza renderizzata delle sezioni a 1280px.
6. Nessun link punta a `href="#"`: i badge store puntano a `https://apps.apple.com/app/id6781650956` e `https://play.google.com/store/apps/details?id=com.fiabella.app`; il link Privacy punta a `https://fiabella.vercel.app/privacy.html`; il link Contatti a `mailto:pugliaprint@gmail.com`.
7. Le 4 grafiche promozionali (`public/screenshots/promo-*.webp`) non sono inserite dentro un secondo mockup dispositivo.
8. Nessun overflow orizzontale della pagina alle 7 larghezze indicate in `09-responsive-accessibility.md` (360, 390, 768, 1024, 1280, 1440, 1600px).
9. Nessun personaggio tagliato dal bordo del viewport in nessuna delle larghezze verificate.
10. `prefers-reduced-motion: reduce` disattiva/riduce tutte le animazioni introdotte (verificabile via DevTools "Emulate CSS media feature prefers-reduced-motion: reduce").
11. Tutte le immagini informative hanno `alt` non vuoto; le immagini decorative hanno `alt=""`.
12. Navigazione completa da tastiera (Tab/Invio/Spazio) su nav, badge store, tab lingua, carosello, con focus sempre visibile.
13. Un solo `<h1>` nella pagina (in Hero), heading gerarchico corretto nelle sezioni successive.

## Verifica visiva obbligatoria (dal brief utente, non negoziabile)

Codex deve, prima di dichiarare concluso il lavoro:
1. Avviare il sito in locale.
2. Produrre screenshot completi della homepage a ciascuna delle 7 larghezze indicate.
3. Confrontare ogni screenshot con le specifiche di `06-homepage-architecture.md` (sezione per sezione: titolo corretto, asset corretto, composizione corretta).
4. Correggere autonomamente ogni scostamento trovato (testo tagliato, immagine mancante, sezione con layout desktop non adattato).
5. Ripetere il ciclo screenshot → confronto → correzione finché il risultato è coerente con la specifica.
6. La build che funziona senza errori **non è sufficiente**: la qualità grafica del risultato finale è un criterio di accettazione a sé, non secondario.

## Domande aperte da confermare con l'utente (non decidibili dai soli dati di repository)

1. **Prezzi abbonamento**: i valori 4,99 €/mese e 39,99 €/anno con 3 giorni di prova sono noti da memoria di progetto ma non sono scritti nel codice (vengono letti dallo store a runtime) — confermare che siano ancora i prezzi correnti prima di pubblicarli nel sito, o evitare di scrivere cifre esatte e usare formulazioni tipo "a partire da" / rimandare il prezzo preciso allo store.
2. **Dominio di pubblicazione del sito**: il progetto Next.js in `C:\Users\crilo\Desktop\Fiabella` non risulta ancora collegato a un dominio pubblico verificato in questa analisi (il dominio `fiabella.vercel.app` risulta invece assegnato al progetto Vercel dell'app stessa, non al sito Next.js) — va chiarito con l'utente su quale dominio/progetto Vercel verrà pubblicato il sito, per evitare conflitti.
3. **Voci footer senza destinazione reale** ("Termini", "Supporto", "Social"): rimuoverle temporaneamente dal footer, oppure l'utente vuole fornire i link reali (es. pagina Termini esiste già da qualche parte? profili social esistono?) prima della pubblicazione.
4. **Badge store ufficiali**: se l'utente ha già i file SVG/PNG ufficiali Apple/Google badge scaricati da qualche parte, vanno forniti; altrimenti Codex dovrà usare la risorsa badge ufficiale pubblica per sviluppatori (non ricreare il badge da zero via CSS testuale come oggi).
5. **Screenshot Hero aggiornato**: gli screenshot reali disponibili (`appstore-screenshots/ipad-1-home.png`) risalgono a prima dell'aggiornamento delle copertine senza testo (2026-07-14) — va deciso se procedere con questi (validi per stile/layout generali) o attendere uno screenshot fresco dall'app corrente.
6. **Localizzazione del sito in 4 lingue**: il sito comunica "4 lingue" riferendosi all'app, ma le pagine `/en`, `/fr`, `/es` del sito stesso sono solo placeholder non tradotti — va confermato che questa fase riguardi solo la versione italiana della homepage (come da questa documentazione) e che la traduzione del sito sia un lavoro successivo separato.
7. **Cartella `fiabella-codex-assets-v1/`**: duplicato residuo nel repo sito — confermare se l'utente vuole che venga rimossa o lasciata (non blocca il lavoro, ma va segnalata come rischio di confusione futura).
