"use client";

import { useState } from "react";

export function LanguageStory({ labels, phrases }: { labels: Record<string, string>; phrases: Record<string, string> }) {
  const [lang, setLang] = useState("it");

  return (
    <div className="language-story" id="language-story">
      <div className="language-tabs" role="tablist" aria-label="Scegli una lingua">
        {Object.entries(labels).map(([key, label]) => (
          <button
            id={`tab-${key}`}
            key={key}
            type="button"
            role="tab"
            aria-controls="language-phrase"
            aria-selected={lang === key}
            tabIndex={lang === key ? 0 : -1}
            onClick={() => setLang(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <p id="language-phrase" role="tabpanel" aria-labelledby={`tab-${lang}`} aria-live="polite">
        “{phrases[lang]}”
      </p>
    </div>
  );
}
