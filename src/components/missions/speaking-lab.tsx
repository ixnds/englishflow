"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Keyboard,
  Loader2,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { CEFRLevel, SkillTrackId } from "@/types/englishflow";
import { cn } from "@/lib/utils";

interface SpeakingTurn {
  tutorLine: string;
  hint: string;
  sampleReply: string;
  coachTip: string;
}

interface TurnFeedback {
  heardText: string;
  score: number;
  clarity: string;
  reply: string;
  gentleFix: string;
  naturalUpgrade?: string | null;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function SpeakingLab({
  turns,
  level,
  track,
  isBeginner,
  onProgressChange,
}: {
  turns: SpeakingTurn[];
  level: CEFRLevel;
  track: SkillTrackId;
  isBeginner: boolean;
  onProgressChange?: (completedCount: number) => void;
}) {
  const [turnIdx, setTurnIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [micLevels, setMicLevels] = useState<number[]>(Array(20).fill(12));
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [sttSupported, setSttSupported] = useState(true);
  const [showSampleReply, setShowSampleReply] = useState(false);
  const [showTypeFallback, setShowTypeFallback] = useState(false);
  const [manualText, setManualText] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [feedbackByTurn, setFeedbackByTurn] = useState<Record<number, TurnFeedback>>({});

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const transcriptAccumRef = useRef<string>("");

  const activeTurn = turns[turnIdx % turns.length];
  const currentFeedback = feedbackByTurn[turnIdx];

  useEffect(() => {
    setSttSupported(Boolean(getSpeechRecognitionCtor()));
    return () => {
      cleanupAudioResources();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    onProgressChange?.(Object.keys(feedbackByTurn).length);
  }, [feedbackByTurn, onProgressChange]);

  const cleanupAudioResources = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore
      }
      audioCtxRef.current = null;
    }
    setMicLevels(Array(20).fill(12));
  };

  const evaluateTranscript = async (text: string) => {
    const clean = text.trim();
    if (!clean) {
      setMicError(
        "No logré detectar palabras en inglés. Acércate al micrófono, habla claro o usa 'Escribir respuesta'."
      );
      return;
    }
    setEvaluating(true);
    setMicError(null);
    try {
      const res = await fetch("/api/ai/roleplay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userTurn: clean,
          tutorPrompt: activeTurn.tutorLine,
          sampleReply: activeTurn.sampleReply,
          level,
          track,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as TurnFeedback;
        setFeedbackByTurn((prev) => ({ ...prev, [turnIdx]: data }));
        speakEnglish(data.reply, { rate: isBeginner ? 0.88 : 0.98 });
      } else {
        setMicError("Hubo un problema al evaluar tu respuesta. Intenta de nuevo.");
      }
    } catch {
      setMicError("Error de conexión al evaluar tu respuesta.");
    } finally {
      setEvaluating(false);
    }
  };

  const startRecording = async () => {
    stopSpeaking();
    setMicError(null);
    setLiveTranscript("");
    setFinalTranscript("");
    transcriptAccumRef.current = "";
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }

    // 1. Real Microphone Access + Live Volume Waveform + Audio Recording
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        // Live audio analyser for real voice-reactive bars
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          const dataArr = new Uint8Array(analyser.frequencyBinCount);

