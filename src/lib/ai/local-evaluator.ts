import { CEFRLevel } from "@/types/englishflow";

export interface RoleplayFeedback {
  heardText: string;
  score: number;
  clarity: string;
  reply: string;
  gentleFix: string;
  naturalUpgrade?: string | null;
}

export interface WritingFeedback {
  correction: {
    original: string;
    fixed: string;
    diffs: { removed: string; added: string; note: string }[];
  };
  casual: string;
  professional: string;
}

export function evaluateSpeakingLocally(
  transcript: string,
  level: CEFRLevel
): RoleplayFeedback {
  const clean = transcript.trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);

  if (/\bi have \d+\s*(year|years)\b/i.test(clean)) {
    return {
      heardText: clean,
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
      heardText: clean,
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
      heardText: clean,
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
      heardText: clean,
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
      heardText: clean,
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
      heardText: clean,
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
    heardText: clean,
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

export function evaluateWritingLocally(
  draft: string,
  level: CEFRLevel
): WritingFeedback {
  const clean = draft.trim();
  const capped = clean.charAt(0).toUpperCase() + clean.slice(1);
  const withDot =
    capped.endsWith(".") || capped.endsWith("!") || capped.endsWith("?")
      ? capped
      : `${capped}.`;

  const fixed = withDot
    .replace(/\bi going to\b/gi, "I'm going to")
    .replace(/\bhi manager\b/gi, "Hi [Name]")
    .replace(/\bminutes after\b/gi, "minutes late")
    .replace(/\bi have (\d+) years\b/gi, "I'm $1 years old")
    .replace(/\bthanks for help\b/gi, "thanks for helping")
    .replace(/\bchange our dinner for\b/gi, "move our dinner to")
    .replace(/\bdidn't realized\b/gi, "didn't realize")
    .replace(/\blooking forward to see\b/gi, "looking forward to seeing");

  return {
    correction: {
      original: clean,
      fixed,
      diffs: [
        {
          removed: clean.length > 52 ? `${clean.slice(0, 52)}...` : clean,
          added: fixed,
          note: `Revisado para nivel ${level} detectando calcos frecuentes del español al inglés.`,
        },
      ],
    },
    casual: `Hey! Quick heads-up — ${fixed
      .replace(/^hi[,!\s]*/i, "")
      .replace(/\.$/, "")}. Talk soon!`,
    professional: `Hello, I wanted to share a brief update: ${fixed} Please let me know if that works for you.`,
  };
}
