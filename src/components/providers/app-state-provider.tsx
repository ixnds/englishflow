"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DAILY_MISSIONS,
  createNewProfile,
  generateMockCalendarSessions,
  getInitialSkillsForLevel,
} from "@/lib/mock-data";
import { loadAccountsStore, saveAccountsStore } from "@/lib/storage";
import {
  AdaptiveAnswerOutcome,
  ensureFreshAdaptiveState,
  recordAdaptiveAnswer,
} from "@/lib/adaptive-engine";
import { PracticeCard } from "@/lib/practice-bank";
import { EmoteBurst, EmoteOverlay } from "@/components/ui/emote-overlay";
import {
  AccountsStore,
  AdaptiveLearningState,
  CEFRLevel,
  CalendarSession,
  MissionId,
  SkillKey,
  SkillTrackId,
  SrsCard,
  ThemePaletteId,
  UserProfile,
} from "@/types/englishflow";

interface AppStateContextValue {
  profiles: UserProfile[];
  profile: UserProfile;
  hasActiveAccount: boolean;
  hydrated: boolean;
  theme: "dark" | "light";
  palette: ThemePaletteId;
  adaptive: AdaptiveLearningState;
  sessions: CalendarSession[];
  toggleTheme: () => void;
  setPalette: (palette: ThemePaletteId) => void;
  selectAccount: (profileId: string) => void;
  createAccount: (params: {
    name: string;
    email?: string;
    avatarEmoji: string;
    avatarColor: string;
  }) => UserProfile;
  signOutToSwitcher: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  setLevel: (level: CEFRLevel) => void;
  setTrack: (track: SkillTrackId) => void;
  toggleExpressMode: (enabled: boolean) => void;
  completeMission: (missionId: MissionId) => { xpGained: number; alreadyDone: boolean };
  recordSwipeMastery: (skill: SkillKey, xpEarned: number) => void;
  recordPracticeAnswer: (params: {
    card: PracticeCard;
    isCorrect: boolean;
    responseMs: number;
    combo: number;
  }) => AdaptiveAnswerOutcome;
  useStreakShield: () => boolean;
  recordQuizResult: (scorePct: number, xpEarned: number) => void;
  triggerEmote: (burst: Omit<EmoteBurst, "id">) => void;
  resetTodayMissions: () => void;
  addFrictionCard: (phrase: string, translation: string) => void;
  resetOnboarding: () => void;
}

