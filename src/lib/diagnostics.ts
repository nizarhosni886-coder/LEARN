import type {
  ConceptMastery,
  ExerciseAttempt,
  ExamAttempt,
  Mistake,
  ReviewItem,
} from '@/types';
import type { ConceptPrerequisiteEdge } from '@/lib/prerequisiteGraph';
import {
  diagnosePrerequisiteGaps,
  MASTERY_READY_THRESHOLD,
  MASTERY_STRONG_THRESHOLD,
} from '@/lib/prerequisiteGraph';

export type TimeDiagnosis = 'knows_it' | 'slow_but_correct' | 'needs_support' | 'careless_error';

export type KnowledgeBucket = 'strong' | 'developing' | 'weak' | 'unstarted';

export interface ConfidenceMismatch {
  type: 'overconfident' | 'underconfident';
  count: number;
  message: string;
}

export interface BacReadinessDimension {
  key: string;
  label: string;
  score: number | null;
  evidence: string;
}

export interface KnowledgeGraphEntry {
  conceptId: string;
  conceptName: string;
  masteryScore: number | null;
  attempts: number;
  bucket: KnowledgeBucket;
}

const FAST_SECONDS = 45;
const SLOW_SECONDS = 120;

/** Classify a single attempt using time, hints, and correctness. */
export function classifyAttempt(attempt: Pick<ExerciseAttempt, 'is_correct' | 'time_spent_seconds' | 'hints_used'>): TimeDiagnosis {
  const { is_correct, time_spent_seconds: t, hints_used: hints } = attempt;
  if (!is_correct && hints > 0) return 'needs_support';
  if (is_correct && t <= FAST_SECONDS) return 'knows_it';
  if (is_correct && t > SLOW_SECONDS) return 'slow_but_correct';
  if (!is_correct && t <= FAST_SECONDS && hints === 0) return 'careless_error';
  if (!is_correct) return 'needs_support';
  return 'knows_it';
}

/** Detect over/under-confidence from attempts with student_confidence set. */
export function detectConfidenceMismatches(
  attempts: Array<Pick<ExerciseAttempt, 'is_correct' | 'student_confidence'>>,
): ConfidenceMismatch[] {
  const withConf = attempts.filter((a) => a.student_confidence != null);
  if (withConf.length < 3) return [];

  const over = withConf.filter((a) => (a.student_confidence ?? 0) >= 4 && !a.is_correct);
  const under = withConf.filter((a) => (a.student_confidence ?? 0) <= 2 && a.is_correct);

  const out: ConfidenceMismatch[] = [];
  if (over.length >= 2) {
    out.push({
      type: 'overconfident',
      count: over.length,
      message: `${over.length} réponses incorrectes malgré une confiance élevée — vérifie tes méthodes avant de valider.`,
    });
  }
  if (under.length >= 2) {
    out.push({
      type: 'underconfident',
      count: under.length,
      message: `${under.length} bonnes réponses malgré une faible confiance — tu maîtrises peut-être mieux que tu ne le penses.`,
    });
  }
  return out;
}

export function bucketMastery(score: number | null, attempts: number): KnowledgeBucket {
  if (attempts === 0 || score == null) return 'unstarted';
  if (score >= MASTERY_STRONG_THRESHOLD) return 'strong';
  if (score >= MASTERY_READY_THRESHOLD) return 'developing';
  return 'weak';
}

/** Personal knowledge graph grouped by bucket for one subject. */
export function buildKnowledgeGraph(
  conceptIds: string[],
  conceptNames: Record<string, string>,
  mastery: ConceptMastery[],
): KnowledgeGraphEntry[] {
  return conceptIds.map((conceptId) => {
    const row = mastery.find((m) => m.concept_id === conceptId);
    const score = row?.mastery_score ?? null;
    const attempts = row?.attempts ?? 0;
    return {
      conceptId,
      conceptName: conceptNames[conceptId] ?? 'Concept',
      masteryScore: attempts > 0 ? score : null,
      attempts,
      bucket: bucketMastery(score, attempts),
    };
  });
}

