# 14 — Prompt definitivo per Codex: rebuild homepage

Questo file contiene il prompt operativo pronto da incollare in Codex per la ricostruzione completa della homepage. È la sintesi finale di `01-13`, arricchita con il nuovo manifest asset scenografici. Non riscrivere il prompt: usalo così com'è.

---

## PROMPT (da qui in poi, testo da incollare in Codex)

Sei incaricato di **ricostruire da zero il front-end della homepage** di Fiabella (repo `C:\Users\crilo\Desktop\Fiabella`, Next.js App Router + TypeScript + Tailwind + Motion). Questo **non è un incarico di patch/tweak** sulla build esistente: i componenti attuali della homepage vanno sostituiti con componenti nuovi. Puoi mantenere lo stack tecnico, i pattern infrastrutturali corretti (`Reveal.tsx`, gestione `prefers-reduced-motion`, routing, i18n scaffolding) e i dati testuali già centralizzati, ma la struttura visiva, i layout e lo styling delle sezioni della homepage vanno scritti ex novo.

### 0. Leggi prima di scrivere una riga di codice

Nell'ordine, leggi integralmente:
1. `docs/fiabella-website/06-homepage-architecture.md` — cosa deve contenere ogni sezione.
2. `docs/fiabella-website/07-final-copy.md` — testi definitivi, da usare parola per parola, nessuna parafrasi.
3. `docs/fiabella-website/05-brand-and-visual-direction.md` — palette, tipografia, concept del "viaggio nel Regno di Fiabella".
4. `docs/fiabella-website/13-visual-production-handoff.md` — **documento vincolante**: griglia, altezze, layering, posizioni, errori da NON ripetere. Ogni numero (px, altezze sezione, posizioni) in questo prompt deriva da lì; in caso di dubbio, `13` vince.
5. `docs/fiabella-website/03-stories-and-characters.md` — chi sono i personaggi, non scambiarli.
6. `docs/fiabella-website/09-responsive-accessibility.md` e `10-acceptance-criteria.md` — criteri tecnici non negoziabili.

Guarda anche, come riferimento reale di UI/palette/atmosfera/iconografia dell'app: `public/app/fiabella-home-ipad.png` (screenshot Home reale dell'app — tema notte viola/oro, luna dorata, card arrotondate, barra di navigazione inferiore, castello illuminato). Se nella cartella trovi una versione più recente con lo stesso nome, è quella da usare; se le copertine mostrate al suo interno hanno ancora un titolo stampato sopra, ignora quel dettaglio (le copertine reali usate nel sito non hanno testo stampato, vedi punto 6).

### 1. Cosa NON fare (assoluto)

- Non fare patch incrementali della homepage esistente: sostituisci i componenti.
- Non introdurre nessuna delle 14 anomalie già documentate in `13-visual-production-handoff.md` §2 (ellissi verdi generiche, personaggi sospesi senza base, nuvole bianche casuali, separatori ondulati ripetuti identici, icone lineari accanto a personaggi 3D, card bianche stile SaaS, fondi piatti senza scena, doppio mockup sulle immagini promo già complete, copertine minuscole, sezione valori vuota/generica, header chiaro sopra scene notturne, header duplicato, personaggi su piattaforma verde piatta, incoerenza di scala/luce tra sezioni).
- Non inventare in CSS nessun elemento per cui esiste già un asset dedicato (vedi manifest §3). Se un asset richiesto manca davvero, **fermati e segnalalo** invece di produrre un sostituto generico.
- Non creare più di 2 famiglie tipografiche.
- Non lasciare link `href="#"`.
- Non alterare i testi rispetto a `07-final-copy.md`.

### 2. Direzione creativa in una frase

**Un viaggio serale nel Regno di Fiabella**: si entra al crepuscolo (Hero), si esplora la biblioteca del regno, si scende nella notte (voce → buonanotte), si torna alla luce per rassicurare i genitori, si chiude sotto le stelle (CTA finale). Il sito deve sembrare un prodotto **premium**, pensato per convincere un adulto a fidarsi, non un'app-vetrina infantile: caldo, curato, con una vera direzione artistica coerente in ogni sezione — mai un template SaaS, mai un collage di asset scollegati.

