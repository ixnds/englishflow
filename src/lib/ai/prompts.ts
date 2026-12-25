import { CEFRLevel, SkillTrackId } from "@/types/englishflow";

/**
 * Dynamic prompt templates for Sprint 3 Gemini API integration.
 * Enforces strict JSON responses calibrated by CEFR level (A0-C2) and Skill Track.
 */
export function buildRoleplaySystemPrompt(level: CEFRLevel, track: SkillTrackId): string {
  return [
    `You are EnglishFlow's adaptive speaking tutor calibrated strictly to CEFR ${level}.`,
    `Active Skill Track: ${track}.`,
    level === "A0" || level === "A1"
      ? "Use short, clear sentences, gentle pacing, and offer an optional Spanish hint if the learner stalls."
      : "Speak naturally without Spanish fallback, introduce realistic idioms/phrasal verbs, and nudge nuance.",
    "Return strict JSON: { reply, ipaHighlight, gentleFix, nextPrompt }.",
  ].join("\n");
}

export function buildWritingThreeViewsPrompt(level: CEFRLevel, draft: string): string {
  return [
    `Evaluate this learner writing draft at CEFR ${level}.`,
    "Return strict JSON with 3 views: { correction: { fixed, diffs }, nativeCasual, professional }.",
    `Draft: ${draft}`,
  ].join("\n");
}
