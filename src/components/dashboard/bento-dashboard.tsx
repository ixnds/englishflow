"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CalendarClock,
  Flame,
  Layers,
  Shield,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { getAdaptiveInsights } from "@/lib/adaptive-engine";
import { DAILY_MISSIONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function BentoDashboard() {
  const { profile, adaptive, useStreakShield } = useAppState();
  const insights = useMemo(() => getAdaptiveInsights(adaptive), [adaptive]);

  const nextMission =
    DAILY_MISSIONS.find((m) => !profile.completedMissionIds.includes(m.id)) ??
    DAILY_MISSIONS[0];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-10 space-y-5">
      {/* 1. HERO: Discipline Ring + Center Practice Launchpad */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative overflow-hidden rounded-[30px] liquid-glass p-5 sm:p-7"
      >
        {/* Subtle ambient vector glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl"
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full ef-gradient-bg text-white px-3 py-1 text-[11px] font-extrabold shadow-[0_4px_14px_var(--ef-glow-2)]">
                <Sparkles className="h-3.5 w-3.5" />
                Nivel {profile.level} · Día {profile.dayNumber}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[11px] font-mono font-bold text-rose-400">
                <Flame className="h-3.5 w-3.5" />
                {profile.streakDays}d racha
              </span>
              <button
                type="button"
                onClick={useStreakShield}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[11px] font-mono font-bold text-amber-300 hover:border-amber-400/50 transition-colors cursor-pointer"
                title="Usar escudo de racha"
              >
                <Shield className="h-3.5 w-3.5" />
                {profile.streakFreezesLeft ?? 2} escudos
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              ¡Hola, {profile.name || "amigo"}!{" "}
              <span className="ef-gradient-text">Tu inglés crece hoy.</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {insights.coachMessage}
            </p>
          </div>

          {/* Daily Goal Progress Ring */}
          <div className="flex items-center gap-4 shrink-0 self-start sm:self-center">
            <div className="relative h-24 w-24 flex items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-slate-200 dark:text-white/10"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="url(#ef-goal-ring)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * insights.dailyProgressPct) / 100}
                  className="transition-all duration-500"
                />
                <defs>
                  <linearGradient id="ef-goal-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="52%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#FB7185" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-lg font-extrabold leading-none">
                  {adaptive.daily.cardsAnswered}/{adaptive.daily.dailyCardGoal}
                </span>
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                  tarjetas
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA Row pointing cleanly to the Center Tinder Practice Deck */}
        <div className="relative mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <Link
            href="/practice"
            className="flex-1 h-12 rounded-2xl ef-gradient-bg text-white font-extrabold text-sm px-5 flex items-center justify-center gap-2 shadow-[0_8px_28px_var(--ef-glow-2)] hover:brightness-110 active:scale-[0.99] transition-all"
          >
            <Layers className="h-4 w-4" />
            {adaptive.daily.cardsAnswered === 0
              ? "Empezar práctica estilo Tinder"
              : adaptive.daily.goalMet
                ? "Seguir practicando y sumando combos"
                : `Continuar meta (${insights.cardsRemainingToday} restantes)`}
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href={`/practice?topic=${insights.focusTopic.id}`}
            className="h-12 rounded-2xl border border-fuchsia-400/35 bg-fuchsia-500/12 hover:bg-fuchsia-500/20 px-4 flex items-center justify-center gap-2 text-xs font-extrabold text-fuchsia-700 dark:text-fuchsia-200 transition-colors"
          >
            <Target className="h-4 w-4 text-fuchsia-400" />
            Reforzar: {insights.focusTopic.emoji} {insights.focusTopic.label}
          </Link>
        </div>
      </motion.section>

      {/* 2. ADAPTIVE BRAIN MATRIX: 8 English Pillars (1-tap jump into Tinder Cards) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-fuchsia-400" />
            <h2 className="text-sm font-extrabold tracking-tight">
              Tu mapa adaptativo · 8 pilares del inglés
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {adaptive.totalCardsAnswered > 0
              ? `${insights.accuracyPct}% precisión`
              : "Toca un tema"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {insights.sortedTopics.map((topic) => (
            <Link
              key={topic.id}
              href={`/practice?topic=${topic.id}`}
              className="group liquid-glass rounded-2xl p-3.5 hover:border-fuchsia-400/60 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xl">{topic.emoji}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] font-extrabold",
                    topic.masteryPct >= 75
                      ? "text-emerald-400"
                      : topic.masteryPct > 0
                        ? "text-fuchsia-400"
                        : "text-slate-400"
                  )}
                >
                  {topic.masteryPct}%
                </span>
              </div>

              <div>
                <p className="text-xs font-extrabold leading-tight group-hover:text-fuchsia-400 transition-colors">
                  {topic.label}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(topic.attempts > 0 ? 12 : 4, topic.masteryPct)}%`,
                      background: `linear-gradient(90deg, ${topic.accentFrom}, ${topic.accentTo})`,
                    }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. COMPANION JOURNEY CARDS (Zero clutter, smooth paths to Verbs, Missions & Schedule) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          href="/verbs"
          className="group liquid-glass rounded-2xl p-4 hover:border-fuchsia-400/55 transition-all flex items-start gap-3"
        >
          <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center shrink-0">
            <BookOpenCheck className="h-5 w-5 text-purple-300" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold group-hover:text-fuchsia-400 transition-colors">
              Guía de Verbos
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
              Explicación visual de <span className="font-mono">had known</span>,{" "}
              <span className="font-mono">I have to</span> y trampas.
            </p>
          </div>
        </Link>

        <Link
          href={`/mission/${nextMission.id}`}
          className="group liquid-glass rounded-2xl p-4 hover:border-fuchsia-400/55 transition-all flex items-start gap-3"
        >
          <div className="h-10 w-10 rounded-xl bg-pink-500/20 border border-pink-400/30 flex items-center justify-center shrink-0">
            <Zap className="h-5 w-5 text-pink-300" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold group-hover:text-fuchsia-400 transition-colors">
              Misión {nextMission.order}: {nextMission.title}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
              Práctica guiada por bloques ({profile.completedMissionIds.length}/5 hoy).
            </p>
          </div>
        </Link>

        <Link
          href="/schedule"
          className="group liquid-glass rounded-2xl p-4 hover:border-fuchsia-400/55 transition-all flex items-start gap-3"
        >
          <div className="h-10 w-10 rounded-xl bg-rose-500/20 border border-rose-400/30 flex items-center justify-center shrink-0">
            <CalendarClock className="h-5 w-5 text-rose-300" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold group-hover:text-fuchsia-400 transition-colors">
              Meta y Disciplina
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
              {profile.dailyGoalMin} min/día · {profile.preferredStartTime} · Recordatorios .ics.
            </p>
          </div>
        </Link>
      </section>
    </main>
  );
}
