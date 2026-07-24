# 12 — Ricostruzione della direzione visiva della homepage (prompt operativo per Codex)

> Questo documento **supersede la sola articolazione in 9 sezioni** di `06-homepage-architecture.md` (ora sono 8, vedi sezione 4) e la sostituisce come riferimento primario per il layer visivo. Contenuti, testi, dati, personaggi assegnati e regole asset restano quelli di `01`-`11`: qui non si ripete la Product Bible, si corregge **come viene messo in scena**. Consulta comunque `03` (storie/personaggi), `07` (testi), `08` (asset) e `09` (responsive/accessibilità) per ogni dettaglio non ripetuto qui.

## 0. Cosa è successo e perché questo prompt esiste

La prima implementazione (`components/HomePage.tsx` + `app/globals.css`, verificati e letti integralmente in questa analisi) ha seguito correttamente contenuti, dati e testi del prompt precedente, ma **non ha risolto il problema strutturale originario**: la homepage resta una sequenza di 9 fasce colorate uguali (`.section{padding-block:124px}` + un solo background per sezione), senza profondità, senza transizioni tra ambienti, con i personaggi in `position:absolute` senza alcun piano d'appoggio. Il layer dati è corretto e va preservato; il layer visivo va ricostruito.

## 1. Cosa mantenere assolutamente (non toccare, non re-implementare)

- `data/stories.ts`, `data/assets.ts`, `data/characters.ts` — dati corretti, copertine reali già collegate (23 storie, `free` sulle 3 gratuite).
- `content/it.json` e il sistema di routing `app/[locale]/` — SEO, `sitemap.ts`, `robots.ts`, metadata.
- Tutti gli asset fisici già presenti in `public/` (brand, characters, backgrounds, screenshots, covers) — nessun asset nuovo da inventare, solo da mettere in scena diversamente.
- La logica sottostante di `LanguageStory.tsx` (cambio frase per lingua) e di `Reveal.tsx` (reveal on-scroll con rispetto di `prefers-reduced-motion`) — il **markup/CSS** di presentazione va rivisto, la logica funzionale no.
- Il font display **Baloo 2** già caricato (`--heading: var(--font-baloo)`) e il sans-serif **Inter** per il corpo — la coppia tipografica è corretta, non va sostituita: va corretta la gerarchia di dimensioni/pesi in punti specifici (sezione 8).

## 2. Cosa eliminare esplicitamente

- `.mode-grid` / `.mode-card` così come sono (3 riquadri quasi identici) — sostituire con l'esperienza a tab di sezione 5.2.
- `.value-list` / `.value-item` (griglia di rettangoli 66px+testo) — sostituire con la libreria/costellazione di sezione 5.4.
- `.values-companion` con posizionamento isolato (`margin:26px 0 -70px 15%` dentro la colonna testo, staccato dal contenuto) — Nocciolina deve toccare/indicare un elemento reale della nuova composizione valori.
- La riga `.night-stars` di caratteri unicode (`· ✦ · · ✧ · ✦ ·`) — sostituire con un vero campo stellare a più livelli (sezione 5.5).
- Lo sfondo `url("/backgrounds/app-showcase.webp")` a bassa opacità dietro alla sezione genitori/carosello (`.parents` background attuale) — vietato esplicitamente, sostituire con sfondo calmo e ad alto contrasto (sezione 5.7).
- `princesses` da `.final-cast` — le sei principesse compaiono **una sola volta**, nella sezione storie (sezione 5.4), non anche in CTA finale.
- Il pattern `padding-block: 124px` uniforme su tutte le `.section` — ogni sezione deve avere un'altezza proporzionata al proprio peso reale (indicazioni per sezione sotto).
- Il posizionamento `position:absolute` "libero" di `.hero-character`, `.voice-fiocco`, `.bedtime-cast` senza alcun elemento di piano sotto ai piedi — ogni personaggio deve poggiare su una forma disegnata (collina, ramo, cuscino, roccia, nuvola — vedi tabella personaggi in sezione 7).
- Il bug di crop in `.promo-card`: manca un `aspect-ratio` coerente con le immagini reali (1672×941), causando testo tagliato (es. "Fiabe" → "abe"). Va corretto, non aggirato nascondendo la didascalia.

## 3. Concetto guida: un mondo unico continuo

