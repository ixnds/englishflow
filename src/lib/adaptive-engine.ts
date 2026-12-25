import {
  AdaptiveLearningState,
  CEFRLevel,
  PracticeCardStyle,
  PracticeTopicId,
  TopicMasteryStat,
} from "@/types/englishflow";
import {
  PRACTICE_BANK,
  PRACTICE_STYLE_LABELS,
  PRACTICE_TOPICS,
  PracticeCard,
  getTopicMeta,
} from "@/lib/practice-bank";

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDailyCardGoalForMinutes(dailyGoalMin: 15 | 30 | 60): number {
  if (dailyGoalMin >= 60) return 18;
  if (dailyGoalMin >= 30) return 12;
  return 8;
}

export function createInitialAdaptiveState(
  dailyGoalMin: 15 | 30 | 60 = 30
): AdaptiveLearningState {
  const topicStats = {} as Record<PracticeTopicId, TopicMasteryStat>;
  for (const t of PRACTICE_TOPICS) {
    topicStats[t.id] = {
      attempts: 0,
      correct: 0,
      masteryPct: 0,
      xpEarned: 0,
    };
  }

  return {
    cardStats: {},
    topicStats,
    styleAffinity: {
      multiple_choice: { attempts: 0, correct: 0 },
      fill_blank: { attempts: 0, correct: 0 },
      spot_mistake: { attempts: 0, correct: 0 },
      audio_challenge: { attempts: 0, correct: 0 },
      formal_upgrade: { attempts: 0, correct: 0 },
    },
    daily: {
      dateKey: getTodayDateKey(),
      cardsAnswered: 0,
      cardsCorrect: 0,
      xpEarned: 0,
      dailyCardGoal: getDailyCardGoalForMinutes(dailyGoalMin),
      goalMet: false,
      bestCombo: 0,
    },
    totalCardsAnswered: 0,
    totalCardsCorrect: 0,
    currentDifficultyTier: 1,
  };
}

export function ensureFreshAdaptiveState(
  existing: AdaptiveLearningState | undefined,
  dailyGoalMin: 15 | 30 | 60 = 30
): AdaptiveLearningState {
  const base = createInitialAdaptiveState(dailyGoalMin);
  if (!existing) return base;

  const today = getTodayDateKey();
  const targetGoal = getDailyCardGoalForMinutes(dailyGoalMin);
  const sameDay = existing.daily?.dateKey === today;

  const mergedTopicStats = { ...base.topicStats, ...(existing.topicStats ?? {}) };
  const mergedStyleAffinity = {
    ...base.styleAffinity,
    ...(existing.styleAffinity ?? {}),
  };

  return {
    cardStats: existing.cardStats ?? {},
    topicStats: mergedTopicStats,
    styleAffinity: mergedStyleAffinity,
    daily: sameDay
      ? {
          ...existing.daily,
          dailyCardGoal: targetGoal,
          goalMet: existing.daily.cardsAnswered >= targetGoal,
        }
      : {
          dateKey: today,
          cardsAnswered: 0,
          cardsCorrect: 0,
          xpEarned: 0,
          dailyCardGoal: targetGoal,
          goalMet: false,
          bestCombo: 0,
        },
    totalCardsAnswered: existing.totalCardsAnswered ?? 0,
    totalCardsCorrect: existing.totalCardsCorrect ?? 0,
    currentDifficultyTier: existing.currentDifficultyTier ?? 1,
  };
}

export interface AdaptiveXpBreakdown {
  base: number;
  comboBonus: number;
  speedBonus: number;
  weakTopicBonus: number;
  goalBonus: number;
  total: number;
}

export interface AdaptiveAnswerOutcome {
  nextState: AdaptiveLearningState;
  xpBreakdown: AdaptiveXpBreakdown;
  justMetDailyGoal: boolean;
  topicMasteryAfter: number;
}

