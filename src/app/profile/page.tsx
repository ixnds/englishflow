"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Check,
  Flame,
  LogOut,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useAppState } from "@/components/providers/app-state-provider";
import {
  AVATAR_PRESETS,
  CEFR_ORDER,
  SKILL_TRACKS,
  computeAchievements,
} from "@/lib/mock-data";
import { THEME_PALETTES } from "@/lib/palettes";
import { getAdaptiveInsights } from "@/lib/adaptive-engine";
import { SkillRadar } from "@/components/dashboard/skill-radar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CEFRLevel, SkillTrackId, ThemePaletteId } from "@/types/englishflow";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const router = useRouter();
  const {
    profiles,
    profile,
    hasActiveAccount,
    hydrated,
    palette,
    adaptive,
    setPalette,
    selectAccount,
    signOutToSwitcher,
    updateProfile,
    setLevel,
    setTrack,
    resetTodayMissions,
    resetOnboarding,
  } = useAppState();

  const [nameInput, setNameInput] = useState(profile.name);
  const [emailInput, setEmailInput] = useState(profile.email);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNameInput(profile.name);
    setEmailInput(profile.email);
  }, [profile.id, profile.name, profile.email]);

  useEffect(() => {
    if (hydrated && !hasActiveAccount) {
      router.replace("/");
    }
  }, [hydrated, hasActiveAccount, router]);

  if (!hydrated || !hasActiveAccount) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B]">
        <p className="font-mono text-xs text-slate-400">Cargando perfil...</p>
      </div>
    );
  }

  const achievements = computeAchievements(profile);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const insights = getAdaptiveInsights(adaptive);

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: nameInput.trim() || profile.name,
      email: emailInput.trim(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AppShell>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Volver al Inicio
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              signOutToSwitcher();
              router.push("/");
            }}
          >
            <LogOut className="h-3.5 w-3.5" />
            Cambiar de persona
          </Button>
        </div>

        {/* Profile Hero Card */}
        <Card className="overflow-hidden">
          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div
                className="h-16 w-16 rounded-2xl flex items-center justify-center text-3xl border border-white/10 shrink-0"
                style={{ backgroundColor: `${profile.avatarColor}25` }}
              >
                {profile.avatarEmoji}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                    {profile.name}
                  </h1>
                  <Badge>Nivel {profile.level}</Badge>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {profile.email || "Progreso guardado localmente en este dispositivo"}
                </p>
                <div className="flex items-center gap-3 text-xs font-mono pt-1">
                  <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
                    <Flame className="h-3.5 w-3.5" />
                    Racha {profile.streakDays} días
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="text-fuchsia-400 font-semibold">
                    {profile.totalXp} XP
                  </span>
                  <span className="text-slate-500">·</span>
                  <span>{adaptive.totalCardsAnswered} tarjetas practicadas</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link href="/practice">
                <Button size="sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ir a Practicar ({insights.cardsRemainingToday > 0 ? `${insights.cardsRemainingToday} hoy` : "✓"})
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  resetTodayMissions();
                  router.push("/");
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Nuevo día (+1 racha)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  resetOnboarding();
                  router.push("/");
                }}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Repetir test inicial
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Achievements & 5-Skill Radar Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <Card className="md:col-span-5">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Tus 5 Habilidades</CardTitle>
                <Badge>{profile.level}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <SkillRadar scores={profile.skills} />
            </CardContent>
          </Card>

          <Card className="md:col-span-7 flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-400" />
                  <CardTitle className="text-sm">Tus Medallas de Motivación</CardTitle>
                </div>
                <Badge variant="amber">
                  {unlockedCount}/{achievements.length} desbloqueadas
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {achievements.map((b) => (
                  <div
                    key={b.id}
                    className={cn(
                      "rounded-2xl border p-3 text-center space-y-1 transition-all",
                      b.unlocked
                        ? "border-fuchsia-400/40 bg-fuchsia-500/12"
                        : "border-white/10 bg-white/[0.03] opacity-50"
                    )}
                  >
                    <div className="text-2xl">{b.emoji}</div>
                    <p className="text-[11px] font-bold leading-tight">{b.title}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                <Link href="/schedule">
                  <Button variant="outline" size="sm">
                    Configurar recordatorios (.ics / avisos) →
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Edit Account & Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Personaliza tu cuenta</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveDetails} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Nombre visible
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full h-11 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Correo (para sincronizar en nube en Sprint 2)
                  </label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full h-11 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Avatar
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {AVATAR_PRESETS.map((preset) => (
                      <button
                        key={preset.emoji}
                        type="button"
                        onClick={() =>
                          updateProfile({
                            avatarEmoji: preset.emoji,
                            avatarColor: preset.color,
                          })
                        }
                        className={cn(
                          "h-10 w-10 rounded-xl border text-lg flex items-center justify-center cursor-pointer transition-all",
                          profile.avatarEmoji === preset.emoji
                            ? "border-emerald-500 bg-emerald-500/15 scale-105"
                            : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B]"
                        )}
                      >
                        {preset.emoji}
                      </button>
                    ))}
                  </div>
                </div>
                    <div className="space-y-2 pt-1">
                      <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Colores y estilo de tu app
                      </label>
                      <div className="grid grid-cols-5 gap-2">
                        {THEME_PALETTES.map((pal) => {
                          const isCurrent = palette === pal.id;
                          return (
                            <button
                              key={pal.id}
                              type="button"
                              onClick={() => setPalette(pal.id as ThemePaletteId)}
                              title={`${pal.name}: ${pal.description}`}
                              className={cn(
                                "rounded-xl border p-2 flex flex-col items-center gap-1 transition-all cursor-pointer",
                                isCurrent
                                  ? "border-white/70 bg-white/10 scale-105"
                                  : "border-white/10 bg-white/[0.03] hover:border-white/30"
                              )}
                            >
                              <span
                                className="h-5 w-full rounded-md"
                                style={{
                                  backgroundImage: `linear-gradient(135deg, ${pal.swatch[0]}, ${pal.swatch[1]})`,
                                }}
                              />
                              <span className="text-[10px] font-semibold truncate w-full text-center">
                                {pal.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  <Button type="submit" size="sm">
                  {savedNotice ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      ¡Cambios guardados!
                    </>
                  ) : (
                    "Guardar cambios"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Learning Settings + Family/Friends Switcher */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Tu nivel y enfoque</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Nivel actual
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CEFR_ORDER.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setLevel(lvl as CEFRLevel)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer",
                          profile.level === lvl
                            ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                            : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] hover:border-emerald-500/50"
                        )}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Ruta de práctica
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {SKILL_TRACKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTrack(t.id as SkillTrackId)}
                        className={cn(
                          "flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer",
                          profile.track === t.id
                            ? "border-emerald-500 bg-emerald-500/10"
                            : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B]"
                        )}
                      >
                        <span>
                          {t.emoji} {t.name}
                        </span>
                        {profile.track === t.id && (
                          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Switch Between Friends/Partner */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-sky-400" />
                    <CardTitle className="text-sm">Cuentas en este dispositivo</CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      signOutToSwitcher();
                      router.push("/");
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Agregar
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {profiles.map((p) => {
                  const isCurrent = p.id === profile.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        selectAccount(p.id);
                        router.push("/");
                      }}
                      className={cn(
                        "w-full flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer",
                        isCurrent
                          ? "border-emerald-500/50 bg-emerald-500/10"
                          : "border-slate-200 dark:border-[#1F2937] hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{p.avatarEmoji}</span>
                        <div>
                          <p className="text-xs font-bold">{p.name}</p>
                          <p className="text-[11px] font-mono text-slate-500">
                            {p.level} · {p.streakDays}d · {p.completedMissionIds.length}/5 hoy
                          </p>
                        </div>
                      </div>
                      <Badge variant={isCurrent ? "default" : "muted"}>
                        {isCurrent ? "Activa" : "Usar"}
                      </Badge>
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </AppShell>
  );
}
