import Image from "next/image";
import type { Asset } from "@/data/assets";

export function AssetFrame({ asset, className = "", priority = false, sizes = "(max-width: 768px) 90vw, 40vw" }: { asset: Asset; className?: string; priority?: boolean; sizes?: string }) {
  return <div className={`asset-image ${className}`} style={{ aspectRatio: `${asset.width} / ${asset.height}` }}><Image src={asset.src} alt={asset.label} fill sizes={sizes} priority={priority}/></div>;
}
