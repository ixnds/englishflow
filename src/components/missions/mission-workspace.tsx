"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Home,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Volume2,
  Zap,
} from "lucide-react";
import { SpeakingLab } from "@/components/missions/speaking-lab";
import { useAppState } from "@/components/providers/app-state-provider";
import { DAILY_MISSIONS, MOCK_WRITING_SAMPLE } from "@/lib/mock-data";
import {
  TIERED_SRS_CARDS,
  getTierForLevel,
  getTierLabel,
  getTieredListening,
  getTieredPatternExercise,
  getTieredSpeakingTurns,
  getTieredWritingPrompt,
} from "@/lib/curriculum";
import { SKILL_LABELS_ES } from "@/lib/placement-engine";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { evaluateWritingLocally } from "@/lib/ai/local-evaluator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MissionId, SkillKey } from "@/types/englishflow";
import { cn } from "@/lib/utils";

export function MissionWorkspace({ missionId }: { missionId: string }) {
  const router = useRouter();
  const { profile, completeMission } = useAppState();

  const mission =
    DAILY_MISSIONS.find((m) => m.id === missionId) ?? DAILY_MISSIONS[0];
  const isDone = profile.completedMissionIds.includes(mission.id);
  const tier = getTierForLevel(profile.level);
  const isBeginner = tier === "beginner";
  const nextMission = DAILY_MISSIONS.find((m) => m.order === mission.order + 1);

  const skillEntries = (Object.keys(profile.skills) as SkillKey[]).sort(
    (a, b) => profile.skills[a] - profile.skills[b]
  );
  const weakestSkill = profile.diagnostic?.weakestSkills?.[0] ?? skillEntries[0];
  const isWeakPriority = mission.skill === weakestSkill;

  // Celebration overlay state
  const [celebration, setCelebration] = useState<{ xp: number } | null>(null);

  // Mission 1: Tiered SRS + user's personal phrases
  const srsDeck = [...(profile.frictionCards ?? []), ...TIERED_SRS_CARDS[tier]];
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  // Mission 2: Tiered Listening
  const dialogue = getTieredListening(profile.level, profile.name);
  const [selectedGloss, setSelectedGloss] = useState<{
    text: string;
    gloss: string;
  } | null>(null);
  const [slowSpeed, setSlowSpeed] = useState(isBeginner);
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);

  // Mission 3: Tiered Pattern & Spanish-Trap Builder
  const patternEx = getTieredPatternExercise(profile.level);
  const [pickedBlocks, setPickedBlocks] = useState<string[]>([]);
  const [patternChecked, setPatternChecked] = useState<"idle" | "correct" | "try_again">("idle");
  const [nuanceChoice, setNuanceChoice] = useState<string | null>(null);
  const [toneView, setToneView] = useState<"casual" | "professional">("casual");

  // Mission 4: Tiered 3-Turn Speaking & Pronunciation (real mic + live STT)
  const speakingTurns = getTieredSpeakingTurns(profile.level);
  const [speakingCompletedCount, setSpeakingCompletedCount] = useState(0);

  // Mission 5: Tiered Writing Lab
  const writingConfig = getTieredWritingPrompt(profile.level);
  const [draft, setDraft] = useState(writingConfig.defaultDraft);
  const [writingTab, setWritingTab] = useState<"correction" | "casual" | "professional">(
    "correction"
  );
  const [writingFeedback, setWritingFeedback] = useState(MOCK_WRITING_SAMPLE.feedback);
  const [evaluating, setEvaluating] = useState(false);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const activeCard = srsDeck[cardIdx % srsDeck.length];

  const handlePlayDialogue = () => {
    stopSpeaking();
    let i = 0;
    const rate = slowSpeed ? 0.8 : 1.0;
    const playNext = () => {
      if (i >= dialogue.lines.length) {
        setPlayingLineIdx(null);
        return;
      }
      setPlayingLineIdx(i);
      const currentText = dialogue.lines[i].fullText;
      const speakerIdx = i % 2;
      i += 1;
      speakEnglish(currentText, { rate, speakerIndex: speakerIdx, onEnd: playNext });
    };
    playNext();
  };

  const handleCheckPattern = () => {
    if (patternEx.mode !== "blocks") return;
    const built = pickedBlocks.join(" ");
    const target = patternEx.blocks.join(" ");
    if (built === target) {
      setPatternChecked("correct");
      speakEnglish(target, { rate: 0.9 });
    } else {
      setPatternChecked("try_again");
    }
  };

  const handleEvaluateWriting = () => {
    setEvaluating(true);
    try {
      const fb = evaluateWritingLocally(draft, profile.level);
      setWritingFeedback(fb);
    } finally {
      setEvaluating(false);
    }
  };

  const handleComplete = () => {
    stopSpeaking();
    const res = completeMission(mission.id as MissionId);
    setCelebration({
      xp: res.alreadyDone
        ? profile.expressMode
          ? mission.expressXpReward
          : mission.xpReward
        : res.xpGained,
    });
  };

  const missionStepPct =
    mission.id === "1"
      ? Math.max(20, Math.round((masteredIds.length / Math.min(4, srsDeck.length)) * 100))
      : mission.id === "2"
        ? quizChoice === dialogue.quickCheck.correctId
          ? 100
          : selectedGloss
            ? 60
            : 25
        : mission.id === "3"
          ? patternChecked === "correct" || nuanceChoice
            ? 100
            : patternEx.mode === "blocks"
              ? Math.max(20, Math.round((pickedBlocks.length / patternEx.blocks.length) * 85))
              : 30
          : mission.id === "4"
            ? Math.max(25, Math.round((speakingCompletedCount / speakingTurns.length) * 100))
            : 80;

  return (
    <div className="min-h-screen flex flex-col justify-between max-w-3xl mx-auto px-4 sm:px-6 py-5">
      {/* Persistent Focus Header */}
      <header className="space-y-3.5 sticky top-0 z-30 bg-[#f8fafc]/95 dark:bg-[#09090B]/95 backdrop-blur-md pb-3 pt-1">
        <div className="flex items-center justify-between gap-2">
          <Link href="/">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Volver al Dashboard
            </Button>
          </Link>

          <div className="hidden sm:flex items-center gap-1.5">
            {DAILY_MISSIONS.map((m) => {
              const mDone = profile.completedMissionIds.includes(m.id);
              const isCurrent = m.id === mission.id;
              return (
                <Link
                  key={m.id}
                  href={`/mission/${m.id}`}
                  onClick={() => stopSpeaking()}
                  className={cn(
                    "h-8 px-2.5 rounded-lg font-mono text-xs font-bold inline-flex items-center gap-1 border transition-all",
                    isCurrent
                      ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                      : mDone
                        ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-500"
                        : "border-slate-200 dark:border-[#1F2937] text-slate-500 hover:border-slate-400"
                  )}
                >
                  {mDone && !isCurrent && <Check className="h-3 w-3" />}
                  M{m.order}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            {profile.expressMode && (
              <Badge variant="amber">
                <Zap className="h-3 w-3" />
                {mission.expressDurationMin}m
              </Badge>
            )}
            <Badge>{profile.level}</Badge>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>
              Inicio / Misión {mission.order} · {getTierLabel(profile.level)}
            </span>
            <span>{Math.min(100, missionStepPct)}%</span>
          </div>
          <Progress
            value={Math.min(100, missionStepPct)}
            indicatorClassName={profile.expressMode ? "bg-amber-400" : "bg-emerald-500"}
          />
        </div>
      </header>

      {/* Main Mission Workspace */}
      <main className="my-6 flex-1 space-y-5">
        {isWeakPriority && !isDone && (
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 flex items-center gap-2.5 text-xs text-amber-300">
            <Target className="h-4 w-4 text-amber-400 shrink-0" />
            <span>
              <strong>Enfoque personalizado:</strong> Esta misión entrena directamente tu prioridad actual (
              {SKILL_LABELS_ES[mission.skill].name}).
            </span>
          </div>
        )}

        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-500 font-semibold">
            Modo Enfoque · {mission.tag}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {profile.expressMode ? mission.expressTitle : mission.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {profile.expressMode
              ? mission.expressDescription
              : tier === "beginner"
                ? mission.descriptionBeginner
                : tier === "intermediate"
                  ? mission.descriptionIntermediate
                  : mission.descriptionAdvanced}
          </p>
        </div>

        {/* MISSION 1: Tiered SRS + Spanish Trap Alerts */}
        {mission.id === "1" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Dominadas en esta sesión:{" "}
                <strong className="text-emerald-500 font-mono">
                  {masteredIds.length}/{srsDeck.length}
                </strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Toca la tarjeta para girar
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCard.id}-${flipped}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <Card
                  onClick={() => setFlipped((f) => !f)}
                  className="cursor-pointer min-h-[280px] flex flex-col justify-between p-6 hover:border-emerald-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        activeCard.source === "Trampa común"
                          ? "amber"
                          : activeCard.source === "Mis frases"
                            ? "sky"
                            : "muted"
                      }
                    >
                      {activeCard.source}
                    </Badge>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(activeCard.phrase, { rate: isBeginner ? 0.85 : 0.98 });
                      }}
                    >
                      <Volume2 className="h-3.5 w-3.5 text-emerald-500" />
                      Escuchar
                    </Button>
                  </div>

                  <div className="my-6 text-center space-y-3">
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {activeCard.phrase}
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-emerald-500">
                      {activeCard.ipa}
                    </p>

                    {flipped ? (
                      <div className="pt-4 border-t border-slate-200 dark:border-[#1F2937] space-y-2.5 text-left">
                        <p className="text-sm font-bold">{activeCard.translation}</p>
                        <p className="text-xs italic text-slate-600 dark:text-slate-400">
                          &ldquo;{activeCard.example}&rdquo;
                        </p>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400">
                          💡 Uso natural: {activeCard.nuance}
                        </p>
                        {activeCard.spanishTrap && (
                          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 flex items-start gap-2 text-xs text-amber-300">
                            <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                            <span>
                              <strong>Ojo hispanohablante:</strong> {activeCard.spanishTrap}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
                        Toca aquí para ver la traducción, ejemplo y alertas del español
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap justify-center gap-2.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % srsDeck.length);
                      }}
                    >
                      Repasar después
                    </Button>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!masteredIds.includes(activeCard.id)) {
                          setMasteredIds((prev) => [...prev, activeCard.id]);
                        }
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % srsDeck.length);
                      }}
                    >
                      ¡Me la sé! →
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* MISSION 2: Tiered Listening with Real Audio */}
        {mission.id === "2" && (
          <div className="space-y-4">
            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1F2937] pb-4">
                  <div className="flex items-center gap-3">
                    <Button size="sm" onClick={handlePlayDialogue}>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {playingLineIdx !== null ? "Reproduciendo..." : "Escuchar diálogo"}
                    </Button>
                    <div>
                      <p className="text-sm font-bold">{dialogue.sceneTitle}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Toca cualquier frase para ver su significado y oírla
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSlowSpeed((s) => !s)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1F2937] font-mono text-xs font-semibold hover:border-emerald-500/60 cursor-pointer"
                  >
                    Velocidad: {slowSpeed ? "0.8x (Clara)" : "1.0x (Natural)"}
                  </button>
                </div>

                <div className="space-y-3">
                  {dialogue.lines.map((line, i) => (
                    <div
                      key={i}
                      className={cn(
                        "rounded-xl border p-3.5 space-y-2 transition-colors",
                        playingLineIdx === i
                          ? "border-emerald-500 bg-emerald-500/10"
                          : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B]"
                      )}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {line.speaker}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(line.fullText, { rate: slowSpeed ? 0.8 : 1.0 })
                          }
                          className="inline-flex items-center gap-1 text-emerald-500 hover:underline cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          Oír línea
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {line.tokens.map((tok, ti) => (
                          <button
                            key={ti}
                            type="button"
                            onClick={() => {
                              setSelectedGloss(tok);
                              speakEnglish(tok.text, { rate: 0.9 });
                            }}
                            className={cn(
                              "px-2.5 py-1 rounded-lg text-sm transition-colors cursor-pointer",
                              selectedGloss?.text === tok.text
                                ? "bg-emerald-500 text-zinc-950 font-bold"
                                : "bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937] hover:border-emerald-500/60"
                            )}
                          >
                            {tok.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedGloss && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-1"
                  >
                    <p className="font-mono text-xs text-emerald-600 dark:text-emerald-300 font-bold">
                      &ldquo;{selectedGloss.text}&rdquo;
                    </p>
                    <p className="text-sm">{selectedGloss.gloss}</p>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-3">
                <p className="text-xs font-mono font-bold text-sky-400">RETO DE COMPRENSIÓN</p>
                <p className="text-sm font-bold">{dialogue.quickCheck.question}</p>
                <div className="grid grid-cols-1 gap-2">
                  {dialogue.quickCheck.options.map((opt) => {
                    const selected = quizChoice === opt.id;
                    const isRight = opt.id === dialogue.quickCheck.correctId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setQuizChoice(opt.id)}
                        className={cn(
                          "text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer",
                          selected && isRight
                            ? "border-emerald-500 bg-emerald-500/15 text-emerald-300"
                            : selected && !isRight
                              ? "border-rose-500/60 bg-rose-500/10"
                              : "border-slate-200 dark:border-[#1F2937] hover:border-emerald-500/50"
                        )}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {quizChoice && (
                  <p className="text-xs text-emerald-500 font-medium pt-1">
                    {quizChoice === dialogue.quickCheck.correctId
                      ? `🎉 ¡Exacto! ${dialogue.quickCheck.explanation}`
                      : `💡 Casi — ${dialogue.quickCheck.explanation}`}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* MISSION 3: Tiered Pattern & Spanish Trap Builder */}
        {mission.id === "3" && (
          <Card>
            <CardContent className="p-5 sm:p-6 space-y-5">
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-300 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{patternEx.spanishTrapNote}</span>
              </div>

              {patternEx.mode === "blocks" ? (
                <>
                  <p className="text-sm font-bold">{patternEx.prompt}</p>
                  <div className="min-h-[72px] rounded-xl border border-dashed border-emerald-500/40 bg-slate-50 dark:bg-[#09090B] p-3.5 flex flex-wrap gap-2 items-center">
                    {pickedBlocks.length === 0 ? (
                      <span className="text-xs text-slate-500">
                        Toca las palabras de abajo en orden para armar la frase...
                      </span>
                    ) : (
                      pickedBlocks.map((b, i) => (
                        <button
                          key={`${b}-${i}`}
                          type="button"
                          onClick={() => {
                            setPickedBlocks((prev) => prev.filter((_, idx) => idx !== i));
                            setPatternChecked("idle");
                          }}
                          title="Toca para quitar"
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-sm font-mono font-semibold hover:bg-rose-500/15 cursor-pointer"
                        >
                          {b}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {patternEx.shuffledBlocks.map((b) => {
                      const used = pickedBlocks.includes(b);
                      return (
                        <Button
                          key={b}
                          variant={used ? "ghost" : "secondary"}
                          size="sm"
                          disabled={used}
                          onClick={() => {
                            setPickedBlocks((prev) => [...prev, b]);
                            setPatternChecked("idle");
                          }}
                        >
                          {b}
                        </Button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Button
                      size="sm"
                      disabled={pickedBlocks.length === 0}
                      onClick={handleCheckPattern}
                    >
                      Comprobar frase
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setPickedBlocks([]);
                        setPatternChecked("idle");
                      }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reiniciar
                    </Button>
                  </div>

                  {patternChecked === "correct" && (
                    <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/12 p-4 text-sm text-emerald-400 font-semibold">
                      🎉 ¡Excelente! &ldquo;{patternEx.blocks.join(" ")}&rdquo; — así se construye naturalmente en inglés.
                    </div>
                  )}
                  {patternChecked === "try_again" && (
                    <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-300">
                      💡 Casi lo tienes. Pista: empieza con <strong>&ldquo;{patternEx.blocks[0]} {patternEx.blocks[1]}...&rdquo;</strong>. Toca una palabra arriba para quitarla.
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-slate-500">IDEA BASE</p>
                    <p className="rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-4 font-mono text-sm">
                      {patternEx.source}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-sm font-bold">{patternEx.quiz.question}</p>
                    {patternEx.quiz.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setNuanceChoice(opt.id);
                          speakEnglish(opt.label, { rate: 0.95 });
                        }}
                        className={cn(
                          "w-full text-left rounded-xl border p-4 space-y-1 transition-all cursor-pointer",
                          nuanceChoice === opt.id
                            ? opt.isBest
                              ? "border-emerald-500 bg-emerald-500/12"
                              : "border-amber-500 bg-amber-500/10"
                            : "border-slate-200 dark:border-[#1F2937] hover:border-emerald-500/50"
                        )}
                      >
                        <Badge variant={opt.isBest ? "default" : "muted"}>{opt.tone}</Badge>
                        <p className="text-sm font-medium pt-1">{opt.label}</p>
                        {nuanceChoice === opt.id && (
                          <p className="text-xs text-slate-500 dark:text-slate-300 pt-1">
                            {opt.feedback}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-[#1F2937] space-y-3">
                    <div className="flex gap-2">
                      <Button
                        variant={toneView === "casual" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setToneView("casual")}
                      >
                        Versión Casual
                      </Button>
                      <Button
                        variant={toneView === "professional" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setToneView("professional")}
                      >
                        Versión Profesional
                      </Button>
                    </div>
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center justify-between gap-3">
                      <p className="text-sm font-medium">
                        {patternEx.variants[toneView]}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => speakEnglish(patternEx.variants[toneView])}
                      >
                        <Volume2 className="h-4 w-4 text-emerald-500" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* MISSION 4: Real Microphone + Live Speech Recognition Speaking Lab */}
        {mission.id === "4" && (
          <SpeakingLab
            turns={speakingTurns}
            level={profile.level}
            track={profile.track}
            isBeginner={isBeginner}
            onProgressChange={setSpeakingCompletedCount}
          />
        )}

        {/* MISSION 5: Tiered Writing Lab (3 Views + Audio) */}
        {mission.id === "5" && (
          <div className="space-y-4">
            <Card>
              <CardContent className="p-5 space-y-3">
                <p className="text-sm font-bold">{writingConfig.prompt}</p>
                <div className="flex flex-wrap gap-1.5">
                  {writingConfig.quickPrompts.map((qp, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setDraft(qp)}
                      className="text-[11px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] hover:border-emerald-500/60 transition-colors cursor-pointer"
                    >
                      Ejemplo {i + 1}
                    </button>
                  ))}
                </div>
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                />
                <div className="flex justify-end">
                  <Button size="sm" onClick={handleEvaluateWriting} disabled={evaluating}>
                    <Sparkles className="h-3.5 w-3.5" />
                    {evaluating ? "Mejorando tu mensaje..." : "Ver mis 3 versiones"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["correction", "1. Corrección clara"],
                      ["casual", "2. Con amigos / pareja"],
                      ["professional", "3. Profesional"],
                    ] as const
                  ).map(([key, label]) => (
                    <Button
                      key={key}
                      size="sm"
                      variant={writingTab === key ? "default" : "outline"}
                      onClick={() => setWritingTab(key)}
                    >
                      {label}
                    </Button>
                  ))}
                </div>

                {writingTab === "correction" && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 flex items-start justify-between gap-2">
                      <p className="font-mono text-sm">
                        {writingFeedback.correction.fixed}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakEnglish(writingFeedback.correction.fixed)}
                        className="p-1.5 rounded-lg hover:bg-emerald-500/20 cursor-pointer shrink-0"
                        title="Escuchar versión corregida"
                      >
                        <Volume2 className="h-4 w-4 text-emerald-500" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {writingFeedback.correction.diffs.map((d, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-3 text-xs space-y-1"
                        >
                          <div className="flex flex-wrap items-center gap-2 font-mono">
                            <span className="line-through text-rose-400">{d.removed}</span>
                            <span className="text-slate-500">→</span>
                            <span className="text-emerald-400 font-semibold">{d.added}</span>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">{d.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {writingTab === "casual" && (
                  <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 flex items-start justify-between gap-2">
                    <p className="text-sm leading-relaxed">{writingFeedback.casual}</p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(writingFeedback.casual)}
                      className="p-1.5 rounded-lg hover:bg-sky-500/20 cursor-pointer shrink-0"
                    >
                      <Volume2 className="h-4 w-4 text-sky-400" />
                    </button>
                  </div>
                )}

                {writingTab === "professional" && (
                  <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 flex items-start justify-between gap-2">
                    <p className="text-sm leading-relaxed">
                      {writingFeedback.professional}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(writingFeedback.professional)}
                      className="p-1.5 rounded-lg hover:bg-indigo-500/20 cursor-pointer shrink-0"
                    >
                      <Volume2 className="h-4 w-4 text-indigo-400" />
                    </button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Bottom Complete CTA */}
      <footer className="pt-4 border-t border-slate-200 dark:border-[#1F2937] flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Recompensa: +{profile.expressMode ? mission.expressXpReward : mission.xpReward} XP · Mejora{" "}
          {SKILL_LABELS_ES[mission.skill].name}
        </span>
        <div className="flex items-center gap-2">
          <Link href="/">
            <Button variant="ghost" size="default">
              <Home className="h-4 w-4" />
              Inicio
            </Button>
          </Link>
          <Button size="lg" onClick={handleComplete}>
            <CheckCircle2 className="h-4 w-4" />
            {isDone ? "Marcar repaso listo" : "¡Completar Misión!"}
          </Button>
        </div>
      </footer>

      {/* Celebratory Completion Modal */}
      <AnimatePresence>
        {celebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-3xl border border-fuchsia-400/40 liquid-glass p-7 text-center space-y-5 shadow-2xl"
            >
              <div className="mx-auto h-16 w-16 rounded-2xl ef-gradient-bg flex items-center justify-center shadow-[0_8px_24px_var(--ef-glow-2)]">
                <Trophy className="h-8 w-8 text-white" />
              </div>

              <div className="space-y-1.5">
                <Badge>+{celebration.xp} XP ganados</Badge>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  ¡Gran trabajo, {profile.name || "crack"}! 🎉
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Completaste <strong>{mission.title}</strong>. Tu habilidad de{" "}
                  <span className="font-semibold text-fuchsia-400">
                    {SKILL_LABELS_ES[mission.skill].name}
                  </span>{" "}
                  acaba de subir.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setCelebration(null);
                    router.push("/practice");
                  }}
                >
                  Seguir en Tarjetas Adaptativas (Practicar)
                  <ArrowRight className="h-4 w-4" />
                </Button>
                {nextMission && (
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      setCelebration(null);
                      router.push(`/mission/${nextMission.id}`);
                    }}
                  >
                    Ir a Misión {nextMission.order}: {nextMission.title}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setCelebration(null);
                    router.push("/");
                  }}
                >
                  <Home className="h-4 w-4" />
                  Volver al Inicio
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
