"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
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
import { getQuizPerformanceTier } from "@/lib/verbs-curriculum";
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
    useStreakShield,
    addFrictionCard,
    resetTodayMissions,
  } = useAppState();

  const [section, setSection] = useState<"today" | "progress" | "community">("today");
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

  const skillEntries = (Object.keys(profile.skills) as SkillKey[]).sort(
    (a, b) => profile.skills[a] - profile.skills[b]
  );
  const weakestSkill: SkillKey =
    profile.diagnostic?.weakestSkills?.[0] ?? skillEntries[0];
  const strongestSkill: SkillKey =
    profile.diagnostic?.strongestSkills?.[0] ?? skillEntries[skillEntries.length - 1];

  const weakestMission =
    DAILY_MISSIONS.find((m) => m.skill === weakestSkill) ?? DAILY_MISSIONS[0];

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

  const quizTier =
    profile.lastQuizScorePct !== undefined
      ? getQuizPerformanceTier(profile.lastQuizScorePct)
      : null;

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
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
        <IosInstallHint />

        {/* Express Mode Banner */}
        {profile.expressMode && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="liquid-glass rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-amber-400 shrink-0" />
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                <strong>Modo Express (10 min):</strong> Rutina corta para días pesados — protege tu racha de {profile.streakDays} días.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleExpressMode(false)}
              className="text-xs font-semibold underline text-amber-700 dark:text-amber-300 shrink-0 cursor-pointer"
            >
              Volver a {profile.dailyGoalMin}m
            </button>
          </motion.div>
        )}

        {/* Calm Hero Card: Clean greeting + Progress + Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
          <Card className="relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-400/12 blur-3xl" />
            <CardContent className="p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={allCompleted ? "default" : profile.expressMode ? "amber" : "sky"}>
                    {allCompleted
                      ? "🏆 Meta cumplida"
                      : `${activeTrack.emoji} ${activeTrack.shortName} · ${getTierLabel(profile.level)}`}
                  </Badge>
                </div>

                {/* Interactive Streak Shield pill */}
                <button
                  type="button"
                  onClick={useStreakShield}
                  title="Usar un Escudo de Racha si hoy no puedes completar todo"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold hover:border-amber-400/60 transition-colors cursor-pointer"
                >
                  <Flame className="h-3.5 w-3.5 text-amber-400" />
                  <span className="font-mono">{profile.streakDays}d</span>
                  <span className="text-slate-400">·</span>
                  <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                  <span className="font-mono">{profile.streakFreezesLeft ?? 2}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {motivation.headline}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                  {motivation.subline}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Avance de hoy ({profile.completedMissionIds.length}/5 misiones)
                  </span>
                  <span className="font-mono text-emerald-500 font-semibold">
                    {completedMinutes}/{totalMinutes} min · {dailyPct}%
                  </span>
                </div>
                <Progress
                  value={dailyPct}
                  className="h-2.5"
                  indicatorClassName={
                    profile.expressMode ? "bg-amber-400" : "bg-emerald-400"
                  }
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {allCompleted ? (
                  <>
                    <Button size="lg" onClick={resetTodayMissions}>
                      <RefreshCw className="h-4 w-4" />
                      Practicar siguiente día (+1 racha)
                    </Button>
                    <Link href="/verbs">
                      <Button variant="outline" size="lg">
                        <BookOpenCheck className="h-4 w-4" />
                        Quiz de Verbos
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
                    <Link href="/verbs">
                      <Button variant="outline" size="lg">
                        <BookOpenCheck className="h-4 w-4 text-sky-400" />
                        Verbos y Quiz
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Clean iOS Segmented Control for Decluttered Views */}
        <div className="flex justify-center">
          <div className="liquid-glass rounded-2xl p-1 inline-flex gap-1 w-full sm:w-auto">
            {(
              [
                ["today", "Misiones de hoy"],
                ["progress", "Mi Progreso"],
                ["community", "Frases y Amigos"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSection(key)}
                className={cn(
                  "flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  section === key
                    ? "bg-emerald-500 text-zinc-950 shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-white"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Segmented Content */}
        <AnimatePresence mode="wait">
          {section === "today" && (
            <motion.section
              key="sec-today"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="space-y-4"
            >
              {/* 5 Missions Clean Grid */}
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
                    <Link
                      key={mission.id}
                      href={`/mission/${mission.id}`}
                      className={cn("block h-full group", idx === 4 && "sm:col-span-2")}
                    >
                      <Card
                        className={cn(
                          "h-full transition-all duration-200 group-hover:border-emerald-400/60 group-hover:-translate-y-0.5",
                          done && "border-emerald-400/40 bg-emerald-500/[0.06]",
                          !done && isWeakPriority && "border-amber-400/45"
                        )}
                      >
                        <CardContent className="p-5 flex flex-col justify-between h-full gap-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className="h-10 w-10 rounded-2xl flex items-center justify-center border shrink-0"
                                style={{
                                  backgroundColor: done
                                    ? "rgba(52,211,153,0.16)"
                                    : `${mission.accentHex}1A`,
                                  borderColor: done
                                    ? "rgba(52,211,153,0.35)"
                                    : `${mission.accentHex}44`,
                                  color: done ? "#34D399" : mission.accentHex,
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
                                <h3 className="text-sm sm:text-base font-bold group-hover:text-emerald-400 transition-colors truncate">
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
                                  : `${mins}m`}
                            </Badge>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {desc}
                          </p>

                          <div className="flex items-center justify-between pt-1 text-xs">
                            <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
                              +{profile.expressMode ? mission.expressXpReward : mission.xpReward} XP
                            </span>
                            <span className="font-semibold text-emerald-500 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                              {done ? "Repasar" : "Entrar"}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>

              {/* Clean Verbs & Grammar Spotlight Card */}
              <Link href="/verbs" className="block group">
                <Card className="border-sky-400/30 hover:border-sky-400/60 transition-all">
                  <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="h-11 w-11 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-2xl shrink-0">
                        {quizTier ? quizTier.emoji : "🧠"}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm sm:text-base font-bold group-hover:text-sky-400 transition-colors">
                            Laboratorio de Verbos y Quiz Interactivo
                          </h3>
                          {quizTier && (
                            <Badge variant={quizTier.tone}>
                              Último quiz: {profile.lastQuizScorePct}%
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          Domina <span className="font-mono">I have to</span>,{" "}
                          <span className="font-mono">had known</span>,{" "}
                          <span className="font-mono">used to</span>,{" "}
                          <span className="font-mono">make vs do</span> y{" "}
                          <span className="font-mono">for/since</span> con ejemplos claros y quiz.
                        </p>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Practicar ahora →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.section>
          )}

          {section === "progress" && (
            <motion.section
              key="sec-progress"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                <div className="space-y-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Foco Personalizado</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2.5 text-xs">
                      <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3.5 space-y-1">
                        <p className="font-bold text-amber-400 flex items-center gap-1.5">
                          <Target className="h-3.5 w-3.5" />
                          Punto débil: {SKILL_LABELS_ES[weakestSkill].name}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300">
                          {SKILL_LABELS_ES[weakestSkill].focusTip}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 space-y-1">
                        <p className="font-bold text-emerald-400 flex items-center gap-1.5">
                          <TrendingUp className="h-3.5 w-3.5" />
                          Fortaleza: {SKILL_LABELS_ES[strongestSkill].name}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300">
                          Tu base sólida para avanzar rápido en {profile.level}.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-amber-400" />
                          <CardTitle className="text-sm">Medallas</CardTitle>
                        </div>
                        <Link href="/profile" className="text-xs font-medium text-emerald-400 hover:underline">
                          Ver detalle →
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between gap-2">
                        {achievements.map((b) => (
                          <div
                            key={b.id}
                            title={`${b.title}: ${b.description}`}
                            className={cn(
                              "flex-1 h-12 rounded-2xl border flex items-center justify-center text-xl",
                              b.unlocked
                                ? "border-emerald-400/40 bg-emerald-500/15"
                                : "border-white/10 bg-white/[0.03] opacity-40 grayscale"
                            )}
                          >
                            {b.emoji}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-sm">Tu Camino de A0 a C2</CardTitle>
                    <span className="font-mono text-xs text-emerald-400 font-semibold">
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
                            "rounded-2xl border p-3 space-y-1",
                            isCurrent
                              ? "border-emerald-400 bg-emerald-500/12"
                              : isPast
                                ? "border-emerald-400/30 bg-emerald-500/[0.04]"
                                : "border-white/10 bg-white/[0.02]"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-bold text-emerald-400">
                              FASE {p.phase}
                            </span>
                            <span className="font-mono text-[10px] text-slate-400">{p.range}</span>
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
            </motion.section>
          )}

          {section === "community" && (
            <motion.section
              key="sec-community"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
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
                <CardContent className="space-y-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Guarda frases que escuches en series, trabajo o viajes para repasarlas en tu Misión 1.
                  </p>
                  <form onSubmit={handleSavePhrase} className="space-y-2">
                    <input
                      type="text"
                      value={phraseInput}
                      onChange={(e) => setPhraseInput(e.target.value)}
                      placeholder="Ej. 'Sounds like a plan'"
                      className="w-full h-11 rounded-xl border border-white/15 bg-black/20 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={hintInput}
                        onChange={(e) => setHintInput(e.target.value)}
                        placeholder="Significado (opcional)"
                        className="flex-1 h-11 rounded-xl border border-white/15 bg-black/20 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                      />
                      <Button type="submit" size="sm" className="shrink-0">
                        <Plus className="h-3.5 w-3.5" />
                        {phraseSaved ? "¡Listo!" : "Guardar"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-sky-400" />
                      <CardTitle className="text-sm">Practicar acompañado</CardTitle>
                    </div>
                    <Link href="/profile" className="text-xs font-semibold text-sky-400 hover:underline">
                      Gestionar perfiles
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {otherProfiles.length > 0 ? (
                    otherProfiles.map((friend) => (
                      <div
                        key={friend.id}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-lg">{friend.avatarEmoji}</span>
                          <span className="font-semibold truncate">{friend.name}</span>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400 shrink-0">
                          {friend.level} · 🔥{friend.streakDays}d · {friend.completedMissionIds.length}/5
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      ¿Aprendes con tu pareja, familia o amigos? Crea un perfil para cada persona desde <strong>Cuenta</strong> y sigan su progreso sin mezclarse.
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </AppShell>
  );
}
