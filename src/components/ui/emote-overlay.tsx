"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface EmoteBurst {
  id: string;
  emoji: string;
  title: string;
  subtitle?: string;
  tone?: "emerald" | "amber" | "sky" | "rose";
}

export function EmoteOverlay({ bursts }: { bursts: EmoteBurst[] }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-20 z-50 flex flex-col items-center gap-2.5 px-4"
    >
      <AnimatePresence>
        {bursts.map((b) => {
          const ringClass =
            b.tone === "amber"
              ? "border-amber-400/45 bg-amber-500/15 text-amber-200"
              : b.tone === "rose"
                ? "border-rose-400/45 bg-rose-500/15 text-rose-200"
                : b.tone === "sky"
                  ? "border-sky-400/45 bg-sky-500/15 text-sky-200"
                  : "border-emerald-400/45 bg-emerald-500/15 text-emerald-200";

          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 24, scale: 0.72 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -22, scale: 0.88 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              className={`liquid-glass rounded-2xl border px-4 py-3 flex items-center gap-3 shadow-2xl max-w-sm ${ringClass}`}
            >
              <motion.span
                initial={{ rotate: -14, scale: 0.6 }}
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.25, 1] }}
                transition={{ duration: 0.55 }}
                className="text-3xl leading-none select-none"
              >
                {b.emoji}
              </motion.span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {b.title}
                </p>
                {b.subtitle && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                    {b.subtitle}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
