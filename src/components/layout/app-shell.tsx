"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck,
  Calendar,
  Flame,
  Home,
  Moon,
  Palette,
  PlayCircle,
  Sun,
  User,
  Zap,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { DAILY_MISSIONS } from "@/lib/mock-data";
import { THEME_PALETTES } from "@/lib/palettes";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, theme, palette, toggleTheme, setPalette, toggleExpressMode, triggerEmote } =
    useAppState();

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

  const nextMission =
    DAILY_MISSIONS.find((m) => !profile.completedMissionIds.includes(m.id)) ??
    DAILY_MISSIONS[0];

  const navItems = [
    { href: "/", label: "Inicio", icon: Home, match: pathname === "/" },
    {
      href: "/verbs",
      label: "Verbos",
      icon: BookOpenCheck,
      match: pathname.startsWith("/verbs"),
    },
    {
      href: `/mission/${nextMission.id}`,
      label: "Practicar",
      icon: PlayCircle,
      match: pathname.startsWith("/mission"),
    },
    {
      href: "/schedule",
      label: "Horario",
      icon: Calendar,
      match: pathname === "/schedule",
    },
    {
      href: "/profile",
      label: "Cuenta",
      icon: User,
      match: pathname === "/profile",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-12">
      {/* Persistent Top Navigation Header with Liquid Glass */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#eef2f6]/75 dark:bg-[#070B12]/70 backdrop-blur-2xl pt-[env(safe-area-inset-top)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Brand Logo -> Always goes to Dashboard */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="group focus:outline-none"
            >
              <BrandLogo subtitle={`Nivel ${profile.level} · Día ${profile.dayNumber}`} />
            </Link>

            {/* Desktop Primary Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all",
                      item.match
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                        : "text-slate-600 dark:text-slate-400 hover:text-zinc-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Streak + Express 10m + Theme + User Pill */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              className="hidden sm:flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] px-3 py-1.5"
              title="Tu racha activa y experiencia total"
            >
              <Flame className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-xs font-bold">{profile.streakDays}d</span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                · {profile.totalXp} XP
              </span>
            </div>

            {/* Express Mode Switch */}
            <div
              className={cn(
                "flex items-center gap-2 rounded-xl border px-2.5 py-1 transition-colors",
                profile.expressMode
                  ? "border-amber-500/50 bg-amber-500/10"
                  : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827]"
              )}
              title="Modo Express: rutina completa en solo 10 minutos"
            >
              <Zap
                className={cn(
                  "h-3.5 w-3.5",
                  profile.expressMode ? "text-amber-400" : "text-slate-400"
                )}
              />
              <span className="text-xs font-semibold hidden sm:inline">10m</span>
              <Switch
                checked={profile.expressMode}
                onCheckedChange={toggleExpressMode}
                ariaLabel="Activar Modo Express de 10 minutos"
              />
            </div>

            <button
              type="button"
              onClick={handleCyclePalette}
              aria-label="Cambiar paleta de colores"
              title="Cambiar colores de la app"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-emerald-500/50 transition-colors cursor-pointer"
            >
              <Palette className="h-4 w-4 text-sky-400" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Cambiar tema claro u oscuro"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-emerald-500/50 transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>

            <Link
              href="/profile"
              className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] pl-1.5 pr-3 py-1 hover:border-emerald-500/50 transition-colors"
              title="Ver mi perfil o cambiar de cuenta"
            >
              <span
                className="h-7 w-7 rounded-lg flex items-center justify-center text-base"
                style={{ backgroundColor: `${profile.avatarColor}25` }}
              >
                {profile.avatarEmoji}
              </span>
              <span className="text-xs font-semibold max-w-[80px] truncate hidden xs:inline">
                {profile.name || "Cuenta"}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Page Body */}
      <div className="flex-1">{children}</div>

      {/* Persistent Mobile Bottom Navigation Bar with iOS Liquid Glass + Home Indicator safe-area */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#eef2f6]/85 dark:bg-[#070B12]/80 backdrop-blur-2xl px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl py-2 min-h-[48px] text-[11px] font-semibold transition-colors",
                  item.match
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
