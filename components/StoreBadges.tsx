import Image from "next/image";
import { assets } from "@/data/assets";

const APP_STORE_URL = "https://apps.apple.com/app/id6781650956";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.fiabella.app";

export function StoreBadges() {
  return (
    <div className="store-badges">
      <a href={APP_STORE_URL} aria-label="Scarica Fiabella su App Store">
        <Image src={assets.badges.appStore} alt="Scarica su App Store" width={168} height={50} />
      </a>
      <a href={PLAY_STORE_URL} aria-label="Scarica Fiabella su Google Play">
        <Image src={assets.badges.googlePlay} alt="Disponibile su Google Play" width={174} height={52} />
      </a>
    </div>
  );
}
