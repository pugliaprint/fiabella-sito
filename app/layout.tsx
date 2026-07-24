import type { Metadata } from "next";
import localFont from "next/font/local";
import { assets } from "@/data/assets";
import "./globals.css";

const baloo = localFont({
  src: [
    { path: "../public/fonts/Baloo2-800-latin.woff2", weight: "800", style: "normal" },
    { path: "../public/fonts/Baloo2-800-latin-ext.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-baloo",
  display: "swap",
});

const siteUrl = "https://fiabella.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fiabella — Fiabe classiche e libri illustrati per la buonanotte",
  description: "Leggi, ascolta e registra la tua voce nelle fiabe di Fiabella. Fiabe classiche e libri illustrati originali, in 4 lingue, anche offline. Scarica l'app.",
  applicationName: "Fiabella",
  alternates: { canonical: "/it" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Fiabella",
    title: "Fiabella — Ogni sera, una nuova magia.",
    description: "L'app per la routine della buonanotte: fiabe classiche e libri illustrati da leggere insieme, registrare con la tua voce e far riascoltare ai tuoi bambini.",
    url: "/it",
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
  return <html lang="it"><body className={baloo.variable}>{children}</body></html>;
}
