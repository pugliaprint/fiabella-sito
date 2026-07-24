import Image from "next/image";
import { assets } from "@/data/assets";

type ModeItem = { title: string; text: string };

const modes = [
  { key: "read", label: "Leggi", icon: assets.modeIcons.read },
  { key: "listen", label: "Ascolta", icon: assets.modeIcons.listen },
  { key: "record", label: "Registra", icon: assets.modeIcons.record },
] as const;

export function ModeSwitcher({ items }: { items: ModeItem[] }) {
  return (
    <div className="mode-grid" aria-label="Tre modi di vivere ogni storia">
      {items.map((item, index) => {
        const mode = modes[index];
        return (
          <article className={`mode-card mode-${mode.key}`} key={item.title}>
            <div className="mode-icon">
              <Image src={mode.icon} alt="" fill sizes="96px" />
            </div>
            <p>{mode.label}</p>
            <h3>{item.title}</h3>
            <span>{item.text}</span>
            {mode.key === "record" && <strong>La funzione più amata</strong>}
          </article>
        );
      })}
    </div>
  );
}
