import { createNewProfile } from "@/lib/mock-data";
import { AccountsStore, UserProfile } from "@/types/englishflow";

const ACCOUNTS_KEY = "englishflow_accounts_v2";
const LEGACY_KEY = "englishflow_profile_v1";

export function loadAccountsStore(): AccountsStore {
  if (typeof window === "undefined") {
    return { activeProfileId: null, profiles: [] };
  }
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AccountsStore;
      if (Array.isArray(parsed.profiles)) {
        return {
          activeProfileId: parsed.activeProfileId ?? parsed.profiles[0]?.id ?? null,
          profiles: parsed.profiles.map((p) => ({
            ...createNewProfile(),
            ...p,
            skills: { ...createNewProfile().skills, ...(p.skills ?? {}) },
            frictionCards: p.frictionCards ?? [],
            completedMissionIds: p.completedMissionIds ?? [],
          })),
        };
      }
    }

    // Smooth migration if a single legacy profile existed
    const legacyRaw = window.localStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Partial<UserProfile>;
      const migrated: UserProfile = {
        ...createNewProfile({ name: "Mi Perfil" }),
        ...legacy,
        email: legacy.email && legacy.email !== "tomasriveroscc@gmail.com" ? legacy.email : "",
        skills: { ...createNewProfile().skills, ...(legacy.skills ?? {}) },
        frictionCards: legacy.frictionCards ?? [],
        completedMissionIds: legacy.completedMissionIds ?? [],
      };
      const store: AccountsStore = {
        activeProfileId: migrated.id,
        profiles: [migrated],
      };
      saveAccountsStore(store);
      return store;
    }
  } catch {
    // Ignore parse errors
  }
  return { activeProfileId: null, profiles: [] };
}

export function saveAccountsStore(store: AccountsStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota issues
  }
}
