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
    id: "aurora",
    name: "Aurora",
    emoji: "✨",
    description: "Menta fresca, cielo suave y lavanda",
    swatch: ["#34D399", "#38BDF8", "#A78BFA"],
  },
  {
    id: "sunset",
    name: "Atardecer",
    emoji: "🌅",
    description: "Coral cálido, dorado y rosa suave",
    swatch: ["#FB7185", "#FBBF24", "#F472B6"],
  },
  {
    id: "ocean",
    name: "Océano",
    emoji: "🌊",
    description: "Aqua brillante, azul cielo e índigo",
    swatch: ["#22D3EE", "#60A5FA", "#818CF8"],
  },
  {
    id: "lavender",
    name: "Lavanda",
    emoji: "💜",
    description: "Violeta chill, lila y rosa pastel",
    swatch: ["#C084FC", "#818CF8", "#F472B6"],
  },
  {
    id: "matcha",
    name: "Matcha",
    emoji: "🍵",
    description: "Verde salvia, turquesa y lima suave",
    swatch: ["#4ADE80", "#2DD4BF", "#A3E635"],
  },
];
