// Spaced repetition scheduler — a simple configurable algorithm.
// Can be replaced with SM-2 or FSRS later without changing the interface.

export interface ReviewState {
  review_count: number;
  confidence: number; // 0-5
  mastery: number; // 0-100
  last_reviewed_at: string | null;
}

export interface ScheduledReview {
  next_review_at: string;
  review_count: number;
  confidence: number;
}

// Intervals in days based on confidence level (0-5)
const BASE_INTERVALS = [1, 2, 3, 5, 8, 13]; // fibonacci-ish

/**
 * Schedule the next review for a concept based on current state and performance.
 * @param quality - 0-5 rating of how well the student recalled (similar to SM-2 quality)
 */
export function scheduleReview(
  state: ReviewState,
  quality: number,
): ScheduledReview {
  const reviewCount = state.review_count + 1;

  // Adjust confidence based on quality
  let confidence = state.confidence;
  if (quality >= 4) confidence = Math.min(5, confidence + 1);
  else if (quality <= 2) confidence = Math.max(0, confidence - 1);
  else confidence = Math.max(0, Math.min(5, confidence + (quality - 3) * 0.5));

  // FSRS-inspired: stability grows with successful reviews, shrinks on failure
  const stability = Math.max(1, (state.review_count + 1) * (0.5 + confidence * 0.3));
  let intervalDays = Math.round(stability * (quality >= 4 ? 1.4 : quality <= 2 ? 0.5 : 1));

  // Cap using fibonacci base as floor
  const baseIdx = Math.min(Math.round(confidence), BASE_INTERVALS.length - 1);
  intervalDays = Math.max(BASE_INTERVALS[baseIdx], intervalDays);

  // If mastery is high, extend further
  if (state.mastery >= 80) intervalDays = Math.round(intervalDays * 1.5);
  if (state.mastery >= 95) intervalDays = Math.round(intervalDays * 2);

  const next = new Date();
  next.setDate(next.getDate() + Math.max(1, intervalDays));

  return {
    next_review_at: next.toISOString(),
    review_count: reviewCount,
    confidence: Math.round(confidence),
  };
}

/**
 * Get concepts that are due for review (next_review_at <= now).
 */
export function isDueForReview(nextReviewAt: string): boolean {
  return new Date(nextReviewAt).getTime() <= Date.now();
}