### 3. Manifest asset — cosa usare, dove, e come

#### 3.1 Asset scenografici nuovi (da posizionare così)

Sposta questi file, se non già lì, in `public/scenes/` (sfondi atmosferici a piena sezione) e `public/grounds/` (basi/pedane illustrate per i personaggi) mantenendo il nome file esatto — non rinominare, non generare varianti:

**`public/scenes/`** (sfondo, piano 1, di ciascuna sezione):
| File | Sezione assegnata | Perché |
|---|---|---|
| `fiabella_un_mondo_di_storie_magiche.png` | 1 — Hero (desktop) | scena d'apertura, panoramica del regno |
| `un_angolo_di_lettura_da_favola.png` | 2 — Leggi/Ascolta/Registra | angolo lettura coerente col "piccolo rito" |
| `la_magia_della_voce_e_della_storia.png` | 3 — La voce del genitore | tema voce/racconto |
| `magia_della_buonanotte_con_fiabella.png` | 5 — Modalità buonanotte | corrispondenza diretta |
| `un_avventura_fiabesca_tra_fiori_e_castelli.png` | 6 — Quattro lingue | "un regno, quattro lingue": mondo/avventura |
| `paesaggio_incantato_nel_sorgere_del_sole.png` | 7 — blocco Per i genitori | risalita di luce diurna richiesta da `05` per la sezione rassicurazione |
| `la_magia_di_fiabella_sta_arrivando.png` | 8 — CTA finale | chiusura notturna, "il castello è ancora acceso" |

Per la Hero su mobile continua a usare `public/backgrounds/hero-regno-fiabella-mobile.webp` (già verticale, dedicata); non forzare l'immagine desktop in verticale.

**`public/grounds/`** (pedana/base sotto i personaggi, piano 3):
| File | Usata sotto | Sezioni |
|---|---|---|
| `isola_di_prato_galleggiante_fantasy.png` | Guizzino+Nocciolina (Hero), sei principesse (Storie), Gaia/Lucy/Gioia (Lingue) | 1, 4, 6 — motivo ricorrente diurno, coerente col "regno fluttuante" |
| `piattaforma_magica_al_tramonto.png` | Stella | 7 — blocco genitori, luce di transizione |
| `palco_incantato_con_lanterne_e_fiori.png` | Guizzino+Lina (Buonanotte), gruppo completo (CTA finale) | 5, 8 — richiama la stessa "quinta" tra apertura e chiusura del cerchio narrativo |

Ogni personaggio **deve** poggiare su uno di questi ground asset (ridimensionato/posizionato con cura, ombra di contatto morbida se serve), mai su un'ellisse colorata piatta generata in CSS.

#### 3.2 Asset già pronti nel repo (usa questi percorsi esatti, non copiare da altrove)

| Categoria | Percorso | Note |
|---|---|---|
| Personaggi | `public/characters/{guizzino,nocciolina,fiocco,lina,gaia-lucy-gioia,stella,principesse-gruppo}.png` | overlay PNG trasparenti |
| Copertine fiabe classiche | `public/covers/classic/*.webp` (10 file) | senza testo stampato, titolo va sovrapposto via codice in Baloo 2 |
| Copertine libri illustrati | `public/covers/books/*.webp` (13 file) | idem |
| Grafiche promo complete | `public/screenshots/promo-{registrazione-voce,fiabe-e-libri,modalita-buonanotte,quattro-lingue}.webp` | **già complete (logo+testo+personaggio+device): mai una seconda cornice/mockup attorno** |
| Screenshot UI reale Hero | `public/app/fiabella-home-ipad.png` | riferimento/contenuto del tablet in Hero |
| Badge store ufficiali | `public/badges/app-store.svg`, `public/badges/google-play.png` | collegare a `https://apps.apple.com/app/id6781650956` e `https://play.google.com/store/apps/details?id=com.fiabella.app` |
| Font titoli | `public/fonts/Baloo2-800-latin{,-ext}.woff2` | self-hosted via `next/font/local`, `font-display: swap` |
| Sfondi generici esistenti | `public/backgrounds/hero-regno-fiabella{,-mobile}.webp`, `app-showcase.webp` | riusabili come fallback/mobile, non più come sfondo principale desktop dove esiste un asset `scenes/` dedicato |

