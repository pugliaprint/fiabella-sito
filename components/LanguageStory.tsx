"use client";

import { useState } from "react";

const order = ["it", "en", "fr", "es"] as const;

// Medaglioni con il codice lingua: su Windows Chrome le emoji bandiera
// non hanno glifo e verrebbero rese come lettere ("IT GB FR ES").
const badges: Record<string, string> = { it: "IT", en: "EN", fr: "FR", es: "ES" };

export function LanguageStory({
  labels,
  phrases,
  groupLabel,
  activeLocale = "it",
}: {
  labels: Record<string, string>;
  phrases: Record<string, string>;
  groupLabel: string;
  activeLocale?: string;
}) {
  const keys = order.filter((key) => key in labels && key in phrases);
  const [lang, setLang] = useState<string>(keys.includes(activeLocale as (typeof keys)[number]) ? activeLocale : (keys[0] ?? "it"));

  return (
    <div className="language-picker">
      <div className="language-options" role="group" aria-label={groupLabel}>
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            lang={key}
            className={`language-option${lang === key ? " is-active" : ""}`}
            aria-pressed={lang === key}
            onClick={() => setLang(key)}
          >
            <span className="language-badge" aria-hidden="true">
              {badges[key]}
            </span>
            {labels[key]}
          </button>
        ))}
      </div>

      <p className="language-phrase" key={lang} lang={lang} aria-live="polite">
        “{phrases[lang]}”
      </p>
    </div>
  );
}
