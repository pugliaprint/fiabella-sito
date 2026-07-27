"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/data/assets";

type ModeItem = { title: string; text: string };

const modes = [
  { key: "read", label: "Leggi", icon: assets.modeIcons.read },
  { key: "listen", label: "Ascolta", icon: assets.modeIcons.listen },
  { key: "record", label: "Registra", icon: assets.modeIcons.record },
] as const;

export function ModeSwitcher({ items }: { items: ModeItem[] }) {
  const [active, setActive] = useState(2);

  return (
    <div className="mode-grid" role="group" aria-label="Tre modi di vivere ogni storia">
      {items.map((item, index) => {
        const mode = modes[index];
        return (
          <button
            type="button"
            className={`mode-card mode-${mode.key} ${active === index ? "is-active" : ""}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            key={item.title}
          >
            <div className="mode-icon">
              <Image src={mode.icon} alt="" fill sizes="96px" />
            </div>
            <p>{mode.label}</p>
            <span className="mode-title">{item.title}</span>
            <span className="mode-description">{item.text}</span>
          </button>
        );
      })}
    </div>
  );
}
