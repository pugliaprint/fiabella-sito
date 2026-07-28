"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/data/assets";

type ModeItem = { title: string; text: string };

const modes = [
  { key: "read", icon: assets.modeIcons.read },
  { key: "listen", icon: assets.modeIcons.listen },
  { key: "record", icon: assets.modeIcons.record },
] as const;

type ShortLabels = { read: string; listen: string; record: string };

export function ModeSwitcher({
  items,
  shortLabels,
  groupLabel,
}: {
  items: ModeItem[];
  shortLabels: ShortLabels;
  groupLabel: string;
}) {
  const [active, setActive] = useState(2);

  return (
    <div className="mode-grid" role="group" aria-label={groupLabel}>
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
            <p>{shortLabels[mode.key]}</p>
            <span className="mode-title">{item.title}</span>
            <span className="mode-description">{item.text}</span>
          </button>
        );
      })}
    </div>
  );
}