/** Multi-dimensional BAC readiness from real attempt + exam data. */
export function computeBacReadiness(
  subjectConceptIds: string[],
  mastery: ConceptMastery[],
  attempts: ExerciseAttempt[],
  examAttempts: ExamAttempt[],
): BacReadinessDimension[] {
  const subjectMastery = mastery.filter((m) => subjectConceptIds.includes(m.concept_id));
  const subjectAttempts = attempts.filter(
    (a) => a.concept_id && subjectConceptIds.includes(a.concept_id),
  );

  const understanding =
    subjectMastery.length > 0
      ? Math.round(subjectMastery.reduce((s, m) => s + m.mastery_score, 0) / subjectMastery.length)
      : null;

  const hardAttempts = subjectAttempts.filter((a) => {
    // proxy: longer time or hints suggest harder work — use attempts with hints or time > 60
    return a.time_spent_seconds > 60 || a.hints_used > 0;
  });
  const problemSolving =
    hardAttempts.length >= 3
      ? Math.round((hardAttempts.filter((a) => a.is_correct).length / hardAttempts.length) * 100)
      : subjectAttempts.length >= 5
        ? Math.round((subjectAttempts.filter((a) => a.is_correct).length / subjectAttempts.length) * 100)
        : null;

  const accuracy =
    subjectAttempts.length >= 3
      ? Math.round((subjectAttempts.filter((a) => a.is_correct).length / subjectAttempts.length) * 100)
      : null;

  const completedExams = examAttempts.filter((e) => e.status === 'completed' && e.percentage != null);
  const examSpeed =
    completedExams.length >= 1
      ? Math.round(
          completedExams.reduce((s, e) => {
            const pct = e.percentage ?? 0;
            const timeScore = e.time_used_seconds > 0 ? Math.min(100, Math.round((pct / 100) * 100)) : 50;
            return s + timeScore;
          }, 0) / completedExams.length,
        )
      : null;

  const recentCutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
  const recent = subjectAttempts.filter((a) => new Date(a.created_at).getTime() >= recentCutoff);
  const older = subjectAttempts.filter((a) => new Date(a.created_at).getTime() < recentCutoff);
  const recentAcc = recent.length >= 3 ? recent.filter((a) => a.is_correct).length / recent.length : null;
  const olderAcc = older.length >= 3 ? older.filter((a) => a.is_correct).length / older.length : null;
  const consistency =
    recentAcc != null && olderAcc != null
      ? Math.round(100 - Math.abs(recentAcc - olderAcc) * 100)
      : recent.length >= 5
        ? Math.round(recent.filter((a) => a.is_correct).length / recent.length * 100)
        : null;

  const weekCutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekAttempts = subjectAttempts.filter((a) => new Date(a.created_at).getTime() >= weekCutoff);
  const recentPerformance =
    weekAttempts.length >= 3
      ? Math.round((weekAttempts.filter((a) => a.is_correct).length / weekAttempts.length) * 100)
      : null;

  const dims: BacReadinessDimension[] = [
    {
      key: 'understanding',
      label: 'Compréhension',
      score: understanding,
      evidence:
        subjectMastery.length > 0
          ? `Moyenne de maîtrise sur ${subjectMastery.length} concept(s) pratiqué(s).`
          : 'Pratique des concepts pour obtenir une estimation.',
    },
    {
      key: 'problem_solving',
      label: 'Résolution de problèmes',
      score: problemSolving,
      evidence:
        hardAttempts.length >= 3
          ? `Précision sur ${hardAttempts.length} exercices exigeants.`
          : subjectAttempts.length >= 5
            ? `Précision globale sur ${subjectAttempts.length} tentatives.`
            : 'Au moins 5 tentatives nécessaires.',
    },
    {
      key: 'accuracy',
      label: 'Précision',
      score: accuracy,
      evidence:
        subjectAttempts.length >= 3
          ? `${subjectAttempts.filter((a) => a.is_correct).length}/${subjectAttempts.length} bonnes réponses.`
          : 'Au moins 3 tentatives nécessaires.',
    },
    {
      key: 'exam_speed',
      label: 'Rythme examen',
      score: examSpeed,
      evidence:
        completedExams.length >= 1
          ? `${completedExams.length} examen(s) terminé(s).`
          : 'Passe un examen complet pour mesurer le rythme.',
    },
    {
      key: 'consistency',
      label: 'Régularité',
      score: consistency,
      evidence:
        recent.length >= 3
          ? `Performance sur ${recent.length} tentatives récentes.`
          : 'Pratique régulière requise.',
    },
    {
      key: 'recent_performance',
      label: 'Performance récente',
      score: recentPerformance,
      evidence:
        weekAttempts.length >= 3
          ? `${weekAttempts.length} tentatives cette semaine.`
          : 'Au moins 3 tentatives cette semaine.',
    },
  ];

  return dims;
}

export interface RecoveryBlock {
  minutes: number;
  title: string;
  reason: string;
  action: string;
}