**Non usare mai** `public/references/*-reference.png` (materiale interno, non da renderizzare) né la cartella `fiabella-codex-assets-v1/` (duplicato di staging, non è la fonte di verità).

#### 3.3 Asset ancora mancanti — non inventarli

Nessuna icona 3D per "Leggi / Ascolta / Registra" (libro aperto, nota/altoparlante, microfono) è stata fornita. **Non sostituirle con icone line-art.** Usa temporaneamente una resa minimale coerente (forma piena, palette del brand, nessun contorno sottile stile outline) solo come placeholder esplicitamente segnalato nel report finale come "in attesa di asset icona dedicato" — non presentarlo come soluzione definitiva.

### 4. Architettura — 8 sezioni, con numeri bloccati da `13`

Griglia: container **1160px** centrato su **1440px** totali (140px margine per lato). Font titoli **Baloo 2 800**, corpo un solo sans-serif ad alta leggibilità. Riferimento viewport per le altezze: 1440×900.

Per ognuna delle 8 sezioni sotto, implementa **esattamente** altezza, layering (sfondo/piano intermedio/primo piano) e posizioni definite in `13-visual-production-handoff.md` §3-6, usando gli asset assegnati al punto 3.1/3.2 qui sopra al posto dei placeholder generici che `13` lasciava aperti. In sintesi operativa:

1. **Hero** (900px) — sfondo `fiabella_un_mondo_di_storie_magiche.png`; testo a sinistra (eyebrow, H1 "Ogni sera, una nuova magia.", sottotitolo, nota età, badge store, microcopy); tablet landscape con contenuto reale ispirato a `fiabella-home-ipad.png` a destra, leggermente ruotato; Guizzino e Nocciolina ai lati del tablet, in piedi su `isola_di_prato_galleggiante_fantasy.png`.
2. **Leggi, ascolta, registra** (540px) — sfondo `un_angolo_di_lettura_da_favola.png`; 3 blocchi asimmetrici (30/30/40%), "Registra" evidenziata (dimensione/colore, non solo bordo); nessuna card bianca piatta identica alle altre due.
3. **La voce del genitore** (820px) — sfondo `la_magia_della_voce_e_della_storia.png`; `promo-registrazione-voce.webp` intera come piano intermedio (60% larghezza); testo a destra (40%); Fiocco ancorato al bordo dell'immagine promo, ombra di contatto morbida, non nuvoletta bianca isolata.
4. **Fiabe classiche e libri illustrati + chiusura Valori** (≥1120px: 760 + 360) — scaffale/carosello con copertine reali a dimensione piena (min. 168×224px, 220×293px la centrale), due filtri Fiabe classiche/Libri illustrati, badge "Gratis" sulle 3 storie gratuite; sei principesse in basso a destra su `isola_di_prato_galleggiante_fantasy.png`; **blocco Valori visibile e popolato** con le 6 coppie valore↔storia reali di `07-final-copy.md` §5, ciascuna con micro-copertina 96×96px ritagliata dalla copertina reale.
5. **Modalità buonanotte** (810px) — sfondo `magia_della_buonanotte_con_fiabella.png`; `promo-modalita-buonanotte.webp` intera al centro; Guizzino e Lina ai lati su `palco_incantato_con_lanterne_e_fiori.png`.
6. **Quattro lingue** (500px) — sfondo `un_avventura_fiabesca_tra_fiori_e_castelli.png`; pillole IT/EN/FR/ES + citazione a sinistra; Gaia, Lucy, Gioia a destra su `isola_di_prato_galleggiante_fantasy.png`.
7. **Fiabella in azione + Per i genitori** (≥1000px: 620 + 380) — carosello con le 4 `promo-*.webp` intere, senza cornice aggiuntiva, frecce + dot; blocco rassicurazioni con sfondo `paesaggio_incantato_nel_sorgere_del_sole.png`, lista a 3 righe con separatori sottili (non card numerate), Stella su `piattaforma_magica_al_tramonto.png`.
8. **CTA finale** (900px) — sfondo `la_magia_di_fiabella_sta_arrivando.png`; testo centrato; riga di personaggi (Guizzino, Nocciolina, Fiocco, Lina, Stella **e le sei principesse**, tutte presenti) su `palco_incantato_con_lanterne_e_fiori.png`; **header in variante scura** qui sopra (vedi §5).

