import {
  AchievementBadge,
  CEFRLevel,
  CalendarSession,
  Mission,
  PhaseInfo,
  SkillRadarScores,
  SkillTrack,
  SrsCard,
  UserProfile,
} from "@/types/englishflow";

export const CEFR_ORDER: CEFRLevel[] = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"];

export const AVATAR_PRESETS = [
  { emoji: "🦊", color: "#10B981", label: "Zorro" },
  { emoji: "🌟", color: "#38BDF8", label: "Estrella" },
  { emoji: "🎧", color: "#818CF8", label: "Música" },
  { emoji: "🌿", color: "#34D399", label: "Calma" },
  { emoji: "🚀", color: "#F59E0B", label: "Impulso" },
  { emoji: "☕", color: "#FB7185", label: "Café" },
  { emoji: "🦋", color: "#A78BFA", label: "Vuelo" },
  { emoji: "🧭", color: "#2DD4BF", label: "Viaje" },
];

export const PHASES: PhaseInfo[] = [
  {
    phase: 1,
    range: "A0 → A1",
    levels: ["A0", "A1"],
    days: "Días 1–30",
    focus: "Supervivencia, fonética base, Top 300 frases y presente simple.",
  },
  {
    phase: 2,
    range: "A1 → A2",
    levels: ["A1", "A2"],
    days: "Días 31–60",
    focus: "Pasado, futuro, preguntas fluidas, listening guiado y shadowing.",
  },
  {
    phase: 3,
    range: "A2 → B1",
    levels: ["A2", "B1"],
    days: "Días 61–90",
    focus: "Fluidez cotidiana, phrasal verbs, slang básico y comprensión sin español.",
  },
  {
    phase: 4,
    range: "B1 → B2",
    levels: ["B1", "B2"],
    days: "Días 91–120",
    focus: "Autonomía real, velocidad nativa, debates y conversaciones fluidas.",
  },
  {
    phase: 5,
    range: "B2 → C1",
    levels: ["B2", "C1"],
    days: "Días 121–165",
    focus: "Dominio profesional, entrevistas, negociación y redacción ejecutiva.",
  },
  {
    phase: 6,
    range: "C1 → C2",
    levels: ["C1", "C2"],
    days: "Días 166–210+",
    focus: "Maestría nativa, expresiones locales, humor y matices culturales.",
  },
];

export const SKILL_TRACKS: SkillTrack[] = [
  {
    id: "survival",
    name: "Día a día y Viajes",
    shortName: "Día a día",
    tagline: "Desenvuélvete con seguridad desde el primer día",
    description:
      "Cafeterías, aeropuertos, compras, salud, transporte y conversaciones reales sin quedarte en blanco.",
    highlights: ["Viajes y trámites", "Compras y cafés", "Conversación diaria"],
    accentColor: "#10B981",
    emoji: "🌍",
  },
  {
    id: "social",
    name: "Social y Expresiones Reales",
    shortName: "Social",
    tagline: "Habla natural con amigos, pareja o gente local",
    description:
      "Charlas relajadas, phrasal verbs cotidianos, expresiones naturales, humor y confianza al hablar.",
    highlights: ["Charla natural", "Phrasal verbs", "Slang y matices"],
    accentColor: "#38BDF8",
    emoji: "💬",
  },
  {
    id: "career",
    name: "Trabajo y Crecimiento",
    shortName: "Trabajo",
    tagline: "Reuniones, entrevistas y mensajes claros",
    description:
      "Presentarte con seguridad, entrevistas, llamadas de equipo, correos claros y vocabulario laboral.",
    highlights: ["Entrevistas", "Reuniones", "Emails claros"],
    accentColor: "#818CF8",
    emoji: "💼",
  },
];