/** 20-minute recovery session when student is behind. */
export function buildRecoveryPlan(input: {
  dueReviews: ReviewItem[];
  weakConceptIds: string[];
  conceptNames: Record<string, string>;
  unresolvedMistakes: Mistake[];
}): RecoveryBlock[] {
  const blocks: RecoveryBlock[] = [];

  if (input.dueReviews.length > 0) {
    const name = input.conceptNames[input.dueReviews[0].concept_id] ?? 'Concept';
    blocks.push({
      minutes: 5,
      title: `Révision : ${name}`,
      reason: 'Élément en retard dans ta file de révision.',
      action: '/practice?mode=review',
    });
  } else if (input.weakConceptIds.length > 0) {
    const id = input.weakConceptIds[0];
    blocks.push({
      minutes: 5,
      title: `Rappel : ${input.conceptNames[id] ?? 'Concept'}`,
      reason: 'Concept faible — consolidation rapide.',
      action: `/practice?mode=focus&concept=${id}`,
    });
  } else {
    blocks.push({
      minutes: 5,
      title: 'Échauffement rapide',
      reason: 'Quelques questions pour reprendre le rythme.',
      action: '/practice?mode=quick',
    });
  }

  if (input.unresolvedMistakes.length > 0) {
    blocks.push({
      minutes: 10,
      title: 'Corriger une erreur récente',
      reason: `${input.unresolvedMistakes.length} erreur(s) non résolue(s).`,
      action: `/practice?mode=mistake-replay&mistake=${input.unresolvedMistakes[0].id}`,
    });
  } else if (input.weakConceptIds.length > 0) {
    const id = input.weakConceptIds[1] ?? input.weakConceptIds[0];
    blocks.push({
      minutes: 10,
      title: `Pratique ciblée : ${input.conceptNames[id] ?? 'Concept'}`,
      reason: 'Renforcement sur un point faible.',
      action: `/practice?mode=focus&concept=${id}`,
    });
  } else {
    blocks.push({
      minutes: 10,
      title: 'Pratique mixte',
      reason: 'Maintien des acquis.',
      action: '/practice?mode=mixed',
    });
  }

  blocks.push({
    minutes: 5,
    title: 'Auto-évaluation',
    reason: 'Note ta confiance — cela améliore les recommandations.',
    action: '/practice?mode=quick',
  });

  return blocks;
}

export interface TeacherInsight {
  type: 'strength' | 'weakness' | 'pattern' | 'review' | 'exam';
  title: string;
  detail: string;
}

/** Aggregate teacher-like insights from real data. */
export function generateTeacherInsights(input: {
  mastery: ConceptMastery[];
  mistakes: Mistake[];
  attempts: ExerciseAttempt[];
  reviewItems: ReviewItem[];
  examAttempts: ExamAttempt[];
  conceptNames: Record<string, string>;
  conceptPrerequisites: ConceptPrerequisiteEdge[];
}): TeacherInsight[] {
  const insights: TeacherInsight[] = [];
  const unresolved = input.mistakes.filter((m) => !m.resolved);
  const weak = [...input.mastery]
    .filter((m) => m.mastery_score < MASTERY_READY_THRESHOLD && m.attempts >= 2)
    .sort((a, b) => a.mastery_score - b.mastery_score);

  const strong = [...input.mastery]
    .filter((m) => m.mastery_score >= MASTERY_STRONG_THRESHOLD && m.attempts >= 3)
    .sort((a, b) => b.mastery_score - a.mastery_score);

  for (const s of strong.slice(0, 3)) {
    insights.push({
      type: 'strength',
      title: input.conceptNames[s.concept_id] ?? 'Concept',
      detail: `Maîtrise solide (${s.mastery_score} %) sur ${s.attempts} tentatives.`,
    });
  }

  for (const w of weak.slice(0, 3)) {
    const prereq = diagnosePrerequisiteGaps(
      w.concept_id,
      input.conceptPrerequisites,
      input.mastery,
      input.conceptNames,
    );
    insights.push({
      type: 'weakness',
      title: input.conceptNames[w.concept_id] ?? 'Concept',
      detail: prereq?.reason ?? `Maîtrise à ${w.mastery_score} % — pratique ciblée recommandée.`,
    });
  }

  const mismatches = detectConfidenceMismatches(input.attempts);
  for (const m of mismatches) {
    insights.push({ type: 'pattern', title: m.type === 'overconfident' ? 'Surconfiance' : 'Manque de confiance', detail: m.message });
  }

  const careless = input.attempts.filter((a) => classifyAttempt(a) === 'careless_error');
  if (careless.length >= 2) {
    insights.push({
      type: 'pattern',
      title: 'Erreurs d\'inattention',
      detail: `${careless.length} réponses rapides incorrectes — relis l'énoncé avant de valider.`,
    });
  }

  const due = input.reviewItems.filter((r) => new Date(r.next_review_at).getTime() <= Date.now());
  if (due.length > 0) {
    insights.push({
      type: 'review',
      title: `${due.length} révision(s) en retard`,
      detail: 'La répétition espacée protège tes acquis — commence par les plus anciennes.',
    });
  }

  const exams = input.examAttempts.filter((e) => e.status === 'completed');
  if (exams.length === 0) {
    insights.push({
      type: 'exam',
      title: 'Aucun examen complet',
      detail: 'Passe un examen d\'entraînement pour calibrer ta préparation BAC.',
    });
  } else {
    const last = exams[0];
    if ((last.percentage ?? 0) < 50) {
      insights.push({
        type: 'exam',
        title: 'Dernier examen faible',
        detail: `Score ${last.percentage?.toFixed(0)} % — consulte le rapport et le plan de rattrapage.`,
      });
    }
  }

  if (unresolved.length >= 3) {
    insights.push({
      type: 'weakness',
      title: `${unresolved.length} erreurs non résolues`,
      detail: 'Rejoue tes erreurs avant d\'ajouter de nouveaux exercices.',
    });
  }

  return insights;
}