          const tick = () => {
            analyser.getByteFrequencyData(dataArr);
            const bars = Array.from({ length: 20 }, (_, i) => {
              const v = dataArr[i % dataArr.length] ?? 0;
              return Math.max(10, Math.min(68, Math.round((v / 255) * 68) + 10));
            });
            setMicLevels(bars);
            rafRef.current = requestAnimationFrame(tick);
          };
          tick();
        }

        // Record audio blob so user can listen to their own pronunciation
        if (typeof MediaRecorder !== "undefined") {
          audioChunksRef.current = [];
          const recorder = new MediaRecorder(stream);
          mediaRecorderRef.current = recorder;
          recorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
          };
          recorder.onstop = () => {
            if (audioChunksRef.current.length > 0) {
              const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
              setAudioUrl(URL.createObjectURL(blob));
            }
          };
          recorder.start();
        }
      }
    } catch (err) {
      const msg =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Permiso de micrófono denegado. Activa el micrófono en la barra del navegador o escribe tu respuesta abajo."
          : "No se detectó un micrófono disponible en este navegador. Puedes practicar escribiendo tu respuesta abajo.";
      setMicError(msg);
      setShowTypeFallback(true);
      cleanupAudioResources();
      return;
    }

    // 2. Real Live Speech-to-Text (Web Speech API)
    const SpeechRec = getSpeechRecognitionCtor();
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = "en-US";
        rec.continuous = true;
        rec.interimResults = true;

        rec.onresult = (event) => {
          let interim = "";
          let finalized = transcriptAccumRef.current;
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const chunk = event.results[i][0]?.transcript ?? "";
            if (event.results[i].isFinal) {
              finalized = `${finalized} ${chunk}`.trim();
              transcriptAccumRef.current = finalized;
            } else {
              interim += chunk;
            }
          }
          setFinalTranscript(finalized);
          setLiveTranscript(`${finalized} ${interim}`.trim());
        };

        rec.onerror = (ev) => {
          if (ev.error === "not-allowed") {
            setMicError(
              "Permiso de reconocimiento de voz bloqueado. Permite el micrófono en Chrome/Edge o escribe tu respuesta."
            );
            setShowTypeFallback(true);
          } else if (ev.error === "network") {
            setMicError(
              "El reconocimiento de voz del navegador necesita conexión a internet. Tu audio sí se grabó; puedes escucharte o escribir lo que dijiste abajo."
            );
            setShowTypeFallback(true);
          }
        };

        rec.start();
        recognitionRef.current = rec;
      } catch {
        setShowTypeFallback(true);
      }
    } else {
      setMicError(
        "Tu navegador grabó tu voz pero no soporta transcripción automática (usa Chrome o Edge para voz en vivo, o escribe abajo para recibir feedback)."
      );
      setShowTypeFallback(true);
    }

    setRecording(true);
  };

  const stopRecordingAndEvaluate = async () => {
    setRecording(false);
    const captured = (liveTranscript || finalTranscript || transcriptAccumRef.current).trim();
    cleanupAudioResources();

    if (captured) {
      await evaluateTranscript(captured);
    } else if (sttSupported) {
      setMicError(
        "No escuché palabras claras en inglés. Intenta hablar un poco más fuerte y esperar 1 segundo antes de presionar 'Detener', o escribe tu respuesta abajo."
      );
      setShowTypeFallback(true);
    }
  };

  const handleGoToTurn = (nextIndex: number) => {
    cleanupAudioResources();
    stopSpeaking();
    setRecording(false);
    setLiveTranscript("");
    setFinalTranscript("");
    setManualText("");
    setMicError(null);
    setShowSampleReply(false);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    setTurnIdx(nextIndex);
  };

  return (
    <Card>
      <CardContent className="p-5 sm:p-6 space-y-5">
        {/* Top Turn Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="indigo">
              <Sparkles className="h-3 w-3" />
              Turno {turnIdx + 1} de {turns.length}
            </Badge>
            <span className="text-xs font-mono text-slate-500">
              {Object.keys(feedbackByTurn).length}/{turns.length} respondidos
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              speakEnglish(activeTurn.tutorLine, { rate: isBeginner ? 0.85 : 0.98 })
            }
          >
            <Volume2 className="h-3.5 w-3.5 text-emerald-500" />
            Escuchar pregunta
          </Button>
        </div>

        {/* Tutor Question */}
        <div className="text-center space-y-2 py-2">
          <p className="text-xl sm:text-2xl font-extrabold leading-snug">
            &ldquo;{activeTurn.tutorLine}&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {activeTurn.hint}
          </p>
        </div>

        {/* Real Voice-Reactive Waveform */}
        <div className="rounded-2xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-4 space-y-3">
          <div className="h-16 flex items-center justify-center gap-1.5">
            {micLevels.map((h, idx) => (
              <motion.div
                key={idx}
                animate={{ height: recording ? h : 10 }}
                transition={{ duration: 0.08 }}
                className={cn(
                  "w-1.5 rounded-full transition-colors",
                  recording ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                )}
              />
            ))}
          </div>

          {/* Live Transcript Box */}
          <div className="min-h-[44px] flex items-center justify-center text-center px-2">
            {recording ? (
              <p className="text-sm font-mono text-emerald-500">
                {liveTranscript
                  ? `🎙️ "${liveTranscript}"`
                  : "🎙️ Escuchando en inglés... habla ahora y luego toca 'Detener y evaluar'"}
              </p>
            ) : evaluating ? (
              <p className="text-xs font-mono text-sky-400 inline-flex items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Evaluando tu respuesta...
              </p>
            ) : liveTranscript ? (
              <p className="text-sm font-mono text-slate-700 dark:text-slate-200">
                Lo que dijiste: &ldquo;{liveTranscript}&rdquo;
              </p>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Presiona el micrófono, responde en inglés en voz alta y presiona detener para recibir feedback real.
              </p>
            )}
          </div>
        </div>

        {/* Primary Controls */}
        <div className="flex flex-wrap justify-center gap-2.5">
          <Button
            size="lg"
            variant={recording ? "secondary" : "default"}
            disabled={evaluating}
            onClick={recording ? stopRecordingAndEvaluate : startRecording}
          >
            {recording ? (
              <>
                <MicOff className="h-4 w-4 text-rose-400" />
                Detener y evaluar
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" />
                {currentFeedback ? "Grabar de nuevo" : "Hablar ahora (Micrófono real)"}
              </>
            )}
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowSampleReply((s) => !s)}
          >
            {showSampleReply ? "Ocultar ejemplo" : "Ver ejemplo"}
          </Button>

          <Button
            variant="ghost"
            size="lg"
            onClick={() => setShowTypeFallback((s) => !s)}
            title="Escribir respuesta si no puedes usar micrófono ahora"
          >
            <Keyboard className="h-4 w-4" />
            Escribir
          </Button>
        </div>

        {/* Playback user's own recorded audio */}
        {audioUrl && !recording && (
          <div className="flex items-center justify-center gap-3 pt-1">
            <audio controls src={audioUrl} className="h-9 max-w-xs" />
          </div>
        )}

        {/* Helpful Mic Notice if blocked or no speech detected */}
        {micError && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 flex items-start gap-2.5 text-xs text-amber-300">
            <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{micError}</span>
          </div>
        )}

        {/* Seamless Typed Fallback */}
        {showTypeFallback && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!manualText.trim()) return;
              setLiveTranscript(manualText.trim());
              evaluateTranscript(manualText.trim());
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Escribe tu respuesta en inglés aquí..."
              className="flex-1 h-11 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
            />
            <Button type="submit" disabled={evaluating || !manualText.trim()}>
              <Send className="h-4 w-4" />
              Enviar
            </Button>
          </form>
        )}

        {/* Sample Reply Card */}
        {showSampleReply && (
          <div className="rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-emerald-500 font-bold">
                EJEMPLO NATURAL ({level})
              </span>
              <button
                type="button"
                onClick={() => speakEnglish(activeTurn.sampleReply, { rate: 0.9 })}
                className="text-xs text-emerald-500 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Play className="h-3 w-3 fill-current" />
                Escuchar ejemplo
              </button>
            </div>
            <p className="text-sm font-medium">&ldquo;{activeTurn.sampleReply}&rdquo;</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              🗣️ Pronunciación: {activeTurn.coachTip}
            </p>
          </div>
        )}

        {/* Real Evaluated Feedback Card */}
        {currentFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.08] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="h-4 w-4" />
                <span>{currentFeedback.clarity}</span>
              </div>
              <Badge>Claridad {currentFeedback.score}/100</Badge>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <p className="font-mono text-slate-700 dark:text-slate-200">
                <strong>Tú dijiste:</strong> &ldquo;{currentFeedback.heardText}&rdquo;
              </p>
              <p className="text-slate-700 dark:text-slate-200">
                <strong>Tutor:</strong> &ldquo;{currentFeedback.reply}&rdquo;
              </p>
              {currentFeedback.naturalUpgrade && (
                <p className="font-mono text-emerald-400">
                  <strong>Versión natural:</strong> &ldquo;{currentFeedback.naturalUpgrade}&rdquo;
                </p>
              )}
              <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                💡 {currentFeedback.gentleFix}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-500/20">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleGoToTurn(turnIdx)}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Intentar este turno otra vez
              </Button>
              {turnIdx < turns.length - 1 && (
                <Button size="sm" onClick={() => handleGoToTurn(turnIdx + 1)}>
                  Siguiente turno ({turnIdx + 2}/{turns.length}) →
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