export const DAILY_MISSIONS: Mission[] = [
  {
    id: "1",
    order: 1,
    slug: "warmup-srs",
    title: "Vocabulario y Trampas Comunes",
    expressTitle: "Express · 4 Frases Clave",
    skill: "vocabulary",
    durationMin: 8,
    expressDurationMin: 2,
    descriptionBeginner: "Frases esenciales de supervivencia con audio real y alertas de errores típicos del español.",
    descriptionIntermediate: "Falsos amigos (actually, realize), phrasal verbs y tus frases guardadas.",
    descriptionAdvanced: "Expresiones idiomáticas nativas, precisión léxica y matices culturales.",
    expressDescription: "Repaso relámpago de tarjetas clave para proteger tu racha.",
    xpReward: 40,
    expressXpReward: 15,
    tag: "Vocabulario · Audio",
    accentHex: "#10B981",
  },
  {
    id: "2",
    order: 2,
    slug: "listening-lab",
    title: "Escucha Real con Subtítulos",
    expressTitle: "Express · Micro-Escucha",
    skill: "listening",
    durationMin: 15,
    expressDurationMin: 3,
    descriptionBeginner: "Diálogo claro paso a paso con velocidad ajustable (0.8x) y explicación al tocar.",
    descriptionIntermediate: "Conversación cotidiana real con enlaces de palabras y reto de comprensión.",
    descriptionAdvanced: "Audio a ritmo nativo con expresiones locales e intención implícita.",
    expressDescription: "Escena corta con subtítulos clicables y 1 pregunta rápida.",
    xpReward: 75,
    expressXpReward: 25,
    tag: "Listening · Audio",
    accentHex: "#38BDF8",
  },
  {
    id: "3",
    order: 3,
    slug: "pattern-builder",
    title: "Patrones y Trampas del Español",
    expressTitle: "Express · Patrón Clave",
    skill: "reading",
    durationMin: 10,
    expressDurationMin: 2,
    descriptionBeginner: "Arma frases reales sin omitir sujetos ni traducir literal desde el español.",
    descriptionIntermediate: "Domina auxiliares (did/does), preguntas fluidas y estructuras naturales.",
    descriptionAdvanced: "Ajusta tu registro entre Casual, Nativo y Profesional según el contexto.",
    expressDescription: "1 ejercicio práctico enfocado en tu nivel actual.",
    xpReward: 55,
    expressXpReward: 20,
    tag: "Estructura · Tono",
    accentHex: "#A78BFA",
  },
  {
    id: "4",
    order: 4,
    slug: "speaking-shadowing",
    title: "Práctica de Voz y Pronunciación",
    expressTitle: "Express · 60s de Voz",
    skill: "speaking",
    durationMin: 15,
    expressDurationMin: 2,
    descriptionBeginner: "Charla guiada de 3 turnos con consejos de pronunciación para hispanohablantes.",
    descriptionIntermediate: "Conversación cotidiana fluida para dejar de traducir en tu cabeza.",
    descriptionAdvanced: "Respuestas espontáneas con contracciones y conectores de nivel C1–C2.",
    expressDescription: "1 turno corto en voz alta para soltar la lengua hoy.",
    xpReward: 85,
    expressXpReward: 25,
    tag: "Speaking · Voz",
    accentHex: "#F59E0B",
  },
  {
    id: "5",
    order: 5,
    slug: "writing-tone",
    title: "Escritura Natural en 3 Tonos",
    expressTitle: "Express · Mini Mensaje",
    skill: "writing",
    durationMin: 12,
    expressDurationMin: 1,
    descriptionBeginner: "Escribe 1–2 frases simples y compáralas con su versión natural.",
    descriptionIntermediate: "Corrige calcos del español y ve cómo escribirlo casual o profesional.",
    descriptionAdvanced: "Pulido ejecutivo y nativo en 3 vistas con audio de referencia.",
    expressDescription: "1 mensaje corto evaluado al instante en 3 tonos.",
    xpReward: 65,
    expressXpReward: 15,
    tag: "Writing · 3 Vistas",
    accentHex: "#FB7185",
  },
];

export function scoreToCEFR(correctCount: number): CEFRLevel {
  if (correctCount <= 0) return "A0";
  if (correctCount === 1) return "A1";
  if (correctCount === 2) return "A2";
  if (correctCount === 3) return "B1";
  if (correctCount === 4) return "B2";
  return "C1";
}

export function getInitialSkillsForLevel(level: CEFRLevel): SkillRadarScores {
  const baseMap: Record<CEFRLevel, SkillRadarScores> = {
    A0: { listening: 14, speaking: 12, reading: 18, writing: 14, vocabulary: 16 },
    A1: { listening: 28, speaking: 24, reading: 34, writing: 26, vocabulary: 32 },
    A2: { listening: 44, speaking: 38, reading: 50, writing: 42, vocabulary: 46 },
    B1: { listening: 60, speaking: 52, reading: 66, writing: 58, vocabulary: 62 },
    B2: { listening: 76, speaking: 68, reading: 80, writing: 74, vocabulary: 78 },
    C1: { listening: 88, speaking: 82, reading: 90, writing: 86, vocabulary: 88 },
    C2: { listening: 96, speaking: 94, reading: 97, writing: 95, vocabulary: 96 },
  };
  return baseMap[level];
}