### 5. Header e footer

- Header sticky, 80px. Su Hero e CTA finale (sfondi scuri/notturni) usa una **variante scura**: sfondo notte semi-trasparente con blur, testo chiaro — mai la barra chiara/crema sopra una scena notturna (è l'errore "CTA finale attraversata dalla barra bianca" da eliminare). Un solo `<header>` nel DOM, verificalo nel markup finale, non solo visivamente.
- Footer: logo, copyright reale, link "Privacy" (`https://fiabella.vercel.app/privacy.html`) e "Contatti" (`mailto:pugliaprint@gmail.com`). Nessun link a `#`; se "Termini/Supporto/Social" non hanno destinazione reale, ometti la voce.

### 6. Regole trasversali

- **Personaggi**: mai più di 2 personaggi isolati per sezione (salvo i gruppi già composti `gaia-lucy-gioia.png` e `principesse-gruppo.png`), sempre su un ground asset assegnato al punto 3.1, mai tagliati dal bordo del viewport a nessuna larghezza.
- **Copertine**: sempre a dimensione reale leggibile (minimi al punto 4.4), titolo sovrapposto in Baloo 2, mai un'immagine placeholder/personaggio al posto di una copertina.
- **Immagini promo `promo-*.webp`**: sempre mostrate intere, mai reincorniciate in un secondo box/device/bezel.
- **Caroselli**: swipe touch su mobile, frecce+dot su desktop, pausa on hover/focus, rispetto di `prefers-reduced-motion`, `role="region"` + `aria-label`.
- **CTA**: badge store ufficiali (`public/badges/`) collegati ai link reali, mai bottoni testuali CSS.
- **Transizioni tra sezioni**: ogni confine ha una forma organica propria (desunta dagli asset scenografici stessi o da un bordo/maschera dedicato per sezione), mai lo stesso identico "wave" CSS riusato più volte lungo la pagina.

### 7. Tipografia

- Titoli h1/h2/h3: Baloo 2, peso 800, dimensione con `clamp()`.
- Corpo: un sans-serif ad alta leggibilità, minimo 16-17px, contrasto AA su sfondo notte.
- Non più di 2 famiglie totali.

### 8. Responsive — composizione dedicata per sezione (riferimento 390px)

Segui `13-visual-production-handoff.md` §9 sezione per sezione (ordine impilamento, nessun taglio personaggi, scaffale copertine a scroll-snap min 120-140px, caroselli a swipe). Verifica assenza di overflow orizzontale a 360/390/768/1024/1280/1440/1600px.

### 9. Accessibilità e performance

Applica integralmente `09-responsive-accessibility.md`: HTML semantico, un solo `<h1>`, focus visibile colore oro, touch target ≥44px, alt text reali da `07-final-copy.md`, lazy loading ovunque tranne Hero (priority), `aspectRatio` dichiarato su ogni immagine, nessuna libreria JS pesante aggiuntiva, `npm run lint` e `npm run build` puliti.

### 10. Processo di lavoro obbligatorio (non dichiarare concluso senza questo)

1. Implementa tutte le 8 sezioni + header + footer.
2. Avvia il sito in locale, produci screenshot completi a 360/390/768/1024/1280/1440/1600px.
3. Confronta ogni sezione, ad ogni larghezza, con questo prompt e con `13-visual-production-handoff.md`: titolo corretto, asset corretto, posizione corretta, nessuna delle 14 anomalie del punto 1.
4. Correggi autonomamente ogni scostamento trovato.
5. Ripeti il ciclo screenshot → confronto → correzione finché il risultato coincide con la specifica.
6. Un build senza errori **non è sufficiente**: la qualità grafica e la fedeltà al manifest asset sono criteri di accettazione a sé.
7. Nel report finale, elenca esplicitamente: asset non trovati ai percorsi attesi, eventuali scostamenti accettati per necessità tecnica e perché, e conferma esplicita che nessuna delle 14 anomalie è presente in nessuna larghezza testata.

---

## FINE PROMPT — sezioni riservate all'uso umano (non incollare in Codex)

## A) Checklist di verifica build (15-20 punti)

1. Un solo `<header>` nel DOM, variante scura visibile su Hero e CTA finale, nessuna barra chiara sopra scene notturne.
2. 8 sezioni presenti nell'ordine corretto, nessuna sezione con sfondo piatto senza scena.
3. Hero: tablet con contenuto reale visibile, Guizzino/Nocciolina su `isola_di_prato_galleggiante_fantasy.png`, nessuna ellisse CSS.
4. Sezione Modi: 3 blocchi asimmetrici, "Registra" visivamente più importante, nessuna card bianca uniforme, nessuna icona line-art.
5. Sezione Voce: `promo-registrazione-voce.webp` intera, senza cornice aggiuntiva; Fiocco ancorato, non sospeso su nuvola bianca.
6. Sezione Storie: copertine reali a dimensione piena (≥168×224px), badge "Gratis" su 3 titoli, sei principesse su ground coerente (non staccionata fluttuante).
7. Blocco Valori: visibile, popolato con le 6 coppie reali valore↔storia, micro-copertine presenti (non cerchi vuoti).
8. Sezione Buonanotte: `promo-modalita-buonanotte.webp` intera, Guizzino+Lina su `palco_incantato_con_lanterne_e_fiori.png`.
9. Sezione Lingue: selettore IT/EN/FR/ES funzionante, Gaia/Lucy/Gioia su ground coerente, sfondo scenografico presente (non piatto lilla).
10. Sezione Azione+Genitori: le 4 promo intere nel carosello, blocco rassicurazioni con sfondo scenografico e Stella su ground, non 3 card numerate.
11. CTA finale: tutti e 6 i soggetti presenti (5 personaggi singoli + gruppo principesse), su `palco_incantato_con_lanterne_e_fiori.png`, non su ellisse verde piatta.
12. Nessuna delle 14 anomalie di `13` §2 riscontrabile visivamente a 1440px.
13. Nessun overflow orizzontale a 360/390/768/1024/1280/1440/1600px.
14. Nessun personaggio tagliato dal bordo a nessuna larghezza.
15. Tutti i link store puntano agli URL reali; footer senza `href="#"`.
16. Titoli in Baloo 2, corpo in un solo sans-serif, nessuna terza famiglia.
17. `npm run lint` e `npm run build` senza errori né warning critici.
18. `prefers-reduced-motion: reduce` disattiva twinkle/reveal/autoplay/pulsazione microfono.
19. Un solo `<h1>` in pagina, heading gerarchico corretto, alt text reali su ogni immagine informativa.
20. Il tono generale, guardando lo scroll intero, comunica "viaggio nel Regno di Fiabella" con progressione di luce coerente (crepuscolo → notte → luce diurna genitori → notte finale), non sezioni scollegate tra loro.

## B) Mini prompt di rifinitura (secondo passaggio, se la prima build non è perfetta)

```
Rivedi la homepage appena costruita confrontandola punto per punto con la checklist in
docs/fiabella-website/14-codex-rebuild-prompt.md sezione "A) Checklist di verifica build".
Per ogni punto che non è pienamente soddisfatto a TUTTE le larghezze 360/390/768/1024/1280/1440/1600px:
1) fotografa lo stato attuale della sezione interessata,
2) spiega esattamente cosa non corrisponde alla specifica di 13-visual-production-handoff.md,
3) correggi usando solo gli asset del manifest in 14-codex-rebuild-prompt.md §3 (nessuna nuova
   forma CSS decorativa, nessuna icona line-art, nessuna ellisse generica).
Non toccare sezioni che superano già la checklist. Ripeti build+screenshot+confronto finché
tutti i 20 punti della checklist sono soddisfatti, poi riporta l'esito punto per punto.
```
