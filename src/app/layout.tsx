import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppStateProvider } from "@/components/providers/app-state-provider";

const basePath = process.env.GITHUB_PAGES === "true" ? "/englishflow" : "";

export const metadata: Metadata = {
  title: "EnglishFlow — A0 a C2 con Calma y Precisión",
  description:
    "Plataforma autónoma e interactiva de inglés multinivel (A0–C2) optimizada para iPhone/Android PWA con audio real, diagnóstico inteligente y diseño Calm-Tech.",
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EnglishFlow",
  },
  icons: {
    icon: [
      { url: `${basePath}/icon.svg`, type: "image/svg+xml" },
      { url: `${basePath}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${basePath}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090710" },
    { media: "(prefers-color-scheme: light)", color: "#f6f2f9" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f6f2f9] text-[#120b1f] dark:bg-[#090710] dark:text-slate-50 antialiased selection:bg-fuchsia-500/30">
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