export function getPhaseForLevel(level: CEFRLevel): PhaseInfo {
  const idx = CEFR_ORDER.indexOf(level);
  if (idx <= 0) return PHASES[0];
  if (idx === 1) return PHASES[1];
  if (idx === 2) return PHASES[2];
  if (idx === 3) return PHASES[3];
  if (idx === 4) return PHASES[4];
  return PHASES[5];
}

export function createNewProfile(params?: {
  name?: string;
  email?: string;
  avatarEmoji?: string;
  avatarColor?: string;
}): UserProfile {
  const now = new Date().toISOString();
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: params?.name?.trim() || "",
    email: params?.email?.trim() || "",
    avatarEmoji: params?.avatarEmoji || "🦊",
    avatarColor: params?.avatarColor || "#10B981",
    createdAt: now,
    lastActiveAt: now,
    onboardingCompleted: false,
    entryMode: "zero",
    level: "A0",
    dayNumber: 1,
    streakDays: 1,
    streakFreezesLeft: 2,
    totalXp: 0,
    totalMissionsEver: 0,
    track: "survival",
    expressMode: false,
    preferredTimeSlot: "evening",
    preferredStartTime: "19:30",
    dailyGoalMin: 30,
    reminderChannel: "app_push",
    calendarConnected: false,
    completedMissionIds: [],
    skills: getInitialSkillsForLevel("A0"),
    frictionCards: [],
  };
}

export function computeAchievements(profile: UserProfile): AchievementBadge[] {
  const completedToday = profile.completedMissionIds.length;
  const totalEver = Math.max(profile.totalMissionsEver, completedToday);
  return [
    {
      id: "first-step",
      title: "Primer paso",
      description: "Completa tu primera misión",
      emoji: "🌱",
      unlocked: totalEver >= 1,
    },
    {
      id: "momentum",
      title: "En ritmo",
      description: "Completa 3 misiones en un día",
      emoji: "⚡",
      unlocked: completedToday >= 3,
    },
    {
      id: "perfect-day",
      title: "Día perfecto",
      description: "Completa las 5 misiones del día",
      emoji: "🏆",
      unlocked: completedToday >= 5,
    },
    {
      id: "phrase-hunter",
      title: "Cazador de frases",
      description: "Guarda una frase en 'Mis frases'",
      emoji: "✨",
      unlocked: (profile.frictionCards ?? []).length >= 1,
    },
    {
      id: "streak-keeper",
      title: "Constancia real",
      description: "Alcanza 3 días de racha",
      emoji: "🔥",
      unlocked: profile.streakDays >= 3,
    },
  ];
}

export function getMotivationalMessage(profile: UserProfile): {
  headline: string;
  subline: string;
} {
  const name = profile.name || "Hola";
  const count = profile.completedMissionIds.length;
  if (count === 0) {
    return {
      headline: `¡Hola, ${name}! Hoy basta con empezar.`,
      subline: profile.expressMode
        ? "Modo Express activo: solo 10 minutos para mantener tu racha viva."
        : "Tu primera misión toma solo 8 minutos. Paso a paso, sin presión.",
    };
  }
  if (count < 3) {
    return {
      headline: `¡Buen arranque, ${name}! Ya rompiste el hielo.`,
      subline: `Llevas ${count} de 5 misiones hoy. ¡Solo una más para encender el ritmo!`,
    };
  }
  if (count < 5) {
    return {
      headline: `¡Imparable, ${name}! Estás a nada de cerrar el día.`,
      subline: `Te faltan solo ${5 - count} ${5 - count === 1 ? "misión" : "misiones"} para ganar la medalla de Día Perfecto.`,
    };
  }
  return {
    headline: `¡Día perfecto, ${name}! 🏆`,
    subline: "Completaste toda tu práctica de hoy. Tu yo del futuro te lo agradece.",
  };
}

