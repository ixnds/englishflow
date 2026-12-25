"use client";

import React, { Suspense } from "react";
import { AccountHub } from "@/components/auth/account-hub";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { AppShell } from "@/components/layout/app-shell";
import { AdaptivePracticeArena } from "@/components/practice/adaptive-practice-arena";
import { useAppState } from "@/components/providers/app-state-provider";

function PracticePageInner() {
  const { hydrated, hasActiveAccount, profile } = useAppState();

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-fuchsia-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!hasActiveAccount) return <AccountHub />;
  if (!profile.onboardingCompleted) return <OnboardingFlow />;

  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-fuchsia-500 border-t-transparent animate-spin" />
          </div>
        }
      >
        <AdaptivePracticeArena />
      </Suspense>
    </AppShell>
  );
}

export default function PracticePage() {
  return <PracticePageInner />;
}
