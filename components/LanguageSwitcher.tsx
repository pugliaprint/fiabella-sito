"use client";

import { useEffect, useRef, useState } from "react";
import { FlagES, FlagFR, FlagGB, FlagIT } from "./flags";

const LOCALES = ["it", "en", "fr", "es"] as const;
type Locale = (typeof LOCALES)[number];

const FLAGS: Record<Locale, typeof FlagIT> = {
  it: FlagIT,
  en: FlagGB,
  fr: FlagFR,
  es: FlagES,
};

export function LanguageSwitcher({
  locale,
  labels,
  switcherLabel,
}: {
  locale: string;
  labels: Record<string, string>;
  switcherLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const CurrentFlag = FLAGS[locale as Locale] ?? FlagIT;

  return (
    <div className="language-switcher" ref={containerRef}>
      <button
        type="button"
        className="language-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${switcherLabel}: ${labels[locale]}`}
        onClick={() => setOpen((current) => !current)}
      >
        <CurrentFlag className="flag-icon" />
      </button>
      {open && (
        <ul className="language-switcher-menu" role="listbox" aria-label={switcherLabel}>
          {LOCALES.map((key) => {
            const Flag = FLAGS[key];
            return (
              <li key={key} role="option" aria-selected={key === locale}>
                <a
                  href={`/${key}`}
                  className={key === locale ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                >
                  <Flag className="flag-icon" />
                  <span>{labels[key]}</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
