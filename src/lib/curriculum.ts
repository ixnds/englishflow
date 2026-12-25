import { CEFRLevel, SrsCard } from "@/types/englishflow";

export type CurriculumTier = "beginner" | "intermediate" | "advanced";

export function getTierForLevel(level: CEFRLevel): CurriculumTier {
  if (level === "A0" || level === "A1") return "beginner";
  if (level === "A2" || level === "B1") return "intermediate";
  return "advanced";
}

export function getTierLabel(level: CEFRLevel): string {
  const tier = getTierForLevel(level);
  if (tier === "beginner") return "Bases sólidas (A0–A1)";
  if (tier === "intermediate") return "Fluidez real (A2–B1)";
  return "Dominio natural (B2–C2)";
}

export const TIERED_SRS_CARDS: Record<CurriculumTier, SrsCard[]> = {
  beginner: [
    {
      id: "beg-1",
      phrase: "Could I get a coffee, please?",
      ipa: "/kʊd aɪ ɡɛt ə ˈkɒfi pliːz/",
      translation: "¿Me podrías dar un café, por favor?",
      example: "Hi! Could I get a small coffee to go, please?",
      nuance: "La forma más amable y segura de pedir cualquier cosa en inglés.",
      spanishTrap: "Evita traducir 'Dame un café' como 'Give me a coffee' (suena seco).",
      level: "A0",
      source: "Esencial",
    },
    {
      id: "beg-2",
      phrase: "I'm twenty-six years old",
      ipa: "/aɪm ˈtwɛnti sɪks jɪrz oʊld/",
      translation: "Tengo veintiséis años",
      example: "Nice to meet you! I'm twenty-six years old.",
      nuance: "Siempre se usa 'I am' (ser/estar) para edad, hambre, frío y sueño.",
      spanishTrap: "Nunca digas 'I have 26 years' — es el error #1 de hispanohablantes.",
      level: "A1",
      source: "Trampa común",
    },
    {
      id: "beg-3",
      phrase: "Could you speak a bit slower?",
      ipa: "/kʊd juː spiːk ə bɪt ˈsloʊər/",
      translation: "¿Podrías hablar un poco más despacio?",
      example: "Sorry, I'm learning English. Could you speak a bit slower?",
      nuance: "Tu frase salvavidas en cualquier conversación real.",
      level: "A1",
      source: "Esencial",
    },
    {
      id: "beg-4",
      phrase: "No worries at all",
      ipa: "/noʊ ˈwɜːriz æt ɔːl/",
      translation: "No te preocupes / sin problema",
      example: "Sorry I'm late! — No worries at all.",
      nuance: "Suena cálido, relajado y 100% natural.",
      level: "A1",
      source: "Esencial",
    },
  ],
  intermediate: [
    {
      id: "int-1",
      phrase: "Actually, I'm still getting used to it",
      ipa: "/ˈæktʃuəli aɪm stɪl ˈɡɛtɪŋ juːst tə ɪt/",
      translation: "En realidad, todavía me estoy acostumbrando",
      example: "Do you like the cold weather? — Actually, I'm still getting used to it.",
      nuance: "Combina 'actually' (en realidad) + 'get used to' (acostumbrarse).",
      spanishTrap: "'Actually' NO significa 'actualmente' (eso es 'currently').",
      level: "B1",
      source: "Trampa común",
    },
    {
      id: "int-2",
      phrase: "I didn't realize how late it was",
      ipa: "/aɪ ˈdɪdənt ˈrɪəlaɪz haʊ leɪt ɪt wʌz/",
      translation: "No me di cuenta de lo tarde que era",
      example: "Oh! I didn't realize how late it was, I should head home.",
      nuance: "Súper frecuente en conversaciones cotidianas.",
      spanishTrap: "'Realize' significa 'darse cuenta', NO 'realizar' (eso es 'carry out / do').",
      level: "B1",
      source: "Trampa común",
    },
    {
      id: "int-3",
      phrase: "We'll figure it out",
      ipa: "/wiːl ˈfɪɡjər ɪt aʊt/",
      translation: "Ya lo resolveremos / encontraremos la forma",
      example: "Don't stress about the schedule, we'll figure it out.",
      nuance: "Phrasal verb estrella del inglés diario y laboral.",
      level: "B1",
      source: "Esencial",
    },
    {
      id: "int-4",
      phrase: "I'm looking forward to it",
      ipa: "/aɪm ˈlʊkɪŋ ˈfɔːrwərd tə ɪt/",
      translation: "Tengo muchas ganas / lo espero con ilusión",
      example: "See you Saturday! I'm really looking forward to it.",
      nuance: "Siempre lleva verbo con -ing si sigue una acción ('looking forward to seeing you').",
      level: "A2",
      source: "Esencial",
    },
  ],
  advanced: [
    {
      id: "adv-1",
      phrase: "Let's play it by ear",
      ipa: "/lɛts pleɪ ɪt baɪ ɪr/",
      translation: "Vamos viendo sobre la marcha / improvisemos",
      example: "We don't know when the rain stops, so let's play it by ear.",
      nuance: "Expresión nativa clave para planes flexibles.",
      level: "B2",
      source: "Esencial",
    },
    {
      id: "adv-2",
      phrase: "It's a blessing in disguise",
      ipa: "/ɪts ə ˈblɛsɪŋ ɪn dɪsˈɡaɪz/",
      translation: "No hay mal que por bien no venga",
      example: "Missing that flight was a blessing in disguise — we found a better deal.",
      nuance: "Eleva tu expresión de B2 a C1 al contar historias.",
      level: "C1",
      source: "Esencial",
    },
    {
      id: "adv-3",
      phrase: "I felt so embarrassed",
      ipa: "/aɪ fɛlt soʊ ɪmˈbærəst/",
      translation: "Me dio muchísima vergüenza",
      example: "I called my boss by the wrong name and felt so embarrassed.",
      nuance: "Ojo con la pronunciación de '-ed' aquí: suena como /t/ al final.",
      spanishTrap: "'Embarrassed' es 'avergonzado', NO 'embarazada' ('pregnant').",
      level: "B2",
      source: "Trampa común",
    },
    {
      id: "adv-4",
      phrase: "In the long run, consistency beats intensity",
      ipa: "/ɪn ðə lɒŋ rʌn kənˈsɪstənsi biːts ɪnˈtɛnsəti/",
      translation: "A largo plazo, la constancia vence a la intensidad",
      example: "Fifteen minutes daily feels small, but in the long run it changes everything.",
      nuance: "'In the long run' aporta claridad y tono nativo en debates o trabajo.",
      level: "C1",
      source: "Esencial",
    },
  ],
};

