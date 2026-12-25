"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  PanInfo,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  Flame,
  Heart,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useAppState } from "@/components/providers/app-state-provider";
import {
  DECK_FILTERS,
  DeckCategory,
  SWIPE_DECK_CARDS,
  SwipeCardItem,
} from "@/lib/swipe-deck";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { IosInstallHint } from "@/components/ui/ios-install-hint";
import { cn } from "@/lib/utils";

const DAILY_CARD_GOAL = 10;

interface SwipeCardProps {
  card: SwipeCardItem;
  isTop: boolean;
  stackIndex: number;
  onSwipe: (dir: "left" | "right", bonusXp?: number) => void;
}

function InteractiveSwipeCard({
  card,
  isTop,
  stackIndex,
  onSwipe,
}: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const rightStampOpacity = useTransform(x, [35, 115], [0, 1]);
  const leftStampOpacity = useTransform(x, [-115, -35], [1, 0]);

  const [revealed, setRevealed] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const isQuizOrListening = card.type === "quiz" || card.type === "listening";
  const answeredCorrect = selectedOpt !== null && selectedOpt === card.correctId;

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 105 || info.velocity.x > 420) {
      stopSpeaking();
      onSwipe("right", answeredCorrect ? 10 : 0);
    } else if (info.offset.x < -105 || info.velocity.x < -420) {
      stopSpeaking();
      onSwipe("left");
    }
  };

  const handleChooseOption = (optId: string) => {
    if (selectedOpt) return;
    setSelectedOpt(optId);
    speakEnglish(card.audioText, { rate: 0.94 });
  };

  return (
    <motion.div
      style={isTop ? { x, rotate, zIndex: 30 } : { zIndex: 20 - stackIndex }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={isTop ? handleDragEnd : undefined}
      initial={{ scale: 0.94, opacity: 0, y: 18 }}
      animate={{
        scale: isTop ? 1 : 1 - stackIndex * 0.045,
        y: isTop ? 0 : stackIndex * 14,
        opacity: isTop ? 1 : Math.max(0.45, 0.85 - stackIndex * 0.2),
      }}
      exit={{
        opacity: 0,
        scale: 0.86,
        transition: { duration: 0.2 },
      }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className={cn(
        "absolute inset-0 w-full touch-pan-y select-none",
        isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
      )}
    >
      <Card className="h-full overflow-hidden flex flex-col justify-between relative border-white/15">
        {/* Subtle top gradient shimmer */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 ef-gradient-bg opacity-90" />

        {/* Tinder-style Swipe Stamps */}
        {isTop && (
          <>
            <motion.div
              style={{ opacity: rightStampOpacity }}
              className="pointer-events-none absolute top-6 left-5 z-20 rounded-xl border-2 border-fuchsia-400 bg-fuchsia-500/20 px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-fuchsia-200 -rotate-12 backdrop-blur-md"
            >
              🔥 ¡LA DOMINO!
            </motion.div>
            <motion.div
              style={{ opacity: leftStampOpacity }}
              className="pointer-events-none absolute top-6 right-5 z-20 rounded-xl border-2 border-amber-400 bg-amber-500/20 px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-amber-200 rotate-12 backdrop-blur-md"
            >
              🔁 REPASAR
            </motion.div>
          </>
        )}

        <CardContent className="p-5 sm:p-6 pt-6 flex-1 flex flex-col justify-between gap-4 overflow-y-auto">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge>{card.badge}</Badge>
              <Badge variant="muted">{card.level}</Badge>
            </div>
            <span className="font-mono text-xs font-bold text-fuchsia-400">
              +{card.xp} XP
            </span>
          </div>

          {/* Main Educational Body */}
          <div className="space-y-4 my-auto">
            <div className="space-y-1.5 text-center">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                {card.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {card.subtitleEs}
              </p>
            </div>

            {/* Human Voice Audio Strip */}
            <div className="flex justify-center gap-2">
              <Button
                type="button"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  speakEnglish(card.audioText, { rate: 0.95 });
                }}
              >
                <Volume2 className="h-4 w-4" />
                Escuchar voz real
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  speakEnglish(card.audioText, { rate: 0.76 });
                }}
              >
                🐢 0.75x
              </Button>
            </div>

            {/* CONCEPT CARD BODY */}
            {card.type === "concept" && (
              <div className="space-y-3">
                {card.formula && (
                  <div className="rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/[0.08] px-3.5 py-2.5 text-center font-mono text-xs text-fuchsia-200">
                    {card.formula}
                  </div>
                )}

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="w-full rounded-2xl border border-dashed border-white/20 bg-white/[0.03] hover:bg-white/[0.06] py-3.5 px-4 text-xs font-semibold text-slate-300 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Eye className="h-4 w-4 text-fuchsia-400" />
                    Tocar para ver ejemplo real y trampa del español
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2.5"
                  >
                    {card.exampleEn && (
                      <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5 space-y-1">
                        <p className="text-sm font-bold text-white">
                          &ldquo;{card.exampleEn}&rdquo;
                        </p>
                        <p className="text-xs text-slate-400">{card.exampleEs}</p>
                      </div>
                    )}
                    {card.spanishTrap && (
                      <div className="rounded-2xl border border-amber-400/35 bg-amber-500/12 p-3 flex items-start gap-2 text-xs text-amber-200 leading-relaxed">
                        <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{card.spanishTrap}</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            )}

            {/* QUIZ & LISTENING CARD BODY */}
            {isQuizOrListening && card.options && (
              <div className="space-y-2.5">
                {card.questionPrompt && (
                  <p className="text-xs font-semibold text-center text-fuchsia-300">
                    {card.questionPrompt}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-2">
                  {card.options.map((opt) => {
                    const picked = selectedOpt === opt.id;
                    const right = opt.id === card.correctId;
                    const answered = selectedOpt !== null;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={answered}
                        onClick={() => handleChooseOption(opt.id)}
                        className={cn(
                          "w-full text-left px-4 py-3 rounded-2xl border text-sm font-semibold transition-all flex items-center justify-between gap-2 cursor-pointer",
                          answered && right
                            ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                            : answered && picked && !right
                              ? "border-rose-400 bg-rose-500/20 text-rose-100"
                              : "border-white/15 bg-white/[0.05] hover:border-fuchsia-400/70"
                        )}
                      >
                        <span>{opt.label}</span>
                        {answered && right && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        )}
                        {answered && picked && !right && (
                          <XCircle className="h-4 w-4 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOpt && card.explanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "rounded-2xl border p-3 text-xs leading-relaxed",
                      answeredCorrect
                        ? "border-emerald-400/35 bg-emerald-500/12 text-emerald-100"
                        : "border-amber-400/35 bg-amber-500/12 text-amber-100"
                    )}
                  >
                    {card.type === "listening" && (
                      <p className="font-mono font-bold text-white mb-1">
                        &ldquo;{card.audioText}&rdquo;
                      </p>
                    )}
                    <p>{card.explanation}</p>
                  </motion.div>
                )}
              </div>
            )}
          </div>

          {/* Subtle Swipe Hint Footer */}
          <p className="text-center text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1">
            ← Desliza izq. para repasar · Desliza der. si la dominas →
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function SwipeDeckHome() {
  const { profile, recordSwipeMastery, useStreakShield, triggerEmote } = useAppState();
  const [category, setCategory] = useState<DeckCategory>("all");
  const [reviewQueue, setReviewQueue] = useState<SwipeCardItem[]>([]);
  const [swipedIds, setSwipedIds] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [masteredToday, setMasteredToday] = useState(0);

  const deck = useMemo(() => {
    const base =
      category === "all"
        ? SWIPE_DECK_CARDS
        : SWIPE_DECK_CARDS.filter((c) => c.category === category);
    const remaining = base.filter((c) => !swipedIds.includes(c.id));
    return [...remaining, ...reviewQueue.filter((r) => !remaining.some((b) => b.id === r.id))];
  }, [category, swipedIds, reviewQueue]);

  const topCards = deck.slice(0, 3);
  const goalPct = Math.min(100, Math.round((masteredToday / DAILY_CARD_GOAL) * 100));

  const handleSwipe = (dir: "left" | "right", bonusXp = 0) => {
    const current = topCards[0];
    if (!current) return;

    if (dir === "right") {
      const nextCombo = combo + 1;
      const gained = current.xp + bonusXp + (nextCombo >= 3 ? 5 : 0);
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setSessionXp((x) => x + gained);
      setMasteredToday((m) => m + 1);
      setSwipedIds((prev) => [...prev, current.id]);
      setReviewQueue((prev) => prev.filter((c) => c.id !== current.id));
      recordSwipeMastery(current.skill, gained);

      if (nextCombo === 3) {
        triggerEmote({
          emoji: "🔥",
          title: `¡Combo x3! +${gained} XP`,
          subtitle: "Fluyendo sin fricción.",
          tone: "amber",
        });
      } else if (nextCombo === 5) {
        triggerEmote({
          emoji: "👑",
          title: `¡Imparable x5! +${gained} XP`,
          subtitle: "Serotonina pura aprendiendo inglés.",
          tone: "emerald",
        });
      } else if (masteredToday + 1 === DAILY_CARD_GOAL) {
        triggerEmote({
          emoji: "🏆",
          title: "¡Meta diaria de 10 tarjetas cumplida!",
          subtitle: "Tu racha sigue intacta.",
          tone: "emerald",
        });
      }
    } else {
      setCombo(0);
      setSwipedIds((prev) => [...prev, current.id]);
      setReviewQueue((prev) => [
        ...prev.filter((c) => c.id !== current.id),
        { ...current, id: `${current.id}-retry-${Date.now()}` },
      ]);
      triggerEmote({
        emoji: "🔁",
        title: "Guardada para repasar",
        subtitle: "Volverá al final del mazo hasta que la domines.",
        tone: "sky",
      });
    }
  };

  const handleRestartDeck = () => {
    stopSpeaking();
    setSwipedIds([]);
    setReviewQueue([]);
  };

  return (
    <AppShell>
      <main className="max-w-lg mx-auto px-4 pt-4 pb-6 flex flex-col gap-4">
        <IosInstallHint />

        {/* Ultra-Clean Serotonin HUD */}
        <div className="liquid-glass rounded-2xl px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 dark:text-white">
                ¡Hola, {profile.name || "Crack"}!
              </span>
              {combo >= 2 && (
                <motion.span
                  key={combo}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 rounded-full ef-gradient-bg px-2 py-0.5 text-[11px] font-mono font-extrabold text-white"
                >
                  <Flame className="h-3 w-3" />x{combo}
                </motion.span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-fuchsia-400">
                {masteredToday}/{DAILY_CARD_GOAL} hoy
              </span>
              <button
                type="button"
                onClick={useStreakShield}
                title="Activar Escudo de Racha"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] hover:border-fuchsia-400/60 cursor-pointer"
              >
                <ShieldCheck className="h-3 w-3 text-fuchsia-400" />
                {profile.streakFreezesLeft ?? 2}
              </button>
            </div>
          </div>
          <Progress value={goalPct} className="h-2" />
        </div>

        {/* Clean Scrollable Deck Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {DECK_FILTERS.map((f) => {
            const active = category === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setCategory(f.id);
                }}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 border",
                  active
                    ? "ef-gradient-bg text-white border-transparent shadow-[0_4px_18px_var(--ef-glow-2)]"
                    : "liquid-glass text-slate-600 dark:text-slate-300 border-white/10 hover:border-white/25"
                )}
              >
                <span>{f.emoji}</span>
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tinder-Style Swipe Stack Stage */}
        <div className="relative h-[470px] sm:h-[500px] w-full">
          {topCards.length > 0 ? (
            <AnimatePresence>
              {[...topCards].reverse().map((card, revIdx) => {
                const stackIndex = topCards.length - 1 - revIdx;
                return (
                  <InteractiveSwipeCard
                    key={card.id}
                    card={card}
                    isTop={stackIndex === 0}
                    stackIndex={stackIndex}
                    onSwipe={handleSwipe}
                  />
                );
              })}
            </AnimatePresence>
          ) : (
            <Card className="h-full flex items-center justify-center text-center">
              <CardContent className="p-7 space-y-5">
                <motion.div
                  initial={{ scale: 0.6, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="mx-auto h-20 w-20 rounded-3xl ef-gradient-bg flex items-center justify-center shadow-[0_12px_36px_var(--ef-glow-2)]"
                >
                  <Trophy className="h-10 w-10 text-white" />
                </motion.div>
                <div className="space-y-1.5">
                  <Badge>+{sessionXp} XP en esta sesión</Badge>
                  <h2 className="text-2xl font-extrabold">¡Mazo completado! 🎉</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-300">
                    Mejor combo: <strong>x{Math.max(1, bestCombo)}</strong> · ¡Tu inglés acaba de subir de nivel!
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 pt-2">
                  <Button size="lg" onClick={handleRestartDeck}>
                    <RotateCcw className="h-4 w-4" />
                    Barajar y practicar de nuevo
                  </Button>
                  <Link href="/verbs" className="block">
                    <Button variant="outline" size="lg" className="w-full">
                      <BookOpenCheck className="h-4 w-4" />
                      Ir al Boss Quiz de Verbos →
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Tactile Tinder-Style Bottom Action Buttons */}
        {topCards.length > 0 && (
          <div className="flex items-center justify-center gap-5 pt-1">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => handleSwipe("left")}
              aria-label="Repasar luego"
              className="h-14 w-14 rounded-full liquid-glass border border-amber-400/40 text-amber-400 flex items-center justify-center shadow-lg hover:bg-amber-500/15 transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => speakEnglish(topCards[0].audioText, { rate: 0.94 })}
              aria-label="Escuchar pronunciación"
              className="h-12 w-12 rounded-full liquid-glass border border-white/20 text-fuchsia-300 flex items-center justify-center shadow-md hover:border-fuchsia-400/60 transition-colors cursor-pointer"
            >
              <Volume2 className="h-5 w-5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => handleSwipe("right")}
              aria-label="La domino"
              className="h-14 w-14 rounded-full ef-gradient-bg text-white flex items-center justify-center shadow-[0_8px_28px_var(--ef-glow-2)] hover:brightness-110 transition-all cursor-pointer"
            >
              <Heart className="h-6 w-6 fill-current" />
            </motion.button>
          </div>
        )}

        {/* Quick Link to Deep Dive Verbs Guide */}
        <Link
          href="/verbs"
          className="liquid-glass rounded-2xl px-4 py-3 flex items-center justify-between text-xs hover:border-fuchsia-400/50 transition-colors"
        >
          <span className="inline-flex items-center gap-2 font-semibold">
            <Sparkles className="h-4 w-4 text-fuchsia-400" />
            Ver guía completa de tiempos verbales y Boss Quiz
          </span>
          <span className="font-mono text-fuchsia-400 font-bold">Abrir →</span>
        </Link>
      </main>
    </AppShell>
  );
}
