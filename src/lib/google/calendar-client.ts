import { CalendarSession } from "@/types/englishflow";
import { generateMockCalendarSessions } from "@/lib/mock-data";

export interface GoogleCalendarSyncResult {
  connected: boolean;
  email: string;
  freeBusyCheckedAt: string;
  sessions: CalendarSession[];
  mode: "mock" | "oauth_live";
}

/**
 * Sprint 1 Calendar Adapter (Mocked).
 * Ready to swap in real Google Calendar OAuth 2.0 + Free/Busy API in Sprint 2
 * using GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET.
 */
export async function connectGoogleCalendarMock(
  preferredStartTime: string,
  dailyGoalMin: number,
  email = ""
): Promise<GoogleCalendarSyncResult> {
  await new Promise((resolve) => setTimeout(resolve, 550));
  return {
    connected: true,
    email: email || "tu-correo@gmail.com",
    freeBusyCheckedAt: new Date().toISOString(),
    sessions: generateMockCalendarSessions(preferredStartTime, dailyGoalMin, true),
    mode: "mock",
  };
}