export function getTieredListening(level: CEFRLevel, userName: string) {
  const tier = getTierForLevel(level);
  const displayName = userName || "Tú";

  if (tier === "beginner") {
    return {
      sceneTitle: "Nivel Inicial · Pedir un café sin nervios",
      lines: [
        {
          speaker: "Alex (Barista)",
          fullText: "Hi! Welcome in. What can I get for you today?",
          tokens: [
            { text: "Hi! Welcome in.", gloss: "¡Hola! Bienvenido/a." },
            { text: "What can I get", gloss: "¿Qué te puedo servir / dar..." },
            { text: "for you today?", gloss: "...para ti hoy?" },
          ],
        },
        {
          speaker: displayName,
          fullText: "Hi! Could I get a hot chocolate to go, please?",
          tokens: [
            { text: "Could I get", gloss: "¿Podría pedir... (educado y natural)" },
            { text: "a hot chocolate", gloss: "un chocolate caliente" },
            { text: "to go, please?", gloss: "para llevar, por favor?" },
          ],
        },
        {
          speaker: "Alex (Barista)",
          fullText: "Of course! That will be four dollars.",
          tokens: [
            { text: "Of course!", gloss: "¡Por supuesto!" },
            { text: "That will be", gloss: "Serían / el total es..." },
            { text: "four dollars.", gloss: "cuatro dólares." },
          ],
        },
      ],
      quickCheck: {
        question: "¿Cómo pidió la bebida de forma educada?",
        options: [
          { id: "a", label: "Give me a hot chocolate" },
          { id: "b", label: "Could I get a hot chocolate to go, please?" },
          { id: "c", label: "I have a hot chocolate" },
        ],
        correctId: "b",
        explanation: "'Could I get... please?' funciona en cafeterías, restaurantes y tiendas en todo el mundo.",
      },
    };
  }

  if (tier === "intermediate") {
    return {
      sceneTitle: "Nivel Intermedio · Organizando planes con amigos",
      lines: [
        {
          speaker: "Sam",
          fullText: "Hey! Are we still on for dinner tonight, or did work get crazy?",
          tokens: [
            { text: "Are we still on", gloss: "¿Sigue en pie el plan..." },
            { text: "for dinner tonight,", gloss: "...para cenar hoy," },
            { text: "or did work get crazy?", gloss: "¿o se puso pesado el trabajo?" },
          ],
        },
        {
          speaker: displayName,
          fullText: "Actually, I'm running a bit behind. Could we push it back thirty minutes?",
          tokens: [
            { text: "Actually,", gloss: "En realidad / de hecho (falso amigo)" },
            { text: "I'm running a bit behind.", gloss: "Voy un poco atrasado/a." },
            { text: "Could we push it back", gloss: "¿Podríamos correrlo / retrasarlo" },
            { text: "thirty minutes?", gloss: "treinta minutos?" },
          ],
        },
        {
          speaker: "Sam",
          fullText: "No worries at all! Take your time and text me when you head out.",
          tokens: [
            { text: "No worries at all!", gloss: "¡Sin problema!" },
            { text: "Take your time", gloss: "Tómate tu tiempo" },
            { text: "when you head out.", gloss: "cuando salgas de casa/trabajo." },
          ],
        },
      ],
      quickCheck: {
        question: "¿Qué significa 'Could we push it back thirty minutes?'",
        options: [
          { id: "a", label: "Cancelar la cena hasta la otra semana" },
          { id: "b", label: "Atrasar el encuentro 30 minutos" },
          { id: "c", label: "Adelantar la cena 30 minutos" },
        ],
        correctId: "b",
        explanation: "'Push back' significa mover una cita o plan hacia más tarde.",
      },
    };
  }

  return {
    sceneTitle: "Nivel Avanzado · Negociando un cambio de plan natural",
    lines: [
      {
        speaker: "Jordan",
        fullText: "Honestly, the forecast looks pretty rough. I'm on the fence about driving up early.",
        tokens: [
          { text: "Honestly,", gloss: "Sinceramente," },
          { text: "looks pretty rough.", gloss: "pinta bastante complicado/feo." },
          { text: "I'm on the fence", gloss: "Estoy indeciso/a (expresión nativa)" },
          { text: "about driving up early.", gloss: "sobre manejar temprano hacia allá." },
        ],
      },
      {
        speaker: displayName,
        fullText: "Fair enough. Why don't we play it by ear and decide after breakfast?",
        tokens: [
          { text: "Fair enough.", gloss: "Tiene sentido / totalmente válido." },
          { text: "Why don't we play it by ear", gloss: "¿Por qué no vamos viendo sobre la marcha" },
          { text: "and decide after breakfast?", gloss: "y decidimos después del desayuno?" },
        ],
      },
      {
        speaker: "Jordan",
        fullText: "Sounds like a plan — better safe than sorry.",
        tokens: [
          { text: "Sounds like a plan", gloss: "Me parece un gran plan" },
          { text: "better safe than sorry.", gloss: "más vale prevenir que lamentar." },
        ],
      },
    ],
    quickCheck: {
      question: "¿Qué expresa Jordan al decir 'I'm on the fence'?",
      options: [
        { id: "a", label: "Que está totalmente seguro de ir" },
        { id: "b", label: "Que está indeciso entre dos opciones" },
        { id: "c", label: "Que ya llegó al lugar" },
      ],
      correctId: "b",
      explanation: "'Be on the fence' describe exactamente estar dudando sin decidirse todavía.",
    },
  };
}