const FALLBACK_PROFILE = createNewProfile({ name: "Invitado" });
const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<AccountsStore>({
    activeProfileId: null,
    profiles: [],
  });
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [bursts, setBursts] = useState<EmoteBurst[]>([]);

  const triggerEmote = (burst: Omit<EmoteBurst, "id">) => {
    const id = `emote-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setBursts((prev) => [...prev.slice(-2), { ...burst, id }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 3200);
  };

  useEffect(() => {
    const loaded = loadAccountsStore();
    setStore(loaded);

    const storedTheme = window.localStorage.getItem("englishflow_theme");
    const initialTheme: "dark" | "light" =
      storedTheme === "light" ? "light" : "dark";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
    setHydrated(true);
  }, []);

  const persistStore = (next: AccountsStore) => {
    setStore(next);
    saveAccountsStore(next);
  };

  const activeProfile = useMemo(() => {
    if (!store.activeProfileId) return FALLBACK_PROFILE;
    return (
      store.profiles.find((p) => p.id === store.activeProfileId) ??
      FALLBACK_PROFILE
    );
  }, [store]);

  const palette: ThemePaletteId =
    activeProfile.themePalette &&
    ["pulse", "ruby", "violet", "sunset", "ocean"].includes(activeProfile.themePalette)
      ? activeProfile.themePalette
      : "pulse";

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-palette", palette);
    }
  }, [palette]);

  const setPalette = (nextPalette: ThemePaletteId) => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-palette", nextPalette);
    }
    if (store.activeProfileId) {
      updateActiveProfile((curr) => ({ ...curr, themePalette: nextPalette }));
    }
  };

  const hasActiveAccount = Boolean(
    store.activeProfileId &&
      store.profiles.some((p) => p.id === store.activeProfileId)
  );

  const updateActiveProfile = (updater: (curr: UserProfile) => UserProfile) => {
    if (!store.activeProfileId) return;
    const nextProfiles = store.profiles.map((p) =>
      p.id === store.activeProfileId
        ? { ...updater(p), lastActiveAt: new Date().toISOString() }
        : p
    );
    persistStore({ ...store, profiles: nextProfiles });
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("englishflow_theme", next);
      return next;
    });
  };

  const selectAccount = (profileId: string) => {
    const exists = store.profiles.some((p) => p.id === profileId);
    if (!exists) return;
    const nextProfiles = store.profiles.map((p) =>
      p.id === profileId ? { ...p, lastActiveAt: new Date().toISOString() } : p
    );
    persistStore({ activeProfileId: profileId, profiles: nextProfiles });
  };

  const createAccount = (params: {
    name: string;
    email?: string;
    avatarEmoji: string;
    avatarColor: string;
  }): UserProfile => {
    const created = createNewProfile(params);
    persistStore({
      activeProfileId: created.id,
      profiles: [created, ...store.profiles],
    });
    return created;
  };

  const signOutToSwitcher = () => {
    persistStore({ ...store, activeProfileId: null });
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    updateActiveProfile((curr) => ({ ...curr, ...patch }));
  };

  const setLevel = (level: CEFRLevel) => {
    updateActiveProfile((curr) => ({
      ...curr,
      level,
      skills: getInitialSkillsForLevel(level),
    }));
  };

  const setTrack = (track: SkillTrackId) => {
    updateActiveProfile((curr) => ({ ...curr, track }));
  };

  const toggleExpressMode = (enabled: boolean) => {
    updateActiveProfile((curr) => ({ ...curr, expressMode: enabled }));
  };

  const completeMission = (missionId: MissionId) => {
    const mission = DAILY_MISSIONS.find((m) => m.id === missionId);
    if (!mission) return { xpGained: 0, alreadyDone: true };
    if (activeProfile.completedMissionIds.includes(missionId)) {
      return { xpGained: 0, alreadyDone: true };
    }

    const xpGained = activeProfile.expressMode
      ? mission.expressXpReward
      : mission.xpReward;
    const skillBoost = activeProfile.expressMode ? 3 : 6;

    updateActiveProfile((curr) => {
      const nextCompleted = [...curr.completedMissionIds, missionId];
      const nextSkills = {
        ...curr.skills,
        [mission.skill]: Math.min(100, curr.skills[mission.skill] + skillBoost),
      };
      return {
        ...curr,
        completedMissionIds: nextCompleted,
        totalXp: curr.totalXp + xpGained,
        totalMissionsEver: (curr.totalMissionsEver ?? 0) + 1,
        skills: nextSkills,
      };
    });

    const xpGain = activeProfile.expressMode
      ? mission.expressXpReward
      : mission.xpReward;

    triggerEmote({
      emoji: "🎉",
      title: `+${xpGain} XP · ${mission.title}`,
      subtitle: "¡Disciplina en marcha! Sigue así.",
      tone: "emerald",
    });

    return { xpGained: xpGain, alreadyDone: false };
  };

  const adaptive = useMemo(
    () =>
      ensureFreshAdaptiveState(
        activeProfile.adaptive,
        activeProfile.dailyGoalMin ?? 30
      ),
    [activeProfile.adaptive, activeProfile.dailyGoalMin]
  );

  const recordSwipeMastery = (skill: SkillKey, xpEarned: number) => {
    updateActiveProfile((curr) => ({
      ...curr,
      totalXp: curr.totalXp + xpEarned,
      totalMissionsEver: (curr.totalMissionsEver ?? 0) + 1,
      skills: {
        ...curr.skills,
        [skill]: Math.min(100, curr.skills[skill] + 2),
      },
    }));
  };

  const recordPracticeAnswer = (params: {
    card: PracticeCard;
    isCorrect: boolean;
    responseMs: number;
    combo: number;
  }): AdaptiveAnswerOutcome => {
    const outcome = recordAdaptiveAnswer({
      state: adaptive,
      card: params.card,
      isCorrect: params.isCorrect,
      responseMs: params.responseMs,
      combo: params.combo,
      dailyGoalMin: activeProfile.dailyGoalMin ?? 30,
    });

    updateActiveProfile((curr) => ({
      ...curr,
      adaptive: outcome.nextState,
      totalXp: curr.totalXp + outcome.xpBreakdown.total,
      streakDays: outcome.justMetDailyGoal
        ? Math.max(1, curr.streakDays + 1)
        : Math.max(1, curr.streakDays),
      skills: {
        ...curr.skills,
        [params.card.skill]: Math.min(
          100,
          curr.skills[params.card.skill] + (params.isCorrect ? 2 : 0)
        ),
      },
    }));

    if (outcome.justMetDailyGoal) {
      triggerEmote({
        emoji: "🏆",
        title: "¡Meta diaria cumplida! +50 XP",
        subtitle: "Disciplina desbloqueada · Racha asegurada hoy.",
        tone: "emerald",
      });
    } else if (params.isCorrect && params.combo >= 5 && params.combo % 5 === 0) {
      triggerEmote({
        emoji: "👑",
        title: `¡Racha imparable x${params.combo}!`,
        subtitle: `+${outcome.xpBreakdown.total} XP · El sistema sube tu nivel.`,
        tone: "emerald",
      });
    } else if (params.isCorrect && params.combo === 3) {
      triggerEmote({
        emoji: "🔥",
        title: "¡Combo x3 encendido!",
        subtitle: `+${outcome.xpBreakdown.total} XP · Ritmo perfecto.`,
        tone: "amber",
      });
    }

    return outcome;
  };

  const useStreakShield = (): boolean => {
    const left = activeProfile.streakFreezesLeft ?? 2;
    if (left <= 0) {
      triggerEmote({
        emoji: "💔",
        title: "Sin escudos disponibles esta semana",
        subtitle: "Completa una misión hoy para proteger tu racha.",
        tone: "rose",
      });
      return false;
    }
    updateActiveProfile((curr) => ({
      ...curr,
      streakFreezesLeft: Math.max(0, (curr.streakFreezesLeft ?? 2) - 1),
    }));
    triggerEmote({
      emoji: "🛡️",
      title: "¡Escudo activado! Racha protegida",
      subtitle: `Te queda${left - 1 === 1 ? "" : "n"} ${left - 1} escudo${left - 1 === 1 ? "" : "s"} esta semana.`,
      tone: "amber",
    });
    return true;
  };

  const recordQuizResult = (scorePct: number, xpEarned: number) => {
    updateActiveProfile((curr) => ({
      ...curr,
      totalXp: curr.totalXp + xpEarned,
      lastQuizScorePct: scorePct,
      skills: {
        ...curr.skills,
        reading: Math.min(100, curr.skills.reading + (scorePct >= 70 ? 4 : 2)),
        vocabulary: Math.min(100, curr.skills.vocabulary + (scorePct >= 70 ? 4 : 2)),
      },
    }));

    if (scorePct >= 90) {
      triggerEmote({
        emoji: "👑",
        title: `¡Maestría total! ${scorePct}%`,
        subtitle: `+${xpEarned} XP · Dominaste los verbos y estructuras.`,
        tone: "emerald",
      });
    } else if (scorePct >= 70) {
      triggerEmote({
        emoji: "🔥",
        title: `¡Gran desempeño! ${scorePct}%`,
        subtitle: `+${xpEarned} XP · Ya entiendes la lógica detrás del inglés.`,
        tone: "sky",
      });
    } else if (scorePct >= 50) {
      triggerEmote({
        emoji: "⚡",
        title: `¡Buen avance! ${scorePct}%`,
        subtitle: `+${xpEarned} XP · Repasa los tips y vuelve a intentarlo.`,
        tone: "amber",
      });
    } else {
      triggerEmote({
        emoji: "🌱",
        title: `¡Primer intento completado! ${scorePct}%`,
        subtitle: `+${xpEarned} XP · Cada error de hoy es un acierto mañana.`,
        tone: "rose",
      });
    }
  };

  const resetTodayMissions = () => {
    updateActiveProfile((curr) => ({
      ...curr,
      completedMissionIds: [],
      dayNumber: curr.dayNumber + 1,
      streakDays: curr.streakDays + 1,
    }));
  };

  const addFrictionCard = (phrase: string, translation: string) => {
    const cleanPhrase = phrase.trim();
    if (!cleanPhrase) return;
    const card: SrsCard = {
      id: `friction-${Date.now()}`,
      phrase: cleanPhrase,
      ipa: "/maɪ freɪz/",
      translation: translation.trim() || "Frase guardada en tu colección personal",
      example: cleanPhrase,
      nuance: "Guardada por ti · aparecerá primero en tu Calentamiento de Frases.",
      level: activeProfile.level,
      source: "Mis frases",
    };
    updateActiveProfile((curr) => ({
      ...curr,
      frictionCards: [card, ...(curr.frictionCards ?? [])],
    }));
  };

  const resetOnboarding = () => {
    updateActiveProfile((curr) => ({ ...curr, onboardingCompleted: false }));
  };

  const sessions = useMemo(
    () =>
      generateMockCalendarSessions(
        activeProfile.preferredStartTime,
        activeProfile.expressMode ? 10 : activeProfile.dailyGoalMin,
        activeProfile.calendarConnected
      ),
    [
      activeProfile.preferredStartTime,
      activeProfile.dailyGoalMin,
      activeProfile.expressMode,
      activeProfile.calendarConnected,
    ]
  );

  return (
    <AppStateContext.Provider
      value={{
        profiles: store.profiles,
        profile: activeProfile,
        hasActiveAccount,
        hydrated,
        theme,
        palette,
        adaptive,
        sessions,
        toggleTheme,
        setPalette,
        selectAccount,
        createAccount,
        signOutToSwitcher,
        updateProfile,
        setLevel,
        setTrack,
        toggleExpressMode,
        completeMission,
        recordSwipeMastery,
        recordPracticeAnswer,
        useStreakShield,
        recordQuizResult,
        triggerEmote,
        resetTodayMissions,
        addFrictionCard,
        resetOnboarding,
      }}
    >
      <EmoteOverlay bursts={bursts} />
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
