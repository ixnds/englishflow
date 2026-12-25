"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AnimatePresence,
  PanInfo,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Flame,
  Shield,
  SkipForward,
  Sparkles,
  Volume2,
  XCircle,
  Zap,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import {
  AdaptiveXpBreakdown,
  getAdaptiveInsights,
  selectNextAdaptiveCard,
} from "@/lib/adaptive-engine";
import {
  PRACTICE_STYLE_LABELS,
  PRACTICE_TOPICS,
  PracticeCard,
  getTopicMeta,
} from "@/lib/practice-bank";
import { PracticeCardArtwork } from "@/components/practice/card-artworks";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { PracticeTopicId } from "@/types/englishflow";
import { cn } from "@/lib/utils";

const VALID_TOPICS = new Set<string>(PRACTICE_TOPICS.map((t) => t.id));

export function AdaptivePracticeArena() {
  const searchParams = useSearchParams();
  const initialTopicParam = searchParams.get("topic");
  const initialFilter: PracticeTopicId | "adaptive" =
    initialTopicParam && VALID_TOPICS.has(initialTopicParam)
      ? (initialTopicParam as PracticeTopicId)
      : "adaptive";

  const { profile, adaptive, recordPracticeAnswer, useStreakShield } = useAppState();

  const [filterTopic, setFilterTopic] = useState<PracticeTopicId | "adaptive">(initialFilter);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [lastOutcome, setLastOutcome] = useState<{
    isCorrect: boolean;
    xp: AdaptiveXpBreakdown;
    masteryAfter: number;
  } | null>(null);
  const [exitDir, setExitDir] = useState<"left" | "right">("right");
  const [speaking, setSpeaking] = useState(false);

  const cardShownAtRef = useRef<number>(Date.now());

  const [currentSelection, setCurrentSelection] = useState(() =>
    selectNextAdaptiveCard({
      state: adaptive,
      userLevel: profile.level,
      recentCardIds: [],
      filterTopic: initialFilter,
    })
  );

  // Sync if query param changes via navigation
  useEffect(() => {
    if (initialTopicParam && VALID_TOPICS.has(initialTopicParam)) {
      const t = initialTopicParam as PracticeTopicId;
      setFilterTopic(t);
      const next = selectNextAdaptiveCard({
        state: adaptive,
        userLevel: profile.level,
        recentCardIds: [],
        filterTopic: t,
      });
      setCurrentSelection(next);
      setSelectedOptionId(null);
      setLastOutcome(null);
      cardShownAtRef.current = Date.now();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTopicParam]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const insights = useMemo(() => getAdaptiveInsights(adaptive), [adaptive]);
  const card: PracticeCard = currentSelection.card;
  const topicMeta = getTopicMeta(card.topic);
  const styleMeta = PRACTICE_STYLE_LABELS[card.style];

  // Framer Motion drag values for tactile Tinder tilt & stamps
  const dragX = useMotionValue(0);
  const rotate = useTransform(dragX, [-200, 0, 200], [-11, 0, 11]);
  const nextStampOpacity = useTransform(dragX, [40, 125], [0, 1]);
  const skipStampOpacity = useTransform(dragX, [-125, -40], [1, 0]);

  const loadNextCard = (
    direction: "left" | "right",
    overrideTopic?: PracticeTopicId | "adaptive"
  ) => {
    stopSpeaking();
    setSpeaking(false);
    setExitDir(direction);

    const activeTopic = overrideTopic ?? filterTopic;
    const nextRecent = [...recentIds, card.id].slice(-12);
    setRecentIds(nextRecent);

    const nextSel = selectNextAdaptiveCard({
      state: adaptive,
      userLevel: profile.level,
      recentCardIds: nextRecent,
      lastStyle: card.style,
      filterTopic: activeTopic,
    });

    setCurrentSelection(nextSel);
    setSelectedOptionId(null);
    setLastOutcome(null);
    dragX.set(0);
    cardShownAtRef.current = Date.now();
  };

  const handleSwitchFilter = (nextTopic: PracticeTopicId | "adaptive") => {
    setFilterTopic(nextTopic);
    loadNextCard("right", nextTopic);
  };

  const handleSpeak = (rate = card.audioRate ?? 0.94) => {
    setSpeaking(true);
    speakEnglish(card.audioText, {
      rate,
      onEnd: () => setSpeaking(false),
    });
  };

  const handleSelectOption = (optionId: string) => {
    if (selectedOptionId !== null) return;
    const responseMs = Math.max(500, Date.now() - cardShownAtRef.current);
    const isCorrect = optionId === card.correctOptionId;
    const nextCombo = isCorrect ? combo + 1 : 0;

    setSelectedOptionId(optionId);
    setCombo(nextCombo);

    const outcome = recordPracticeAnswer({
      card,
      isCorrect,
      responseMs,
      combo: nextCombo,
    });

    setLastOutcome({
      isCorrect,
      xp: outcome.xpBreakdown,
      masteryAfter: outcome.topicMasteryAfter,
    });

    // Speak the natural English sentence on correct answer to reinforce listening
    if (isCorrect) {
      handleSpeak(0.95);
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 105) {
      if (selectedOptionId) {
        loadNextCard("right");
      } else {
        loadNextCard("left");
      }
    } else if (info.offset.x < -105) {
      loadNextCard("left");
    }
  };

  // Render fill_blank sentence with dynamic slot replacement
  const renderSentenceWithSlot = () => {
    if (!card.sentenceEn) return null;
    if (card.style !== "fill_blank" || !card.sentenceEn.includes("___")) {
      return (
        <p className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
          {card.sentenceEn}
        </p>
      );
    }

    const parts = card.sentenceEn.split("___");
    const chosenText = selectedOptionId
      ? card.options.find((o) => o.id === selectedOptionId)?.text
      : null;
    const correctText = card.options.find((o) => o.id === card.correctOptionId)?.text;

    return (
      <p className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-relaxed">
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            {part}
            {idx < parts.length - 1 && (
              <span
                className={cn(
                  "inline-block mx-1 px-2.5 py-0.5 rounded-xl border text-base sm:text-lg font-extrabold align-baseline transition-all",
                  !selectedOptionId
                    ? "border-fuchsia-400/60 bg-fuchsia-500/15 text-fuchsia-300 animate-pulse"
                    : lastOutcome?.isCorrect
                      ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-300"
                      : "border-rose-400/70 bg-rose-500/20 text-rose-300"
                )}
              >
                {chosenText
                  ? chosenText.includes("/")
                    ? chosenText.split("/")[idx]?.trim() ?? chosenText
                    : chosenText
                  : "_____"}
              </span>
            )}
          </React.Fragment>
        ))}
        {selectedOptionId && !lastOutcome?.isCorrect && correctText && (
          <span className="block mt-1.5 text-xs font-semibold text-emerald-400">
            ✓ Forma correcta: {correctText}
          </span>
        )}
      </p>
    );
  };

  return (
    <main className="max-w-xl mx-auto px-4 pt-3 pb-8 sm:px-6 flex flex-col gap-3.5">
      {/* 1. Compact Discipline & Adaptive Points HUD */}
      <section className="liquid-glass rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-[11px] font-bold mb-1">
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
              Meta diaria:{" "}
              <span className="font-mono text-fuchsia-400">
                {adaptive.daily.cardsAnswered}/{adaptive.daily.dailyCardGoal}
              </span>
            </span>
            <span className="font-mono text-rose-400">
              +{adaptive.daily.xpEarned} XP hoy
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full ef-gradient-bg"
              initial={false}
              animate={{ width: `${insights.dailyProgressPct}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            />
          </div>
        </div>

        {/* Combo + Shield pills */}
        <div className="flex items-center gap-1.5 shrink-0">
          <motion.div
            key={combo}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className={cn(
              "inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-mono font-extrabold border",
              combo >= 3
                ? "ef-gradient-bg text-white border-transparent shadow-[0_0_16px_var(--ef-glow-2)]"
                : "border-white/12 bg-white/[0.06] text-slate-700 dark:text-slate-200"
            )}
            title="Combo de aciertos seguidos"
          >
            <Flame className="h-3.5 w-3.5" />
            x{Math.max(1, combo)}
          </motion.div>

          <button
            type="button"
            onClick={useStreakShield}
            title="Activar escudo de racha"
            className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 py-1.5 text-xs font-mono font-bold hover:border-amber-400/50 transition-colors cursor-pointer"
          >
            <Shield className="h-3.5 w-3.5 text-amber-300" />
            {profile.streakFreezesLeft ?? 2}
          </button>
        </div>
      </section>

      {/* 2. Scrollable Topic Selector Pills */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
        role="tablist"
        aria-label="Filtrar tarjetas por tema"
      >
        <button
          type="button"
          onClick={() => handleSwitchFilter("adaptive")}
          className={cn(
            "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all cursor-pointer border",
            filterTopic === "adaptive"
              ? "ef-gradient-bg text-white border-transparent shadow-[0_4px_16px_var(--ef-glow-2)]"
              : "border-white/12 bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-fuchsia-400/40"
          )}
        >
          <Brain className="h-3.5 w-3.5" />
          Adaptativo IA
        </button>

        {PRACTICE_TOPICS.map((t) => {
          const active = filterTopic === t.id;
          const pct = adaptive.topicStats[t.id]?.masteryPct ?? 0;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSwitchFilter(t.id)}
              className={cn(
                "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all cursor-pointer border",
                active
                  ? "ef-gradient-bg text-white border-transparent shadow-[0_4px_16px_var(--ef-glow-2)]"
                  : "border-white/12 bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-fuchsia-400/40"
              )}
            >
              <span>{t.emoji}</span>
              <span>{t.shortLabel}</span>
              {pct > 0 && (
                <span className="font-mono text-[10px] opacity-80">{pct}%</span>
              )}
            </button>
          );
        })}
      </div>

      {/* 3. TINDER-STYLE ARTISTIC CARD STACK */}
      <div className="relative pt-1 pb-2 min-h-[515px] flex items-start justify-center">
        {/* Background depth stack cards (pure visual Tinder stack!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-5 bottom-0 rounded-[32px] border border-white/10 bg-purple-950/25 scale-[0.92] translate-y-4 opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-3 bottom-1 rounded-[32px] border border-fuchsia-400/15 bg-fuchsia-950/25 scale-[0.96] translate-y-2 opacity-75"
        />

        <AnimatePresence mode="popLayout" custom={exitDir}>
          <motion.article
            key={`${card.id}-${recentIds.length}`}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.45}
            onDragEnd={handleDragEnd}
            style={{ x: dragX, rotate }}
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{
              x: exitDir === "right" ? 360 : -360,
              rotate: exitDir === "right" ? 18 : -18,
              opacity: 0,
              transition: { duration: 0.22 },
            }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative w-full rounded-[32px] overflow-hidden border border-white/15 bg-[#ffffff]/95 dark:bg-[#140D20]/95 backdrop-blur-2xl shadow-[0_22px_60px_rgba(0,0,0,0.48),0_0_0_1px_rgba(236,72,153,0.16)] touch-pan-y select-none"
          >
            {/* Dynamic Tinder Swipe Stamps */}
            <motion.div
              style={{ opacity: nextStampOpacity }}
              className="pointer-events-none absolute top-5 left-5 z-20 rounded-2xl border-2 border-emerald-400 bg-emerald-500/25 backdrop-blur-md px-3.5 py-1 text-sm font-black tracking-wide text-emerald-200 -rotate-12"
            >
              {selectedOptionId ? "SIGUIENTE →" : "OTRA →"}
            </motion.div>
            <motion.div
              style={{ opacity: skipStampOpacity }}
              className="pointer-events-none absolute top-5 right-5 z-20 rounded-2xl border-2 border-rose-400 bg-rose-500/25 backdrop-blur-md px-3.5 py-1 text-sm font-black tracking-wide text-rose-200 rotate-12"
            >
              SALTAR ↻
            </motion.div>

            {/* Editorial Vector Artwork Header */}
            <div className="relative h-[132px] w-full overflow-hidden">
              <PracticeCardArtwork
                topic={card.topic}
                isSpeaking={speaking}
                className="h-full w-full object-cover"
              />
              {/* Bottom gradient vignette for crystal-clear legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#140D20] via-[#140D20]/30 to-transparent" />

              {/* Top Floating Badges inside Artwork */}
              <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold backdrop-blur-md",
                    topicMeta.badgeClass
                  )}
                >
                  <span>{topicMeta.emoji}</span>
                  <span>{card.badgeLabel}</span>
                </span>

                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-black/45 border border-white/15 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-mono font-extrabold text-white">
                    {card.level}
                  </span>
                  <span className="rounded-full bg-black/45 border border-white/15 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-fuchsia-200">
                    {styleMeta.icon} {styleMeta.label}
                  </span>
                </div>
              </div>

              {/* Adaptive Brain Tag at bottom of Artwork */}
              <div className="absolute bottom-2.5 inset-x-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/50 border border-white/12 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold text-fuchsia-200">
                  {currentSelection.reasonTag}
                </span>

                {/* Quick Natural Audio Button right on the Artwork */}
                <button
                  type="button"
                  onClick={() => handleSpeak(0.94)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold backdrop-blur-md border transition-all cursor-pointer",
                    speaking
                      ? "ef-gradient-bg text-white border-transparent scale-105"
                      : "bg-black/55 text-white border-white/20 hover:border-fuchsia-400"
                  )}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {speaking ? "Sonando..." : "Escuchar"}
                </button>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-5 space-y-4">
              {/* Prompt + Target Sentence / Audio Player */}
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 leading-snug">
                  {card.promptEs}
                </p>

                {card.casualSource && (
                  <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-700 dark:text-amber-200">
                    {card.casualSource}
                  </div>
                )}

                {card.style === "audio_challenge" ? (
                  <div className="rounded-2xl border border-fuchsia-400/30 bg-fuchsia-500/10 p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold text-fuchsia-700 dark:text-fuchsia-200">
                        🎧 Escucha el audio real en inglés
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {selectedOptionId
                          ? `“${card.audioText}”`
                          : "Toca reproducir y elige lo que entendiste."}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSpeak(0.95)}
                        className="rounded-xl ef-gradient-bg text-white px-3 py-2 text-xs font-extrabold shadow cursor-pointer active:scale-95"
                      >
                        ▶ 1x
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSpeak(0.74)}
                        className="rounded-xl border border-white/15 bg-white/10 px-2.5 py-2 text-xs font-bold cursor-pointer hover:border-fuchsia-400"
                      >
                        🐢 0.75x
                      </button>
                    </div>
                  </div>
                ) : (
                  card.sentenceEn && (
                    <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] px-4 py-3">
                      {renderSentenceWithSlot()}
                    </div>
                  )
                )}
              </div>

              {/* Interactive Answer Options */}
              <div className="space-y-2">
                {card.options.map((opt, idx) => {
                  const letter = ["A", "B", "C", "D"][idx] ?? "•";
                  const isPicked = selectedOptionId === opt.id;
                  const isCorrectOpt = opt.id === card.correctOptionId;
                  const answered = selectedOptionId !== null;

                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileTap={!answered ? { scale: 0.985 } : undefined}
                      disabled={answered}
                      onClick={() => handleSelectOption(opt.id)}
                      className={cn(
                        "w-full text-left rounded-2xl border px-3.5 py-3 transition-all flex items-center justify-between gap-3",
                        !answered &&
                          "border-slate-200 dark:border-white/12 bg-white dark:bg-white/[0.04] hover:border-fuchsia-400/70 hover:bg-fuchsia-500/[0.07] cursor-pointer",
                        answered &&
                          isCorrectOpt &&
                          "border-emerald-400/80 bg-emerald-500/18 text-emerald-950 dark:text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.2)]",
                        answered &&
                          isPicked &&
                          !isCorrectOpt &&
                          "border-rose-400/80 bg-rose-500/18 text-rose-950 dark:text-rose-100",
                        answered && !isPicked && !isCorrectOpt && "opacity-45 border-white/8"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={cn(
                            "h-7 w-7 rounded-xl text-xs font-mono font-extrabold flex items-center justify-center shrink-0 border",
                            answered && isCorrectOpt
                              ? "bg-emerald-500 text-white border-emerald-400"
                              : answered && isPicked && !isCorrectOpt
                                ? "bg-rose-500 text-white border-rose-400"
                                : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200"
                          )}
                        >
                          {letter}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm font-bold leading-snug">
                            {opt.text}
                          </span>
                          {opt.sublabel && (
                            <span className="block text-[11px] opacity-75">
                              {opt.sublabel}
                            </span>
                          )}
                        </div>
                      </div>

                      {answered && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                      )}
                      {answered && isPicked && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Instant Feedback + Adaptive Points + Explanation */}
              <AnimatePresence>
                {lastOutcome && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "rounded-2xl border p-3.5 space-y-2.5",
                      lastOutcome.isCorrect
                        ? "border-emerald-400/40 bg-emerald-500/12"
                        : "border-rose-400/40 bg-rose-500/12"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span
                        className={cn(
                          "text-xs font-extrabold inline-flex items-center gap-1.5",
                          lastOutcome.isCorrect
                            ? "text-emerald-600 dark:text-emerald-300"
                            : "text-rose-600 dark:text-rose-300"
                        )}
                      >
                        {lastOutcome.isCorrect
                          ? "🔥 ¡Exacto! Así piensa un hablante natural"
                          : "💡 ¡Buen aprendizaje! El sistema la guardó para repasarla"}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full ef-gradient-bg text-white px-2.5 py-0.5 text-[11px] font-mono font-extrabold">
                        <Zap className="h-3 w-3" />+{lastOutcome.xp.total} XP
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                      {card.explanationEs}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-black/15 dark:bg-black/35 border border-white/10 px-2.5 py-1 text-[11px] font-mono font-bold text-fuchsia-700 dark:text-fuchsia-200">
                        ⚡ {card.proTip}
                      </span>
                      {lastOutcome.xp.weakTopicBonus > 0 && (
                        <span className="rounded-lg bg-purple-500/20 px-2 py-0.5 text-[10px] font-bold text-purple-200">
                          +{lastOutcome.xp.weakTopicBonus} bonus refuerzo
                        </span>
                      )}
                      {lastOutcome.xp.speedBonus > 0 && (
                        <span className="rounded-lg bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                          +{lastOutcome.xp.speedBonus} veloz
                        </span>
                      )}
                    </div>

                    {card.spanishTrap && (
                      <p className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
                        ⚠️ Trampa español: {card.spanishTrap}
                      </p>
                    )}

                    {/* Next Card CTA */}
                    <button
                      type="button"
                      onClick={() => loadNextCard("right")}
                      className="w-full mt-1 h-11 rounded-2xl ef-gradient-bg text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_6px_22px_var(--ef-glow-2)] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                    >
                      Siguiente tarjeta
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Subtle Bottom Bar before answering */}
              {!lastOutcome && (
                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Toca tu respuesta o desliza para cambiar</span>
                  <button
                    type="button"
                    onClick={() => loadNextCard("left")}
                    className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300 hover:text-fuchsia-400 cursor-pointer"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                    Saltar
                  </button>
                </div>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* 4. Compact Adaptive Coach Strip + Link to Verb Guide */}
      <section className="liquid-glass rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-xl ef-gradient-bg flex items-center justify-center text-white shrink-0">
            <Brain className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold text-fuchsia-500 dark:text-fuchsia-300 uppercase tracking-wider">
              Algoritmo Adaptativo · Nivel {adaptive.currentDifficultyTier}/3
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
              {insights.coachMessage}
            </p>
          </div>
        </div>
        <Link
          href="/verbs"
          className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 py-2 text-[11px] font-bold hover:border-fuchsia-400/60 transition-colors"
          title="Ver guía de verbos y reglas"
        >
          <BookOpenCheck className="h-3.5 w-3.5 text-fuchsia-400" />
          <span className="hidden sm:inline">Guía</span>
        </Link>
      </section>
    </main>
  );
}
