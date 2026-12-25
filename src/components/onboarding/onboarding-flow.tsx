"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Volume2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/components/providers/app-state-provider";
import { SKILL_TRACKS, getInitialSkillsForLevel } from "@/lib/mock-data";
import {
  DIAGNOSTIC_QUESTIONS,
  SKILL_LABELS_ES,
  evaluateDiagnostic,
} from "@/lib/placement-engine";
import {
  downloadDailyReminderICS,
  requestAppNotifications,
} from "@/lib/reminders";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import {
  CEFRLevel,
  DiagnosticReport,
  ReminderChannel,
  SkillKey,
  SkillTrackId,
} from "@/types/englishflow";
import { cn } from "@/lib/utils";

const TIME_SLOTS = [
  { id: "morning" as const, label: "MaÃ±ana", emoji: "ðŸŒ…", time: "07:30", hint: "Empieza el dÃ­a enfocado" },
  { id: "midday" as const, label: "MediodÃ­a", emoji: "â˜€ï¸", time: "13:00", hint: "Pausa corta al almuerzo" },
  { id: "evening" as const, label: "Tarde", emoji: "ðŸŒ‡", time: "19:30", hint: "Tu momento tranquilo" },
  { id: "night" as const, label: "Noche", emoji: "ðŸŒ™", time: "21:30", hint: "Cierre relajado sin prisas" },
];

const DAILY_PACES: { min: 15 | 30 | 60; title: string; tag: string; desc: string }[] = [
  { min: 15, title: "Suave Â· 15 min", tag: "Ideal para empezar", desc: "HÃ¡bito ligero pero constante cada dÃ­a." },
  { min: 30, title: "Equilibrado Â· 30 min", tag: "Recomendado", desc: "Avance sÃ³lido y sostenible sin cansancio." },
  { min: 60, title: "Intensivo Â· 60 min", tag: "A0 â†’ B2 en 120d", desc: "Las 5 misiones completas para mÃ¡ximo progreso." },
];

