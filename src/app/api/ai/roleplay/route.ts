import { NextResponse } from "next/server";
import { buildRoleplaySystemPrompt } from "@/lib/ai/prompts";
import { CEFRLevel, SkillTrackId } from "@/types/englishflow";

interface RoleplayRequest {
  userTurn?: string;
  tutorPrompt?: string;
  sampleReply?: string;
  level?: CEFRLevel;
  track?: SkillTrackId;
}

function analyzeSpanishSpeakerSpeech(transcript: string, level: CEFRLevel) {
  const clean = transcript.trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);

  // Detect real Spanish -> English transfer traps
  if (/\bi have \d+\s*(year|years)\b/i.test(clean)) {
    return {
      clarity: "Buen intento · Trampa del español detectada",
      reply: "Awesome! Thanks for sharing that with me.",
      gentleFix:
        "Ojo hispanohablante: para la edad en inglés usa 'I am [edad] years old' en vez de 'I have ... years'.",
      naturalUpgrade: clean.replace(/\bi have (\d+)\s*years?/i, "I'm $1 years old"),
      score: 76,
    };
  }

  if (/\bi am agree\b/i.test(clean)) {
    return {
      clarity: "Claro · Pequeño ajuste natural",
      reply: "Glad we're on the same page!",
      gentleFix:
        "En inglés 'agree' es un verbo directo: di simplemente 'I agree' (sin 'am').",
      naturalUpgrade: clean.replace(/\bi am agree\b/i, "I agree"),
      score: 82,
    };
  }

  if (/\bi going to\b/i.test(clean)) {
    return {
      clarity: "Se entiende bien · Falta auxiliar",
      reply: "Sounds like a nice plan!",
      gentleFix:
        "Recuerda incluir el verbo 'to be': di 'I'm going to...' (contracción rápida /aɪm/).",
      naturalUpgrade: clean.replace(/\bi going to\b/i, "I'm going to"),
      score: 80,
    };
  }

  if (/\bthanks for help\b/i.test(clean)) {
    return {
      clarity: "Muy amable · Ajuste de -ing",
      reply: "Anytime! Happy to help.",
      gentleFix:
        "Después de 'for', el verbo lleva '-ing': 'Thanks for helping me!'.",
      naturalUpgrade: clean.replace(/\bthanks for help\b/i, "Thanks for helping"),
      score: 84,
    };
  }

  if (/\bdepend(s)? of\b/i.test(clean)) {
    return {
      clarity: "Muy claro · Preposición clave",
      reply: "Totally makes sense — flexibility helps.",
      gentleFix:
        "En español es 'depende de', pero en inglés siempre es 'depends on' (no 'of').",
      naturalUpgrade: clean.replace(/\bdepend(s)? of\b/i, "depends on"),
      score: 85,
    };
  }

  if (words.length <= 2) {
    return {
      clarity: "Te escuché bien · ¡Anímate a alargar un poco!",
      reply: `Got it! "${clean}" is a great start. Can you add one more detail?`,
      gentleFix:
        "Respondiste bien, pero intenta unir al menos 4–6 palabras (ej. sujeto + verbo + detalle) para soltar más tu fluidez.",
      naturalUpgrade: null,
      score: 72,
    };
  }

  const praised =
    level === "A0" || level === "A1"
      ? "¡Muy bien pronunciado! Respondiste con una frase completa y clara."
      : words.length >= 8
        ? "¡Excelente fluidez! Expresaste una idea completa con ritmo natural."
        : "¡Súper claro! Tu respuesta se entendió a la primera.";

  return {
    clarity: praised,
    reply:
      lower.includes("thank") || lower.includes("bye") || lower.includes("great")
        ? "You're very welcome! Keep up the awesome momentum."
        : "That makes total sense — love how clearly you expressed that!",
    gentleFix:
      "Consejo de ritmo: prueba repetir tu misma frase una vez más uniendo las palabras sin pausas largas.",
    naturalUpgrade: null,
    score: Math.min(98, 84 + Math.min(14, words.length)),
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RoleplayRequest;
    const userTurn = (body.userTurn ?? "").trim();
    const level: CEFRLevel = body.level ?? "A2";
    const track: SkillTrackId = body.track ?? "survival";
    const systemPrompt = buildRoleplaySystemPrompt(level, track);

    if (!userTurn) {
      return NextResponse.json(
        { error: "No se recibió texto o transcripción de voz." },
        { status: 400 }
      );
    }

    const analysis = analyzeSpanishSpeakerSpeech(userTurn, level);

    return NextResponse.json({
      mode: process.env.GEMINI_API_KEY ? "gemini_ready_fallback" : "live_local_coach",
      systemPrompt,
      heardText: userTurn,
      score: analysis.score,
      clarity: analysis.clarity,
      reply: analysis.reply,
      gentleFix: analysis.gentleFix,
      naturalUpgrade: analysis.naturalUpgrade,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
