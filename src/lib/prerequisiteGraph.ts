import type { ConceptMastery } from '@/types';

export interface ConceptPrerequisiteEdge {
  concept_id: string;
  prerequisite_concept_id: string;
  strength: number;
}

export interface ChapterPrerequisiteEdge {
  chapter_id: string;
  prerequisite_chapter_id: string;
}

export type ReadinessStatus = 'ready' | 'partial' | 'blocked' | 'unknown';

export interface PrerequisiteGap {
  conceptId: string;
  conceptName: string;
  masteryScore: number;
  strength: number;
}

export interface PrerequisiteDiagnosis {
  targetConceptId: string;
  targetConceptName: string;
  targetMastery: number;
  weakPrerequisites: PrerequisiteGap[];
  reason: string;
}

export const MASTERY_READY_THRESHOLD = 60;
export const MASTERY_STRONG_THRESHOLD = 80;

/** Build adjacency: concept → its direct prerequisites */
export function buildPrerequisiteMap(
  edges: ConceptPrerequisiteEdge[],
): Map<string, ConceptPrerequisiteEdge[]> {
  const map = new Map<string, ConceptPrerequisiteEdge[]>();
  for (const edge of edges) {
    const list = map.get(edge.concept_id) ?? [];
    list.push(edge);
    map.set(edge.concept_id, list);
  }
  return map;
}

function masteryScore(mastery: ConceptMastery[], conceptId: string): number {
  return mastery.find((m) => m.concept_id === conceptId)?.mastery_score ?? 0;
}

/** Whether direct prerequisites are satisfied for learning/practice. */
export function getConceptReadiness(
  conceptId: string,
  edges: ConceptPrerequisiteEdge[],
  mastery: ConceptMastery[],
): ReadinessStatus {
  const prereqs = edges.filter((e) => e.concept_id === conceptId);
  if (prereqs.length === 0) return 'unknown';

  const scores = prereqs.map((e) => ({
    score: masteryScore(mastery, e.prerequisite_concept_id),
    strength: e.strength,
  }));

  const essential = scores.filter((_, i) => prereqs[i].strength >= 3);
  const standard = scores.filter((_, i) => prereqs[i].strength >= 2);

  if (essential.some((s) => s.score < MASTERY_READY_THRESHOLD)) return 'blocked';
  if (standard.some((s) => s.score < MASTERY_READY_THRESHOLD)) return 'partial';
  if (scores.every((s) => s.score >= MASTERY_STRONG_THRESHOLD)) return 'ready';
  return 'partial';
}

/** If prerequisites are weak, return the weakest prereq concept id instead of target. */
export function redirectToWeakestPrerequisite(
  targetConceptId: string,
  prerequisiteConceptIds: string[],
  mastery: ConceptMastery[],
): string {
  if (prerequisiteConceptIds.length === 0) return targetConceptId;
  const weak = prerequisiteConceptIds
    .map((id) => ({ id, score: masteryScore(mastery, id) }))
    .filter((x) => x.score < MASTERY_READY_THRESHOLD)
    .sort((a, b) => a.score - b.score);
  return weak[0]?.id ?? targetConceptId;
}

/** Find weak prerequisites for a struggling concept — used for teacher-like recommendations. */
export function diagnosePrerequisiteGaps(
  targetConceptId: string,
  edges: ConceptPrerequisiteEdge[],
  mastery: ConceptMastery[],
  conceptNames: Record<string, string>,
): PrerequisiteDiagnosis | null {
  const prereqs = edges.filter((e) => e.concept_id === targetConceptId);
  if (prereqs.length === 0) return null;

  const targetMastery = masteryScore(mastery, targetConceptId);
  const weakPrerequisites: PrerequisiteGap[] = prereqs
    .map((e) => ({
      conceptId: e.prerequisite_concept_id,
      conceptName: conceptNames[e.prerequisite_concept_id] ?? 'Prérequis',
      masteryScore: masteryScore(mastery, e.prerequisite_concept_id),
      strength: e.strength,
    }))
    .filter((p) => p.masteryScore < MASTERY_READY_THRESHOLD)
    .sort((a, b) => a.masteryScore - b.masteryScore || b.strength - a.strength);

  if (weakPrerequisites.length === 0) return null;

  const weakest = weakPrerequisites[0];
  const reason =
    targetMastery < MASTERY_READY_THRESHOLD
      ? `Ta maîtrise de « ${conceptNames[targetConceptId] ?? 'ce concept'} » (${targetMastery} %) est liée à un prérequis faible : « ${weakest.conceptName} » (${weakest.masteryScore} %).`
      : `Avant d'aller plus loin, consolide « ${weakest.conceptName} » (${weakest.masteryScore} % de maîtrise).`;

  return {
    targetConceptId,
    targetConceptName: conceptNames[targetConceptId] ?? 'Concept',
    targetMastery,
    weakPrerequisites,
    reason,
  };
}

/** Pick the best prerequisite review for a weak concept the student is struggling with. */
export function findPrerequisiteReviewTarget(
  weakConceptIds: string[],
  edges: ConceptPrerequisiteEdge[],
  mastery: ConceptMastery[],
  conceptNames: Record<string, string>,
): PrerequisiteDiagnosis | null {
  for (const conceptId of weakConceptIds) {
    const diagnosis = diagnosePrerequisiteGaps(conceptId, edges, mastery, conceptNames);
    if (diagnosis && diagnosis.weakPrerequisites.length > 0) return diagnosis;
  }
  return null;
}

/** Chapter-level: names of prerequisite chapters still weak (avg concept mastery). */
export function getWeakChapterPrerequisites(
  chapterId: string,
  chapterEdges: ChapterPrerequisiteEdge[],
  chapterConceptIds: Record<string, string[]>,
  mastery: ConceptMastery[],
  chapterNames: Record<string, string>,
): Array<{ chapterId: string; name: string; avgMastery: number }> {
  const prereqChapterIds = chapterEdges
    .filter((e) => e.chapter_id === chapterId)
    .map((e) => e.prerequisite_chapter_id);

  return prereqChapterIds
    .map((prereqId) => {
      const conceptIds = chapterConceptIds[prereqId] ?? [];
      const rows = mastery.filter((m) => conceptIds.includes(m.concept_id));
      const avg =
        rows.length > 0
          ? Math.round(rows.reduce((s, m) => s + m.mastery_score, 0) / rows.length)
          : 0;
      return { chapterId: prereqId, name: chapterNames[prereqId] ?? 'Chapitre', avgMastery: avg };
    })
    .filter((p) => p.avgMastery < MASTERY_READY_THRESHOLD && (chapterConceptIds[p.chapterId]?.length ?? 0) > 0)
    .sort((a, b) => a.avgMastery - b.avgMastery);
}
