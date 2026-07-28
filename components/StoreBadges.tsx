import Image from "next/image";
import { assets } from "@/data/assets";

const APP_STORE_ID = "6781650956";

const APP_STORE_COUNTRY_BY_LOCALE: Record<string, string> = {
  it: "it",
  en: "us",
  fr: "fr",
  es: "es",
};

type StoreBadgesProps = {
  locale?: string;
};

export function StoreBadges({ locale = "it" }: StoreBadgesProps) {
  const country = APP_STORE_COUNTRY_BY_LOCALE[locale] ?? "it";
  const appStoreUrl = `https://apps.apple.com/${country}/app/id${APP_STORE_ID}`;

  return (
    <div className="store-badges">
      <a className="store-badge" href={appStoreUrl} aria-label="Scarica Fiabella su App Store">
        <span className="store-badge-visual store-badge-apple">
          <Image src={assets.badges.appStore} alt="Scarica su App Store" width={120} height={40} />
        </span>
      </a>
      <span
        className="store-badge store-badge-disabled"
        aria-disabled="true"
        aria-label="Presto disponibile su Google Play"
      >
        <span className="store-badge-visual store-badge-google">
          <Image src={assets.badges.googlePlay} alt="Presto disponibile su Google Play" width={646} height={250} />
        </span>
        <span className="store-badge-soon">Prossimamente</span>
      </span>
    </div>
  );
}
