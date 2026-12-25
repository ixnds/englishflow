import {
  CEFRLevel,
  DiagnosticReport,
  PlacementQuestion,
  SkillKey,
  SkillRadarScores,
} from "@/types/englishflow";

export const SKILL_LABELS_ES: Record<SkillKey, { name: string; focusTip: string }> = {
  listening: {
    name: "Escucha y oído real",
    focusTip: "Entrenaremos ritmo nativo, enlaces de palabras y audios a velocidad progresiva.",
  },
  speaking: {
    name: "Fluidez y pronunciación",
    focusTip: "Practicaremos sonidos clave difíciles para hispanohablantes (th, h, vocales) y respuestas sin traducir.",
  },
  reading: {
    name: "Comprensión y patrones",
    focusTip: "Corregiremos errores típicos del español al inglés (sujeto implícito, auxiliares, preposiciones).",
  },
  writing: {
    name: "Escritura y tono natural",
    focusTip: "Transformaremos traducciones literales en mensajes naturales, educados y claros.",
  },
  vocabulary: {
    name: "Vocabulario y expresiones",
    focusTip: "Dominaremos falsos amigos (actually, realize, embarrassed), phrasal verbs y frases útiles.",
  },
};

/**
 * 10-question calibrated diagnostic designed specifically for Spanish speakers (A0 -> C1).
 * Covers all 5 core skills (2 questions per skill, ascending CEFR difficulty),
 * including real spoken-audio Listening probes and Spanish->English L1 interference traps.
 */
