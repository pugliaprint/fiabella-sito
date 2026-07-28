"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { assets } from "@/data/assets";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderA11y = {
  backToTop: string;
  openMenu: string;
  closeMenu: string;
  mainNav: string;
  languageSwitcherLabel: string;
};

export function Header({
  nav,
  locale,
  languageLabels,
  a11y,
}: {
  nav: Record<string, string>;
  locale: string;
  languageLabels: Record<string, string>;
  a11y: HeaderA11y;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 16);
      const headerProbe = window.innerWidth <= 820 ? 80 : 96;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[data-header-theme]"),
      );
      const section =
        sections.find((candidate) => {
          const bounds = candidate.getBoundingClientRect();
          return bounds.top <= headerProbe && bounds.bottom > headerProbe;
        }) ?? sections[0];

      setDark(section?.dataset.headerTheme === "dark");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${dark ? "is-dark" : "is-light"}`}>
      <div className="nav-shell">
        <a href="#hero" className="brand" aria-label={a11y.backToTop} onClick={close}>
          <Image src={assets.brand.appIcon.src} alt="" width={46} height={46} priority />
          <span>Fiabella</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? a11y.closeMenu : a11y.openMenu}
          onClick={() => setOpen((current) => !current)}
        >
          <i />
          <i />
          <i />
        </button>
        <nav id="main-nav" className={open ? "open" : ""} aria-label={a11y.mainNav}>
          <a href="#storie" onClick={close}>{nav.stories}</a>
          <a href="#come-funziona" onClick={close}>{nav.features}</a>
          <a href="#genitori" onClick={close}>{nav.parents}</a>
          <LanguageSwitcher locale={locale} labels={languageLabels} switcherLabel={a11y.languageSwitcherLabel} />
          <a className="button small" href="#scarica" onClick={close}>{nav.download}</a>
        </nav>
      </div>
    </header>
  );
}
