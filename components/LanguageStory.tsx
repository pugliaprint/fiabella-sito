"use client";

import { useState } from "react";

export function LanguageStory({
  labels,
  phrases,
}: {
  labels: Record<string, string>;
  phrases: Record<string, string>;
}) {
  const [lang, setLang] = useState("it");
  const keys = Object.keys(labels);

  const selectAdjacent = (current: string, direction: number) => {
    const next = keys[(keys.indexOf(current) + direction + keys.length) % keys.length];
    setLang(next);
    requestAnimationFrame(() => document.getElementById(`tab-${next}`)?.focus());
  };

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
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                selectAdjacent(key, 1);
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                selectAdjacent(key, -1);
              }
              if (event.key === "Home" || event.key === "End") {
                event.preventDefault();
                const target = event.key === "Home" ? keys[0] : keys[keys.length - 1];
                setLang(target);
                requestAnimationFrame(() => document.getElementById(`tab-${target}`)?.focus());
              }
            }}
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
