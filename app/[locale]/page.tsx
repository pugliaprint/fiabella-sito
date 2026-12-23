import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import it from "@/content/it.json";
import en from "@/content/en.json";
import fr from "@/content/fr.json";
import es from "@/content/es.json";

import { SITE_LOCALES as locales } from "@/data/site";
type Locale = (typeof locales)[number];

const copyByLocale: Record<Locale, typeof it> = { it, en, fr, es };

const metaByLocale: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  it: {
    title: "Fiabella — Fiabe classiche e libri illustrati per la buonanotte",
    description:
      "Leggi, ascolta e registra la tua voce nelle fiabe di Fiabella. Fiabe classiche e libri illustrati originali, in 4 lingue, anche offline. Scarica l'app.",
    ogLocale: "it_IT",
  },
  en: {
    title: "Fiabella — Classic fairy tales and illustrated bedtime books",
    description:
      "Read, listen to, and record your voice in Fiabella's stories. Classic fairy tales and original illustrated books, in 4 languages, even offline. Get the app.",
    ogLocale: "en_US",
  },
  fr: {
    title: "Fiabella — Contes classiques et livres illustrés pour le coucher",
    description:
      "Lisez, écoutez et enregistrez votre voix dans les histoires de Fiabella. Contes classiques et livres illustrés originaux, en 4 langues, même hors ligne. Téléchargez l'app.",
    ogLocale: "fr_FR",
  },
  es: {
    title: "Fiabella — Cuentos clásicos y libros ilustrados para dormir",
    description:
      "Lee, escucha y graba tu voz en los cuentos de Fiabella. Cuentos clásicos y libros ilustrados originales, en 4 idiomas, incluso sin conexión. Descarga la app.",
    ogLocale: "es_ES",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const meta = metaByLocale[locale as Locale];

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/`,
      languages: Object.fromEntries(locales.map((key) => [key, `/${key}/`])),
    },
    openGraph: {
      locale: meta.ogLocale,
      title: meta.title,
      description: meta.description,
      url: `/${locale}/`,
    },
  };
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return <HomePage copy={copyByLocale[locale as Locale]} locale={locale} />;
}
