import Image from "next/image";
import { assets } from "@/data/assets";

const APP_STORE_ID = "6781650956";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.fiabella.app";

const APP_STORE_COUNTRY_BY_LOCALE: Record<string, string> = {
  it: "it",
  en: "us",
  fr: "fr",
  es: "es",
};

type StoreBadgesProps = {
  locale?: string;
  appStoreLabel: string;
  appStoreAlt: string;
  playStoreLabel: string;
};

export function StoreBadges({
  locale = "it",
  appStoreLabel,
  appStoreAlt,
  playStoreLabel,
}: StoreBadgesProps) {
  const country = APP_STORE_COUNTRY_BY_LOCALE[locale] ?? "it";
  const appStoreUrl = `https://apps.apple.com/${country}/app/id${APP_STORE_ID}`;

  return (
    <div className="store-badges">
      <a className="store-badge" href={appStoreUrl} aria-label={appStoreLabel}>
        <span className="store-badge-visual store-badge-apple">
          <Image src={assets.badges.appStore} alt={appStoreAlt} width={120} height={40} />
        </span>
      </a>
      <a
        className="store-badge"
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={playStoreLabel}
      >
        <span className="store-badge-visual store-badge-google">
          <Image src={assets.badges.googlePlay} alt={playStoreLabel} width={646} height={250} />
        </span>
      </a>
    </div>
  );
}
