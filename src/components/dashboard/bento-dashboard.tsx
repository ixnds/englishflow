"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  Flame,
  Headphones,
  Layers,
  Mic,
  PenTool,
  Play,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useAppState } from "@/components/providers/app-state-provider";
import {
  DAILY_MISSIONS,
  PHASES,
  SKILL_TRACKS,
  computeAchievements,
  getMotivationalMessage,
  getPhaseForLevel,
} from "@/lib/mock-data";
import { getTierForLevel, getTierLabel } from "@/lib/curriculum";
import { SKILL_LABELS_ES } from "@/lib/placement-engine";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SkillRadar } from "@/components/dashboard/skill-radar";
import { IosInstallHint } from "@/components/ui/ios-install-hint";
import { MissionId, SkillKey } from "@/types/englishflow";
import { cn } from "@/lib/utils";

const MISSION_ICONS: Record<MissionId, React.ElementType> = {
  "1": Layers,
  "2": Headphones,
  "3": BookOpen,
  "4": Mic,
  "5": PenTool,
};

export function BentoDashboard() {
  const {
    profiles,
    profile,
    toggleExpressMode,
    addFrictionCard,
    resetTodayMissions,
  } = useAppState();

  const [phraseInput, setPhraseInput] = useState("");
  const [hintInput, setHintInput] = useState("");
  const [phraseSaved, setPhraseSaved] = useState(false);

  const activeTrack =
    SKILL_TRACKS.find((t) => t.id === profile.track) ?? SKILL_TRACKS[0];
  const phase = getPhaseForLevel(profile.level);
  const tier = getTierForLevel(profile.level);
  const motivation = getMotivationalMessage(profile);
  const achievements = computeAchievements(profile);
  const otherProfiles = profiles.filter((p) => p.id !== profile.id);

  // Dynamically derive weakest & strongest skills from live Radar scores (and diagnostic!)
  const skillEntries = (Object.keys(profile.skills) as SkillKey[]).sort(
    (a, b) => profile.skills[a] - profile.skills[b]
  );
  const weakestSkill: SkillKey =
    profile.diagnostic?.weakestSkills?.[0] ?? skillEntries[0];
  const strongestSkill: SkillKey =
    profile.diagnostic?.strongestSkills?.[0] ?? skillEntries[skillEntries.length - 1];

  const weakestMission =
    DAILY_MISSIONS.find((m) => m.skill === weakestSkill) ?? DAILY_MISSIONS[0];

  // Prioritize first uncompleted mission (preferring the weakest-skill mission if still pending!)
  const nextMission =
    (!profile.completedMissionIds.includes(weakestMission.id)
      ? weakestMission
      : DAILY_MISSIONS.find((m) => !profile.completedMissionIds.includes(m.id))) ??
    DAILY_MISSIONS[0];
  const allCompleted = profile.completedMissionIds.length === DAILY_MISSIONS.length;

  const totalMinutes = DAILY_MISSIONS.reduce(
    (sum, m) => sum + (profile.expressMode ? m.expressDurationMin : m.durationMin),
    0
  );
  const completedMinutes = DAILY_MISSIONS.reduce((sum, m) => {
    if (!profile.completedMissionIds.includes(m.id)) return sum;
    return sum + (profile.expressMode ? m.expressDurationMin : m.durationMin);
  }, 0);
  const dailyPct = Math.round(
    (profile.completedMissionIds.length / DAILY_MISSIONS.length) * 100
  );

  const handleSavePhrase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phraseInput.trim()) return;
    addFrictionCard(phraseInput, hintInput);
    setPhraseInput("");
    setHintInput("");
    setPhraseSaved(true);
    setTimeout(() => setPhraseSaved(false), 2200);
  };

  return (
    <AppShell>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
        <IosInstallHint />
        {/* Express Mode Banner */}
        {profile.expressMode && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-amber-400 shrink-0" />
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                <strong>Modo Express (10 min):</strong> Rutina corta para días pesados — protege tu racha de {profile.streakDays} días sin perder el hábito.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleExpressMode(false)}
              className="text-xs font-semibold underline text-amber-700 dark:text-amber-300 shrink-0 cursor-pointer"
            >
              Volver a tu meta ({profile.dailyGoalMin}m)
            </button>
          </motion.div>
        )}

        {/* Row 1: Personalized Motivation Hero (8 cols) + Native Discipline Card (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-8"
          >
            <Card className="relative overflow-hidden h-full border-emerald-500/25">
              <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/12 blur-3xl" />
              <CardContent className="p-6 sm:p-7 flex flex-col justify-between h-full gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={allCompleted ? "default" : profile.expressMode ? "amber" : "default"}>
                      {allCompleted
                        ? "🏆 Meta diaria cumplida"
                        : nextMission.id === weakestMission.id
                          ? `🎯 Recomendado para tu punto débil · M${nextMission.order}`
                          : `Siguiente paso · Misión ${nextMission.order} de 5`}
                    </Badge>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeTrack.emoji} {activeTrack.shortName} · {getTierLabel(profile.level)}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {motivation.headline}
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                      {motivation.subline}
                    </p>
                  </div>
                </div>

                {/* Personalized Weak Point & Strength Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.07] p-3 flex items-start gap-2.5">
                    <Target className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-amber-500">
                        Punto débil prioritario: {SKILL_LABELS_ES[weakestSkill].name}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 leading-snug">
                        {SKILL_LABELS_ES[weakestSkill].focusTip}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.07] p-3 flex items-start gap-2.5">
                    <TrendingUp className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-emerald-500">
                        Tu fortaleza: {SKILL_LABELS_ES[strongestSkill].name}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 leading-snug">
                        ¡Úsala para ganar confianza rápida y consolidar tu nivel {profile.level}!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress + Primary CTA */}
                <div className="space-y-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        Progreso de hoy ({profile.completedMissionIds.length}/5 misiones)
                      </span>
                      <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                        {completedMinutes}/{totalMinutes} min · {dailyPct}%
                      </span>
                    </div>
                    <Progress
                      value={dailyPct}
                      className="h-2.5"
                      indicatorClassName={
                        profile.expressMode ? "bg-amber-400" : "bg-emerald-500"
                      }
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {allCompleted ? (
                      <>
                        <Button size="lg" onClick={resetTodayMissions}>
                          <RefreshCw className="h-4 w-4" />
                          Practicar siguiente día (+1 racha)
                        </Button>
                        <Link href="/mission/1">
                          <Button variant="outline" size="lg">
                            Repasar vocabulario
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link href={`/mission/${nextMission.id}`}>
                          <Button size="lg" className="w-full sm:w-auto">
                            <Play className="h-4 w-4 fill-current" />
                            Empezar: {profile.expressMode ? nextMission.expressTitle : nextMission.title} (
                            {profile.expressMode
                              ? nextMission.expressDurationMin
                              : nextMission.durationMin}{" "}
                            min)
                          </Button>
                        </Link>
                        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                          +
                          {profile.expressMode
                            ? nextMission.expressXpReward
                            : nextMission.xpReward}{" "}
                          XP
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Top: Native Discipline & Habit Card (NO Google Calendar required!) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="lg:col-span-4"
          >
            <Card className="h-full flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-amber-400" />
                    <CardTitle className="text-sm">Tu Disciplina Diaria</CardTitle>
                  </div>
                  <Badge variant="sky">Meta {profile.dailyGoalMin}m</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3.5 flex-1 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-3">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Racha activa</p>
                    <p className="text-xl font-extrabold font-mono text-amber-400 mt-0.5">
                      {profile.streakDays}d 🔥
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-3">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Experiencia</p>
                    <p className="text-xl font-extrabold font-mono text-emerald-500 mt-0.5">
                      {profile.totalXp} XP
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold flex items-center gap-1.5 text-sky-400">
                      <Bell className="h-3.5 w-3.5" />
                      Recordatorio diario
                    </span>
                    <span className="font-mono font-bold">{profile.preferredStartTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Escudos de racha
                    </span>
                    <span className="font-mono font-semibold text-emerald-500">
                      {profile.streakFreezesLeft ?? 2} disponibles
                    </span>
                  </div>
                </div>

                <Link href="/schedule" className="block">
                  <Button variant="outline" size="sm" className="w-full justify-between">
                    Configurar recordatorios y meta
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Row 2: 5 Missions Grid (8 cols) + Motivation, Radar, Phrases, Friends (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold tracking-tight">
                  Tus 5 Misiones Personalizadas ({profile.level})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Contenido adaptado a tu nivel real y a tus puntos débiles como hispanohablante.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-emerald-500">
                {profile.completedMissionIds.length}/5 listas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DAILY_MISSIONS.map((mission, idx) => {
                const Icon = MISSION_ICONS[mission.id];
                const done = profile.completedMissionIds.includes(mission.id);
                const isWeakPriority = mission.skill === weakestSkill;
                const isStrong = mission.skill === strongestSkill;
                const mins = profile.expressMode
                  ? mission.expressDurationMin
                  : mission.durationMin;
                const title = profile.expressMode ? mission.expressTitle : mission.title;
                const desc = profile.expressMode
                  ? mission.expressDescription
                  : tier === "beginner"
                    ? mission.descriptionBeginner
                    : tier === "intermediate"
                      ? mission.descriptionIntermediate
                      : mission.descriptionAdvanced;

                return (
                  <motion.div
                    key={mission.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className={cn(idx === 4 && "sm:col-span-2")}
                  >
                    <Link href={`/mission/${mission.id}`} className="block h-full group">
                      <Card
                        className={cn(
                          "h-full transition-all duration-150 group-hover:border-emerald-500/70 group-hover:-translate-y-0.5",
                          done && "border-emerald-500/40 bg-emerald-500/[0.04]",
                          !done &&
                            isWeakPriority &&
                            "border-amber-500/50 ring-1 ring-amber-500/25"
                        )}
                      >
                        <CardContent className="p-4 sm:p-5 flex flex-col justify-between h-full gap-3.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className="h-10 w-10 rounded-xl flex items-center justify-center border shrink-0"
                                style={{
                                  backgroundColor: done
                                    ? "rgba(16,185,129,0.16)"
                                    : `${mission.accentHex}1A`,
                                  borderColor: done
                                    ? "rgba(16,185,129,0.35)"
                                    : `${mission.accentHex}44`,
                                  color: done ? "#10B981" : mission.accentHex,
                                }}
                              >
                                {done ? (
                                  <CheckCircle2 className="h-5 w-5" />
                                ) : (
                                  <Icon className="h-5 w-5" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                  Misión {mission.order} · {mission.tag}
                                </p>
                                <h3 className="text-sm sm:text-base font-bold group-hover:text-emerald-500 transition-colors truncate">
                                  {title}
                                </h3>
                              </div>
                            </div>

                            <Badge
                              variant={
                                done
                                  ? "default"
                                  : isWeakPriority
                                    ? "amber"
                                    : isStrong
                                      ? "sky"
                                      : "muted"
                              }
                            >
                              {done
                                ? "Lista ✓"
                                : isWeakPriority
                                  ? `🎯 Prioridad · ${mins}m`
                                  : isStrong
                                    ? `💪 Fuerte · ${mins}m`
                                    : `${mins}m`}
                            </Badge>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {desc}
                          </p>

                          <div className="flex items-center justify-between pt-1 text-xs">
                            <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
                              +{profile.expressMode ? mission.expressXpReward : mission.xpReward} XP
                            </span>
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                              {done ? "Practicar de nuevo" : "Entrar ahora"}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-4">
            {/* Medals */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-amber-400" />
                    <CardTitle className="text-sm">Medallas</CardTitle>
                  </div>
                  <Link
                    href="/profile"
                    className="text-xs font-medium text-emerald-500 hover:underline"
                  >
                    Ver todas →
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between gap-1.5">
                  {achievements.map((b) => (
                    <div
                      key={b.id}
                      title={`${b.title}: ${b.description}`}
                      className={cn(
                        "flex-1 h-12 rounded-xl border flex items-center justify-center text-xl transition-all",
                        b.unlocked
                          ? "border-emerald-500/40 bg-emerald-500/12"
                          : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] opacity-40 grayscale"
                      )}
                    >
                      {b.emoji}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Radar */}
            <Card>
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

            {/* Quick Personal Phrases */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-sky-400" />
                    <CardTitle className="text-sm">Mis frases nuevas</CardTitle>
                  </div>
                  <Badge variant="sky">{(profile.frictionCards ?? []).length}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2.5">
                  Guarda cualquier frase que escuches en series, trabajo o viajes para repasarla en Misión 1.
                </p>
                <form onSubmit={handleSavePhrase} className="space-y-2">
                  <input
                    type="text"
                    value={phraseInput}
                    onChange={(e) => setPhraseInput(e.target.value)}
                    placeholder="Ej. 'Sounds like a plan'"
                    className="w-full h-10 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={hintInput}
                      onChange={(e) => setHintInput(e.target.value)}
                      placeholder="Significado (opcional)"
                      className="flex-1 h-10 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                    />
                    <Button type="submit" size="sm" className="shrink-0">
                      <Plus className="h-3.5 w-3.5" />
                      {phraseSaved ? "¡Guardada!" : "Guardar"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Friends / Partner Card */}
            <Card className="border-sky-500/25 bg-gradient-to-br from-sky-500/[0.05] to-transparent">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-sky-400" />
                    <span className="text-sm font-bold">Practicar acompañado</span>
                  </div>
                  <Link
                    href="/profile"
                    className="text-xs font-semibold text-sky-500 hover:underline"
                  >
                    Gestionar
                  </Link>
                </div>

                {otherProfiles.length > 0 ? (
                  <div className="space-y-2">
                    {otherProfiles.slice(0, 3).map((friend) => (
                      <div
                        key={friend.id}
                        className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-[#1F2937] bg-white/70 dark:bg-[#09090B]/70 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base">{friend.avatarEmoji}</span>
                          <span className="font-semibold truncate">{friend.name}</span>
                        </div>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                          {friend.level} · 🔥{friend.streakDays}d · {friend.completedMissionIds.length}/5
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    ¿Aprendes con tu pareja, familia o amigos? Cada persona puede crear su propio perfil en <strong>Mi Cuenta</strong> y avanzar a su ritmo.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Row 3: 6-Phase Progression Map */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-sm">Tu Progresión Real de A0 a C2</CardTitle>
              <span className="font-mono text-xs text-emerald-500 font-semibold">
                Fase {phase.phase} activa ({phase.range})
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {PHASES.map((p) => {
                const isCurrent = p.phase === phase.phase;
                const isPast = p.phase < phase.phase;
                return (
                  <div
                    key={p.phase}
                    className={cn(
                      "rounded-xl border p-3 space-y-1 transition-colors",
                      isCurrent
                        ? "border-emerald-500 bg-emerald-500/10"
                        : isPast
                          ? "border-emerald-500/30 bg-emerald-500/[0.03]"
                          : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B]/60"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-emerald-500">
                        FASE {p.phase}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">{p.range}</span>
                    </div>
                    <p className="text-[11px] font-bold">{p.days}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {p.focus}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
