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
  AccountsStore,
  CEFRLevel,
  CalendarSession,
  MissionId,
  SkillTrackId,
  SrsCard,
  UserProfile,
} from "@/types/englishflow";

interface AppStateContextValue {
  profiles: UserProfile[];
  profile: UserProfile;
  hasActiveAccount: boolean;
  hydrated: boolean;
  theme: "dark" | "light";
  sessions: CalendarSession[];
  toggleTheme: () => void;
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

    return { xpGained, alreadyDone: false };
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
        sessions,
        toggleTheme,
        selectAccount,
        createAccount,
        signOutToSwitcher,
        updateProfile,
        setLevel,
        setTrack,
        toggleExpressMode,
        completeMission,
        resetTodayMissions,
        addFrictionCard,
        resetOnboarding,
      }}
    >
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