export const MOCK_SRS_CARDS: SrsCard[] = [
  {
    id: "srs-1",
    phrase: "Could I grab a coffee to go?",
    ipa: "/kʊd aɪ ɡræb ə ˈkɒfi tə ɡoʊ/",
    translation: "¿Podría llevar un café para llevar?",
    example: "Hey, could I grab a medium coffee to go, please?",
    nuance: "Suena mucho más natural que decir 'I want a coffee to take away'.",
    level: "A1",
    source: "Esencial",
  },
  {
    id: "srs-2",
    phrase: "I'm still getting the hang of it",
    ipa: "/aɪm stɪl ˈɡɛtɪŋ ðə hæŋ əv ɪt/",
    translation: "Todavía le estoy agarrando el ritmo",
    example: "English is getting easier — I'm still getting the hang of it!",
    nuance: "Frase perfecta para sonar confiado mientras aprendes algo nuevo.",
    level: "B1",
    source: "Esencial",
  },
  {
    id: "srs-3",
    phrase: "Just a quick heads-up",
    ipa: "/dʒʌst ə kwɪk hɛdz ʌp/",
    translation: "Solo un aviso rápido / para que sepas",
    example: "Just a quick heads-up, I'll be there in 10 minutes.",
    nuance: "Súper útil tanto con amigos como en el trabajo.",
    level: "B1",
    source: "Esencial",
  },
  {
    id: "srs-4",
    phrase: "No worries at all",
    ipa: "/noʊ ˈwɜːriz æt ɔːl/",
    translation: "No te preocupes para nada / sin problema",
    example: "Thanks for waiting! — No worries at all, take your time.",
    nuance: "La forma más amable y cotidiana de responder cuando alguien se disculpa.",
    level: "A2",
    source: "Esencial",
  },
];

export function getListeningDialogue(userName: string) {
  const displayName = userName || "Tú";
  return {
    sceneTitle: "En la cafetería · Pedido natural",
    lines: [
      {
        speaker: "Alex (Barista)",
        time: "0:03",
        fullText: "Hey there, what can I get started for you today?",
        tokens: [
          { text: "Hey there,", gloss: "Hola (saludo cálido y muy natural)" },
          { text: "what can I", gloss: "¿qué te puedo..." },
          { text: "get started", gloss: "ir preparando / sacar (frase clásica de atención)" },
          { text: "for you today?", gloss: "...para ti hoy?" },
        ],
      },
      {
        speaker: displayName,
        time: "0:08",
        fullText: "Hi! Could I grab an iced latte to go, please?",
        tokens: [
          { text: "Hi! Could I", gloss: "¡Hola! ¿Podría..." },
          { text: "grab", gloss: "pedir / llevar (suena relajado y nativo)" },
          { text: "an iced latte", gloss: "un latte helado" },
          { text: "to go, please?", gloss: "para llevar, por favor?" },
        ],
      },
      {
        speaker: "Alex (Barista)",
        time: "0:14",
        fullText: "You bet! Anything else on the side?",
        tokens: [
          { text: "You bet!", gloss: "¡Claro que sí! / ¡Por supuesto!" },
          { text: "Anything else", gloss: "¿Algo más" },
          { text: "on the side?", gloss: "para acompañar?" },
        ],
      },
    ],
    quickCheck: {
      question: "¿Qué significa cuando el barista responde 'You bet!'?",
      options: [
        { id: "a", label: "¿Quieres apostar algo?" },
        { id: "b", label: "¡Claro que sí! / ¡Con gusto!" },
        { id: "c", label: "No nos queda café hoy." },
      ],
      correctId: "b",
      explanation: "'You bet!' es una expresión cotidiana súper amigable que equivale a '¡Por supuesto!' o '¡Con gusto!'.",
    },
  };
}

export const MOCK_PATTERN_EXERCISE = {
  beginnerPrompt: "Toca los bloques en orden para pedir que hablen más despacio:",
  blocks: ["Could", "you", "repeat", "that", "a bit", "slower,", "please?"],
  shuffledBlocks: ["slower,", "Could", "repeat", "please?", "you", "a bit", "that"],
  nuanceSource: "I can't go today because I have a lot of things to do.",
  nuanceQuiz: {
    question: "¿Cuál suena más natural para avisarle a un amigo por mensaje?",
    options: [
      {
        id: "casual",
        label: "Hey, I'm totally swamped today — mind if we rain check?",
        tone: "Nativo Casual",
        feedback: "¡Exacto! 'Swamped' (tapado de cosas) y 'rain check' (posponer para otro día) suenan 100% naturales.",
        isBest: true,
      },
      {
        id: "pro",
        label: "Due to scheduling constraints, I must defer our engagement.",
        tone: "Muy Formal",
        feedback: "Es correcto, pero demasiado rígido para un amigo. Mejor úsalo en un correo formal.",
        isBest: false,
      },
    ],
  },
  nuanceVariants: {
    casual: "Hey, I'm totally swamped today — mind if we push it to tomorrow?",
    professional:
      "I have a few urgent priorities today. Could we reschedule our meeting to tomorrow?",
  },
};

