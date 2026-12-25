"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useAppState } from "@/components/providers/app-state-provider";
import {
  VERB_CONCEPTS,
  VERB_QUIZ_QUESTIONS,
  getQuizPerformanceTier,
} from "@/lib/verbs-curriculum";
import { speakEnglish } from "@/lib/speech";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function VerbsLabPage() {
  const { recordQuizResult } = useAppState();
  const [tab, setTab] = useState<"guide" | "quiz">("guide");

  // Interactive Quiz State
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = VERB_QUIZ_QUESTIONS[qIdx];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctId;

  const handleChoose = (optId: string) => {
    if (isAnswered) return;
    setSelectedOption(optId);
    if (optId === currentQ.correctId) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIdx < VERB_QUIZ_QUESTIONS.length - 1) {
      setQIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const pct = Math.round((correctCount / VERB_QUIZ_QUESTIONS.length) * 100);
      const xp = Math.max(20, Math.round((pct / 100) * 90));
      setQuizFinished(true);
      recordQuizResult(pct, xp);
    }
  };

  const handleRestartQuiz = () => {
    setQIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setQuizFinished(false);
  };

  const finalPct = Math.round((correctCount / VERB_QUIZ_QUESTIONS.length) * 100);
  const tierInfo = getQuizPerformanceTier(finalPct);

  return (
    <AppShell>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Inicio
            </Button>
          </Link>

          <Link href="/practice?topic=tenses">
            <Button size="sm">
              <Sparkles className="h-3.5 w-3.5" />
              Practicar en tarjetas
            </Button>
          </Link>

          {/* Clean iOS Segmented Control */}
          <div className="liquid-glass rounded-2xl p-1 inline-flex gap-1">
            <button
              type="button"
              onClick={() => setTab("guide")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5",
                tab === "guide"
                  ? "ef-gradient-bg text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-white"
              )}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Cómo funcionan
            </button>
            <button
              type="button"
              onClick={() => setTab("quiz")}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5",
                tab === "quiz"
                  ? "ef-gradient-bg text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-white"
              )}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Quiz interactivo ({VERB_QUIZ_QUESTIONS.length})
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <Badge variant="sky">Laboratorio de Verbos y Estructuras</Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Expresiones clave explicadas sin enredos
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Entiende de una vez cómo funcionan <span className="font-mono text-fuchsia-400">I have to</span>,{" "}
            <span className="font-mono text-fuchsia-400">had known</span>,{" "}
            <span className="font-mono text-fuchsia-400">used to</span>,{" "}
            <span className="font-mono text-fuchsia-400">make vs do</span> y ponlo a prueba en el quiz o en el mazo central.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {tab === "guide" ? (
            <motion.section
              key="verbs-guide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {VERB_CONCEPTS.map((c) => (
                  <Card key={c.id} className="h-full">
                    <CardContent className="p-5 space-y-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Badge>{c.badge}</Badge>
                          <h2 className="text-lg font-extrabold mt-2">{c.title}</h2>
                          <p className="text-xs text-emerald-500 font-semibold">
                            {c.spanishEquivalent}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-black/20 border border-white/10 px-3 py-2 font-mono text-xs text-sky-300">
                        {c.formula}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {c.howItWorks}
                      </p>

                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex items-start gap-2 text-xs text-amber-200">
                        <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{c.spanishTrap}</span>
                      </div>

                      <div className="space-y-2 pt-1">
                        {c.examples.map((ex, i) => (
                          <div
                            key={i}
                            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 flex items-center justify-between gap-2"
                          >
                            <div className="text-xs">
                              <p className="font-semibold text-slate-900 dark:text-slate-100">
                                {ex.en}
                              </p>
                              <p className="text-slate-500 dark:text-slate-400">{ex.es}</p>
                            </div>
                            <button
                              type="button"
                              aria-label="Escuchar ejemplo"
                              onClick={() => speakEnglish(ex.en, { rate: 0.92 })}
                              className="h-8 w-8 rounded-lg hover:bg-emerald-500/20 flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <Volume2 className="h-4 w-4 text-emerald-400" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex justify-center pt-2">
                <Button size="lg" onClick={() => setTab("quiz")}>
                  <Sparkles className="h-4 w-4" />
                  Probar lo aprendido en el Quiz →
                </Button>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="verbs-quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              {!quizFinished ? (
                <Card>
                  <CardContent className="p-6 space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <Badge variant="indigo">{currentQ.conceptTitle}</Badge>
                        <span className="font-mono text-slate-400">
                          Pregunta {qIdx + 1} / {VERB_QUIZ_QUESTIONS.length}
                        </span>
                      </div>
                      <Progress
                        value={((qIdx + 1) / VERB_QUIZ_QUESTIONS.length) * 100}
                      />
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {currentQ.prompt}
                      </p>
                      <div className="rounded-2xl border border-white/10 bg-black/25 p-4 flex items-center justify-between gap-3">
                        <p className="font-mono text-base sm:text-lg font-semibold">
                          {currentQ.sentence}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(currentQ.sentence.replace("___", "blank"), {
                              rate: 0.9,
                            })
                          }
                          className="h-9 w-9 rounded-xl hover:bg-emerald-500/20 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4 text-emerald-400" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {currentQ.options.map((opt) => {
                        const chosen = selectedOption === opt.id;
                        const right = opt.id === currentQ.correctId;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleChoose(opt.id)}
                            className={cn(
                              "w-full min-h-[48px] text-left px-4 py-3 rounded-2xl border text-sm font-semibold transition-all cursor-pointer",
                              isAnswered && right
                                ? "border-emerald-400 bg-emerald-500/18 text-emerald-200"
                                : isAnswered && chosen && !right
                                  ? "border-rose-400 bg-rose-500/15 text-rose-200"
                                  : "border-white/10 bg-white/[0.04] hover:border-emerald-400/60"
                            )}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          "rounded-2xl border p-4 space-y-3",
                          isCorrect
                            ? "border-emerald-400/40 bg-emerald-500/12"
                            : "border-amber-400/40 bg-amber-500/12"
                        )}
                      >
                        <div className="flex items-center gap-2 text-sm font-bold">
                          <CheckCircle2
                            className={cn(
                              "h-4 w-4",
                              isCorrect ? "text-emerald-400" : "text-amber-400"
                            )}
                          />
                          <span>
                            {isCorrect ? "¡Exacto! 🎉" : "Buen intento 💡"}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {currentQ.explanation}
                        </p>
                        <div className="flex justify-end">
                          <Button size="sm" onClick={handleNextQuestion}>
                            {qIdx < VERB_QUIZ_QUESTIONS.length - 1
                              ? "Siguiente pregunta"
                              : "Ver mi resultado"}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="text-center">
                  <CardContent className="p-8 space-y-5">
                    <motion.div
                      initial={{ scale: 0.5, rotate: -12 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                      className="mx-auto h-20 w-20 rounded-3xl liquid-glass flex items-center justify-center text-5xl"
                    >
                      {tierInfo.emoji}
                    </motion.div>

                    <div className="space-y-1.5">
                      <Badge variant={tierInfo.tone}>{tierInfo.badgeTitle}</Badge>
                      <h2 className="text-2xl sm:text-3xl font-extrabold">
                        Resultado: {correctCount}/{VERB_QUIZ_QUESTIONS.length} ({finalPct}%)
                      </h2>
                      <p className="text-sm text-slate-500 dark:text-slate-300 max-w-md mx-auto">
                        {tierInfo.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <Button onClick={handleRestartQuiz}>
                        <RotateCcw className="h-4 w-4" />
                        Repetir Quiz
                      </Button>
                      <Button variant="outline" onClick={() => setTab("guide")}>
                        Repasar explicaciones
                      </Button>
                      <Link href="/">
                        <Button variant="ghost">Volver al Inicio</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </AppShell>
  );
}
