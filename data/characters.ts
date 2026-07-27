export type CharacterAsset = {
  src: string;
  width: number;
  height: number;
  label: string;
};

/**
 * Unico punto di sostituzione per i personaggi.
 * Quando arrivano i nuovi scontorni, aggiorna soltanto `src` (e le dimensioni
 * se cambiano): i componenti del sito non richiedono modifiche.
 */
export const characters = {
  guizzino: { src: "/characters/guizzino.png", width: 1024, height: 1536, label: "Guizzino" },
  nocciolina: { src: "/characters/nocciolina.png", width: 1024, height: 1536, label: "Nocciolina" },
  fiocco: { src: "/characters/fiocco.png", width: 1024, height: 1536, label: "Fiocco" },
  lina: { src: "/characters/lina.png", width: 1024, height: 1536, label: "Lina" },
  gaiaLucyGioia: { src: "/characters/gaia-lucy-gioia.png", width: 1536, height: 1024, label: "Gaia, Lucy e Gioia" },
  stella: { src: "/characters/stella.png", width: 1024, height: 1536, label: "Stella" },
  princesses: { src: "/characters/principesse-gruppo.png", width: 1536, height: 1024, label: "Le principesse di Fiabella" },
} as const satisfies Record<string, CharacterAsset>;

export type CharacterName = keyof typeof characters;