export function recordAdaptiveAnswer(params: {
  state: AdaptiveLearningState;
  card: PracticeCard;
  isCorrect: boolean;
  responseMs: number;
  combo: number;
  dailyGoalMin: 15 | 30 | 60;
}): AdaptiveAnswerOutcome {
  const fresh = ensureFreshAdaptiveState(params.state, params.dailyGoalMin);
  const { card, isCorrect, responseMs, combo } = params;
  const now = Date.now();
  const nowIso = new Date(now).toISOString();

  // 1. Update Spaced Repetition Memory for this card
  const prevCard = fresh.cardStats[card.id];
  const prevSeen = prevCard?.seen ?? 0;
  const prevEase = prevCard?.ease ?? 2.3;
  const nextStreak = isCorrect ? (prevCard?.streak ?? 0) + 1 : 0;
  const nextEase = isCorrect
    ? Math.min(3.0, Number((prevEase + 0.15).toFixed(2)))
    : Math.max(1.3, Number((prevEase - 0.35).toFixed(2)));

  // If wrong, schedule quick reinforcement (~75s); if right, expand progressively
  const intervalMs = isCorrect
    ? nextStreak === 1
      ? 1000 * 60 * 12 // 12 min
      : nextStreak === 2
        ? 1000 * 60 * 60 * 12 // 12h
        : 1000 * 60 * 60 * 24 * Math.min(14, Math.round(nextStreak * nextEase))
    : 1000 * 45; // 45s -> reappears soon after a couple of cards!

  const nextAvgMs =
    prevSeen === 0
      ? responseMs
      : Math.round((prevCard!.avgResponseMs * prevSeen + responseMs) / (prevSeen + 1));

  const nextCardStats = {
    ...fresh.cardStats,
    [card.id]: {
      seen: prevSeen + 1,
      correct: (prevCard?.correct ?? 0) + (isCorrect ? 1 : 0),
      wrong: (prevCard?.wrong ?? 0) + (isCorrect ? 0 : 1),
      streak: nextStreak,
      ease: nextEase,
      nextDueAt: now + intervalMs,
      avgResponseMs: nextAvgMs,
      lastAnsweredAt: nowIso,
    },
  };

  // 2. Update Topic Mastery (smooth progressive score 0..100)
  const prevTopic = fresh.topicStats[card.topic] ?? {
    attempts: 0,
    correct: 0,
    masteryPct: 0,
    xpEarned: 0,
  };
  const nextAttempts = prevTopic.attempts + 1;
  const nextCorrect = prevTopic.correct + (isCorrect ? 1 : 0);
  const rawAcc = (nextCorrect / nextAttempts) * 100;
  const coverageFactor = Math.min(1, nextAttempts / 5); // builds real mastery over ~5 cards
  const blended =
    prevTopic.attempts === 0
      ? isCorrect
        ? 26
        : 8
      : Math.round(
          Math.min(
            100,
            Math.max(
              5,
              prevTopic.masteryPct * 0.55 + (rawAcc * (0.45 + 0.55 * coverageFactor)) * 0.45 + (isCorrect ? 6 : -5)
            )
          )
        );

  const wasWeakTopic = prevTopic.masteryPct < 55;

  // 3. Calculate Adaptive Points (XP)
  const base = isCorrect ? card.baseXp : 6; // small effort XP even when learning from mistakes
  const comboBonus = isCorrect && combo >= 2 ? Math.min(25, combo * 4) : 0;
  const speedBonus = isCorrect && responseMs > 800 && responseMs <= 7500 ? 6 : 0;
  const weakTopicBonus = isCorrect && wasWeakTopic ? 8 : 0;

  const nextCardsAnswered = fresh.daily.cardsAnswered + 1;
  const justMetDailyGoal =
    !fresh.daily.goalMet && nextCardsAnswered >= fresh.daily.dailyCardGoal;
  const goalBonus = justMetDailyGoal ? 50 : 0;

  const totalXp = base + comboBonus + speedBonus + weakTopicBonus + goalBonus;

  const nextTopicStats = {
    ...fresh.topicStats,
    [card.topic]: {
      attempts: nextAttempts,
      correct: nextCorrect,
      masteryPct: blended,
      xpEarned: prevTopic.xpEarned + totalXp,
      lastPracticedAt: nowIso,
    },
  };

  // 4. Update Learning Style Affinity
  const prevStyle = fresh.styleAffinity[card.style] ?? { attempts: 0, correct: 0 };
  const nextStyleAffinity = {
    ...fresh.styleAffinity,
    [card.style]: {
      attempts: prevStyle.attempts + 1,
      correct: prevStyle.correct + (isCorrect ? 1 : 0),
    },
  };

  // 5. Auto-adapt Progressive Difficulty Tier (1 -> 2 -> 3)
  const nextTotalAnswered = fresh.totalCardsAnswered + 1;
  const nextTotalCorrect = fresh.totalCardsCorrect + (isCorrect ? 1 : 0);
  const overallAcc = nextTotalCorrect / Math.max(1, nextTotalAnswered);
  let nextTier = fresh.currentDifficultyTier;
  if (nextTotalAnswered >= 5 && overallAcc >= 0.78 && combo >= 3) {
    nextTier = Math.min(3, nextTier + 1) as 1 | 2 | 3;
  } else if (nextTotalAnswered >= 4 && overallAcc < 0.48 && !isCorrect) {
    nextTier = Math.max(1, nextTier - 1) as 1 | 2 | 3;
  }

  const nextState: AdaptiveLearningState = {
    cardStats: nextCardStats,
    topicStats: nextTopicStats,
    styleAffinity: nextStyleAffinity,
    daily: {
      ...fresh.daily,
      cardsAnswered: nextCardsAnswered,
      cardsCorrect: fresh.daily.cardsCorrect + (isCorrect ? 1 : 0),
      xpEarned: fresh.daily.xpEarned + totalXp,
      goalMet: fresh.daily.goalMet || justMetDailyGoal,
      bestCombo: Math.max(fresh.daily.bestCombo, combo),
    },
    totalCardsAnswered: nextTotalAnswered,
    totalCardsCorrect: nextTotalCorrect,
    currentDifficultyTier: nextTier,
  };

  return {
    nextState,
    xpBreakdown: {
      base,
      comboBonus,
      speedBonus,
      weakTopicBonus,
      goalBonus,
      total: totalXp,
    },
    justMetDailyGoal,
    topicMasteryAfter: blended,
  };
}

