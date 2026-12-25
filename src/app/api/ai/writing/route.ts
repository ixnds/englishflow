import { NextResponse } from "next/server";
import { buildWritingThreeViewsPrompt } from "@/lib/ai/prompts";
import { CEFRLevel } from "@/types/englishflow";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { draft?: string; level?: CEFRLevel };
    const draft = (body.draft ?? "").trim();
    const level: CEFRLevel = body.level ?? "B1";

    if (!draft) {
      return NextResponse.json({ error: "Draft text is required" }, { status: 400 });
    }

    const promptPreview = buildWritingThreeViewsPrompt(level, draft);
    const hasLiveKey = Boolean(process.env.GEMINI_API_KEY);

    // Sprint 1 realistic structured response; Sprint 3 swaps in @google/genai when GEMINI_API_KEY is present
    const cleaned = draft.charAt(0).toUpperCase() + draft.slice(1);
    const fixed = cleaned.endsWith(".") || cleaned.endsWith("!") || cleaned.endsWith("?")
      ? cleaned
      : `${cleaned}.`;

    return NextResponse.json({
      mode: hasLiveKey ? "gemini_ready_fallback" : "mock",
      level,
      promptPreview,
      feedback: {
        correction: {
          original: draft,
          fixed: fixed
            .replace(/\bi going to\b/gi, "I'm going to")
            .replace(/\bhi manager\b/gi, "Hi [Name]")
            .replace(/\bminutes after\b/gi, "minutes late"),
          diffs: [
            {
              removed: draft.length > 48 ? `${draft.slice(0, 48)}...` : draft,
              added: "Estructura revisada con fluidez natural y puntuación clara",
              note: `Evaluado para nivel ${level}. Conecta GEMINI_API_KEY en .env.local para análisis semántico en vivo.`,
            },
          ],
        },
        casual: `Hey! Quick heads-up — ${fixed.replace(/^hi\s+[^,]+,\s*/i, "").replace(/\.$/, "")}. Appreciate your patience!`,
        professional: `Hello, I wanted to share a brief update regarding the following: ${fixed} Please let me know if any adjustment is needed.`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