export const SPEAKING_ROLEPLAY_TURNS = [
  {
    tutorLine: "Hey! How's your week going so far?",
    hint: "Responde en voz alta cómo va tu semana (ej. 'Pretty good, a bit busy!')",
    sampleReply: "Pretty good! A bit busy, but I'm making time to practice English.",
    coachTip: "Usar 'Pretty good' suena mucho más natural que 'Very fine, thank you'.",
  },
  {
    tutorLine: "Nice! Do you have any fun plans for the weekend?",
    hint: "Cuenta un plan sencillo (salir a comer, descansar, ver una serie...)",
    sampleReply: "I'm thinking about grabbing dinner with friends and catching up on some rest.",
    coachTip: "'Grabbing dinner' y 'catching up on rest' son expresiones cotidianas clave.",
  },
  {
    tutorLine: "Sounds awesome! Hope you have a great one.",
    hint: "Despídete de forma natural y amigable.",
    sampleReply: "Thanks! You too — have a great weekend!",
    coachTip: "¡Excelente cierre! Corto, cálido y 100% natural.",
  },
];

export const MOCK_WRITING_SAMPLE = {
  prompt:
    "Escribe un mensaje corto avisando que llegarás 10 minutos tarde (a un amigo, pareja o trabajo).",
  quickPrompts: [
    "Hi, sorry because the bus is late and I going to arrive 10 minutes after.",
    "Hey! I want to go to dinner tonight with you, what time is good?",
    "Thanks for help me yesterday, you are very nice.",
  ],
  defaultDraft:
    "Hi, sorry because the bus is late today and I going to arrive 10 minutes after.",
  feedback: {
    correction: {
      original:
        "Hi, sorry because the bus is late today and I going to arrive 10 minutes after.",
      fixed:
        "Hi! Sorry for the delay — my bus is running late today, so I'll be there about 10 minutes late.",
      diffs: [
        {
          removed: "I going to arrive",
          added: "I'll be there / I'm going to arrive",
          note: "En inglés siempre incluimos el auxiliar ('I'm' o 'I'll').",
        },
        {
          removed: "10 minutes after",
          added: "10 minutes late",
          note: "Para retrasos usamos 'late' en lugar de 'after'.",
        },
      ],
    },
    casual:
      "Hey! Quick heads-up — I'm running about 10 mins behind, see you soon!",
    professional:
      "Hi, I wanted to let you know that I am running roughly 10 minutes behind schedule today. Thank you for your patience.",
  },
};

export function generateMockCalendarSessions(
  startTime: string,
  dailyGoalMin: number,
  connected: boolean
): CalendarSession[] {
  const [hStr, mStr] = startTime.split(":");
  const startH = Number(hStr) || 19;
  const startM = Number(mStr) || 30;
  const endTotal = startH * 60 + startM + dailyGoalMin;
  const endH = Math.floor(endTotal / 60) % 24;
  const endM = endTotal % 60;
  const endTime = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;

  return [
    {
      id: "cal-today",
      dayLabel: "Hoy",
      dateLabel: "Sesión diaria",
      startTime,
      endTime,
      title: `EnglishFlow · Práctica guiada (${dailyGoalMin}m)`,
      deepLink: "/mission/1",
      source: "google_calendar_mock",
      status: connected ? "confirmed" : "free_slot_suggested",
      reminderMinBefore: 10,
    },
    {
      id: "cal-tomorrow",
      dayLabel: "Mañana",
      dateLabel: "Siguiente día",
      startTime,
      endTime,
      title: `EnglishFlow · Escucha + Voz (${dailyGoalMin}m)`,
      deepLink: "/mission/2",
      source: "google_calendar_mock",
      status: connected ? "confirmed" : "free_slot_suggested",
      reminderMinBefore: 10,
    },
    {
      id: "cal-flex",
      dayLabel: "Día ocupado",
      dateLabel: "Opción flexible",
      startTime: "18:00",
      endTime: "18:10",
      title: "EnglishFlow · Modo Express (10m)",
      deepLink: "/mission/1",
      source: "google_calendar_mock",
      status: "free_slot_suggested",
      reminderMinBefore: 10,
    },
    {
      id: "cal-boss",
      dayLabel: "Domingo",
      dateLabel: "Reto semanal",
      startTime: "11:00",
      endTime: "11:10",
      title: "EnglishFlow · Reto semanal de conversación",
      deepLink: "/mission/4",
      source: "google_calendar_mock",
      status: connected ? "confirmed" : "free_slot_suggested",
      reminderMinBefore: 15,
    },
  ];
}
