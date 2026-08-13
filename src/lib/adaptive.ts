// Adaptive practice engine — rules-based selection of exercises.
// Uses mastery scores, recent mistakes, difficulty, and time since practice.

import type { Exercise, ConceptMastery, Mistake } from '@/types';
import { redirectToWeakestPrerequisite } from '@/lib/prerequisiteGraph';

export interface AdaptiveContext {
  mastery: ConceptMastery[];
  mistakes: Mistake[];
  recentExerciseIds: string[]; // recently attempted exercise IDs
  /** conceptId → direct prerequisite concept ids */
  prerequisiteMap?: Map<string, string[]>;
}

function practiceConceptId(
  conceptId: string,
  context: AdaptiveContext,
): string {
  if (!context.prerequisiteMap) return conceptId;
  const prereqs = context.prerequisiteMap.get(conceptId) ?? [];
  return redirectToWeakestPrerequisite(conceptId, prereqs, context.mastery);
}

export interface ExerciseSelection {
  exercises: Exercise[];
  conceptIds: string[];
  reasons: Record<string, string>; // exerciseId -> reason
}

// Weak concepts = mastery < 60
function getWeakConceptIds(mastery: ConceptMastery[]): string[] {
  return mastery
    .filter((m) => m.mastery_score < 60)
    .sort((a, b) => a.mastery_score - b.mastery_score)
    .map((m) => m.concept_id);
}

// Concepts with recent unresolved mistakes
function getMistakeConceptIds(mistakes: Mistake[]): string[] {
  const ids = new Set<string>();
  mistakes.filter((m) => !m.resolved).forEach((m) => {
    if (m.concept_id) ids.add(m.concept_id);
  });
  return Array.from(ids);
}

// Target difficulty based on mastery: low mastery -> easier, high -> harder
function targetDifficulty(masteryScore: number): number {
  if (masteryScore < 30) return 1;
  if (masteryScore < 50) return 2;
  if (masteryScore < 70) return 3;
  if (masteryScore < 85) return 4;
  return 5;
}

export function selectAdaptiveExercises(
  allExercises: Exercise[],
  context: AdaptiveContext,
  count: number,
  mode: PracticeMode,
): ExerciseSelection {
  const reasons: Record<string, string> = {};
  const selected: Exercise[] = [];
  const usedIds = new Set<string>();

  // Build a map of concept -> mastery score
  const masteryMap = new Map<string, number>();
  context.mastery.forEach((m) => masteryMap.set(m.concept_id, m.mastery_score));

  const weakConcepts = getWeakConceptIds(context.mastery);
  const mistakeConcepts = getMistakeConceptIds(context.mistakes);

  // For weakness mode: prioritize exercises from weakest concepts
  if (mode === 'weakness') {
    // Exercises from concepts with mistakes first
    for (const conceptId of mistakeConcepts) {
      const effectiveId = practiceConceptId(conceptId, context);
      const exercises = allExercises.filter(
        (e) => e.concept_id === effectiveId && !usedIds.has(e.id),
      );
      const score = masteryMap.get(effectiveId) ?? 0;
      const targetDiff = targetDifficulty(score);
      exercises.sort((a, b) => Math.abs(a.difficulty - targetDiff) - Math.abs(b.difficulty - targetDiff));
      for (const ex of exercises) {
        if (selected.length >= count) break;
        selected.push(ex);
        usedIds.add(ex.id);
        reasons[ex.id] = effectiveId !== conceptId
          ? `Prerequisite reinforcement before ${conceptId} (mastery: ${score}%).`
          : `You have unresolved mistakes in this concept (mastery: ${score}%).`;
      }
    }
    // Then weakest concepts
    for (const conceptId of weakConcepts) {
      if (selected.length >= count) break;
      const effectiveId = practiceConceptId(conceptId, context);
      const exercises = allExercises.filter(
        (e) => e.concept_id === effectiveId && !usedIds.has(e.id),
      );
      const score = masteryMap.get(effectiveId) ?? 0;
      const targetDiff = targetDifficulty(score);
      exercises.sort((a, b) => Math.abs(a.difficulty - targetDiff) - Math.abs(b.difficulty - targetDiff));
      for (const ex of exercises) {
        if (selected.length >= count) break;
        selected.push(ex);
        usedIds.add(ex.id);
        reasons[ex.id] = effectiveId !== conceptId
          ? `Prerequisite reinforcement (mastery: ${score}%).`
          : `Your mastery is ${score}% — this concept needs reinforcement.`;
      }
    }
  }

  // For focus mode: all from a specific concept (handled by caller filtering)
  // For challenge mode: prefer higher difficulty
  if (mode === 'challenge') {
    const sorted = [...allExercises]
      .filter((e) => !usedIds.has(e.id))
      .sort((a, b) => b.difficulty - a.difficulty);
    for (const ex of sorted) {
      if (selected.length >= count) break;
      selected.push(ex);
      usedIds.add(ex.id);
      reasons[ex.id] = `Challenge: difficulty ${ex.difficulty}/5.`;
    }
  }

  // Fill remaining slots with a mix
  if (selected.length < count) {
    const remaining = allExercises
      .filter((e) => !usedIds.has(e.id) && !context.recentExerciseIds.includes(e.id))
      .sort((a, b) => a.difficulty - b.difficulty);
    for (const ex of remaining) {
      if (selected.length >= count) break;
      selected.push(ex);
      usedIds.add(ex.id);
      const score = ex.concept_id ? masteryMap.get(ex.concept_id) ?? 0 : 0;
      reasons[ex.id] = score > 0
        ? `Mixed practice — current mastery ${score}%.`
        : `New concept to explore.`;
    }
  }

  // If still not enough, allow repeats
  if (selected.length < count) {
    const remaining = allExercises.filter((e) => !usedIds.has(e.id));
    for (const ex of remaining) {
      if (selected.length >= count) break;
      selected.push(ex);
      usedIds.add(ex.id);
      reasons[ex.id] = `Additional practice.`;
    }
  }

  const conceptIds = Array.from(new Set(selected.map((e) => e.concept_id).filter(Boolean) as string[]));

  return { exercises: selected, conceptIds, reasons };
}

export type PracticeMode = 'quick' | 'focus' | 'weakness' | 'mixed' | 'challenge' | 'review';

export const PRACTICE_MODES: Record<PracticeMode, { label: string; description: string; questionCount: number; icon: string }> = {
  quick: { label: 'Quick Practice', description: '5–10 mixed questions to warm up.', questionCount: 7, icon: 'Zap' },
  focus: { label: 'Focus Session', description: 'Target one specific concept in depth.', questionCount: 10, icon: 'Target' },
  weakness: { label: 'Weakness Session', description: 'Focus on your weakest areas.', questionCount: 10, icon: 'AlertTriangle' },
  mixed: { label: 'Mixed Practice', description: 'A mix of concepts across subjects.', questionCount: 10, icon: 'Shuffle' },
  challenge: { label: 'Challenge', description: 'Higher difficulty questions.', questionCount: 8, icon: 'Flame' },
  review: { label: 'Review', description: 'Scheduled review items.', questionCount: 10, icon: 'RefreshCw' },
};