export interface AdaptiveSelection {
  card: PracticeCard;
  reasonTag: string;
  reasonKind: "review" | "weakness" | "progressive" | "explore";
}

function levelToTier(level: CEFRLevel): 1 | 2 | 3 {
  if (level === "A0" || level === "A1") return 1;
  if (level === "A2" || level === "B1") return 2;
  return 3;
}

export function selectNextAdaptiveCard(params: {
  state: AdaptiveLearningState;
  userLevel: CEFRLevel;
  recentCardIds: string[];
  lastStyle?: PracticeCardStyle;
  filterTopic?: PracticeTopicId | "adaptive";
}): AdaptiveSelection {
  const { state, userLevel, recentCardIds, lastStyle, filterTopic = "adaptive" } = params;
  const now = Date.now();
  const targetTier = Math.max(state.currentDifficultyTier, levelToTier(userLevel)) as 1 | 2 | 3;

  const pool =
    filterTopic === "adaptive"
      ? PRACTICE_BANK
      : PRACTICE_BANK.filter((c) => c.topic === filterTopic);

  const nonImmediate = pool.filter((c) => !recentCardIds.slice(-3).includes(c.id));
  const candidates = nonImmediate.length > 0 ? nonImmediate : pool;

  let bestCard = candidates[0];
  let bestScore = -Infinity;
  let bestReason: AdaptiveSelection["reasonKind"] = "explore";

  for (const card of candidates) {
    const stat = state.cardStats[card.id];
    const topicStat = state.topicStats[card.topic];
    let score = 0;
    let reason: AdaptiveSelection["reasonKind"] = "explore";

    // A. Due for spaced repetition after a mistake (strongest learning signal!)
    if (stat && stat.wrong > 0 && stat.streak === 0 && now >= stat.nextDueAt) {
      score += 95;
      reason = "review";
    } else if (stat && now >= stat.nextDueAt) {
      score += 48;
      reason = "review";
    }

    // B. Never seen before -> novelty & curriculum breadth
    if (!stat) {
      score += 42;
      reason = "explore";
    } else {
      // Penalize recently mastered cards so we don't repeat mastered ones too early
      score -= Math.min(40, stat.streak * 14);
    }

    // C. Weakest topic targeting (system adapts to user's weak areas!)
    if (topicStat) {
      if (topicStat.attempts > 0 && topicStat.masteryPct < 60) {
        score += 36 - topicStat.masteryPct * 0.4;
        if (reason !== "review") reason = "weakness";
      } else if (topicStat.attempts === 0) {
        score += 24;
      } else if (topicStat.masteryPct >= 85) {
        score -= 10; // already strong, keep occasional review only
      }
    }

    // D. Progressive difficulty match
    const tierDist = Math.abs(card.difficultyTier - targetTier);
    if (tierDist === 0) {
      score += 20;
      if (reason === "explore" && state.totalCardsAnswered >= 4) {
        reason = "progressive";
      }
    } else if (tierDist === 1) {
      score += 8;
    } else {
      score -= 14;
    }

    // E. Style variety (avoid same card mechanic back-to-back)
    if (lastStyle && card.style === lastStyle) {
      score -= 16;
    }

    // F. Mild penalty if seen in last 8 cards
    if (recentCardIds.slice(-8).includes(card.id)) {
      score -= 22;
    }

    // G. Gentle controlled organic variety
    score += Math.random() * 14;

    if (score > bestScore) {
      bestScore = score;
      bestCard = card;
      bestReason = reason;
    }
  }

  const reasonLabels: Record<AdaptiveSelection["reasonKind"], string> = {
    review: "🔁 Repaso inteligente · Fijando memoria",
    weakness: `🎯 Refuerzo adaptativo · ${getTopicMeta(bestCard.topic).shortLabel}`,
    progressive: `🚀 Nivel progresivo · Reto ${bestCard.level}`,
    explore: `✨ Exploración · ${PRACTICE_STYLE_LABELS[bestCard.style].label}`,
  };

  return {
    card: bestCard,
    reasonTag: reasonLabels[bestReason],
    reasonKind: bestReason,
  };
}

