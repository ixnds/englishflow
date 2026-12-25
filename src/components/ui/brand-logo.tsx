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
    size === "sm" ? "h-8 w-8 rounded-lg" : size === "lg" ? "h-14 w-14 rounded-2xl" : "h-9 w-9 rounded-xl";
  const svgSize = size === "sm" ? 20 : size === "lg" ? 36 : 24;

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center bg-[#09090B] border border-emerald-500/35 shadow-[0_0_24px_rgba(16,185,129,0.22)] shrink-0",
          boxSize
        )}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ef-brand-grad" x1="10" y1="12" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="10" y="23" width="5.5" height="18" rx="2.75" fill="url(#ef-brand-grad)" />
          <rect x="19.5" y="16" width="5.5" height="32" rx="2.75" fill="url(#ef-brand-grad)" />
          <rect x="29.25" y="10" width="5.5" height="44" rx="2.75" fill="url(#ef-brand-grad)" />
          <rect x="39" y="17" width="5.5" height="30" rx="2.75" fill="url(#ef-brand-grad)" />
          <rect x="48.5" y="24" width="5.5" height="16" rx="2.75" fill="url(#ef-brand-grad)" />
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
            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold block">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
