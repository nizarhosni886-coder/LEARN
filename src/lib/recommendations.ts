import type { ConceptMastery, Mistake, ReviewItem, LessonProgress, Lesson, Concept, ExamSet } from '@/types';
import type { ConceptPrerequisiteEdge } from '@/lib/prerequisiteGraph';
import { findPrerequisiteReviewTarget } from '@/lib/prerequisiteGraph';
import { masteryLabel } from '@/components/ui/Mastery';

export type TodayTaskType = 'review' | 'learn' | 'practice' | 'challenge' | 'prerequisite' | 'recovery' | 'mistake';

export interface TodayTask {
  title: string;
  subject: string;
  estimatedTime: string;
  difficulty: string;
  reason: string;
  type: TodayTaskType;
  action: string;
}

export interface RecommendationInput {
  mastery: ConceptMastery[];
  mistakes: Mistake[];
  reviewItems: ReviewItem[];
  lessonProgress: LessonProgress[];
  lastLesson: Lesson | null;
  lastLessonConcept: Concept | null;
  conceptNames: Record<string, string>;
  subjectNames: Record<string, string>;
  conceptSubjects: Record<string, string>;
  demoExams: ExamSet[];
  conceptPrerequisites?: ConceptPrerequisiteEdge[];
}

export function generateTodayPlan(input: RecommendationInput): TodayTask[] {
  const tasks: TodayTask[] = [];
  const unresolved = input.mistakes.filter((m) => !m.resolved);
  const weak = [...input.mastery]
    .filter((m) => m.mastery_score < 60)
    .sort((a, b) => a.mastery_score - b.mastery_score);
  const dueReviews = input.reviewItems.filter(
    (r) => new Date(r.next_review_at).getTime() <= Date.now(),
  );

  const prereqEdges = input.conceptPrerequisites ?? [];
  const weakConceptIds = weak.map((w) => w.concept_id);
  const prereqDiagnosis = findPrerequisiteReviewTarget(
    weakConceptIds,
    prereqEdges,
    input.mastery,
    input.conceptNames,
  );

  if (prereqDiagnosis && prereqDiagnosis.weakPrerequisites.length > 0) {
    const target = prereqDiagnosis.weakPrerequisites[0];
    tasks.push({
      title: `Prérequis : ${target.conceptName}`,
      subject: input.subjectNames[input.conceptSubjects[target.conceptId] ?? ''] ?? 'Adaptatif',
      estimatedTime: '10 min',
      difficulty: 'Facile',
      reason: prereqDiagnosis.reason,
      type: 'prerequisite',
      action: `/practice?mode=focus&concept=${target.conceptId}`,
    });
  }

  if (dueReviews.length > 0) {
    const conceptId = dueReviews[0].concept_id;
    const name = input.conceptNames[conceptId] ?? 'Concept';
    tasks.push({
      title: `Réviser : ${name}`,
      subject: input.subjectNames[input.conceptSubjects[conceptId] ?? ''] ?? 'Adaptatif',
      estimatedTime: '15 min',
      difficulty: 'Moyen',
      reason: 'Cet élément est programmé pour la révision aujourd\'hui.',
      type: 'review',
      action: '/practice?mode=review',
    });
  }

  if (weak.length > 0) {
    const w = weak[0];
    const name = input.conceptNames[w.concept_id] ?? masteryLabel(w.mastery_score);
    const skipBecausePrereq =
      prereqDiagnosis?.weakPrerequisites.some((p) => p.conceptId === w.concept_id);
    if (!skipBecausePrereq) {
      tasks.push({
        title: `Renforcer : ${name}`,
        subject: input.subjectNames[input.conceptSubjects[w.concept_id] ?? ''] ?? 'Adaptatif',
        estimatedTime: '15 min',
        difficulty: 'Moyen',
        reason: `Ta maîtrise est à ${w.mastery_score} % — renforce ce concept.`,
        type: 'practice',
        action: `/practice?mode=focus&concept=${w.concept_id}`,
      });
    }
  }

  if (unresolved.length > 0) {
    tasks.push({
      title: 'Travailler mes erreurs',
      subject: 'Adaptatif',
      estimatedTime: '10 min',
      difficulty: 'Moyen',
      reason: `${unresolved.length} erreur${unresolved.length > 1 ? 's' : ''} non résolue${unresolved.length > 1 ? 's' : ''} — rejoue-les pour consolider.`,
      type: 'mistake',
      action: '/practice?mode=weakness',
    });
  }

  const dueCount = input.reviewItems.filter((r) => new Date(r.next_review_at).getTime() <= Date.now()).length;
  const weakCount = weak.length;
  if (dueCount >= 3 || (dueCount >= 1 && weakCount >= 2)) {
    tasks.push({
      title: 'Session de rattrapage (20 min)',
      subject: 'Adaptatif',
      estimatedTime: '20 min',
      difficulty: 'Facile',
      reason: dueCount >= 3
        ? `${dueCount} révisions en retard — reprends le rythme sans culpabilité.`
        : 'Plusieurs points faibles — une session courte pour retrouver l\'élan.',
      type: 'recovery',
      action: '/practice?mode=recovery',
    });
  }

  const lastProg = input.lessonProgress.find((p) => p.lesson_id === input.lastLesson?.id);
  if (input.lastLesson && lastProg?.status !== 'completed') {
    tasks.push({
      title: `Continuer : ${input.lastLesson.title}`,
      subject: input.lastLessonConcept?.name ?? 'Leçon',
      estimatedTime: `${input.lastLesson.estimated_minutes} min`,
      difficulty: 'Moyen',
      reason: 'Reprends là où tu t\'es arrêté.',
      type: 'learn',
      action: `/learn/lesson/${input.lastLesson.id}`,
    });
  }

  const officialExam = input.demoExams.find((e) => !e.is_demo && e.content_status === 'approved');
  if (officialExam) {
    tasks.push({
      title: officialExam.title,
      subject: 'Examen BAC',
      estimatedTime: `${officialExam.time_limit_minutes ?? 30} min`,
      difficulty: 'Difficile',
      reason: 'Entraînement en conditions d\'examen — sujet authentique approuvé.',
      type: 'challenge',
      action: `/exams/${officialExam.id}/exam`,
    });
  }

  if (tasks.length === 0) {
    tasks.push({
      title: 'Commencer — Mathématiques, Suites réelles',
      subject: 'Mathématiques',
      estimatedTime: '20 min',
      difficulty: 'Facile',
      reason: 'Parcours recommandé pour débuter la préparation BAC.',
      type: 'learn',
      action: '/learn',
    });
  }

  return tasks.slice(0, 6);
}

/** Single best next action for global "Continue" control (#93). */
export function generateNextBestAction(input: RecommendationInput): TodayTask | null {
  const tasks = generateTodayPlan(input);
  return tasks[0] ?? null;
}
