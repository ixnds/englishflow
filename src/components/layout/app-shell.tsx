"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck,
  Compass,
  Flame,
  Layers,
  Moon,
  Palette,
  Sun,
  User,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { getAdaptiveInsights } from "@/lib/adaptive-engine";
import { THEME_PALETTES } from "@/lib/palettes";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    profile,
    adaptive,
    theme,
    palette,
    toggleTheme,
    setPalette,
    triggerEmote,
  } = useAppState();

  const insights = getAdaptiveInsights(adaptive);

  const handleCyclePalette = () => {
    const idx = THEME_PALETTES.findIndex((p) => p.id === palette);
    const next = THEME_PALETTES[(idx + 1) % THEME_PALETTES.length];
    setPalette(next.id);
    triggerEmote({
      emoji: next.emoji,
      title: `Tema: ${next.name}`,
      subtitle: next.description,
      tone: "sky",
    });
  };

  const isHome = pathname === "/";
  const isPractice = pathname.startsWith("/practice");
  const isVerbs = pathname.startsWith("/verbs") || pathname.startsWith("/mission");
  const isProfile = pathname === "/profile" || pathname === "/schedule";

  return (
    <div className="min-h-screen flex flex-col pb-28 md:pb-10">
      {/* Ultra-Clean Liquid Glass Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#f6f2f9]/80 dark:bg-[#090710]/75 backdrop-blur-2xl pt-[env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <Link href="/" className="group focus:outline-none">
              <BrandLogo subtitle={`Nivel ${profile.level} · ${profile.totalXp} XP`} />
            </Link>

            {/* Desktop Nav with Highlighted Center Practice Pill */}
            <nav
              className="hidden md:flex items-center gap-1.5"
              aria-label="Navegación principal"
            >
              <Link
                href="/"
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all",
                  isHome
                    ? "bg-white/12 text-slate-900 dark:text-white border border-white/15"
                    : "text-slate-600 dark:text-slate-300 hover:bg-white/[0.06]"
                )}
              >
                <Compass className="h-4 w-4" />
                Inicio
              </Link>

              <Link
                href="/practice"
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-extrabold transition-all ef-gradient-bg text-white shadow-[0_6px_22px_var(--ef-glow-2)] hover:brightness-110 active:scale-[0.98]",
                  isPractice && "ring-2 ring-white/50 scale-[1.03]"
                )}
              >
                <Layers className="h-4 w-4" />
                Practicar
                {insights.cardsRemainingToday > 0 ? (
                  <span className="ml-0.5 rounded-full bg-black/25 px-1.5 py-0.5 text-[10px] font-mono">
                    {insights.cardsRemainingToday}
                  </span>
                ) : (
                  <span className="ml-0.5 rounded-full bg-emerald-400/30 px-1.5 py-0.5 text-[10px]">
                    ✓
                  </span>
                )}
              </Link>

              <Link
                href="/verbs"
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all",
                  isVerbs
                    ? "bg-white/12 text-slate-900 dark:text-white border border-white/15"
                    : "text-slate-600 dark:text-slate-300 hover:bg-white/[0.06]"
                )}
              >
                <BookOpenCheck className="h-4 w-4" />
                Guía Verbos
              </Link>

              <Link
                href="/profile"
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all",
                  isProfile
                    ? "bg-white/12 text-slate-900 dark:text-white border border-white/15"
                    : "text-slate-600 dark:text-slate-300 hover:bg-white/[0.06]"
                )}
              >
                <User className="h-4 w-4" />
                Perfil
              </Link>
            </nav>
          </div>

          {/* Right Controls: Streak + Palette + Theme + Avatar */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-1.5">
              <Flame className="h-4 w-4 text-rose-400" />
              <span className="font-mono text-xs font-bold">{profile.streakDays}d</span>
            </div>

            <button
              type="button"
              onClick={handleCyclePalette}
              aria-label="Cambiar paleta de colores"
              title="Cambiar colores de la app"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] hover:border-fuchsia-400/60 transition-colors cursor-pointer"
            >
              <Palette className="h-4 w-4 text-fuchsia-400" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Cambiar tema claro u oscuro"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] hover:border-fuchsia-400/60 transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-purple-700" />
              )}
            </button>

            <Link
              href="/profile"
              className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] pl-1.5 pr-2.5 py-1 hover:border-fuchsia-400/60 transition-colors"
              title="Ver mi perfil"
            >
              <span
                className="h-7 w-7 rounded-lg flex items-center justify-center text-base"
                style={{ backgroundColor: `${profile.avatarColor}28` }}
              >
                {profile.avatarEmoji}
              </span>
              <span className="text-xs font-bold max-w-[72px] truncate hidden xs:inline">
                {profile.name || "Perfil"}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1">{children}</div>

      {/* iOS Liquid Glass Bottom Dock with Hero Tinder-Style Center Button */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/12 bg-[#f6f2f9]/92 dark:bg-[#090710]/90 backdrop-blur-2xl px-4 pt-1.5 pb-[calc(0.55rem+env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-3 items-end max-w-md mx-auto">
          {/* Left Tab: Inicio */}
          <Link
            href="/"
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-2xl py-2 min-h-[48px] text-[11px] font-bold transition-colors",
              isHome
                ? "text-fuchsia-500 dark:text-fuchsia-300"
                : "text-slate-500 dark:text-slate-400"
            )}
          >
            <Compass className={cn("h-5 w-5", isHome && "scale-110 transition-transform")} />
            <span>Inicio</span>
          </Link>

          {/* CENTER HERO BUTTON: Tinder-Style Elevated Practice Orb */}
          <div className="flex flex-col items-center -mt-7">
            <Link
              href="/practice"
              aria-label="Practicar tarjetas estilo Tinder"
              className="group relative flex flex-col items-center focus:outline-none"
            >
              {/* Soft animated glow halo when daily goal is still open */}
              {!adaptive.daily.goalMet && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 h-16 w-16 rounded-[22px] ef-gradient-bg opacity-45 blur-md animate-pulse"
                />
              )}

              <div
                className={cn(
                  "relative flex h-16 w-16 items-center justify-center rounded-[22px] ef-gradient-bg text-white ring-4 ring-[#f6f2f9] dark:ring-[#090710] shadow-[0_10px_30px_rgba(236,72,153,0.55)] transition-transform duration-200 group-active:scale-95",
                  isPractice ? "scale-105 ring-fuchsia-300/40" : "hover:scale-105"
                )}
              >
                {/* Stacked Tinder cards vector badge */}
                <div className="relative flex items-center justify-center">
                  <Flame className="h-7 w-7 fill-white/25 text-white drop-shadow" />
                </div>

                {/* Live remaining cards badge */}
                <span
                  className={cn(
                    "absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full text-[10px] font-mono font-extrabold flex items-center justify-center border-2 border-[#f6f2f9] dark:border-[#090710] shadow",
                    adaptive.daily.goalMet
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-950 text-fuchsia-200"
                  )}
                >
                  {adaptive.daily.goalMet ? "✓" : insights.cardsRemainingToday}
                </span>
              </div>

              <span
                className={cn(
                  "mt-1 text-[11px] font-extrabold tracking-tight",
                  isPractice
                    ? "ef-gradient-text"
                    : "text-slate-700 dark:text-slate-200"
                )}
              >
                Practicar
              </span>
            </Link>
          </div>

          {/* Right Tab: Perfil */}
          <Link
            href="/profile"
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-2xl py-2 min-h-[48px] text-[11px] font-bold transition-colors",
              isProfile
                ? "text-fuchsia-500 dark:text-fuchsia-300"
                : "text-slate-500 dark:text-slate-400"
            )}
          >
            <User className={cn("h-5 w-5", isProfile && "scale-110 transition-transform")} />
            <span>Perfil</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