export function getTieredPatternExercise(level: CEFRLevel) {
  const tier = getTierForLevel(level);
  if (tier === "beginner") {
    return {
      mode: "blocks" as const,
      spanishTrapNote:
        "Trampa del español: nunca omitas el sujeto 'It' al hablar del clima, la hora o una situación.",
      prompt: "Ordena las palabras para decir 'Hoy está lloviendo mucho':",
      blocks: ["It", "is", "raining", "a lot", "today."],
      shuffledBlocks: ["today.", "raining", "It", "a lot", "is"],
    };
  }
  if (tier === "intermediate") {
    return {
      mode: "blocks" as const,
      spanishTrapNote:
        "Trampa del español: para preguntas en pasado siempre usamos el auxiliar 'Did' + verbo normal (sin pasado).",
      prompt: "Ordena la frase: '¿A qué hora llegaste ayer?'",
      blocks: ["What", "time", "did", "you", "arrive", "yesterday?"],
      shuffledBlocks: ["arrive", "did", "What", "yesterday?", "you", "time"],
    };
  }
  return {
    mode: "nuance" as const,
    spanishTrapNote:
      "En nivel B2–C2 la clave no es solo evitar errores, sino sonar natural según con quién hablas.",
    source: "I can't attend today because I have too much work.",
    quiz: {
      question: "¿Cuál suena más natural para avisarle a un amigo o pareja?",
      options: [
        {
          id: "casual",
          label: "Hey, I'm totally swamped today — mind if we take a rain check?",
          tone: "Nativo Casual",
          feedback: "¡Perfecto! 'Swamped' y 'take a rain check' suenan 100% auténticos.",
          isBest: true,
        },
        {
          id: "formal",
          label: "Due to excessive obligations, I must decline attendance.",
          tone: "Demasiado rígido",
          feedback: "Gramaticalmente válido, pero suena robótico para alguien cercano.",
          isBest: false,
        },
      ],
    },
    variants: {
      casual: "Hey, I'm totally swamped today — mind if we push it to tomorrow?",
      professional:
        "I have a few urgent deadlines today. Could we reschedule our conversation to tomorrow?",
    },
  };
}

