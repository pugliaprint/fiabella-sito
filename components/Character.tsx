import Image from "next/image";
import { characters, type CharacterName } from "@/data/characters";

export function Character({ name, className = "", priority = false, sizes = "(max-width: 820px) 70vw, 360px" }: { name: CharacterName; className?: string; priority?: boolean; sizes?: string }) {
  const character = characters[name];
  return <div className={`character-asset ${className}`} style={{ aspectRatio: `${character.width} / ${character.height}` }}><Image src={character.src} alt={character.label} fill sizes={sizes} priority={priority}/></div>;
}
