import Link from "next/link";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import it from "@/content/it.json";

const locales = ["it", "en", "fr", "es"] as const;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as (typeof locales)[number])) notFound();

  if (locale !== "it") {
    return (
      <main className="pending-language">
        <h1>Fiabella</h1>
        <p>Questa versione sarà disponibile dopo l’approvazione della homepage italiana.</p>
        <Link className="button" href="/it">Vai alla homepage italiana</Link>
      </main>
    );
  }

  return <HomePage copy={it} />;
}
