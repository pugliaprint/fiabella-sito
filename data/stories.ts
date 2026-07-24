export type Story = {
  id: string;
  title: string;
  cover: string;
  category: "classic" | "book";
  free?: boolean;
};

export const classicStories: Story[] = [
  { id: "cappuccetto-rosso", title: "Cappuccetto Rosso", cover: "/covers/classic/cappuccetto-rosso.webp", category: "classic", free: true },
  { id: "tre-porcellini", title: "I Tre Porcellini", cover: "/covers/classic/tre-porcellini.webp", category: "classic", free: true },
  { id: "cenerentola", title: "Cenerentola", cover: "/covers/classic/cenerentola.webp", category: "classic" },
  { id: "hansel-gretel", title: "Hansel e Gretel", cover: "/covers/classic/hansel-gretel.webp", category: "classic" },
  { id: "musicanti-brema", title: "I Musicanti di Brema", cover: "/covers/classic/musicanti-brema.webp", category: "classic" },
  { id: "vestiti-imperatore", title: "I Vestiti Nuovi dell'Imperatore", cover: "/covers/classic/vestiti-imperatore.webp", category: "classic" },
  { id: "brutto-anatroccolo", title: "Il Brutto Anatroccolo", cover: "/covers/classic/brutto-anatroccolo.webp", category: "classic" },
  { id: "soldatino-stagno", title: "Il Soldatino di Stagno", cover: "/covers/classic/soldatino-stagno.webp", category: "classic" },
  { id: "piccola-fiammiferaia", title: "La Piccola Fiammiferaia", cover: "/covers/classic/piccola-fiammiferaia.webp", category: "classic" },
  { id: "pollicina", title: "Pollicina", cover: "/covers/classic/pollicina.webp", category: "classic" },
];

export const illustratedBooks: Story[] = [
  { id: "guizzino", title: "Guizzino - Il gufetto coraggioso", cover: "/covers/books/guizzino.webp", category: "book" },
  { id: "nocciolina", title: "Nocciolina - la scoiattolina generosa", cover: "/covers/books/nocciolina.webp", category: "book" },
  { id: "gina-zeno", title: "Gina la giraffa e Zeno la zebra", cover: "/covers/books/gina-zeno.webp", category: "book" },
  { id: "unicorno-miele", title: "L'unicorno e le parole di miele", cover: "/covers/books/unicorno-miele.webp", category: "book" },
  { id: "lina-fiore-luna", title: "Lina e il fiore di luna", cover: "/covers/books/lina-fiore-luna.webp", category: "book" },
  { id: "lulu-stellina", title: "Lulù e la stellina impigliata", cover: "/covers/books/lulu-stellina.webp", category: "book" },
  { id: "cappellino-stelle", title: "Il cappellino di stelle", cover: "/covers/books/cappellino-stelle.webp", category: "book" },
  { id: "tobia", title: "Il grande talento del piccolo Tobia", cover: "/covers/books/tobia.webp", category: "book" },
  { id: "stella-barriera", title: "La stella e la Grande Barriera", cover: "/covers/books/stella-barriera.webp", category: "book", free: true },
  { id: "gaia-onde-gentili", title: "Gaia e il segreto delle onde gentili", cover: "/covers/books/gaia-onde-gentili.webp", category: "book" },
  { id: "sole-luna", title: "La vera storia del sole e della luna", cover: "/covers/books/sole-luna.webp", category: "book" },
  { id: "leo-tea-pietra-sorriso", title: "Leo, Tea e la Pietra del Sorriso", cover: "/covers/books/leo-tea-pietra-sorriso.webp", category: "book" },
  { id: "6-principesse-colori", title: "Le 6 Principesse e il Segreto dei Colori", cover: "/covers/books/6-principesse-colori.webp", category: "book" },
];

export const valueStories = [
  { value: "Pazienza", story: "Lina e il fiore di luna", cover: "/covers/books/lina-fiore-luna.webp" },
  { value: "Coraggio", story: "Gaia e il segreto delle onde gentili", cover: "/covers/books/gaia-onde-gentili.webp" },
  { value: "Condivisione", story: "Nocciolina", cover: "/covers/books/nocciolina.webp" },
  { value: "Amicizia", story: "Le 6 Principesse e il Segreto dei Colori", cover: "/covers/books/6-principesse-colori.webp" },
  { value: "Parole gentili", story: "L'unicorno e le parole di miele", cover: "/covers/books/unicorno-miele.webp" },
  { value: "Rispetto dell'ambiente", story: "La stella e la Grande Barriera", cover: "/covers/books/stella-barriera.webp" },
] as const;
