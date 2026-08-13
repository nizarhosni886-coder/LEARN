// Mastery calculation service — a practical heuristic, not scientifically precise.
// Designed to be easily tuned or replaced later.

export interface MasteryInput {
  attempts: number;
  correct: number;
  hintsUsed: number;
  avgDifficulty: number;
  daysSinceLastPractice: number;
  recentAccuracy: number; // 0-1, last N attempts
}

/**
 * Compute a mastery score (0-100) from a student's performance on a concept.
 *
 * Factors:
 * - Correctness rate (weighted by difficulty)
 * - Hint usage penalty
 * - Recency decay (forgotten concepts drift down)
 * - Recent performance trend
 * - Minimum attempts threshold (low confidence for <3 attempts)
 */
export function computeMastery(input: MasteryInput): number {
  const { attempts, correct, hintsUsed, avgDifficulty, daysSinceLastPractice, recentAccuracy } = input;

  if (attempts === 0) return 0;

  // Base accuracy
  const overallAccuracy = attempts > 0 ? correct / attempts : 0;

  // Blend overall and recent accuracy (recent matters more)
  const blendedAccuracy = attempts >= 6 ? overallAccuracy * 0.4 + recentAccuracy * 0.6 : overallAccuracy;

  // Difficulty bonus: performing well on harder questions boosts mastery
  const difficultyMultiplier = 0.8 + (avgDifficulty / 5) * 0.4; // 0.8 to 1.2

  // Hint penalty: each hint per attempt reduces mastery
  const hintPenalty = Math.min(hintsUsed / Math.max(attempts, 1) * 15, 20);

  // Recency decay: mastery decays if not practiced recently
  const recencyDecay = Math.min(daysSinceLastPractice * 1.5, 25);

  // Confidence factor: low attempts = less confidence in the score
  const confidence = Math.min(attempts / 8, 1);

  let score = blendedAccuracy * 100 * difficultyMultiplier - hintPenalty - recencyDecay;
  score = score * (0.5 + confidence * 0.5); // scale by confidence
  score = Math.max(0, Math.min(100, Math.round(score)));

  return score;
}

export interface MasteryUpdate {
  mastery_score: number;
  attempts: number;
  correct: number;
  hints_used: number;
  last_attempted_at: string;
  first_attempted_at: string;
}

/**
 * Given the current mastery row and a new attempt, compute the updated fields.
 */
export function updateMasteryFromAttempt(
  current: {
    attempts: number;
    correct: number;
    hints_used: number;
    last_attempted_at: string | null;
    first_attempted_at: string | null;
    mastery_score: number;
  } | null,
  attempt: {
    isCorrect: boolean;
    hintsUsed: number;
    difficulty: number;
  },
): MasteryUpdate {
  const now = new Date().toISOString();
  const attempts = (current?.attempts ?? 0) + 1;
  const correct = (current?.correct ?? 0) + (attempt.isCorrect ? 1 : 0);
  const hintsUsed = (current?.hints_used ?? 0) + attempt.hintsUsed;

  // Track a rolling recent accuracy (last 5 attempts approximation)
  // For simplicity, use overall accuracy as a proxy when attempts are low
  const recentAccuracy = correct / attempts;

  const daysSinceLastPractice = current?.last_attempted_at
    ? Math.max(0, Math.floor((Date.now() - new Date(current.last_attempted_at).getTime()) / 86400000))
    : 0;

  const masteryScore = computeMastery({
    attempts,
    correct,
    hintsUsed,
    avgDifficulty: attempt.difficulty,
    daysSinceLastPractice,
    recentAccuracy,
  });

  return {
    mastery_score: masteryScore,
    attempts,
    correct,
    hints_used: hintsUsed,
    last_attempted_at: now,
    first_attempted_at: current?.first_attempted_at ?? now,
  };
}
