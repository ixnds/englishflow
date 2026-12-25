"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck,
  Flame,
  Layers,
  Moon,
  Palette,
  Sun,
  User,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { THEME_PALETTES } from "@/lib/palettes";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, theme, palette, toggleTheme, setPalette, triggerEmote } =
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

  const navItems = [
    { href: "/", label: "Aprender", icon: Layers, match: pathname === "/" },
    {
      href: "/verbs",
      label: "Verbos y Quiz",
      icon: BookOpenCheck,
      match: pathname.startsWith("/verbs") || pathname.startsWith("/mission"),
    },
    {
      href: "/profile",
      label: "Perfil",
      icon: User,
      match: pathname === "/profile" || pathname === "/schedule",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-10">
      {/* Ultra-Clean Liquid Glass Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#f6f2f9]/80 dark:bg-[#090710]/75 backdrop-blur-2xl pt-[env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <Link href="/" className="group focus:outline-none">
              <BrandLogo subtitle={`Nivel ${profile.level} · ${profile.totalXp} XP`} />
            </Link>

            {/* Clean 3-tab Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all",
                      item.match
                        ? "ef-gradient-bg text-white shadow-[0_4px_18px_var(--ef-glow-2)]"
                        : "text-slate-600 dark:text-slate-300 hover:bg-white/[0.06]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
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

      {/* Minimal 3-Tab iOS Liquid Glass Bottom Bar */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#f6f2f9]/90 dark:bg-[#090710]/85 backdrop-blur-2xl px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-2xl py-2 min-h-[48px] text-[11px] font-bold transition-all",
                  item.match
                    ? "ef-gradient-bg text-white shadow-[0_4px_18px_var(--ef-glow-2)]"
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
