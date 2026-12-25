"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SkillKey, SkillRadarScores } from "@/types/englishflow";

const AXES: { key: SkillKey; label: string; short: string }[] = [
  { key: "listening", label: "Listening", short: "LIS" },
  { key: "speaking", label: "Speaking", short: "SPK" },
  { key: "reading", label: "Reading", short: "RDG" },
  { key: "writing", label: "Writing", short: "WRT" },
  { key: "vocabulary", label: "Vocabulary", short: "VOC" },
];

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function SkillRadar({ scores }: { scores: SkillRadarScores }) {
  const [activeKey, setActiveKey] = useState<SkillKey | null>(null);
  const size = 250;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 82;
  const rings = [25, 50, 75, 100];

  const dataPoints = AXES.map((axis, idx) => {
    const angle = (360 / AXES.length) * idx;
    const val = Math.max(8, Math.min(100, scores[axis.key]));
    const pt = polarToCartesian(cx, cy, (val / 100) * maxR, angle);
    return { ...axis, angle, val, ...pt };
  });

  const polygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const average = Math.round(
    (scores.listening + scores.speaking + scores.reading + scores.writing + scores.vocabulary) / 5
  );

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[260px] aspect-square">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full overflow-visible">
          {/* Concentric pentagon rings */}
          {rings.map((ring) => {
            const pts = AXES.map((_, idx) => {
              const p = polarToCartesian(cx, cy, (ring / 100) * maxR, (360 / AXES.length) * idx);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(" ");
            return (
              <polygon
                key={ring}
                points={pts}
                fill="none"
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
            );
          })}

          {/* Axis spokes */}
          {AXES.map((axis, idx) => {
            const angle = (360 / AXES.length) * idx;
            const end = polarToCartesian(cx, cy, maxR, angle);
            const labelPos = polarToCartesian(cx, cy, maxR + 22, angle);
            const isActive = activeKey === axis.key;
            return (
              <g key={axis.key}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={end.x}
                  y2={end.y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  onMouseEnter={() => setActiveKey(axis.key)}
                  onMouseLeave={() => setActiveKey(null)}
                  className={`text-[10px] font-mono cursor-pointer transition-colors ${
                    isActive
                      ? "fill-emerald-500 font-bold"
                      : "fill-slate-500 dark:fill-slate-400"
                  }`}
                >
                  {axis.label}
                </text>
              </g>
            );
          })}

          {/* Animated skill area */}
          <motion.polygon
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            points={polygonPoints}
            fill="rgba(16, 185, 129, 0.20)"
            stroke="#10B981"
            strokeWidth="2"
          />

          {/* Interactive vertices */}
          {dataPoints.map((pt) => (
            <g
              key={pt.key}
              onMouseEnter={() => setActiveKey(pt.key)}
              onMouseLeave={() => setActiveKey(null)}
              className="cursor-pointer"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={activeKey === pt.key ? 5.5 : 3.8}
                fill="#10B981"
                stroke="#09090B"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>

        {/* Active skill readout pill (kept clear of low-score polygons) */}
        <div className="pointer-events-none absolute -top-1 right-0">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-right">
            <span className="font-mono text-xs font-bold text-emerald-500">
              {activeKey ? scores[activeKey] : average}
            </span>
            <span className="ml-1 text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
              {activeKey ? activeKey.slice(0, 3) : "AVG"}
            </span>
          </div>
        </div>
      </div>

      {/* Compact numeric legend */}
      <div className="w-full grid grid-cols-5 gap-1.5 mt-2">
        {AXES.map((axis) => (
          <button
            key={axis.key}
            type="button"
            onMouseEnter={() => setActiveKey(axis.key)}
            onMouseLeave={() => setActiveKey(null)}
            onClick={() => setActiveKey(activeKey === axis.key ? null : axis.key)}
            className={`rounded-lg border px-1.5 py-1.5 text-center transition-colors cursor-pointer ${
              activeKey === axis.key
                ? "border-emerald-500/60 bg-emerald-500/10"
                : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B]/70"
            }`}
          >
            <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
              {axis.short}
            </p>
            <p className="text-xs font-mono font-bold">{scores[axis.key]}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
