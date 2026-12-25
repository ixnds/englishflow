import { ThemePaletteId } from "@/types/englishflow";

export interface ThemePalette {
  id: ThemePaletteId;
  name: string;
  emoji: string;
  description: string;
  swatch: [string, string, string];
}

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: "pulse",
    name: "Pulso",
    emoji: "💜",
    description: "Morado neón, rosado vibrante y rojo coral",
    swatch: ["#A855F7", "#EC4899", "#FB7185"],
  },
  {
    id: "ruby",
    name: "Rubí",
    emoji: "🌹",
    description: "Rojo coral, fucsia y durazno suave",
    swatch: ["#F43F5E", "#FB7185", "#F472B6"],
  },
  {
    id: "violet",
    name: "Violeta",
    emoji: "🌌",
    description: "Índigo profundo, morado y lila chill",
    swatch: ["#818CF8", "#A855F7", "#E879F9"],
  },
  {
    id: "sunset",
    name: "Atardecer",
    emoji: "🌅",
    description: "Rosa cálido, coral y dorado suave",
    swatch: ["#EC4899", "#FB7185", "#FBBF24"],
  },
  {
    id: "ocean",
    name: "Océano",
    emoji: "🌊",
    description: "Aqua brillante, cielo e índigo",
    swatch: ["#22D3EE", "#60A5FA", "#A78BFA"],
  },
];
