"use client";

import React from "react";
import { PracticeTopicId } from "@/types/englishflow";

interface CardArtworkProps {
  topic: PracticeTopicId;
  isSpeaking?: boolean;
  className?: string;
}

/**
 * Editorial vectorized illustrations tailored for each EnglishFlow learning pillar.
 * Engineered as crisp GPU-friendly inline SVG layers matching the Adobe Illustrator (.ai) card kit.
 */
export function PracticeCardArtwork({
  topic,
  isSpeaking = false,
  className = "",
}: CardArtworkProps) {
  switch (topic) {
    case "verb_to_be":
      return (
        <svg
          viewBox="0 0 420 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="art-tobe-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.85" />
              <stop offset="52%" stopColor="#9D174D" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#1E1030" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="art-tobe-prism" x1="250" y1="12" x2="365" y2="128" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D0FE" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-tobe-bg)" />
          {/* Subtle architectural dot-grid */}
          <g stroke="white" strokeOpacity="0.09" strokeWidth="0.8">
            <line x1="0" y1="35" x2="420" y2="35" />
            <line x1="0" y1="70" x2="420" y2="70" />
            <line x1="0" y1="105" x2="420" y2="105" />
            <line x1="90" y1="0" x2="90" y2="140" />
            <line x1="180" y1="0" x2="180" y2="140" />
            <line x1="270" y1="0" x2="270" y2="140" />
          </g>
          {/* Ambient glow orb */}
          <circle cx="315" cy="70" r="64" fill="#EC4899" fillOpacity="0.22" />
          {/* Orbital rings */}
          <ellipse cx="315" cy="70" rx="74" ry="26" transform="rotate(-16 315 70)" stroke="#F9A8D4" strokeOpacity="0.45" strokeWidth="1.4" />
          <ellipse cx="315" cy="70" rx="58" ry="18" transform="rotate(14 315 70)" stroke="#D8B4FE" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Faceted Crystal Prism */}
          <polygon points="315,18 352,66 315,122 278,66" fill="url(#art-tobe-prism)" fillOpacity="0.9" stroke="white" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="315,18 352,66 315,74" fill="white" fillOpacity="0.26" />
          <polygon points="315,18 278,66 315,74" fill="#3B0764" fillOpacity="0.28" />
          {/* Floating vector stars */}
          <path d="M56 32 L59 40 L67 43 L59 46 L56 54 L53 46 L45 43 L53 40 Z" fill="#F9A8D4" fillOpacity="0.85" />
          <path d="M214 26 L216 31 L221 33 L216 35 L214 40 L212 35 L207 33 L212 31 Z" fill="#E9D5FF" fillOpacity="0.7" />
          <circle cx="144" cy="96" r="3" fill="#FDA4AF" fillOpacity="0.7" />
          <circle cx="386" cy="34" r="2.5" fill="white" fillOpacity="0.7" />
          {/* Editorial typography watermark */}
          <text x="22" y="114" fill="white" fillOpacity="0.14" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="34" letterSpacing="-1">
            AM · IS · ARE
          </text>
        </svg>
      );

    case "tenses":
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-tenses-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#831843" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#581C87" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1B0E2A" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="art-wave" x1="16" y1="70" x2="404" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="50%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-tenses-bg)" />
          {/* Chrono astrolabe rings */}
          <circle cx="326" cy="70" r="56" stroke="white" strokeOpacity="0.18" strokeWidth="1.2" />
          <circle cx="326" cy="70" r="42" stroke="#F472B6" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 5" />
          <circle cx="326" cy="70" r="26" fill="#EC4899" fillOpacity="0.22" stroke="#FBCFE8" strokeOpacity="0.65" strokeWidth="1.4" />
          {/* Clock hands */}
          <path d="M326 70 L326 42 M326 70 L348 80" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="326" cy="70" r="4" fill="#FDA4AF" />
          {/* Timeline harmonic bezier waves */}
          <path d="M-10 96 C 60 32, 130 124, 210 66 C 275 18, 345 108, 430 48" stroke="url(#art-wave)" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M-10 108 C 70 52, 145 130, 225 78 C 288 36, 355 112, 430 66" stroke="white" strokeOpacity="0.24" strokeWidth="1.3" fill="none" />
          {/* Past / Present / Future nodes */}
          <circle cx="72" cy="69" r="5.5" fill="#C084FC" stroke="white" strokeWidth="1.5" />
          <circle cx="176" cy="87" r="6.5" fill="#EC4899" stroke="white" strokeWidth="1.8" />
          <circle cx="258" cy="48" r="5.5" fill="#FB7185" stroke="white" strokeWidth="1.5" />
          <text x="20" y="122" fill="white" fillOpacity="0.16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="24" letterSpacing="2">
            PAST → NOW → FUTURE
          </text>
        </svg>
      );

    case "participles":
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-part-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#701A75" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#9F1239" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#1D0B24" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="art-wing-1" x1="250" y1="18" x2="380" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F0ABFC" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-part-bg)" />
          {/* Origami metamorphosis sequence (3 transforming polygons) */}
          <polygon points="48,96 74,46 102,88" fill="#E879F9" fillOpacity="0.22" stroke="#F0ABFC" strokeOpacity="0.5" strokeWidth="1.2" />
          <polygon points="124,98 158,34 192,84 156,110" fill="#EC4899" fillOpacity="0.28" stroke="#F9A8D4" strokeOpacity="0.6" strokeWidth="1.3" />
          {/* Hero Kinetic Origami Wings */}
          <g>
            <polygon points="310,72 246,24 268,94" fill="url(#art-wing-1)" fillOpacity="0.88" stroke="white" strokeOpacity="0.5" strokeWidth="1.2" />
            <polygon points="310,72 376,20 358,96" fill="url(#art-wing-1)" fillOpacity="0.95" stroke="white" strokeOpacity="0.65" strokeWidth="1.3" />
            <polygon points="310,72 272,118 310,98 348,118" fill="#FDE047" fillOpacity="0.28" stroke="#FBCFE8" strokeOpacity="0.7" strokeWidth="1.1" />
            <circle cx="310" cy="72" r="5" fill="white" />
          </g>
          {/* Dotted transformation flow */}
          <path d="M96 72 Q 120 56, 134 68 M188 68 Q 222 50, 250 64" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 4" strokeLinecap="round" />
          <text x="20" y="124" fill="white" fillOpacity="0.16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="24" letterSpacing="1">
            GO · WENT · GONE
          </text>
        </svg>
      );

    case "modals_aux":
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-mod-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B0764" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#86198F" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#160A26" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-mod-bg)" />
          {/* Constellation paths */}
          <path d="M36 96 L88 54 L148 76 L204 34 L256 62" stroke="#E9D5FF" strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="36" cy="96" r="3.5" fill="#F0ABFC" />
          <circle cx="88" cy="54" r="4" fill="#F472B6" />
          <circle cx="148" cy="76" r="3.5" fill="#FDA4AF" />
          <circle cx="204" cy="34" r="4.5" fill="white" />
          {/* Vector Compass Rose */}
          <circle cx="324" cy="70" r="52" stroke="#F5D0FE" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="324" cy="70" r="36" stroke="#F472B6" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 4" />
          <polygon points="324,18 334,62 376,70 334,78 324,122 314,78 272,70 314,62" fill="#EC4899" fillOpacity="0.72" stroke="white" strokeOpacity="0.7" strokeWidth="1.2" />
          <polygon points="324,36 330,66 356,70 330,74 324,104 318,74 292,70 318,66" fill="white" fillOpacity="0.88" />
          <circle cx="324" cy="70" r="5" fill="#701A75" />
          <text x="20" y="124" fill="white" fillOpacity="0.15" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="22" letterSpacing="1.5">
            SHOULD · WOULD · HAVE TO
          </text>
        </svg>
      );

    case "daily_life":
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-daily-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#881337" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#C2410C" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#1C0C1E" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="art-sun" x1="270" y1="22" x2="360" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-daily-bg)" />
          {/* Warm twilight sun */}
          <circle cx="324" cy="68" r="46" fill="url(#art-sun)" fillOpacity="0.82" />
          {/* Stylized skyline silhouette */}
          <path d="M0 140 L0 104 L28 104 L28 84 L54 84 L54 110 L82 110 L82 72 L114 72 L114 106 L146 106 L146 88 L178 88 L178 114 L220 114 L220 96 L252 96 L252 140 Z" fill="#18081B" fillOpacity="0.45" />
          {/* Minimalist coffee cup + harmonic steam waves */}
          <g transform="translate(292, 54)">
            <rect x="6" y="22" width="48" height="44" rx="12" fill="#180A1F" stroke="#FDE68A" strokeWidth="2" />
            <path d="M54 32 H62 C68 32 68 52 62 52 H54" stroke="#FDE68A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M18 14 C16 6, 24 4, 22 -4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
            <path d="M30 12 C28 4, 36 2, 34 -6" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
            <path d="M42 14 C40 6, 48 4, 46 -4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
          </g>
          <text x="20" y="42" fill="white" fillOpacity="0.16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="24" letterSpacing="1">
            REAL LIFE ENGLISH
          </text>
        </svg>
      );

    case "formal_questions":
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-formal-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4A044E" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#78350F" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#170A21" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="art-gold" x1="260" y1="16" x2="380" y2="126" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-formal-bg)" />
          {/* Art-Deco geometric arches */}
          <path d="M272 140 V66 A52 52 0 0 1 376 66 V140" stroke="url(#art-gold)" strokeWidth="2" fill="#F59E0B" fillOpacity="0.1" />
          <path d="M288 140 V68 A36 36 0 0 1 360 68 V140" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="1.3" fill="none" />
          <path d="M304 140 V70 A20 20 0 0 1 344 70 V140" stroke="white" strokeOpacity="0.35" strokeWidth="1" fill="none" />
          {/* Subtle diamond crest */}
          <polygon points="324,38 338,56 324,74 310,56" fill="url(#art-gold)" stroke="white" strokeOpacity="0.7" strokeWidth="1.2" />
          <line x1="20" y1="92" x2="236" y2="92" stroke="#FDE68A" strokeOpacity="0.35" strokeWidth="1" />
          <text x="20" y="80" fill="white" fillOpacity="0.16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="22" letterSpacing="2">
            COULD YOU TELL ME...
          </text>
        </svg>
      );

    case "traps_false_friends":
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-trap-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9F1239" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#6B21A8" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#19081E" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-trap-bg)" />
          {/* Optical illusion split diamonds */}
          <polygon points="324,18 374,70 324,122 274,70" fill="#FB7185" fillOpacity="0.2" stroke="#FDA4AF" strokeWidth="1.5" />
          <polygon points="300,26 344,70 300,114 256,70" fill="#A855F7" fillOpacity="0.24" stroke="#E9D5FF" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Crisp Lightning Bolt Vector */}
          <path d="M332 28 L302 74 H324 L314 114 L350 64 H328 Z" fill="#FDE047" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Diagonal editorial accent bars */}
          <path d="M18 28 L56 28 M18 38 L92 38" stroke="#FDA4AF" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
          <text x="20" y="122" fill="white" fillOpacity="0.16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="24" letterSpacing="1">
            ESPAÑOL ≠ ENGLISH
          </text>
        </svg>
      );

    case "listening_real":
    default:
      return (
        <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="art-list-bg" x1="0" y1="0" x2="420" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#581C87" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#9D174D" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="art-eq" x1="0" y1="20" x2="0" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D0FE" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect width="420" height="140" fill="url(#art-list-bg)" />
          {/* Vinyl acoustic rings */}
          <circle cx="338" cy="70" r="56" stroke="white" strokeOpacity="0.14" strokeWidth="1.2" />
          <circle cx="338" cy="70" r="42" stroke="#F472B6" strokeOpacity="0.3" strokeWidth="1.2" />
          <circle cx="338" cy="70" r="28" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="338" cy="70" r="12" fill="#EC4899" fillOpacity="0.85" stroke="white" strokeWidth="1.4" />
          {/* Dynamic equalizer bars */}
          <g fill="url(#art-eq)">
            {[26, 46, 74, 54, 88, 64, 96, 48, 72, 38, 58, 30].map((h, i) => {
              const barH = isSpeaking ? Math.min(104, h + ((i % 3) * 12)) : h;
              const y = 70 - barH / 2;
              return (
                <rect
                  key={i}
                  x={26 + i * 18}
                  y={y}
                  width="9"
                  height={barH}
                  rx="4.5"
                  fillOpacity={isSpeaking ? 0.96 : 0.72}
                />
              );
            })}
          </g>
        </svg>
      );
  }
}