export interface AdaptiveInsights {
  accuracyPct: number;
  dailyProgressPct: number;
  cardsRemainingToday: number;
  strongestTopic: { id: PracticeTopicId; label: string; emoji: string; masteryPct: number } | null;
  focusTopic: { id: PracticeTopicId; label: string; emoji: string; masteryPct: number };
  coachMessage: string;
  sortedTopics: {
    id: PracticeTopicId;
    label: string;
    shortLabel: string;
    emoji: string;
    masteryPct: number;
    attempts: number;
    accentFrom: string;
    accentTo: string;
  }[];
}

export function getAdaptiveInsights(state: AdaptiveLearningState): AdaptiveInsights {
  const accuracyPct =
    state.totalCardsAnswered > 0
      ? Math.round((state.totalCardsCorrect / state.totalCardsAnswered) * 100)
      : 0;

  const dailyProgressPct = Math.min(
    100,
    Math.round((state.daily.cardsAnswered / Math.max(1, state.daily.dailyCardGoal)) * 100)
  );
  const cardsRemainingToday = Math.max(
    0,
    state.daily.dailyCardGoal - state.daily.cardsAnswered
  );

  const sortedTopics = PRACTICE_TOPICS.map((t) => {
    const stat = state.topicStats[t.id] ?? { attempts: 0, correct: 0, masteryPct: 0, xpEarned: 0 };
    return {
      id: t.id,
      label: t.label,
      shortLabel: t.shortLabel,
      emoji: t.emoji,
      masteryPct: stat.masteryPct,
      attempts: stat.attempts,
      accentFrom: t.accentFrom,
      accentTo: t.accentTo,
    };
  });

  const practiced = sortedTopics.filter((t) => t.attempts > 0);
  const strongest =
    practiced.length > 0
      ? [...practiced].sort((a, b) => b.masteryPct - a.masteryPct)[0]
      : null;

  const focus =
    practiced.length >= 2
      ? [...practiced].sort((a, b) => a.masteryPct - b.masteryPct)[0]
      : sortedTopics.find((t) => t.attempts === 0) ?? sortedTopics[0];

  let coachMessage =
    "Toca el botón central de Practicar: el algoritmo irá aprendiendo tu ritmo desde la primera tarjeta.";
  if (state.totalCardsAnswered >= 3 && strongest) {
    if (focus.id !== strongest.id && focus.attempts > 0) {
      coachMessage = `Dominas ${strongest.label} (${strongest.masteryPct}%). El sistema está priorizando ${focus.label} para equilibrar tu inglés.`;
    } else if (state.daily.goalMet) {
      coachMessage = `¡Meta diaria cumplida! Precisión global del ${accuracyPct}%. Puedes seguir subiendo combos o explorar ${focus.label}.`;
    } else {
      coachMessage = `Llevas ${accuracyPct}% de precisión. Te faltan ${cardsRemainingToday} tarjetas hoy para asegurar tu disciplina.`;
    }
  }

  return {
    accuracyPct,
    dailyProgressPct,
    cardsRemainingToday,
    strongestTopic: strongest
      ? {
          id: strongest.id,
          label: strongest.label,
          emoji: strongest.emoji,
          masteryPct: strongest.masteryPct,
        }
      : null,
    focusTopic: {
      id: focus.id,
      label: focus.label,
      emoji: focus.emoji,
      masteryPct: focus.masteryPct,
    },
    coachMessage,
    sortedTopics,
  };
}
