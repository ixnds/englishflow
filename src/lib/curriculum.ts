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

export interface SpeakingGameTurn {
  tutorLine: string;
  hint: string;
  sampleReply: string;
  coachTip: string;
  choices: {
    id: string;
    text: string;
    isNatural: boolean;
    why: string;
  }[];
}

export function getTieredSpeakingTurns(level: CEFRLevel): SpeakingGameTurn[] {
  const tier = getTierForLevel(level);
  if (tier === "beginner") {
    return [
      {
        tutorLine: "Hi! Nice to meet you. How old are you and where are you from?",
        hint: "Elige la respuesta natural sin caer en 'I have ... years'.",
        sampleReply: "Nice to meet you too! I'm 26 years old and I'm from Chile.",
        coachTip: "La edad en inglés siempre usa 'I am' (I'm 26), nunca 'I have 26'.",
        choices: [
          {
            id: "a",
            text: "I have 26 years and I come of Chile.",
            isNatural: false,
            why: "Calco del español: usa 'I'm 26 years old' y 'from Chile'.",
          },
          {
            id: "b",
            text: "Nice to meet you too! I'm 26 and I'm from Chile.",
            isNatural: true,
            why: "¡Exacto! Corto, amable y 100% natural.",
          },
          {
            id: "c",
            text: "My age is 26 and my country is Chile.",
            isNatural: false,
            why: "Se entiende, pero suena muy robótico en una charla normal.",
          },
        ],
      },
      {
        tutorLine: "Awesome! What do you usually do on weekends?",
        hint: "Elige la forma fluida para hablar de tus gustos.",
        sampleReply: "On weekends, I like to relax, watch movies, and grab coffee.",
        coachTip: "Usa 'I like to...' o 'I usually...' para rutinas actuales.",
        choices: [
          {
            id: "a",
            text: "On weekends, I like to relax and grab coffee with friends.",
            isNatural: true,
            why: "¡Perfecto! 'Grab coffee' es la expresión cotidiana más usada.",
          },
          {
            id: "b",
            text: "The weekends I use to rest and see movies.",
            isNatural: false,
            why: "'Use to' es solo para el pasado; usa 'usually' o 'like to' + 'watch movies'.",
          },
          {
            id: "c",
            text: "In weekends I am doing relaxation.",
            isNatural: false,
            why: "Se dice 'on weekends' y simplemente 'I relax'.",
          },
        ],
      },
      {
        tutorLine: "That sounds great! Have a wonderful day.",
        hint: "Responde y despídete con calidez natural.",
        sampleReply: "Thanks! Have a great day too.",
        coachTip: "Toca la lengua suave entre los dientes para la 'th' de 'Thanks'.",
        choices: [
          {
            id: "a",
            text: "Equal for you, goodbye.",
            isNatural: false,
            why: "'Igual para ti' en inglés es 'You too!' o 'Same to you!'.",
          },
          {
            id: "b",
            text: "Thanks! You too — have a great day!",
            isNatural: true,
            why: "¡Súper natural! 'You too!' es la respuesta estándar.",
          },
          {
            id: "c",
            text: "Thank you for your good day wish.",
            isNatural: false,
            why: "Demasiado formal y literal.",
          },
        ],
      },
    ];
  }
  if (tier === "intermediate") {
    return [
      {
        tutorLine: "Hey! How has your week been going so far?",
        hint: "Elige cómo responder de forma relajada y auténtica.",
        sampleReply: "Pretty good! A bit busy, but I'm making time to practice English.",
        coachTip: "'Pretty good' suena mucho más natural que 'Very fine, thank you'.",
        choices: [
          {
            id: "a",
            text: "Pretty good! A bit busy, but I'm getting through it.",
            isNatural: true,
            why: "¡Genial! 'Pretty good' + 'getting through it' suena súper fluido.",
          },
          {
            id: "b",
            text: "Very fine, thank you, and you?",
            isNatural: false,
            why: "Es correcto de libro, pero casi nadie responde 'very fine' en la vida real.",
          },
          {
            id: "c",
            text: "My week has being very occupied.",
            isNatural: false,
            why: "Error gramatical ('has been') y 'occupied' es para baños o sillas; usa 'busy'.",
          },
        ],
      },
      {
        tutorLine: "What's been the trickiest part of learning English for you?",
        hint: "Comenta sobre tu oído o vocabulario sin traducir literal.",
        sampleReply: "Honestly, catching fast native speakers is still a bit tricky.",
        coachTip: "Empezar con 'Honestly,' te da un segundo natural para ordenar tu idea.",
        choices: [
          {
            id: "a",
            text: "For me is difficult when they talk fast.",
            isNatural: false,
            why: "Falta el sujeto 'It': 'For me, it's difficult when...'.",
          },
          {
            id: "b",
            text: "Honestly, catching fast native speakers is still tricky.",
            isNatural: true,
            why: "¡Exacto! 'Catching' (captar) y 'tricky' suenan muy naturales.",
          },
          {
            id: "c",
            text: "Actually I don't realize fast people.",
            isNatural: false,
            why: "Falso amigo: 'realize' es darse cuenta, no entender.",
          },
        ],
      },
      {
        tutorLine: "Totally normal — you're doing great! Keep it up.",
        hint: "Agradece el ánimo como un hablante fluido.",
        sampleReply: "Thanks a lot! I really appreciate it.",
        coachTip: "'I really appreciate it' es oro puro en el inglés cotidiano.",
        choices: [
          {
            id: "a",
            text: "Thanks a lot! I really appreciate it.",
            isNatural: true,
            why: "¡10/10! Cálido, directo y natural.",
          },
          {
            id: "b",
            text: "I give you thanks for your motivation.",
            isNatural: false,
            why: "Traducción literal del español; usa 'Thanks!' o 'I appreciate it'.",
          },
          {
            id: "c",
            text: "Yes, I am agree with you.",
            isNatural: false,
            why: "Nunca digas 'I am agree' — es 'I agree' sin 'am'.",
          },
        ],
      },
    ];
  }
  return [
    {
      tutorLine: "If you could work from anywhere for a month, where would you go?",
      hint: "Elige la respuesta con contracción y vocabulario C1.",
      sampleReply: "I'd probably pick a coastal town with great coffee so I could unwind.",
      coachTip: "Usar 'I'd' en lugar de 'I would' marca fluidez C1.",
      choices: [
        {
          id: "a",
          text: "I'd probably pick a coastal town with great coffee so I could unwind.",
          isNatural: true,
          why: "¡Brillante! 'I'd probably pick' y 'unwind' (desconectar) suenan nativos.",
        },
        {
          id: "b",
          text: "If I can, I will go to a beach city for rest.",
          isNatural: false,
          why: "Mezcla tiempos hipotéticos ('would') con reales ('can/will').",
        },
        {
          id: "c",
          text: "I would select a maritime location for relaxation.",
          isNatural: false,
          why: "Demasiado rebuscado para una charla informal.",
        },
      ],
    },
    {
      tutorLine: "What usually helps you stay disciplined with a big personal goal?",
      hint: "Elige la expresión idiomática precisa.",
      sampleReply: "In the long run, keeping the daily barrier low beats relying on willpower.",
      coachTip: "'In the long run' y 'beats' aportan fuerza y naturalidad.",
      choices: [
        {
          id: "a",
          text: "In the long run, keeping the daily barrier low beats relying on willpower.",
          isNatural: true,
          why: "¡Nivel C1! Idiomático, claro y persuasivo.",
        },
        {
          id: "b",
          text: "In the large time, doing small things is winning to motivation.",
          isNatural: false,
          why: "Calco de 'a largo plazo': en inglés es 'in the long run'.",
        },
        {
          id: "c",
          text: "It depends of my daily mood and energy.",
          isNatural: false,
          why: "Siempre es 'depends on', nunca 'depends of'.",
        },
      ],
    },
    {
      tutorLine: "Couldn't agree more. Thanks for sharing!",
      hint: "Cierra con una respuesta nativa y cercana.",
      sampleReply: "Anytime! Always fun chatting with you.",
      coachTip: "'Anytime!' es la forma más amigable de responder a un agradecimiento.",
      choices: [
        {
          id: "a",
          text: "It is nothing, until next time.",
          isNatural: false,
          why: "Calco de 'de nada'; usa 'Anytime!' o 'No problem at all!'.",
        },
        {
          id: "b",
          text: "Anytime! Always fun chatting with you.",
          isNatural: true,
          why: "¡Exacto! Fluido y cercano.",
        },
        {
          id: "c",
          text: "You are welcomed for my opinion.",
          isNatural: false,
          why: "Se dice 'You're welcome' (sin -ed).",
        },
      ],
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
