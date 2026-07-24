# Inventario asset

Aggiornato il 22 luglio 2026 dopo l’integrazione della homepage italiana.

## Stato

Gli asset definitivi sono installati in `public` e centralizzati in `data/assets.ts`. La homepage non contiene placeholder grafici.

| Categoria | Percorso | File integrati | Utilizzo |
|---|---|---:|---|
| Brand | `public/brand` | 7 | Logo, favicon, icona Apple e anteprima social |
| Personaggi | `public/characters` | 7 | Livelli PNG trasparenti nelle sezioni |
| Ambientazioni | `public/backgrounds` | 3 | Hero desktop/mobile e sezione app |
| Grafiche promozionali | `public/screenshots` | 4 | Carosello responsive 16:9 |

Le immagini in `public/references` sono materiale di riferimento e non vengono renderizzate nel sito.

## Verifiche

- Nessun placeholder residuo.
- Quattro grafiche promozionali presenti nel carosello, senza mockup aggiuntivi.
- Personaggi mantenuti intatti e mostrati tramite `next/image`.
- Nessun overflow orizzontale a 360, 768, 1280 e 1600 px.
- Animazioni disattivate tramite `prefers-reduced-motion: reduce`.