export const DIAGNOSTIC_QUESTIONS: PlacementQuestion[] = [
  // 1. READING / GRAMMAR (A1) — Spanish L1 transfer: "tengo 25 años" vs "I am 25"
  {
    id: "d1-rdg-a1",
    skill: "reading",
    targetLevel: "A1",
    weight: 1,
    categoryLabel: "Estructura base · A1",
    prompt: "¿Cómo se dice correctamente 'Tengo 28 años y tengo hambre'?",
    options: [
      { label: "I have 28 years and I have hungry.", value: "a" },
      { label: "I am 28 years old and I am hungry.", value: "b" },
      { label: "I have 28 years old and I am hungry.", value: "c" },
      { label: "No estoy seguro / prefiero empezar desde cero", value: "unsure" },
    ],
    correctValue: "b",
    spanishTrapHint: "En inglés la edad, el hambre y el frío usan 'to be' (I am), no 'have'.",
  },
  // 2. VOCABULARY (A2) — False friend "actually"
  {
    id: "d2-voc-a2",
    skill: "vocabulary",
    targetLevel: "A2",
    weight: 1.5,
    categoryLabel: "Falsos amigos · A2",
    prompt: "Alguien dice: 'Actually, I live in Madrid now.' ¿Qué significa 'Actually'?",
    options: [
      { label: "Actualmente", value: "a" },
      { label: "En realidad / de hecho", value: "b" },
      { label: "Activamente", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "b",
    spanishTrapHint: "'Actually' significa 'en realidad'. 'Actualmente' en inglés es 'currently'.",
  },
  // 3. LISTENING AUDIO (A2) — Real audio comprehension
  {
    id: "d3-lis-a2",
    skill: "listening",
    targetLevel: "A2",
    weight: 1.5,
    categoryLabel: "Escucha real · A2",
    prompt: "Escucha el audio y responde: ¿Qué va a hacer la persona esta noche?",
    audioText:
      "I was going to cook pasta tonight, but I'm too tired, so let's just order pizza instead.",
    audioRate: 0.9,
    options: [
      { label: "Va a cocinar pasta en casa", value: "a" },
      { label: "Está cansada y prefiere pedir pizza", value: "b" },
      { label: "Va a cenar a un restaurante italiano", value: "c" },
      { label: "No logré entender el audio", value: "unsure" },
    ],
    correctValue: "b",
    spanishTrapHint: "Detectar palabras clave como 'too tired' e 'instead' evita traducir todo.",
  },
  // 4. SPEAKING / PRAGMATICS (A2) — Natural politeness vs Spanish imperative
  {
    id: "d4-spk-a2",
    skill: "speaking",
    targetLevel: "A2",
    weight: 1.5,
    categoryLabel: "Habla natural · A2",
    prompt: "Estás en una cafetería y quieres pedir un café con leche. ¿Qué suena más natural y amable?",
    options: [
      { label: "Give me a latte, please.", value: "a" },
      { label: "I want that you give me a latte.", value: "b" },
      { label: "Could I get a latte, please?", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "c",
    spanishTrapHint: "'Dame un café' es normal en español, pero 'Give me' suena brusco en inglés; usa 'Could I get...'.",
  },
  // 5. WRITING / SYNTAX (B1) — Missing subject & auxiliary in Spanish transfer
  {
    id: "d5-wrt-b1",
    skill: "writing",
    targetLevel: "B1",
    weight: 2,
    categoryLabel: "Escritura clara · B1",
    prompt: "Elige el mensaje escrito sin errores gramaticales:",
    options: [
      { label: "Is raining a lot today, so I didn't went to the park.", value: "a" },
      { label: "It's raining a lot today, so I didn't go to the park.", value: "b" },
      { label: "It raining a lot today, so I no went to the park.", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "b",
    spanishTrapHint: "En inglés siempre va el sujeto ('It's raining') y después de 'didn't' el verbo vuelve a su forma base ('go').",
  },
  // 6. READING / PREPOSITIONS & DURATION (B1) — "for" vs "since" + Present Perfect
  {
    id: "d6-rdg-b1",
    skill: "reading",
    targetLevel: "B1",
    weight: 2,
    categoryLabel: "Patrones intermedios · B1",
    prompt: "Completa la frase: 'We ___ each other since 2021.'",
    options: [
      { label: "know", value: "a" },
      { label: "are knowing", value: "b" },
      { label: "have known", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "c",
    spanishTrapHint: "En español decimos 'nos conocemos desde 2021' (presente), pero en inglés siempre se usa Present Perfect ('have known').",
  },
  // 7. VOCABULARY / PHRASAL VERBS (B2)
  {
    id: "d7-voc-b2",
    skill: "vocabulary",
    targetLevel: "B2",
    weight: 2.5,
    categoryLabel: "Phrasal verbs · B2",
    prompt: "Completa con la expresión más natural: 'Don't worry, we'll ___ a solution together.'",
    options: [
      { label: "figure out", value: "a" },
      { label: "make up", value: "b" },
      { label: "turn down", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "a",
    spanishTrapHint: "'Figure out' (resolver/descifrar) es uno de los phrasal verbs más usados del inglés real.",
  },
  // 8. LISTENING AUDIO (B2) — Fast natural speech & idiom
  {
    id: "d8-lis-b2",
    skill: "listening",
    targetLevel: "B2",
    weight: 2.5,
    categoryLabel: "Escucha nativa · B2",
    prompt: "Escucha el audio a velocidad natural: ¿Qué propone la persona?",
    audioText:
      "The weather forecast looks super unpredictable this weekend, so why don't we just play it by ear?",
    audioRate: 1.05,
    options: [
      { label: "Escuchar música juntos en casa", value: "a" },
      { label: "Improvisar y decidir según cómo esté el clima", value: "b" },
      { label: "Cancelar el viaje definitivamente", value: "c" },
      { label: "No logré entender el audio", value: "unsure" },
    ],
    correctValue: "b",
    spanishTrapHint: "'Play it by ear' significa decidir sobre la marcha sin un plan rígido.",
  },
  // 9. SPEAKING / NUANCE (B2-C1)
  {
    id: "d9-spk-c1",
    skill: "speaking",
    targetLevel: "C1",
    weight: 3,
    categoryLabel: "Expresión fluida · C1",
    prompt: "Un compañero resuelve un problema urgente a último minuto. ¿Qué respuesta suena 100% nativa?",
    options: [
      { label: "You made a very good realization of the problem.", value: "a" },
      { label: "You're a total lifesaver — thanks for stepping in!", value: "b" },
      { label: "Thanks for your big convenience with our issues.", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "b",
    spanishTrapHint: "Pensar en bloques idiomáticos ('lifesaver', 'step in') te lleva de B2 a C1.",
  },
  // 10. WRITING / CONDITIONALS & PRECISION (C1)
  {
    id: "d10-wrt-c1",
    skill: "writing",
    targetLevel: "C1",
    weight: 3,
    categoryLabel: "Precisión avanzada · C1",
    prompt: "Completa la estructura avanzada: 'Had I known you were in town, I ___ to meet up.'",
    options: [
      { label: "would have rearranged my schedule", value: "a" },
      { label: "will rearrange my schedule", value: "b" },
      { label: "rearranged my schedule", value: "c" },
      { label: "No estoy seguro", value: "unsure" },
    ],
    correctValue: "a",
    spanishTrapHint: "Las condicionales invertidas ('Had I known...') siempre cierran con 'would have + participio'.",
  },
];

export function evaluateDiagnostic(answers: Record<string, string>): DiagnosticReport {
  const skills: SkillKey[] = ["listening", "speaking", "reading", "writing", "vocabulary"];
  const skillEarned: Record<SkillKey, number> = {
    listening: 0,
    speaking: 0,
    reading: 0,
    writing: 0,
    vocabulary: 0,
  };
  const skillPossible: Record<SkillKey, number> = {
    listening: 0,
    speaking: 0,
    reading: 0,
    writing: 0,
    vocabulary: 0,
  };

  let totalEarned = 0;
  let totalPossible = 0;
  let correctCount = 0;
  const insights: string[] = [];

  for (const q of DIAGNOSTIC_QUESTIONS) {
    totalPossible += q.weight;
    skillPossible[q.skill] += q.weight;
    const isCorrect = answers[q.id] === q.correctValue;
    if (isCorrect) {
      totalEarned += q.weight;
      skillEarned[q.skill] += q.weight;
      correctCount += 1;
    } else if (insights.length < 3) {
      insights.push(q.spanishTrapHint);
    }
  }

  const weightedPct = totalPossible > 0 ? totalEarned / totalPossible : 0;
  let overallLevel: CEFRLevel = "A0";
  if (weightedPct >= 0.92) overallLevel = "C1";
  else if (weightedPct >= 0.76) overallLevel = "B2";
  else if (weightedPct >= 0.56) overallLevel = "B1";
  else if (weightedPct >= 0.34) overallLevel = "A2";
  else if (weightedPct >= 0.12) overallLevel = "A1";
  else overallLevel = "A0";

  // Calibrate realistic 0-100 per-skill scores combining baseline + per-skill accuracy
  const baseByLevel: Record<CEFRLevel, number> = {
    A0: 12,
    A1: 24,
    A2: 38,
    B1: 52,
    B2: 68,
    C1: 82,
    C2: 94,
  };
  const base = baseByLevel[overallLevel];

  const skillScores = skills.reduce((acc, sk) => {
    const ratio = skillPossible[sk] > 0 ? skillEarned[sk] / skillPossible[sk] : 0;
    const computed = Math.round(Math.max(10, Math.min(95, base * 0.55 + ratio * 48)));
    acc[sk] = computed;
    return acc;
  }, {} as SkillRadarScores);

  const sortedAsc = [...skills].sort((a, b) => skillScores[a] - skillScores[b]);
  const weakestSkills = sortedAsc.slice(0, 2);
  const strongestSkills = sortedAsc.slice(-2).reverse();

  if (insights.length === 0) {
    insights.push(
      "¡Dominas las bases y las trampas más comunes del español! Tu foco será velocidad nativa, matices culturales y fluidez espontánea."
    );
  }

  return {
    takenAt: new Date().toISOString(),
    overallLevel,
    accuracyPct: Math.round((correctCount / DIAGNOSTIC_QUESTIONS.length) * 100),
    skillScores,
    weakestSkills,
    strongestSkills,
    spanishSpeakerInsights: insights,
    recommendedDailyMin: overallLevel === "A0" || overallLevel === "A1" ? 15 : 30,
  };
}