La homepage non è una lista di sezioni: è un **attraversamento continuo del Regno di Fiabella**, dal crepuscolo davanti al castello fino alla notte stellata finale, passando per: prato della lettura → radura della voce → biblioteca delle storie/sentiero dei valori → crepuscolo che scende → notte e buonanotte → cielo delle lingue/storie in viaggio → area calma dei genitori → castello notturno finale.

**Regola per ogni giunzione tra due sezioni** (7 giunzioni totali nella nuova struttura a 8 sezioni): deve esistere un elemento di passaggio organico — una collina in SVG che prosegue nella sezione successiva, un ramo che entra dall'alto, una fila di nuvole che sfumano, un sentiero di libri/stelle. Vietato: un taglio netto di colore, o la stessa identica onda/curva riusata come separatore universale per tutte le giunzioni (oggi esiste un solo `.soft-divider`, va moltiplicato e reso specifico per ogni passaggio, con forma diversa a seconda degli ambienti che collega).

**Ogni macro-sezione deve avere, verificabile nel markup/CSS**: uno sfondo (gradiente/immagine atmosferica), un piano intermedio (elemento decorativo a media profondità — nuvola, collina, ramo), un elemento in primo piano (personaggio o oggetto che "sta davanti" a tutto, con ombra/luce coerente), il contenuto (testo+asset funzionale), un punto focale chiaro (l'occhio deve sapere dove guardare per primo).

## 4. Struttura definitiva — 8 macro-sezioni

1. **Hero**
2. **Leggi, ascolta e registra** (esperienza a tab, non 3 card)
3. **La voce che conoscono** (sezione dominante)
4. **Il mondo delle storie e dei valori** (fusione libreria + valori)
5. **Modalità buonanotte** (scena immersiva)
6. **Quattro lingue e app in azione** (fusione lingue + carosello promozionale)
7. **Pensata per i più piccoli, pensata per voi** (genitori, ricostruita, autonoma)
8. **CTA finale**

(Header e Footer restano fuori conteggio, mantenuti come impalcatura — vedi sezione 9 per le modifiche puntuali richieste anche lì.)

---

## 5. Specifica per sezione

### 5.1 Hero
- **Altezza**: 90-100vh su desktop (oggi `min-height:940px` fisso — passare a un'altezza legata al viewport, non a un pixel fisso, per restare scenografica su schermi più alti).
- **Composizione**: testo a sinistra (mantenere `.hero-copy`), tablet orizzontale grande a destra come secondo elemento più importante dopo il titolo (mantenere `TabletPreview`/`AssetFrame` con `assets.app.home`, `/app/fiabella-home-ipad.png`, già reale e leggibile).
- **Piano d'appoggio per i personaggi**: aggiungere un elemento di primo piano (collina/sentiero illustrato in CSS/SVG, non serve un nuovo asset immagine) sotto il gruppo tablet+personaggi, così Guizzino e Nocciolina risultano appoggiati e non incollati agli angoli del riquadro tablet. Fiocco può comparire qui in lontananza, parzialmente dentro il paesaggio di sfondo (non fluttuante isolato) — se non c'è spazio compositivo pulito per inserirlo senza affollare, ometterlo dall'Hero (comparirà comunque, come da assegnazione già stabilita, nella sezione 5.3).
- **Headline**: mantenere "Ogni sera, una nuova magia." — verificare che a 1600px il rapporto tra dimensione H1 e larghezza del tablet resti bilanciato (oggi `hero-grid` usa `minmax(360px,.82fr) minmax(560px,1.18fr)`, va bene come proporzione, verificare in screenshot reale).
- **Badge store**: portare `.store-badges img` da 50px a **minimo 56px** su desktop (60px in Hero/CTA finale specificamente, dato che sono le uniche due sezioni con vera intenzione di conversione), mantenendo leggibilità del logo ufficiale.
- **Aggiungere**: un indicatore di scroll discreto (freccia o linea animata verso il basso) in fondo alla sezione, disattivato con `prefers-reduced-motion`.

### 5.2 Leggi, ascolta e registra — da 3 card a esperienza unica
- **Elimina** `.mode-grid`/`.mode-card`.
- **Costruisci** un componente client (`ModeSwitcher` o nome equivalente) con stato locale (`read | listen | record`, default `record` dato che è la modalità da evidenziare): un pannello centrale (libro aperto stilizzato o riquadro tipo dispositivo) che cambia contenuto/colore accento in base al tab selezionato; tab/capitoli laterali "Leggi", "Ascolta", "Registra la tua voce" con Guizzino ad accompagnare "Leggi", Nocciolina "Ascolta", Fiocco "Registra".
- **Colore accento per modalità**: Leggi = viola (`--purple`), Ascolta = lilla (`--lilac`), Registra = oro (`--gold`, coerente con l'enfasi già usata altrove per gli elementi più importanti).
- **Registra** resta visivamente il tab più marcato (dimensione tab leggermente maggiore o badge "la funzione più amata"/equivalente, non solo un bordo colorato).
- **Mobile**: carosello touch, una modalità visibile alla volta con swipe, dot indicator, stesso stato condiviso col componente desktop (non due implementazioni separate).
- **Altezza**: proporzionata al contenuto reale del pannello, non un valore fisso identico alle altre sezioni.

### 5.3 La voce che conoscono — seconda sezione più importante dopo la Hero
- **Asset**: `assets.promos.recording` (`/screenshots/promo-registrazione-voce.webp`) è una grafica promozionale **già completa** (logo+headline+personaggio+mockup integrato) — trattala come immagine editoriale dominante, ingrandita rispetto a oggi (oggi è confinata in una colonna `0.88fr` di `.feature-grid`, va portata a occupare la maggioranza della larghezza disponibile, es. 60-65% invece di ~44%).
- **Non fabbricare uno screenshot falso**: non esiste uno screenshot "nudo" reale dell'interfaccia di registrazione nel repository — non disegnare una waveform e presentarla come se fosse un'interfaccia autentica catturata dall'app. È accettabile un elemento grafico dichiaratamente decorativo (barre d'onda stilizzate animate, coerenti con `.mic-pulse` già presente) accanto o sopra l'immagine editoriale, purché il tratto visivo (stile flat/illustrato, non fotorealistico da screenshot) renda chiaro che è un'aggiunta decorativa e non un secondo screenshot.
- **Fiocco**: accanto al dispositivo/immagine o su una piccola nuvola, con dimensione coerente rispetto alla scala della grafica promo (non più grande del personaggio già presente dentro l'immagine stessa, per evitare incoerenze di scala).
- **Elemento di collegamento narrativo**: piccole stelle/particelle che visivamente collegano l'icona del microfono al concetto di "storia" (es. una scia di puntini luminosi dal microfono verso il libro/testo) — funzione narrativa dichiarata, non decorazione casuale.
- **Testi**: mantenere quelli già in `content/it.json` (`voice.title`, `voice.text`, `voice.detail`, `voice.privacy`) — sono corretti, il problema era solo lo spazio/peso concesso all'immagine.

### 5.4 Il mondo delle storie e dei valori — fusione, sezione ricca
- **Elimina** la griglia uniforme attuale di `story-card` tutte a `flex:0 0 205px` e la griglia `.value-list` separata.
- **Costruisci** una "biblioteca fiabesca": 3-4 copertine reali grandi e completamente leggibili in primo piano (usa `classicStories`/`illustratedBooks` da `data/stories.ts`, già corrette), altre copertine parzialmente visibili ai lati/dietro (sovrapposizione con profondità, es. scala/opacità/`z-index` decrescenti), selettore "Fiabe classiche / Libri illustrati" che filtra le copertine in primo piano con una transizione morbida.
- **Le sei principesse**: l'asset `principesses` (`public/characters/principesse-gruppo.png`) compare **una sola volta in tutta la homepage**, qui, come elemento scenografico laterale (es. "sul balcone della biblioteca" — un piano rialzato illustrato a lato dello scaffale) — **rimuovilo da `.final-cast`** (vedi 5.8).
- **Valori**: integra `valueStories` (già presente in `data/stories.ts`, 6 coppie valore+storia) come una "costellazione" collegata alla storia in evidenza — quando una copertina è selezionata/in primo piano, il valore corrispondente si illumina o viene evidenziato tra i 6 punti; alternativa equivalente accettabile: medaglioni luminosi disposti lungo un sentiero decorativo sotto lo scaffale, collegati da una linea sottile, ciascuno con etichetta valore+titolo storia leggibile anche senza interazione (non solo su hover, per accessibilità touch).
- **Nocciolina**: deve toccare/interagire fisicamente con un elemento della costellazione valori (es. seduta accanto a un medaglione, non fluttuante isolata in un angolo separato dal resto del contenuto).
- **CTA**: pulsante "Scopri le storie" — se non esiste ancora una pagina/catalogo dedicato nel sito, il pulsante deve scorrere fino a questa stessa sezione evidenziandola (ancora interna), non puntare a una pagina inesistente.

### 5.5 Modalità buonanotte — scena immersiva, non fascia blu
- **Elimina** `.night-stars` (riga di caratteri unicode) come unico elemento "notte".
- **Costruisci** una vera scena a più piani: campo stellare con stelle di dimensioni/luminosità variabili (non una singola riga di testo), un bagliore di lanterna che si accende all'ingresso in viewport, una luna (forma CSS/SVG semplice, coerente con l'icona ufficiale dell'app), rallentamento percepito delle animazioni della sezione (durate più lunghe rispetto alle altre sezioni, per comunicare calma).
- **Dispositivo**: `assets.promos.bedtime` (`/screenshots/promo-modalita-buonanotte.webp`) va incorniciato in un trattamento "a dispositivo" grande e centrale, non un semplice riquadro arrotondato in una colonna stretta come oggi — stessa importanza compositiva del tablet della Hero, non un'immagine di supporto.
- **Personaggi**: Guizzino vicino a una forma illustrata di coperta/cuscino (piano d'appoggio esplicito, non fluttuante), Lina con un bagliore/alone luminoso intorno al guscio (radial-gradient dietro l'asset, non modificare il PNG).
- **Titolo**: mantieni "Quando arriva la sera, Fiabella si spegne piano." (già in `content/it.json`, coerente).

### 5.6 Quattro lingue e app in azione — fusione
- **Mantieni** la logica di `LanguageStory.tsx` (tab IT/EN/FR/ES, frase che cambia) — il problema non è la funzione ma lo spazio vuoto intorno.
- **Aggiungi**: un elemento "globo fiabesco" stilizzato (illustrazione semplice coerente con la palette, non serve un asset fotorealistico) accanto ai tab lingua, e riposiziona Gaia/Lucy/Gioia (`gaiaLucyGioia`) in modo che le tre bambine guardino/indichino visivamente verso l'area lingua/globo, non semplicemente affiancate come oggi.
- **Fondi qui il carosello promozionale** (oggi in `.parents`): usa `promoAssets` (le 4 immagini in `assets.promos`) in un **carosello cinematografico**: una slide principale grande e centrata, slide laterali parzialmente visibili ai bordi (effetto "peek"), frecce prev/next, dot indicator, gesture touch su mobile, controlli con `aria-label` reali.
- **Correggi il bug di crop**: ogni card del carosello deve avere `aspect-ratio: 1672 / 941` (le dimensioni reali dichiarate in `data/assets.ts`) sul contenitore, con l'immagine a `object-fit: contain` oppure un contenitore che rispetti esattamente quel rapporto — nessuna didascalia o headline dentro le immagini promo deve mai risultare tagliata (verifica visiva obbligatoria in sezione 10).

### 5.7 Pensata per i più piccoli, pensata per voi — genitori, ricostruita
- **Elimina** lo sfondo `app-showcase.webp` a bassa opacità dietro al contenuto.
- **Nuovo sfondo**: superficie calma e chiara (crema/carta, eventualmente un gradiente sottile a due tonalità vicine), **alto contrasto** per il testo, coerente con l'idea "qui il genitore deve leggere con fiducia, senza rumore visivo".
- **3 benefici concreti** (testi già definiti in `07-final-copy.md`/`content/it.json`): non riproporre lo stesso pattern a card di `.mode-grid`. Soluzione equivalente: tre pannelli editoriali integrati lungo un percorso orizzontale (es. tre "pagine" leggermente sfalsate in profondità/rotazione minima, non tre rettangoli identici allineati), oppure tre blocchi con tipografia editoriale (numero/icona piccola + testo) separati da una linea sottile invece che da un bordo-card.
- Il carosello screenshot **non è più qui** (spostato in 5.6): questa sezione resta dedicata solo a testo/rassicurazione, più leggera e "respirabile" rispetto a oggi.

### 5.8 CTA finale
- **Elimina** `princesses` da `.final-cast`. Personaggi ammessi qui: **solo** Guizzino, Nocciolina, Fiocco, Lina, Stella.
- **Piano d'appoggio**: aggiungi una striscia illustrata di collina/erba in primo piano davanti al castello, su cui i 5 personaggi sono allineati come "foto di gruppo" — non una griglia CSS astratta (`grid-template-columns: 0.72fr 0.72fr 1.8fr 0.72fr 0.72fr` senza alcun terreno sotto, come oggi).
- **Badge store**: stessa dimensione maggiorata della Hero (minimo 56-60px).
- **Chiusura**: "Ogni sera, una nuova magia." in oro, mantenuta.
- Questa sezione, insieme alla Hero, deve essere una delle due più forti dell'intera pagina — verificalo confrontando peso visivo/altezza/ricchezza compositiva con le sezioni minori (5.7 in particolare deve risultare visibilmente più leggera).

## 6. Header e Footer — modifiche minori

- Header: nessuna ricostruzione necessaria, verificare solo che il comportamento scroll (`is-scrolled`) resti fluido con le nuove altezze di sezione.
- Footer: invariato nei link (già corretti: Privacy e Contatti reali, vedi `08-asset-map.md`), nessuna azione richiesta qui.

## 7. Tabella personaggi — regole vincolanti per sezione

| Personaggio | Sezioni | Elemento d'appoggio | Regola di scala | Vietato |
|---|---|---|---|---|
| Guizzino | Hero, 5.2 (tab Leggi), 5.5 (Buonanotte), 5.8 (CTA finale) | Hero: collina/sentiero in primo piano · 5.5: cuscino/coperta illustrata · 5.8: striscia d'erba davanti al castello | Coerente con gli altri personaggi nella stessa scena (stessa "distanza" percepita) | Fluttuare senza ombra/piano; comparire ritagliato su corna/ali/zampe a nessuna larghezza |
| Nocciolina | Hero, 5.2 (tab Ascolta), 5.4 (valori), 5.8 (CTA finale) | Hero: stesso piano di Guizzino · 5.4: accanto a un medaglione/elemento della costellazione valori · 5.8: striscia d'erba | Idem | Essere isolata in un angolo separato dal contenuto (bug attuale in 5.4, da correggere) |
| Fiocco | 5.2 (tab Registra), 5.3 (voce, dominante), 5.8 (CTA finale) | 5.3: accanto al dispositivo o su una nuvoletta | In 5.3 non deve superare in dimensione il personaggio già presente dentro l'immagine promo | Sovrapporsi al testo principale della sezione voce |
| Lina | 5.5 (Buonanotte), 5.8 (CTA finale) | 5.5: bagliore/alone dietro al guscio · 5.8: striscia d'erba | — | — |
| Gaia, Lucy e Gioia (gruppo) | 5.6 (lingue) | Sguardo/gesto orientato verso l'area lingua/globo | Asset di gruppo, non scomporre in 3 personaggi separati | Essere semplicemente affiancate senza relazione visiva con il contenuto |
| Stella | 5.6 (app in azione) e 5.8 (CTA finale) | — | — | — |
| Le sei principesse (gruppo) | **Solo 5.4** (balcone della biblioteca) | Piano rialzato illustrato accanto allo scaffale | — | Comparire una seconda volta in qualunque altra sezione, inclusa la CTA finale |

Regole trasversali (da rispettare per ogni personaggio, ogni sezione, ogni larghezza di viewport): nessun ritaglio di corna/code/capelli/abiti/ali/zampe ai bordi del contenitore; `object-fit: contain`, mai `cover`, sui PNG dei personaggi; overflow del contenitore visibile dove serve spazio per l'ombra/il piano d'appoggio; ombra leggera coerente (stessa direzione/intensità luce in tutta la sezione, mai `drop-shadow` pesanti che sembrano incollare il personaggio); mai due personaggi con scala percepita incompatibile nella stessa scena (es. uno grande il doppio dell'altro senza motivo di profondità); su mobile, se lo spazio non basta per mantenere un personaggio leggibile e non tagliato, va **rimpicciolito ulteriormente**, mai nascosto silenziosamente né tagliato dal viewport.

## 8. Tipografia — correzioni puntuali (non sostituzione)

La coppia Baloo 2 (titoli) + Inter (corpo) è corretta e va mantenuta. Correggere:
- `.store-microcopy` da `0.78rem` (~13px) a **minimo 0.95rem** (~16px) — nessun testo informativo sotto i 16px in nessun punto della pagina.
- Badge store da `50px` a **56-60px** in Hero e CTA finale (le due sezioni con reale intento di conversione).
- Introdurre, dove narrativamente sensato (es. separatore tra eyebrow e H2 in 2-3 sezioni chiave come 5.3 e 5.5), un piccolo elemento ornamentale coerente col mondo fiabesco (un trattino decorativo, un piccolo simbolo a forma di stella/pagina) per dare personalità editoriale in più oltre al solo font — non un elemento generico ripetuto meccanicamente in tutte le 8 sezioni.

## 9. Mobile — layout dedicato per sezione

Oltre alle regole generali già in `09-responsive-accessibility.md` (breakpoint 360/390/768/1024/1280/1440/1600px, nessun overflow orizzontale, nessun personaggio tagliato):
- **Hero mobile**: ordine verticale titolo → testo → badge → dispositivo → personaggi/paesaggio, con il piano d'appoggio dei personaggi presente anche in versione compatta (non rimosso).
- **5.2**: una sola modalità visibile per volta, swipe, non le 3 card impilate.
- **5.4**: una o due copertine grandi per volta (non l'intera griglia rimpicciolita), scorrimento touch con snap.
- **5.5**: dispositivo buonanotte ridimensionato ma leggibile, mai più piccolo del 60% della larghezza schermo.
- **5.6**: carosello con una slide visibile e i bordi delle slide laterali appena percepibili (peek ridotto ma presente).
- **5.8**: i 5 personaggi restano tutti visibili ma ridimensionati proporzionalmente, mai eliminati per mancanza di spazio.

## 10. Verifica visiva obbligatoria — non negoziabile

1. Implementa le modifiche di questo documento in `components/HomePage.tsx` e `app/globals.css` (e nuovi componenti/file se necessario, es. per l'esperienza a tab di 5.2 e il carosello rivisto di 5.6).
2. Avvia il sito in locale (`npm run dev`).
3. Genera screenshot completi della homepage intera (non solo above-the-fold) a **tutte** le larghezze: 360, 390, 768, 1024, 1280, 1440, 1600px.
4. Confronta ogni screenshot, sezione per sezione, con questo documento — in particolare verifica puntualmente: (a) nessuna didascalia/testo tagliato nelle immagini promo del carosello (bug noto, sezione 5.6); (b) ogni personaggio ha un piano d'appoggio visibile, non è "incollato"; (c) le altezze di sezione non sono tutte uguali — 5.1, 5.3, 5.8 devono risultare visibilmente più ricche/alte di 5.7; (d) le principesse compaiono una sola volta in tutta la pagina; (e) badge store e microcopy rispettano le dimensioni minime di sezione 8; (f) esiste una transizione organica visibile a ciascuna delle 7 giunzioni tra sezioni, non un taglio di colore netto.
5. Correggi autonomamente ogni scostamento trovato.
6. Ripeti screenshot → confronto → correzione finché il risultato è coerente con questo documento.
7. **Il completamento di `npm run lint`/`npm run build` non è sufficiente**: senza la verifica visiva ai 7 breakpoint, il lavoro non è considerato concluso.

## 11. Criteri di accettazione (checklist finale)

- [ ] Nessuna sezione usa più il pattern `.mode-card`/`.value-item` originari (entrambi eliminati e ricostruiti come da sezioni 5.2 e 5.4).
- [ ] Esiste almeno un elemento di transizione organica (non un taglio di colore netto) a ciascuna delle 7 giunzioni tra le 8 sezioni.
- [ ] Ogni personaggio in ogni sezione ha un elemento di piano d'appoggio visibile (nessun `position:absolute` "nel vuoto").
- [ ] Le sei principesse compaiono in una sola sezione (5.4), non più in `.final-cast`.
- [ ] Nessuna didascalia/headline dentro le immagini del carosello promozionale risulta tagliata a nessuna larghezza testata.
- [ ] `.store-microcopy` (o equivalente rinominato) è ≥16px; badge store ≥56px in Hero e CTA finale.
- [ ] La sezione voce (5.3) e la CTA finale (5.8) risultano visivamente più ricche/alte della sezione genitori (5.7), verificabile a colpo d'occhio negli screenshot.
- [ ] Lo sfondo a bassa opacità `app-showcase.webp` non è più utilizzato come backdrop della sezione genitori.
- [ ] Nessun overflow orizzontale, nessun personaggio tagliato, a tutte le 7 larghezze indicate.
- [ ] `npm run lint` e `npm run build` completano senza errori.
- [ ] Screenshot completi a tutte le larghezze generati, confrontati e corretti come da sezione 10.
