export interface VerbConcept {
  id: string;
  title: string;
  badge: string;
  spanishEquivalent: string;
  formula: string;
  howItWorks: string;
  spanishTrap: string;
  examples: { en: string; es: string }[];
}

export interface VerbQuizQuestion {
  id: string;
  conceptTitle: string;
  prompt: string;
  sentence: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export const VERB_CONCEPTS: VerbConcept[] = [
  {
    id: "have-to",
    title: "I have to / Don't have to",
    badge: "Obligación diaria",
    spanishEquivalent: "Tengo que... / No hace falta que...",
    formula: "Sujeto + have/has to + verbo normal",
    howItWorks:
      "Se usa todo el tiempo para cosas que necesitas hacer por trabajo, horario o rutina. En pasado es 'I had to' (tuve que).",
    spanishTrap:
      "¡Cuidado! 'You don't have to go' significa 'No tienes que ir (es opcional)', NO 'tienes prohibido ir' (eso es 'must not').",
    examples: [
      { en: "I have to leave early today.", es: "Tengo que salir temprano hoy." },
      { en: "You don't have to bring anything.", es: "No hace falta que traigas nada." },
    ],
  },
  {
    id: "had-known",
    title: "Had known / Had I known",
    badge: "Pasado hipotético",
    spanishEquivalent: "Si hubiera sabido... / De haber sabido...",
    formula: "If I had + participio, I would have + participio",
    howItWorks:
      "'Had + participio' habla de algo que pasó antes de otro momento. 'Had I known...' es una forma elegante de decir 'If I had known...'.",
    spanishTrap:
      "En español decimos 'Si hubiera sabido, iba', pero en inglés siempre cierra con 'would have + participio' (would have gone).",
    examples: [
      { en: "If I had known, I would have called you.", es: "Si hubiera sabido, te habría llamado." },
      { en: "Had I known about traffic, I'd have left earlier.", es: "De haber sabido del tráfico, habría salido antes." },
    ],
  },
  {
    id: "used-to",
    title: "Used to vs Get used to",
    badge: "Hábitos y cambio",
    spanishEquivalent: "Solía hacer... vs Acostumbrarse a...",
    formula: "used to + verbo base  |  get used to + verbo-ing",
    howItWorks:
      "'I used to live in Chile' describe algo que hacías antes y ya no. 'I'm getting used to the cold' es el proceso de acostumbrarte hoy.",
    spanishTrap:
      "Para cosas que haces HOY normalmente, NO uses 'I use to' — di 'I usually' ('Usually I wake up at 7').",
    examples: [
      { en: "I used to drink three coffees a day.", es: "Antes solía tomar tres cafés al día." },
      { en: "I'm still getting used to waking up early.", es: "Todavía me estoy acostumbrando a madrugar." },
    ],
  },
  {
    id: "make-do",
    title: "Make vs Do",
    badge: "Verbos gemelos",
    spanishEquivalent: "Ambos significan 'Hacer'",
    formula: "Make = crear/decidir  |  Do = tareas/acciones",
    howItWorks:
      "Usa MAKE cuando produces algo nuevo o tomas una decisión (make coffee, make a plan, make a mistake). Usa DO para rutinas, trabajo y favores (do homework, do the dishes, do me a favor).",
    spanishTrap:
      "Nunca digas 'make a favor' ni 'do a mistake'. Es 'do me a favor' y 'make a mistake'.",
    examples: [
      { en: "Let's make dinner and then do the dishes.", es: "Hagamos la cena y luego lavemos los platos." },
      { en: "Don't worry, everyone makes mistakes.", es: "No te preocupes, todos cometemos errores." },
    ],
  },
  {
    id: "for-since",
    title: "Have been + For / Since",
    badge: "Tiempo hasta hoy",
    spanishEquivalent: "Llevo X tiempo... / Desde...",
    formula: "have/has + participio + for (duración) / since (inicio)",
    howItWorks:
      "Cuando algo empezó en el pasado y sigue pasando hoy, el inglés conecta pasado y presente con 'have/has + participio'.",
    spanishTrap:
      "En español decimos 'Vivo aquí desde 2022' (presente), pero en inglés es obligatorio: 'I have lived here since 2022'.",
    examples: [
      { en: "We have known each other for five years.", es: "Nos conocemos desde hace cinco años." },
      { en: "She has worked here since March.", es: "Ella trabaja aquí desde marzo." },
    ],
  },
  {
    id: "would-rather",
    title: "Would rather / Had better",
    badge: "Preferencias",
    spanishEquivalent: "Preferiría... / Mejor que...",
    formula: "I'd rather + verbo base  |  You'd better + verbo base",
    howItWorks:
      "'I'd rather stay home' es súper natural para elegir entre dos opciones. 'You'd better hurry' es un consejo urgente ('más vale apurarse').",
    spanishTrap:
      "Nunca pongas 'to' después de 'would rather': di 'I'd rather go' (NO 'I'd rather to go').",
    examples: [
      { en: "I'd rather grab coffee than eat a big lunch.", es: "Preferiría tomar un café que almorzar pesado." },
      { en: "We'd better leave now to catch the bus.", es: "Mejor salgamos ya para alcanzar el bus." },
    ],
  },
];

export const VERB_QUIZ_QUESTIONS: VerbQuizQuestion[] = [
  {
    id: "vq-1",
    conceptTitle: "I have to / Don't have to",
    prompt: "Quieres decirle a un amigo que traer postre es opcional, no obligatorio:",
    sentence: "You ___ bring dessert — we already bought ice cream!",
    options: [
      { id: "a", label: "must not" },
      { id: "b", label: "don't have to" },
      { id: "c", label: "haven't to" },
    ],
    correctId: "b",
    explanation: "'Don't have to' significa 'no hace falta / es opcional'. 'Must not' significa 'está prohibido'.",
  },
  {
    id: "vq-2",
    conceptTitle: "Had known",
    prompt: "Completa la frase sobre algo que ya pasó:",
    sentence: "If I ___ you were sick, I would have brought you soup.",
    options: [
      { id: "a", label: "knew" },
      { id: "b", label: "have known" },
      { id: "c", label: "had known" },
    ],
    correctId: "c",
    explanation: "Cuando la segunda parte lleva 'would have + participio', la condición pasada siempre usa 'had + participio' ('had known').",
  },
  {
    id: "vq-3",
    conceptTitle: "Used to vs Usually",
    prompt: "Quieres contar un hábito que tienes HOY en el presente:",
    sentence: "On weekdays, I ___ wake up at 7:00 a.m.",
    options: [
      { id: "a", label: "usually" },
      { id: "b", label: "use to" },
      { id: "c", label: "used to" },
    ],
    correctId: "a",
    explanation: "'Used to' es solo para el pasado (cosas que ya no haces). Para hábitos actuales usa 'usually'.",
  },
  {
    id: "vq-4",
    conceptTitle: "Make vs Do",
    prompt: "Elige la combinación natural en inglés:",
    sentence: "Could you ___ me a quick favor? I need to ___ a phone call.",
    options: [
      { id: "a", label: "make / do" },
      { id: "b", label: "do / make" },
      { id: "c", label: "make / make" },
    ],
    correctId: "b",
    explanation: "Siempre es 'do someone a favor' (hacer un favor) y 'make a phone call' (hacer una llamada).",
  },
  {
    id: "vq-5",
    conceptTitle: "For vs Since",
    prompt: "Tu amiga empezó a aprender inglés en enero y sigue aprendiendo hoy:",
    sentence: "She ___ English ___ January.",
    options: [
      { id: "a", label: "studies / since" },
      { id: "b", label: "has studied / since" },
      { id: "c", label: "has studied / for" },
    ],
    correctId: "b",
    explanation: "Para acciones que continúan hasta hoy se usa 'has + participio' ('has studied'), y con una fecha exacta de inicio va 'since'.",
  },
  {
    id: "vq-6",
    conceptTitle: "Would rather",
    prompt: "Elige la forma gramaticalmente correcta sin 'to':",
    sentence: "It's raining outside, so I ___ at home tonight.",
    options: [
      { id: "a", label: "'d rather stay" },
      { id: "b", label: "'d rather to stay" },
      { id: "c", label: "rather staying" },
    ],
    correctId: "a",
    explanation: "Después de 'would rather' ('d rather) el verbo siempre va directo en su forma base sin 'to'.",
  },
  {
    id: "vq-7",
    conceptTitle: "Get used to",
    prompt: "Estás en el proceso de adaptarte a un horario nuevo:",
    sentence: "I'm finally getting used to ___ earlier.",
    options: [
      { id: "a", label: "wake up" },
      { id: "b", label: "waking up" },
      { id: "c", label: "woke up" },
    ],
    correctId: "b",
    explanation: "En 'get used to', el 'to' es preposición, así que el verbo siguiente siempre termina en '-ing' ('waking up').",
  },
  {
    id: "vq-8",
    conceptTitle: "Had I known",
    prompt: "¿Qué significa exactamente 'Had I known, I wouldn't have gone'?",
    sentence: "Had I known the concert was canceled, I would have stayed home.",
    options: [
      { id: "a", label: "Cuando sepa si se canceló, me quedaré en casa" },
      { id: "b", label: "De haber sabido que se canceló, me habría quedado en casa" },
      { id: "c", label: "Tenía que saber que se canceló para ir" },
    ],
    correctId: "b",
    explanation: "'Had I known...' es la forma invertida (más fluida y común en B2–C1) de 'If I had known...'.",
  },
];

export function getQuizPerformanceTier(scorePct: number) {
  if (scorePct >= 90) {
    return {
      emoji: "👑",
      badgeTitle: "Nivel Maestría",
      message: "¡Dominas la lógica real de estos verbos y expresiones!",
      tone: "emerald" as const,
    };
  }
  if (scorePct >= 70) {
    return {
      emoji: "🔥",
      badgeTitle: "Dominio Sólido",
      message: "¡Muy buen ojo! Entiendes cómo piensa el inglés sin traducir literal.",
      tone: "sky" as const,
    };
  }
  if (scorePct >= 50) {
    return {
      emoji: "⚡",
      badgeTitle: "Buen Impulso",
      message: "Vas por buen camino. Repasa las tarjetas de arriba y sube al 90%.",
      tone: "amber" as const,
    };
  }
  return {
    emoji: "🌱",
    badgeTitle: "Semilla Plantada",
    message: "Estas estructuras cuestan al inicio — ya diste el primer paso.",
    tone: "rose" as const,
  };
}
