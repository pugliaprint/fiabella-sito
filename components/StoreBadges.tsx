import Image from "next/image";
import { assets } from "@/data/assets";

const APP_STORE_URL = "https://apps.apple.com/app/id6781650956";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.fiabella.app";

export function StoreBadges() {
  return (
    <div className="store-badges">
      <a className="store-badge" href={APP_STORE_URL} aria-label="Scarica Fiabella su App Store">
        <span className="store-badge-visual store-badge-apple">
          <Image src={assets.badges.appStore} alt="Scarica su App Store" width={120} height={40} />
        </span>
      </a>
      <a className="store-badge" href={PLAY_STORE_URL} aria-label="Scarica Fiabella su Google Play">
        <span className="store-badge-visual store-badge-google">
          <Image src={assets.badges.googlePlay} alt="Disponibile su Google Play" width={646} height={250} />
        </span>
      </a>
    </div>
  );
}