export function OnboardingFlow() {
  const { profile, updateProfile, signOutToSwitcher } = useAppState();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Zero vs Calibrated 10-question 5-skill Diagnostic
  const [entryMode, setEntryMode] = useState<"zero" | "placement">(profile.entryMode);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [diagnostic, setDiagnostic] = useState<DiagnosticReport | undefined>(
    profile.diagnostic
  );

  // Step 2: Native Discipline & Reminders (NO Google Calendar required!)
  const [dailyGoalMin, setDailyGoalMin] = useState<15 | 30 | 60>(profile.dailyGoalMin ?? 30);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(profile.preferredTimeSlot);
  const [preferredStartTime, setPreferredStartTime] = useState(profile.preferredStartTime);
  const [reminderChannel, setReminderChannel] = useState<ReminderChannel>(
    profile.reminderChannel ?? "app_push"
  );
  const [notifStatus, setNotifStatus] = useState<string | null>(null);
  const [icsDownloaded, setIcsDownloaded] = useState(false);

  // Step 3: Skill Track
  const [selectedTrack, setSelectedTrack] = useState<SkillTrackId>(profile.track);

  const currentQuestion = DIAGNOSTIC_QUESTIONS[quizIdx];

  const handleSelectAnswer = (qId: string, val: string) => {
    stopSpeaking();
    const nextAnswers = { ...answers, [qId]: val };
    setAnswers(nextAnswers);
    if (quizIdx < DIAGNOSTIC_QUESTIONS.length - 1) {
      setQuizIdx(quizIdx + 1);
    } else {
      const report = evaluateDiagnostic(nextAnswers);
      setDiagnostic(report);
      setDailyGoalMin(report.recommendedDailyMin);
      setQuizOpen(false);
    }
  };

  const handleActivatePush = async () => {
    setReminderChannel("app_push");
    const status = await requestAppNotifications();
    if (status === "granted") setNotifStatus("Notificaciones activadas en este dispositivo");
    else if (status === "denied") setNotifStatus("Permiso bloqueado en el navegador (puedes usar .ics o recordatorio interno)");
    else setNotifStatus("Recordatorio interno activado en la app");
  };

  const handleDownloadICS = () => {
    setReminderChannel("ics_manual");
    downloadDailyReminderICS({
      userName: profile.name,
      startTime: preferredStartTime,
      durationMin: dailyGoalMin,
    });
    setIcsDownloaded(true);
  };

  const handleFinish = () => {
    stopSpeaking();
    const isPlacement = entryMode === "placement" && Boolean(diagnostic);
    const finalLevel: CEFRLevel = isPlacement && diagnostic ? diagnostic.overallLevel : "A0";
    const finalSkills =
      isPlacement && diagnostic
        ? diagnostic.skillScores
        : getInitialSkillsForLevel("A0");

    updateProfile({
      onboardingCompleted: true,
      entryMode,
      level: finalLevel,
      skills: finalSkills,
      diagnostic: isPlacement ? diagnostic : undefined,
      dailyGoalMin,
      preferredTimeSlot,
      preferredStartTime,
      reminderChannel,
      track: selectedTrack,
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="h-10 w-10 rounded-xl flex items-center justify-center text-xl border border-fuchsia-500/30"
            style={{ backgroundColor: `${profile.avatarColor}22` }}
          >
            {profile.avatarEmoji}
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight">
              Plan personal para {profile.name || "ti"}
            </p>
            <button
              type="button"
              onClick={signOutToSwitcher}
              className="text-[11px] text-slate-500 hover:text-fuchsia-500 cursor-pointer"
            >
              Cambiar de perfil
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                step === n
                  ? "w-8 bg-fuchsia-500"
                  : step > n
                    ? "w-2.5 bg-fuchsia-500/60"
                    : "w-2 bg-slate-300 dark:bg-slate-800"
              )}
            />
          ))}
          <span className="ml-1 text-xs font-mono text-slate-500 dark:text-slate-400">
            {step}/3
          </span>
        </div>
      </header>

      {/* Main Step Content */}
      <main className="my-7 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.section
              key="step-1"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <Badge>Paso 1 de 3 Â· EvaluaciÃ³n precisa para hispanohablantes</Badge>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Â¡Hola, {profile.name}! Conozcamos tu punto de partida real
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  Evaluamos tus 5 habilidades (incluyendo oÃ­do real y errores comunes del espaÃ±ol) para enfocarnos en tus puntos dÃ©biles y potenciar tus fortalezas.
                </p>
              </div>

              {!quizOpen ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setEntryMode("zero")}
                      className={cn(
                        "text-left rounded-2xl border p-5 transition-all cursor-pointer",
                        entryMode === "zero"
                          ? "border-fuchsia-500 bg-fuchsia-500/[0.08] shadow-[0_0_30px_rgba(236,72,153,0.1)]"
                          : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl">ðŸŒ±</span>
                        {entryMode === "zero" && (
                          <CheckCircle2 className="h-5 w-5 text-fuchsia-500" />
                        )}
                      </div>
                      <h2 className="text-base font-bold mb-1.5">
                        Empiezo desde cero absoluto (A0)
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        Sin examen ni presiÃ³n. Arrancamos con pronunciaciÃ³n base, frases cotidianas y explicaciÃ³n clara en espaÃ±ol.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEntryMode("placement");
                        if (!diagnostic) {
                          setAnswers({});
                          setQuizIdx(0);
                          setQuizOpen(true);
                        }
                      }}
                      className={cn(
                        "text-left rounded-2xl border p-5 transition-all cursor-pointer",
                        entryMode === "placement"
                          ? "border-fuchsia-500 bg-fuchsia-500/[0.08] shadow-[0_0_30px_rgba(236,72,153,0.1)]"
                          : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl">ðŸŽ¯</span>
                        <Badge variant={diagnostic ? "default" : "sky"}>
                          {diagnostic
                            ? `Nivel ${diagnostic.overallLevel} (${diagnostic.accuracyPct}%)`
                            : "10 preguntas Â· 2 min"}
                        </Badge>
                      </div>
                      <h2 className="text-base font-bold mb-1.5">
                        DiagnÃ³stico preciso de 5 habilidades
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        Mide tu escucha con audio real, vocabulario, falsos amigos, estructuras y tono natural (A0 a C1).
                      </p>
                      {diagnostic && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            setAnswers({});
                            setQuizIdx(0);
                            setQuizOpen(true);
                          }}
                          className="mt-3 inline-block text-xs font-semibold text-fuchsia-500 hover:underline"
                        >
                          Repetir diagnÃ³stico â†’
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Rich Diagnostic Results Card */}
                  {entryMode === "placement" && diagnostic && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Card className="border-fuchsia-500/40 bg-fuchsia-500/[0.03]">
                        <CardContent className="p-5 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-xs font-mono font-bold text-fuchsia-500">
                                RESULTADO DE TU DIAGNÃ“STICO
                              </p>
                              <h3 className="text-lg font-extrabold">
                                Nivel calibrado: {diagnostic.overallLevel} ({diagnostic.accuracyPct}% de precisiÃ³n)
                              </h3>
                            </div>
                            <Badge>Plan {diagnostic.recommendedDailyMin}m/dÃ­a sugerido</Badge>
                          </div>

                          {/* 5-Skill breakdown bars */}
                          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                            {(Object.keys(diagnostic.skillScores) as SkillKey[]).map((sk) => {
                              const isWeak = diagnostic.weakestSkills.includes(sk);
                              return (
                                <div
                                  key={sk}
                                  className={cn(
                                    "rounded-xl border p-2.5 space-y-1.5",
                                    isWeak
                                      ? "border-amber-500/40 bg-amber-500/10"
                                      : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#09090B]"
                                  )}
                                >
                                  <div className="flex items-center justify-between text-[11px] font-mono">
                                    <span className="uppercase">{sk.slice(0, 3)}</span>
                                    <span className="font-bold">{diagnostic.skillScores[sk]}</span>
                                  </div>
                                  <Progress
                                    value={diagnostic.skillScores[sk]}
                                    indicatorClassName={isWeak ? "bg-amber-400" : "bg-fuchsia-500"}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 space-y-1">
                              <p className="font-bold text-amber-400 flex items-center gap-1.5">
                                <Target className="h-3.5 w-3.5" />
                                Tus 2 prioridades a fortalecer
                              </p>
                              <p className="text-slate-700 dark:text-slate-200 font-medium">
                                {diagnostic.weakestSkills
                                  .map((s) => SKILL_LABELS_ES[s].name)
                                  .join(" Â· ")}
                              </p>
                            </div>
                            <div className="rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10 p-3 space-y-1">
                              <p className="font-bold text-fuchsia-400 flex items-center gap-1.5">
                                <TrendingUp className="h-3.5 w-3.5" />
                                Tus fortalezas actuales
                              </p>
                              <p className="text-slate-700 dark:text-slate-200 font-medium">
                                {diagnostic.strongestSkills
                                  .map((s) => SKILL_LABELS_ES[s].name)
                                  .join(" Â· ")}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <p className="text-[11px] font-mono text-slate-500 uppercase">
                              Hallazgos clave para hispanohablantes:
                            </p>
                            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                              {diagnostic.spanishSpeakerInsights.map((tip, i) => (
                                <li key={i}>â€¢ {tip}</li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </div>
              ) : (
                <Card className="overflow-hidden border-fuchsia-500/30">
                  <CardContent className="p-6 space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="sky">{currentQuestion.categoryLabel}</Badge>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono text-fuchsia-500 font-semibold">
                            {quizIdx + 1} / {DIAGNOSTIC_QUESTIONS.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              stopSpeaking();
                              setQuizOpen(false);
                            }}
                            className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
                          >
                            Salir
                          </button>
                        </div>
                      </div>
                      <Progress
                        value={((quizIdx + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}
                      />
                    </div>

                    <div className="space-y-3">
                      <p className="text-base font-bold leading-snug">
                        {currentQuestion.prompt}
                      </p>

                      {currentQuestion.audioText && (
                        <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <Volume2 className="h-5 w-5 text-sky-400" />
                            <span className="text-xs sm:text-sm font-medium">
                              Audio de comprensiÃ³n real (sin subtÃ­tulos)
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              size="sm"
                              onClick={() =>
                                speakEnglish(currentQuestion.audioText!, {
                                  rate: currentQuestion.audioRate ?? 0.95,
                                })
                              }
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                              Escuchar
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                speakEnglish(currentQuestion.audioText!, { rate: 0.78 })
                              }
                            >
                              MÃ¡s despacio
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {currentQuestion.options.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectAnswer(currentQuestion.id, opt.value)}
                          className="w-full min-h-[48px] text-left px-4 py-3 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-slate-900/60 hover:border-fuchsia-500 hover:bg-fuchsia-500/10 transition-colors text-sm font-medium cursor-pointer"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.section>
          )}

          {step === 2 && (
            <motion.section
              key="step-2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <Badge variant="sky">Paso 2 de 3 Â· Disciplina real (sin apps externas obligatorias)</Badge>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Elige un ritmo que sÃ­ puedas cumplir cada dÃ­a
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  No necesitas conectar Google Calendar ni nada externo. EnglishFlow cuida tu hÃ¡bito con recordatorios propios y 2 escudos de racha semanales.
                </p>
              </div>

              {/* Daily Pace Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DAILY_PACES.map((pace) => {
                  const active = dailyGoalMin === pace.min;
                  return (
                    <button
                      key={pace.min}
                      type="button"
                      onClick={() => setDailyGoalMin(pace.min)}
                      className={cn(
                        "rounded-2xl border p-4 text-left transition-all cursor-pointer space-y-1.5",
                        active
                          ? "border-fuchsia-500 bg-fuchsia-500/[0.08]"
                          : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-slate-400"
                      )}
                    >
                      <Badge variant={active ? "default" : "muted"}>{pace.tag}</Badge>
                      <p className="text-base font-extrabold pt-1">{pace.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{pace.desc}</p>
                    </button>
                  );
                })}
              </div>

              {/* Time of Day */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const active = preferredTimeSlot === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => {
                        setPreferredTimeSlot(slot.id);
                        setPreferredStartTime(slot.time);
                      }}
                      className={cn(
                        "rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                        active
                          ? "border-fuchsia-500 bg-fuchsia-500/[0.08]"
                          : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-lg">{slot.emoji}</span>
                        <span className="font-mono text-xs font-semibold text-fuchsia-500">
                          {slot.time}
                        </span>
                      </div>
                      <p className="text-sm font-bold">{slot.label}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {slot.hint}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Native Reminder Controls â€” NO OAuth required */}
              <Card>
                <CardContent className="p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold flex items-center gap-2">
                        <Bell className="h-4 w-4 text-fuchsia-500" />
                        Â¿CÃ³mo prefieres que te avisemos? (100% opcional)
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Funciona directo en tu celular o PC sin enlazar cuentas de terceros.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-2.5 h-10">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="time"
                        aria-label="Hora preferida"
                        value={preferredStartTime}
                        onChange={(e) => setPreferredStartTime(e.target.value)}
                        className="bg-transparent font-mono text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      type="button"
                      variant={reminderChannel === "app_push" ? "default" : "outline"}
                      size="sm"
                      onClick={handleActivatePush}
                    >
                      <Bell className="h-3.5 w-3.5" />
                      NotificaciÃ³n de la app
                    </Button>
                    <Button
                      type="button"
                      variant={reminderChannel === "ics_manual" ? "default" : "outline"}
                      size="sm"
                      onClick={handleDownloadICS}
                    >
                      <Download className="h-3.5 w-3.5" />
                      {icsDownloaded ? "Calendario .ics descargado âœ“" : "Descargar .ics (Apple/Google/Outlook)"}
                    </Button>
                    <Button
                      type="button"
                      variant={reminderChannel === "none" ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => setReminderChannel("none")}
                    >
                      Sin avisos por ahora
                    </Button>
                  </div>

                  {notifStatus && (
                    <p className="text-xs text-fuchsia-500 font-medium">{notifStatus}</p>
                  )}

                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-[#1F2937]">
                    <ShieldCheck className="h-4 w-4 text-sky-400 shrink-0" />
                    <span>
                      Incluyes <strong>2 Escudos de Racha</strong> por semana para dÃ­as complicados + Modo Express (10m).
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          )}

          {step === 3 && (
            <motion.section
              key="step-3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <Badge variant="indigo">Paso 3 de 3 Â· Contexto de prÃ¡ctica</Badge>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Â¿En quÃ© situaciones quieres usar tu inglÃ©s primero?
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  Todas las rutas te llevan a fluidez completa (A0â€“C2); esto solo personaliza los ejemplos con los que arrancas hoy.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {SKILL_TRACKS.map((track) => {
                  const active = selectedTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrack(track.id)}
                      className={cn(
                        "w-full text-left rounded-2xl border p-5 transition-all cursor-pointer",
                        active
                          ? "border-fuchsia-500 bg-fuchsia-500/[0.08] shadow-[0_0_30px_rgba(236,72,153,0.1)]"
                          : "border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{track.emoji}</span>
                            <h3 className="text-base font-bold">{track.name}</h3>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                            {track.description}
                          </p>
                        </div>
                        {active && (
                          <CheckCircle2 className="h-5 w-5 text-fuchsia-500 shrink-0 mt-0.5" />
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3.5">
                        {track.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] text-slate-600 dark:text-slate-300"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <footer className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-[#1F2937]">
        <div>
          {step > 1 ? (
            <Button
              variant="ghost"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              AtrÃ¡s
            </Button>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              <span>100% gratis Â· Sin cuentas externas obligatorias</span>
            </div>
          )}
        </div>

        {step < 3 ? (
          <Button
            onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
            disabled={quizOpen}
          >
            Continuar
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button size="lg" onClick={handleFinish}>
            <Sparkles className="h-4 w-4" />
            Â¡Ver mi Plan Personalizado!
          </Button>
        )}
      </footer>
    </div>
  );
}
