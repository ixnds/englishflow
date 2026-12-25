"use client";

import React from "react";
import { useAppState } from "@/components/providers/app-state-provider";
import { AccountHub } from "@/components/auth/account-hub";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { BentoDashboard } from "@/components/dashboard/bento-dashboard";

export default function HomePage() {
  const { profile, hasActiveAccount, hydrated } = useAppState();

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 animate-pulse" />
          <p className="font-mono text-xs text-slate-400">Cargando EnglishFlow...</p>
        </div>
      </div>
    );
  }

  if (!hasActiveAccount) {
    return <AccountHub />;
  }

  return profile.onboardingCompleted ? <BentoDashboard /> : <OnboardingFlow />;
}