export function getTieredSpeakingTurns(level: CEFRLevel) {
  const tier = getTierForLevel(level);
  if (tier === "beginner") {
    return [
      {
        tutorLine: "Hi! Nice to meet you. Where are you from?",
        hint: "Di de dónde eres en voz alta (ej. 'I'm from Chile / Mexico / Colombia').",
        sampleReply: "Hi! Nice to meet you too. I'm from Chile.",
        coachTip: "Pronuncia 'I'm' como una sola sílaba fluida (/aɪm/) y la 'h' de 'Hi' suave como una 'j' ligera.",
      },
      {
        tutorLine: "Awesome! What do you like to do on weekends?",
        hint: "Usa 'I like to...' + una actividad sencilla.",
        sampleReply: "On weekends, I like to relax, watch movies, and spend time with family.",
        coachTip: "Ojo con la 's' al inicio de 'spend': evita poner una 'e' antes (no digas 'espend', solo 'ssspend').",
      },
      {
        tutorLine: "That sounds great! Have a wonderful day.",
        hint: "Agradece y despídete con calma.",
        sampleReply: "Thank you! Have a great day too.",
        coachTip: "Para la 'th' de 'Thank you', toca suavemente la punta de la lengua entre los dientes.",
      },
    ];
  }
  if (tier === "intermediate") {
    return [
      {
        tutorLine: "Hey! How has your week been going so far?",
        hint: "Cuenta brevemente cómo ha sido tu semana usando 'Pretty good' o 'A bit busy'.",
        sampleReply: "Pretty good! A bit busy, but I'm making time to practice my English every day.",
        coachTip: "Enlaza 'a bit busy' sin pausas secas para sonar más fluido.",
      },
      {
        tutorLine: "That's awesome! What's been the trickiest part of learning English for you?",
        hint: "Comenta si te cuesta más escuchar rápido, hablar o recordar vocabulario.",
        sampleReply: "Honestly, understanding native speakers when they talk fast is still a bit tricky.",
        coachTip: "Usar 'Honestly,' al principio te da 1 segundo natural para pensar tu frase.",
      },
      {
        tutorLine: "Totally normal — you're doing great! Keep it up.",
        hint: "Responde con naturalidad agradeciendo el ánimo.",
        sampleReply: "Thanks a lot! I really appreciate it.",
        coachTip: "¡Muy bien! 'I really appreciate it' es oro puro en el inglés cotidiano.",
      },
    ];
  }
  return [
    {
      tutorLine: "If you could work from anywhere in the world for a month, where would you go?",
      hint: "Usa 'I would probably...' y da una razón concreta.",
      sampleReply: "I'd probably pick a coastal town with great coffee and reliable Wi-Fi so I could unwind after work.",
      coachTip: "Usar la contracción 'I'd' en lugar de 'I would' marca la diferencia entre B1 y C1.",
    },
    {
      tutorLine: "Love that! What usually helps you stay disciplined with a big personal goal?",
      hint: "Habla de hábitos pequeños o constancia.",
      sampleReply: "In the long run, keeping the daily barrier low works way better than relying on motivation alone.",
      coachTip: "'Relying on' y 'in the long run' dan precisión nativa inmediata.",
    },
    {
      tutorLine: "Couldn't agree more. Thanks for sharing!",
      hint: "Cierra la conversación con calidez natural.",
      sampleReply: "Anytime! Always fun chatting with you.",
      coachTip: "'Anytime!' es una respuesta súper natural cuando alguien te agradece.",
    },
  ];
}

