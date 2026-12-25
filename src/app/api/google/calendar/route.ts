import { NextResponse } from "next/server";
import { generateMockCalendarSessions } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startTime = searchParams.get("startTime") ?? "19:30";
  const dailyGoalMin = Number(searchParams.get("dailyGoalMin") ?? "60");
  const hasOAuth = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  );

  return NextResponse.json({
    mode: hasOAuth ? "oauth_configured" : "mock",
    freeBusyCheckedAt: new Date().toISOString(),
    sessions: generateMockCalendarSessions(startTime, dailyGoalMin, hasOAuth),
  });
}
