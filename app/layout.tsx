import type { Metadata } from "next";
import localFont from "next/font/local";
import { Lora, Playfair_Display } from "next/font/google";
import { assets } from "@/data/assets";
import { IT_HOME_PATH, SITE_URL } from "@/data/site";
import "./globals.css";

const baloo = localFont({
  src: [
    { path: "../public/fonts/Baloo2-800-latin.woff2", weight: "800", style: "normal" },
    { path: "../public/fonts/Baloo2-800-latin-ext.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-baloo",
  display: "swap",
});

// Solo per la voce narrativa (frase tradotta e citazioni brevi), mai globale.
const lora = Lora({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-lora",
  display: "swap",
});

// Solo per i titoli H1/H2: font display elegante, distinto dal sans arrotondato.
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Fiabella — Fiabe classiche e libri illustrati per la buonanotte",
  description: "Leggi, ascolta e registra la tua voce nelle fiabe di Fiabella. Fiabe classiche e libri illustrati originali, in 4 lingue, anche offline. Scarica l'app.",
  applicationName: "Fiabella",
  alternates: { canonical: IT_HOME_PATH },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Fiabella",
    title: "Fiabella — Ogni sera, una nuova magia.",
    description: "L'app per la routine della buonanotte: fiabe classiche e libri illustrati da leggere insieme, registrare con la tua voce e far riascoltare ai tuoi bambini.",
    url: IT_HOME_PATH,
    images: [assets.brand.openGraph],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: assets.brand.icon32, sizes: "32x32" },
      { url: assets.brand.icon48, sizes: "48x48" },
      { url: assets.brand.icon192, sizes: "192x192" },
    ],
    apple: assets.brand.icon180,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${baloo.variable} ${lora.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