export function getTieredWritingPrompt(level: CEFRLevel) {
  const tier = getTierForLevel(level);
  if (tier === "beginner") {
    return {
      prompt: "Escribe 1 o 2 frases presentándote o avisando que llegarás 10 minutos tarde.",
      quickPrompts: [
        "Hi, I am sorry because the bus is late and I going to arrive 10 minutes after.",
        "Hello! My name is Alex, I have 27 years and I like music.",
        "Thanks for help me today, see you tomorrow!",
      ],
      defaultDraft:
        "Hi, I am sorry because the bus is late and I going to arrive 10 minutes after.",
    };
  }
  if (tier === "intermediate") {
    return {
      prompt: "Escribe un mensaje para mover una cena o reunión para mañana de forma amable.",
      quickPrompts: [
        "Hi! Actually I have a lot of work today, can we change our dinner for tomorrow?",
        "Sorry, I didn't realized it was so late. Let's talk tomorrow!",
        "I am looking forward to see you this weekend!",
      ],
      defaultDraft:
        "Hi! Actually I have a lot of work today, can we change our dinner for tomorrow?",
    };
  }
  return {
    prompt: "Redacta un mensaje breve dando feedback positivo a alguien y proponiendo el siguiente paso.",
    quickPrompts: [
      "Thanks for stepping in yesterday, you really saved us time. Let's touch base Friday to wrap up.",
      "Had I known the deadline moved, I would have sent the draft earlier — sharing it now!",
      "I'm on the fence about the second option; could we weigh the pros and cons briefly?",
    ],
    defaultDraft:
      "Thanks for stepping in yesterday, you really saved us time. Let's touch base Friday to wrap up.",
  };
}
