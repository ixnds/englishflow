export type CEFRLevel = "A0" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type SkillTrackId = "survival" | "social" | "career";

export type MissionId = "1" | "2" | "3" | "4" | "5";

export type SkillKey =
  | "listening"
  | "speaking"
  | "reading"
  | "writing"
  | "vocabulary";

export type ReminderChannel = "app_push" | "email" | "ics_manual" | "none";

export type ThemePaletteId = "pulse" | "ruby" | "violet" | "sunset" | "ocean";

export type PracticeTopicId =
  | "verb_to_be"
  | "tenses"
  | "participles"
  | "modals_aux"
  | "daily_life"
  | "formal_questions"
  | "traps_false_friends"
  | "listening_real";

export type PracticeCardStyle =
  | "multiple_choice"
  | "fill_blank"
  | "spot_mistake"
  | "audio_challenge"
  | "formal_upgrade";

export interface CardMemoryStat {
  seen: number;
  correct: number;
  wrong: number;
  streak: number;
  ease: number;
  nextDueAt: number;
  avgResponseMs: number;
  lastAnsweredAt: string;
}

export interface TopicMasteryStat {
  attempts: number;
  correct: number;
  masteryPct: number;
  xpEarned: number;
  lastPracticedAt?: string;
}

export interface DailyDisciplineLog {
  dateKey: string;
  cardsAnswered: number;
  cardsCorrect: number;
  xpEarned: number;
  dailyCardGoal: number;
  goalMet: boolean;
  bestCombo: number;
}

export interface AdaptiveLearningState {
  cardStats: Record<string, CardMemoryStat>;
  topicStats: Record<PracticeTopicId, TopicMasteryStat>;
  styleAffinity: Record<PracticeCardStyle, { attempts: number; correct: number }>;
  daily: DailyDisciplineLog;
  totalCardsAnswered: number;
  totalCardsCorrect: number;
  currentDifficultyTier: 1 | 2 | 3;
}

export interface SkillTrack {
  id: SkillTrackId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  highlights: string[];
  accentColor: string;
  emoji: string;
}

export interface PhaseInfo {
  phase: number;
  range: string;
  levels: CEFRLevel[];
  days: string;
  focus: string;
}

export interface Mission {
  id: MissionId;
  order: number;
  slug: string;
  title: string;
  expressTitle: string;
  skill: SkillKey;
  durationMin: number;
  expressDurationMin: number;
  descriptionBeginner: string;
  descriptionIntermediate: string;
  descriptionAdvanced: string;
  expressDescription: string;
  xpReward: number;
  expressXpReward: number;
  tag: string;
  accentHex: string;
}

export interface CalendarSession {
  id: string;
  dayLabel: string;
  dateLabel: string;
  startTime: string;
  endTime: string;
  title: string;
  deepLink: string;
  source: "app_native" | "google_calendar_mock" | "google_calendar_live";
  status: "confirmed" | "free_slot_suggested" | "completed";
  reminderMinBefore: number;
}

export interface SkillRadarScores {
  listening: number;
  speaking: number;
  reading: number;
  writing: number;
  vocabulary: number;
}

export interface DiagnosticReport {
  takenAt: string;
  overallLevel: CEFRLevel;
  accuracyPct: number;
  skillScores: SkillRadarScores;
  weakestSkills: SkillKey[];
  strongestSkills: SkillKey[];
  spanishSpeakerInsights: string[];
  recommendedDailyMin: 15 | 30 | 60;
}

export interface SrsCard {
  id: string;
  phrase: string;
  ipa: string;
  translation: string;
  example: string;
  nuance: string;
  spanishTrap?: string;
  level: CEFRLevel;
  source: "Esencial" | "Trampa común" | "Mis frases";
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlocked: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarEmoji: string;
  avatarColor: string;
  createdAt: string;
  lastActiveAt: string;
  onboardingCompleted: boolean;
  entryMode: "zero" | "placement";
  level: CEFRLevel;
  dayNumber: number;
  streakDays: number;
  streakFreezesLeft: number;
  totalXp: number;
  totalMissionsEver: number;
  track: SkillTrackId;
  expressMode: boolean;
  preferredTimeSlot: "morning" | "midday" | "evening" | "night";
  preferredStartTime: string;
  dailyGoalMin: 15 | 30 | 60;
  reminderChannel: ReminderChannel;
  calendarConnected: boolean;
  completedMissionIds: MissionId[];
  skills: SkillRadarScores;
  diagnostic?: DiagnosticReport;
  lastQuizScorePct?: number;
  themePalette?: ThemePaletteId;
  adaptive?: AdaptiveLearningState;
  frictionCards: SrsCard[];
}

export interface AccountsStore {
  activeProfileId: string | null;
  profiles: UserProfile[];
}

export interface PlacementQuestion {
  id: string;
  skill: SkillKey;
  targetLevel: CEFRLevel;
  weight: number;
  categoryLabel: string;
  prompt: string;
  context?: string;
  audioText?: string;
  audioRate?: number;
  options: { label: string; value: string }[];
  correctValue: string;
  spanishTrapHint: string;
}
