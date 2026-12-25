import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

export function BrandLogo({
  size = "md",
  showWordmark = true,
  subtitle,
  className,
}: BrandLogoProps) {
  const boxSize =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
        ? "h-14 w-14 rounded-2xl"
        : "h-9 w-9 rounded-xl";
  const svgSize = size === "sm" ? 22 : size === "lg" ? 40 : 26;

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center bg-[#070B12] border border-emerald-400/35 shadow-[0_0_24px_rgba(52,211,153,0.2)] shrink-0",
          boxSize
        )}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 128 128"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ef-f-main" x1="34" y1="28" x2="94" y2="96" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="ef-f-mid" x1="38" y1="56" x2="82" y2="66" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#60A5FA" />
            </linearGradient>
            <linearGradient id="ef-f-accent" x1="56" y1="88" x2="76" y2="92" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          {/* Left Spine Wave of F */}
          <path
            d="M 38 96 C 34 74, 42 52, 38 32"
            stroke="url(#ef-f-main)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Top Wave Arm of F */}
          <path
            d="M 38 32 C 54 24, 68 40, 92 31"
            stroke="url(#ef-f-main)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Middle Wave Arm of F */}
          <path
            d="M 39 62 C 52 55, 64 69, 79 61"
            stroke="url(#ef-f-mid)"
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          {/* Subtle Flow Accent Ripple */}
          <path
            d="M 56 91 C 62 87, 68 93, 74 89"
            stroke="url(#ef-f-accent)"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className="leading-tight">
          <span
            className={cn(
              "font-extrabold tracking-tight block",
              size === "lg" ? "text-2xl" : "text-sm"
            )}
          >
            English
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              Flow
            </span>
          </span>
          {subtitle && (
            <span className="text-[11px] font-mono text-emerald-500 font-semibold block">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
