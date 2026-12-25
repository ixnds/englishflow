"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SpeakingGameTurn } from "@/lib/curriculum";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { CEFRLevel, SkillTrackId } from "@/types/englishflow";
import { cn } from "@/lib/utils";

export function SpeakingLab({
  turns,
  level,
  isBeginner,
  onProgressChange,
}: {
  turns: SpeakingGameTurn[];
  level: CEFRLevel;
  track: SkillTrackId;
  isBeginner: boolean;
  onProgressChange?: (completedCount: number) => void;
}) {
  const { triggerEmote } = useAppState();
  const [turnIdx, setTurnIdx] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [completedTurns, setCompletedTurns] = useState<number[]>([]);
  const [practicedOutLoud, setPracticedOutLoud] = useState(false);

  const activeTurn = turns[turnIdx % turns.length];
  const chosenObj = activeTurn.choices.find((c) => c.id === selectedChoice);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    onProgressChange?.(completedTurns.length);
  }, [completedTurns, onProgressChange]);

  const handleSelectChoice = (choiceId: string) => {
    if (selectedChoice) return;
    setSelectedChoice(choiceId);
    const picked = activeTurn.choices.find((c) => c.id === choiceId);
    if (!picked) return;

    speakEnglish(picked.text, { rate: isBeginner ? 0.9 : 0.98 });

    if (picked.isNatural) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      if (!completedTurns.includes(turnIdx)) {
        setCompletedTurns((prev) => [...prev, turnIdx]);
      }
      if (nextCombo >= 2) {
        triggerEmote({
          emoji: "🔥",
          title: `¡Combo x${nextCombo}!`,
          subtitle: "Tu oído natural está encendido.",
          tone: "amber",
        });
      }
    } else {
      setCombo(0);
      setHearts((h) => Math.max(0, h - 1));
      triggerEmote({
        emoji: "💡",
        title: "Trampa detectada",
        subtitle: "Lee el tip para no caer la próxima vez.",
        tone: "rose",
      });
    }
  };

  const handleGoToTurn = (nextIdx: number) => {
    stopSpeaking();
    setSelectedChoice(null);
    setPracticedOutLoud(false);
    setTurnIdx(nextIdx);
  };

  const handleRetryTurn = () => {
    stopSpeaking();
    setSelectedChoice(null);
    setPracticedOutLoud(false);
  };

  return (
    <Card>
      <CardContent className="p-5 sm:p-6 space-y-5">
        {/* Game HUD: Turn, Combo, Hearts */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="indigo">
              <Sparkles className="h-3 w-3" />
              Turno {turnIdx + 1} / {turns.length}
            </Badge>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-xs font-mono font-bold text-amber-300">
              <Flame className="h-3 w-3" />
              x{Math.max(1, combo)}
            </span>
          </div>

          <div className="flex items-center gap-1" aria-label={`Vidas: ${hearts} de 3`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={cn(
                  "h-4 w-4 transition-all",
                  i < hearts ? "text-rose-400 fill-rose-400" : "text-slate-600"
                )}
              />
            ))}
          </div>
        </div>

        {/* Tutor Question + Human Voice Audio Button */}
        <div className="rounded-2xl border border-white/10 bg-black/25 p-5 text-center space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
            Escucha y elige la respuesta más natural ({level})
          </p>
          <p className="text-xl sm:text-2xl font-extrabold leading-snug">
            &ldquo;{activeTurn.tutorLine}&rdquo;
          </p>
          <p className="text-xs text-slate-400">{activeTurn.hint}</p>
          <div className="flex justify-center gap-2 pt-1">
            <Button
              size="sm"
              onClick={() =>
                speakEnglish(activeTurn.tutorLine, {
                  rate: isBeginner ? 0.88 : 0.98,
                  speakerIndex: 0,
                })
              }
            >
              <Volume2 className="h-3.5 w-3.5" />
              Escuchar con voz natural
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                speakEnglish(activeTurn.tutorLine, { rate: 0.78, speakerIndex: 0 })
              }
            >
              Más despacio
            </Button>
          </div>
        </div>

        {/* Game Choices */}
        <div className="grid grid-cols-1 gap-2.5">
          {activeTurn.choices.map((choice) => {
            const isPicked = selectedChoice === choice.id;
            const showResult = selectedChoice !== null;

            return (
              <motion.button
                key={choice.id}
                type="button"
                whileTap={{ scale: 0.99 }}
                disabled={showResult}
                onClick={() => handleSelectChoice(choice.id)}
                className={cn(
                  "w-full text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-start justify-between gap-3",
                  showResult && choice.isNatural
                    ? "border-emerald-400 bg-emerald-500/18 text-emerald-100"
                    : showResult && isPicked && !choice.isNatural
                      ? "border-rose-400 bg-rose-500/15 text-rose-100"
                      : "border-white/10 bg-white/[0.04] hover:border-white/30"
                )}
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold">{choice.text}</p>
                  {showResult && (isPicked || choice.isNatural) && (
                    <p className="text-xs text-slate-300 leading-relaxed">{choice.why}</p>
                  )}
                </div>
                {showResult && choice.isNatural && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                )}
                {showResult && isPicked && !choice.isNatural && (
                  <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Optional Out-Loud Practice + Next Turn */}
        {chosenObj && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-300">
                🗣️ <strong>Tip de pronunciación:</strong> {activeTurn.coachTip}
              </p>
              <Button
                variant={practicedOutLoud ? "secondary" : "outline"}
                size="sm"
                onClick={() => {
                  speakEnglish(activeTurn.sampleReply, { rate: 0.92, speakerIndex: 1 });
                  setPracticedOutLoud(true);
                }}
              >
                <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                {practicedOutLoud ? "¡Repetido! ✓" : "Oír y repetir en voz alta"}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
              {!chosenObj.isNatural ? (
                <Button variant="secondary" size="sm" onClick={handleRetryTurn}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Intentar de nuevo
                </Button>
              ) : (
                <span className="text-xs font-semibold text-emerald-400">
                  ¡Turno superado!
                </span>
              )}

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
