import { CEFRLevel, SkillKey } from "@/types/englishflow";

export type DeckCategory = "all" | "verbs" | "rules" | "daily" | "quiz";

export type SwipeCardType = "concept" | "quiz" | "listening";

export interface SwipeCardItem {
  id: string;
  category: Exclude<DeckCategory, "all">;
  type: SwipeCardType;
  skill: SkillKey;
  level: CEFRLevel;
  badge: string;
  title: string;
  subtitleEs: string;
  formula?: string;
  audioText: string;
  exampleEn?: string;
  exampleEs?: string;
  spanishTrap?: string;
  xp: number;
  // For quiz & listening cards
  questionPrompt?: string;
  options?: { id: string; label: string }[];
  correctId?: string;
  explanation?: string;
}

export const DECK_FILTERS: { id: DeckCategory; label: string; emoji: string }[] = [
  { id: "all", label: "Mix Diario", emoji: "✨" },
  { id: "verbs", label: "Verbos y Tiempos", emoji: "🔥" },
  { id: "rules", label: "Reglas y Trampas", emoji: "⚡" },
  { id: "daily", label: "Inglés Diario", emoji: "💬" },
  { id: "quiz", label: "Retos Quiz", emoji: "🎮" },
];

export const SWIPE_DECK_CARDS: SwipeCardItem[] = [
  // 1. VERBS: I have to / Don't have to
  {
    id: "sw-1",
    category: "verbs",
    type: "concept",
    skill: "reading",
    level: "A1",
    badge: "Verbo Clave · Obligación",
    title: "I have to / Don't have to",
    subtitleEs: "Tengo que... / No hace falta que...",
    formula: "Sujeto + have / has to + verbo base",
    audioText: "I have to leave early today, but you don't have to come with me.",
    exampleEn: "I have to leave early today, but you don't have to come.",
    exampleEs: "Tengo que salir temprano hoy, pero no hace falta que vengas.",
    spanishTrap:
      "'Don't have to' significa que es OPCIONAL ('no hace falta'), ¡NO prohibido! ('Prohibido' es 'must not').",
    xp: 15,
  },
  // 2. QUIZ: Don't have to
  {
    id: "sw-2",
    category: "quiz",
    type: "quiz",
    skill: "reading",
    level: "A2",
    badge: "Reto Rápido · Verbos",
    title: "You ___ bring snacks — we already bought plenty!",
    subtitleEs: "Elige la opción para decir 'no hace falta que traigas':",
    audioText: "You don't have to bring snacks, we already bought plenty!",
    questionPrompt: "¿Cuál suena natural y correcto?",
    options: [
      { id: "a", label: "must not" },
      { id: "b", label: "don't have to" },
      { id: "c", label: "haven't to" },
    ],
    correctId: "b",
    explanation: "'Don't have to' indica que algo no es necesario. ¡Muy usado con amigos y pareja!",
    xp: 25,
  },
  // 3. VERBS: Had known / Had I known
  {
    id: "sw-3",
    category: "verbs",
    type: "concept",
    skill: "reading",
    level: "B2",
    badge: "Tiempo Verbal · Past Perfect",
    title: "If I had known / Had I known",
    subtitleEs: "Si hubiera sabido... / De haber sabido...",
    formula: "Had + participio  →  would have + participio",
    audioText: "Had I known you were in town, I would have called you right away.",
    exampleEn: "Had I known you were in town, I would have called you.",
    exampleEs: "De haber sabido que estabas en la ciudad, te habría llamado.",
    spanishTrap:
      "En español decimos 'si hubiera sabido, te llamaba'. En inglés la segunda parte siempre lleva 'would have + participio'.",
    xp: 20,
  },
  // 4. LISTENING REAL: Daily coffee / plans
  {
    id: "sw-4",
    category: "daily",
    type: "listening",
    skill: "listening",
    level: "A2",
    badge: "Oído Real · Voz Natural",
    title: "Escucha la frase real",
    subtitleEs: "Toca el botón de audio y descubre qué quiere decir:",
    audioText: "Just a quick heads-up, I'm running about ten minutes behind!",
    questionPrompt: "¿Qué te está avisando la persona?",
    options: [
      { id: "a", label: "Que salió a correr 10 minutos" },
      { id: "b", label: "Que va unos 10 minutos atrasada" },
      { id: "c", label: "Que canceló el encuentro" },
    ],
    correctId: "b",
    explanation: "'Quick heads-up' = aviso rápido. 'Running behind' = ir atrasado/a. Frase de oro para el día a día.",
    xp: 25,
  },
  // 5. RULES: I am 26 vs I have 26
  {
    id: "sw-5",
    category: "rules",
    type: "concept",
    skill: "speaking",
    level: "A0",
    badge: "Regla #1 Hispanohablantes",
    title: "I'm 26 / I'm hungry / I'm cold",
    subtitleEs: "Edad, hambre, frío y sueño usan TO BE",
    formula: "Sujeto + am / is / are + adjetivo o edad",
    audioText: "I'm twenty-six years old and I'm really hungry right now.",
    exampleEn: "I'm 26 years old and I'm starving!",
    exampleEs: "Tengo 26 años y me muero de hambre.",
    spanishTrap:
      "Nunca digas 'I have 26 years' ni 'I have hungry'. En inglés uno 'es' su edad y 'está' hambriento.",
    xp: 15,
  },
  // 6. VERBS: Used to vs Usually vs Get used to
  {
    id: "sw-6",
    category: "verbs",
    type: "concept",
    skill: "vocabulary",
    level: "B1",
    badge: "Tiempos · Hábitos",
    title: "Used to  vs  Usually  vs  Get used to",
    subtitleEs: "Antes solía  |  Hoy normalmente  |  Acostumbrarse",
    formula: "used to + verbo  |  usually + verbo  |  get used to + -ing",
    audioText: "I used to hate waking up early, but now I'm getting used to it.",
    exampleEn: "I used to hate mornings, now I'm getting used to waking up early.",
    exampleEs: "Antes odiaba las mañanas, ahora me estoy acostumbrando a madrugar.",
    spanishTrap:
      "Para cosas que haces HOY, jamás digas 'I use to'. Usa 'I usually' ('I usually drink coffee').",
    xp: 20,
  },
  // 7. QUIZ: Had known
  {
    id: "sw-7",
    category: "quiz",
    type: "quiz",
    skill: "writing",
    level: "B2",
    badge: "Reto · Past Perfect",
    title: "If I ___ about the rain, I would have brought a jacket.",
    subtitleEs: "Completa el pasado hipotético:",
    audioText: "If I had known about the rain, I would have brought a jacket.",
    questionPrompt: "¿Qué forma verbal encaja?",
    options: [
      { id: "a", label: "knew" },
      { id: "b", label: "had known" },
      { id: "c", label: "have known" },
    ],
    correctId: "b",
    explanation: "Condición en el pasado que no ocurrió = 'If I had + participio' ('had known').",
    xp: 25,
  },
  // 8. VERBS: Should have / Could have / Would have
  {
    id: "sw-8",
    category: "verbs",
    type: "concept",
    skill: "speaking",
    level: "B1",
    badge: "Los 3 Modales del Pasado",
    title: "Should have · Could have · Would have",
    subtitleEs: "Debí haber · Pude haber · Habría",
    formula: "should / could / would + have + participio",
    audioText: "I should have left earlier! I could have caught the first train.",
    exampleEn: "I should have left earlier — I could have caught the train.",
    exampleEs: "Debí haber salido antes — pude haber alcanzado el tren.",
    spanishTrap:
      "Al hablar rápido los nativos los contraen como 'should've', 'could've', 'would've' (suena 'shuda / cuda / wuda').",
    xp: 20,
  },
  // 9. RULES: Didn't + base verb
  {
    id: "sw-9",
    category: "rules",
    type: "quiz",
    skill: "writing",
    level: "A2",
    badge: "Trampa Clásica · Pasado",
    title: "Yesterday it was raining, so I ___ to the gym.",
    subtitleEs: "Elige el pasado negativo correcto:",
    audioText: "Yesterday it was raining, so I didn't go to the gym.",
    questionPrompt: "¿Cómo va el verbo después de 'didn't'?",
    options: [
      { id: "a", label: "didn't went" },
      { id: "b", label: "didn't go" },
      { id: "c", label: "no went" },
    ],
    correctId: "b",
    explanation: "'Didn't' ya carga el pasado, así que el verbo siempre regresa a su forma base ('go', 'see', 'eat').",
    xp: 25,
  },
  // 10. VERBS: Make vs Do
  {
    id: "sw-10",
    category: "verbs",
    type: "concept",
    skill: "vocabulary",
    level: "A2",
    badge: "Verbos Gemelos",
    title: "Make  vs  Do",
    subtitleEs: "Crear / Decidir  vs  Tareas / Acciones",
    formula: "MAKE: coffee, dinner, a mistake, a plan  |  DO: a favor, homework, exercise",
    audioText: "Could you do me a favor while I make dinner?",
    exampleEn: "Could you do me a favor while I make dinner?",
    exampleEs: "¿Me podrías hacer un favor mientras preparo la cena?",
    spanishTrap:
      "Nunca digas 'make a favor' ni 'do a mistake'. Es 'do a favor' y 'make a mistake'.",
    xp: 15,
  },
  // 11. VERBS: Present Perfect (For / Since)
  {
    id: "sw-11",
    category: "verbs",
    type: "concept",
    skill: "reading",
    level: "B1",
    badge: "Tiempo Verbal · Hasta Hoy",
    title: "Have lived + For / Since",
    subtitleEs: "Acciones que empezaron antes y siguen HOY",
    formula: "have / has + participio + FOR (duración) / SINCE (inicio)",
    audioText: "We have known each other since 2021, so for five years now.",
    exampleEn: "We've known each other since 2021 (for 5 years).",
    exampleEs: "Nos conocemos desde 2021 (desde hace 5 años).",
    spanishTrap:
      "En español usamos presente ('Nos conocemos desde 2021'), pero en inglés es obligatorio usar 'have known'.",
    xp: 20,
  },
  // 12. LISTENING REAL: Play it by ear
  {
    id: "sw-12",
    category: "daily",
    type: "listening",
    skill: "listening",
    level: "B2",
    badge: "Oído Real · Expresión Nativa",
    title: "Escucha cómo hablan sobre planes",
    subtitleEs: "Activa el audio y adivina el significado real:",
    audioText: "The weather looks unpredictable this weekend, so let's just play it by ear.",
    questionPrompt: "¿Qué significa 'play it by ear'?",
    options: [
      { id: "a", label: "Tocar música de oído" },
      { id: "b", label: "Ir viendo sobre la marcha sin plan fijo" },
      { id: "c", label: "Quedarse encerrados todo el fin de semana" },
    ],
    correctId: "b",
    explanation: "'Play it by ear' es una expresión cotidiana clave para improvisar según cómo vaya el día.",
    xp: 25,
  },
  // 13. RULES: False friends (Actually / Realize)
  {
    id: "sw-13",
    category: "rules",
    type: "quiz",
    skill: "vocabulary",
    level: "A2",
    badge: "Falsos Amigos",
    title: "Actually, I didn't realize how late it was!",
    subtitleEs: "¿Qué significa realmente esta frase?",
    audioText: "Actually, I didn't realize how late it was!",
    questionPrompt: "Elige la traducción verdadera:",
    options: [
      { id: "a", label: "Actualmente no realicé lo tarde que era" },
      { id: "b", label: "En realidad, no me di cuenta de lo tarde que era" },
      { id: "c", label: "Activamente llegué tarde" },
    ],
    correctId: "b",
    explanation: "'Actually' = en realidad (actualmente = currently). 'Realize' = darse cuenta (realizar = do / carry out).",
    xp: 25,
  },
  // 14. VERBS: Will vs Going to
  {
    id: "sw-14",
    category: "verbs",
    type: "concept",
    skill: "reading",
    level: "A2",
    badge: "Tiempos · Futuro Real",
    title: "I'll (Will)  vs  I'm going to",
    subtitleEs: "Decisión del momento  vs  Plan ya pensado",
    formula: "WILL: ahora mismo / promesa  |  GOING TO: plan previo / evidencia",
    audioText: "Oh, no milk left? I'll grab some on my way home. Tonight I'm going to cook pasta.",
    exampleEn: "No milk? I'll buy some now. Tonight I'm going to cook pasta.",
    exampleEs: "¿No hay leche? Compro ahora (decisión ya). Hoy voy a cocinar pasta (plan).",
    spanishTrap:
      "Si ya tenías un plan desde ayer, suena mucho más natural 'I'm going to...' (o 'gonna') que 'I will...'.",
    xp: 15,
  },
  // 15. RULES: Prepositions IN / ON / AT
  {
    id: "sw-15",
    category: "rules",
    type: "concept",
    skill: "writing",
    level: "A1",
    badge: "Regla de Oro · Tiempo",
    title: "IN  ·  ON  ·  AT  (El Triángulo)",
    subtitleEs: "De lo más grande a lo más exacto",
    formula: "IN (años/meses)  →  ON (días/fechas)  →  AT (horas exactas)",
    audioText: "My birthday is in July, on Monday, at seven thirty.",
    exampleEn: "Let's meet in July, on Friday, at 7:30 PM.",
    exampleEs: "Veámonos en julio, el viernes, a las 7:30 PM.",
    spanishTrap:
      "En español usamos 'en' o 'el' para casi todo; en inglés recuerda: IN meses, ON días, AT horas.",
    xp: 15,
  },
  // 16. DAILY: Polite Requests
  {
    id: "sw-16",
    category: "daily",
    type: "concept",
    skill: "speaking",
    level: "A1",
    badge: "Inglés Diario · Cortesía",
    title: "Could I get... / Would you mind...?",
    subtitleEs: "Cómo pedir cosas como un nativo amable",
    formula: "Could I get + cosa  |  Would you mind + verbo-ing?",
    audioText: "Could I grab an iced latte to go? And would you mind adding oat milk?",
    exampleEn: "Could I grab a coffee? Would you mind repeating that?",
    exampleEs: "¿Podría llevar un café? ¿Te importaría repetir eso?",
    spanishTrap:
      "'Give me a coffee' suena brusco en inglés aunque en español digamos 'Dame un café'. Usa siempre 'Could I get...'.",
    xp: 15,
  },
  // 17. QUIZ: Make vs Do
  {
    id: "sw-17",
    category: "quiz",
    type: "quiz",
    skill: "vocabulary",
    level: "A2",
    badge: "Reto · Make vs Do",
    title: "Everyone ___ mistakes — just ___ your best!",
    subtitleEs: "Completa con el par natural:",
    audioText: "Everyone makes mistakes, just do your best!",
    questionPrompt: "¿Cuál par es correcto?",
    options: [
      { id: "a", label: "does / make" },
      { id: "b", label: "makes / do" },
      { id: "c", label: "makes / make" },
    ],
    correctId: "b",
    explanation: "'Make a mistake' (cometer un error) y 'do your best' (dar lo mejor de ti).",
    xp: 25,
  },
  // 18. DAILY: Still getting the hang of it
  {
    id: "sw-18",
    category: "daily",
    type: "concept",
    skill: "speaking",
    level: "B1",
    badge: "Inglés Diario · Trabajo y Vida",
    title: "I'm still getting the hang of it",
    subtitleEs: "Todavía le estoy agarrando el ritmo / el truco",
    formula: "get the hang of + algo / verbo-ing",
    audioText: "English tenses felt tricky at first, but I'm really getting the hang of it now!",
    exampleEn: "I'm really getting the hang of speaking English every day.",
    exampleEs: "De verdad le estoy agarrando el ritmo a hablar inglés cada día.",
    spanishTrap:
      "Frase excelente para sonar seguro y natural mientras aprendes algo nuevo sin pedir disculpas.",
    xp: 15,
  },
];
