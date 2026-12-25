import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const basePath = process.env.GITHUB_PAGES === "true" ? "/englishflow" : "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EnglishFlow — Aprende Inglés A0 a C2",
    short_name: "EnglishFlow",
    description:
      "Tu plataforma personal e interactiva para dominar el inglés desde cero (A0) hasta fluidez real (C2) con audio, práctica diaria y progreso guardado.",
    start_url: `${basePath}/`,
    display: "standalone",
    orientation: "portrait",
    background_color: "#090710",
    theme_color: "#090710",
    categories: ["education", "productivity"],
    icons: [
      {
        src: `${basePath}/icons/icon-192.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${basePath}/icons/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${basePath}/icons/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
