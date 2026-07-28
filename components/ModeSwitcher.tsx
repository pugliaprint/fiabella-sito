"use client";

import Image from "next/image";
import { type KeyboardEvent, useState } from "react";
import { assets } from "@/data/assets";

type ModeItem = {
  tabLabel: string;
  eyebrow: string;
  title: string;
  text: string;
  benefits: string[];
};
type ModeKey = "read" | "listen" | "record";

// L'ordine in cui il contenuto arriva da content/*.json (read, listen, record).
const contentOrder: ModeKey[] = ["read", "listen", "record"];

// Ordine di visualizzazione richiesto per i tab: leggi, registra, ascolta.
const displayOrder: ModeKey[] = ["read", "record", "listen"];

export function ModeSwitcher({
  items,
  groupLabel,
}: {
  items: ModeItem[];
  groupLabel: string;
}) {
  const [active, setActive] = useState<ModeKey>("read");

  const itemFor = (key: ModeKey) => items[contentOrder.indexOf(key)];

  const selectMode = (next: ModeKey) => {
    setActive(next);
    requestAnimationFrame(() => document.getElementById(`mode-tab-${next}`)?.focus());
  };

  const handleTabKeys = (event: KeyboardEvent<HTMLButtonElement>, current: ModeKey) => {
    const currentIndex = displayOrder.indexOf(current);
    let next: ModeKey | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = displayOrder[(currentIndex + 1) % displayOrder.length];
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = displayOrder[(currentIndex - 1 + displayOrder.length) % displayOrder.length];
    } else if (event.key === "Home") {
      next = displayOrder[0];
    } else if (event.key === "End") {
      next = displayOrder[displayOrder.length - 1];
    }

    if (next) {
      event.preventDefault();
      selectMode(next);
    }
  };

  const activeItem = itemFor(active);

  return (
    <div className="mode-switcher">
      <div className="mode-tablist" role="tablist" aria-label={groupLabel}>
        {displayOrder.map((key) => {
          const item = itemFor(key);
          return (
            <button
              id={`mode-tab-${key}`}
              type="button"
              role="tab"
              className="mode-tab"
              aria-selected={active === key}
              aria-controls={`mode-panel-${key}`}
              tabIndex={active === key ? 0 : -1}
              onClick={() => setActive(key)}
              onKeyDown={(event) => handleTabKeys(event, key)}
              key={key}
            >
              <span className="mode-tab-icon" aria-hidden="true">
                <Image src={assets.modeIcons[key]} alt="" fill sizes="24px" />
              </span>
              <span className="mode-tab-title">{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`mode-panel-${active}`}
        className="mode-stage"
        role="tabpanel"
        aria-labelledby={`mode-tab-${active}`}
        tabIndex={0}
        key={active}
      >
        <div className="mode-copy">
          <p className="eyebrow">{activeItem.eyebrow}</p>
          <h3 className="mode-copy-title">{activeItem.title}</h3>
          <p className="mode-copy-text">{activeItem.text}</p>
          <ul className="mode-benefits">
            {activeItem.benefits.map((benefit) => (
              <li key={benefit}>
                <span className="benefit-check" aria-hidden="true">
                  ✓
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="mode-visual">
          <Image src={assets.modeVisuals[active].src} alt="" fill sizes="(max-width: 820px) 92vw, 560px" />
        </div>
      </div>
    </div>
  );
}
