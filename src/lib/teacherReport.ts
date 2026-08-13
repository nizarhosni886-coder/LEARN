import type { ExamAnswer, ExamAttempt, ExamSet, ConceptMastery, ExerciseAttempt } from '@/types';
import type { RecoveryBlock } from '@/lib/diagnostics';
import { classifyAttempt, detectConfidenceMismatches } from '@/lib/diagnostics';

export interface ExamTeacherReport {
  score: number;
  percentage: number;
  totalMarks: number;
  timeUsedMinutes: number;
  timeLimitMinutes: number | null;
  marksLost: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  conceptScores: Array<{ conceptId: string; conceptName: string; correct: number; total: number; pct: number }>;
  diagnosis: string;
  recoveryPlan: RecoveryBlock[];
  hintsUsed: number;
  avgTimePerAnswer: number;
}

export interface ExamReportInput {
  exam: ExamSet;
  attempt: ExamAttempt;
  answers: ExamAnswer[];
  conceptNames: Record<string, string>;
  questionConceptMap: Record<string, string | null>;
  mastery: ConceptMastery[];
  weakConceptIds: string[];
}

/** Post-exam diagnostic report from real attempt data. */
export function buildExamTeacherReport(input: ExamReportInput): ExamTeacherReport {
  const { exam, attempt, answers, conceptNames, questionConceptMap, mastery, weakConceptIds } = input;

  const correctCount = answers.filter((a) => a.is_correct === true).length;
  const incorrectCount = answers.filter((a) => a.is_correct === false).length;
  const unansweredCount = answers.filter((a) => a.answer == null || a.answer === '').length;
  const score = attempt.score ?? 0;
  const percentage = attempt.percentage ?? 0;
  const marksLost = Math.max(0, exam.total_marks - score);
  const timeUsedMinutes = Math.round(attempt.time_used_seconds / 60);
  const avgTime =
    answers.length > 0
      ? Math.round(answers.reduce((s, a) => s + a.time_spent_seconds, 0) / answers.length)
      : 0;

  const byConcept = new Map<string, { correct: number; total: number }>();
  for (const ans of answers) {
    const qId = ans.question_id ?? ans.subquestion_id;
    if (!qId) continue;
    const conceptId = questionConceptMap[qId];
    if (!conceptId) continue;
    const row = byConcept.get(conceptId) ?? { correct: 0, total: 0 };
    row.total += 1;
    if (ans.is_correct) row.correct += 1;
    byConcept.set(conceptId, row);
  }

  const conceptScores = Array.from(byConcept.entries())
    .map(([conceptId, { correct, total }]) => ({
      conceptId,
      conceptName: conceptNames[conceptId] ?? 'Concept',
      correct,
      total,
      pct: total > 0 ? Math.round((correct / total) * 100) : 0,
    }))
    .sort((a, b) => a.pct - b.pct);

  const weakConcepts = conceptScores.filter((c) => c.pct < 60);
  let diagnosis: string;
  if (percentage >= 80) {
    diagnosis = 'Excellente performance globale. Consolide les rares points faibles avant le prochain examen.';
  } else if (weakConcepts.length > 0) {
    const names = weakConcepts.slice(0, 2).map((c) => c.conceptName).join(', ');
    diagnosis = `Les pertes de points concernent surtout : ${names}. Priorise la révision de ces concepts avant un nouvel examen.`;
  } else if (unansweredCount > answers.length * 0.2) {
    diagnosis = 'Beaucoup de questions laissées sans réponse — travaille la gestion du temps et la stratégie d\'examen.';
  } else {
    diagnosis = 'Performance mitigée — alterne révision de cours et exercices ciblés sur tes erreurs.';
  }

  const recoveryPlan: RecoveryBlock[] = [];
  if (weakConcepts.length > 0) {
    recoveryPlan.push({
      minutes: 20,
      title: `Prérequis & bases : ${weakConcepts[0].conceptName}`,
      reason: `Seulement ${weakConcepts[0].pct} % sur les questions liées à ce concept.`,
      action: `/practice?mode=focus&concept=${weakConcepts[0].conceptId}`,
    });
  } else if (weakConceptIds.length > 0) {
    recoveryPlan.push({
      minutes: 20,
      title: `Renforcer : ${conceptNames[weakConceptIds[0]] ?? 'Concept faible'}`,
      reason: 'Maîtrise faible détectée avant l\'examen.',
      action: `/practice?mode=focus&concept=${weakConceptIds[0]}`,
    });
  }

  recoveryPlan.push({
    minutes: 30,
    title: 'Pratique ciblée',
    reason: 'Exercices adaptés à tes erreurs récentes.',
    action: '/practice?mode=weakness',
  });

  recoveryPlan.push({
    minutes: 25,
    title: 'Exercice type BAC',
    reason: 'Application en conditions proches de l\'examen.',
    action: '/exams',
  });

  return {
    score,
    percentage,
    totalMarks: exam.total_marks,
    timeUsedMinutes,
    timeLimitMinutes: exam.time_limit_minutes,
    marksLost,
    correctCount,
    incorrectCount,
    unansweredCount,
    conceptScores,
    diagnosis,
    recoveryPlan,
    hintsUsed: 0,
    avgTimePerAnswer: avgTime,
  };
}

/** Narrative for full student diagnostic (#94). */
export function buildStudentDiagnosticSummary(input: {
  mastery: ConceptMastery[];
  attempts: ExerciseAttempt[];
  examAttempts: ExamAttempt[];
  conceptNames: Record<string, string>;
}): string[] {
  const lines: string[] = [];
  const practiced = input.mastery.filter((m) => m.attempts > 0);

  if (practiced.length === 0) {
    lines.push('Tu n\'as pas encore assez de données — commence par une session de pratique ou une leçon.');
    return lines;
  }

  const avg = Math.round(practiced.reduce((s, m) => s + m.mastery_score, 0) / practiced.length);
  lines.push(`Maîtrise moyenne sur ${practiced.length} concept(s) pratiqué(s) : ${avg} %.`);

  const mismatches = detectConfidenceMismatches(input.attempts);
  for (const m of mismatches) lines.push(m.message);

  const slow = input.attempts.filter((a) => a.is_correct && classifyAttempt(a) === 'slow_but_correct');
  if (slow.length >= 3) {
    lines.push(`${slow.length} réponses correctes mais lentes — tu comprends, mais la vitesse peut progresser.`);
  }

  const exams = input.examAttempts.filter((e) => e.status === 'completed');
  if (exams.length > 0) {
    const best = [...exams].sort((a, b) => (b.percentage ?? 0) - (a.percentage ?? 0))[0];
    lines.push(`Meilleur score examen : ${best.percentage?.toFixed(0)} %.`);
  }

  return lines;
}
