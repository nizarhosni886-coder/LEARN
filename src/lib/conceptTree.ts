import { supabase } from '@/lib/supabase';
import type { ConceptMastery } from '@/types';

export interface ConceptTreeNode {
  conceptId: string;
  conceptSlug: string;
  conceptName: string;
  topicId: string;
  chapterId: string;
  chapterName: string;
  subjectId: string;
  subjectName: string;
}

let cache: ConceptTreeNode[] | null = null;
let cacheTime = 0;
const CACHE_MS = 5 * 60 * 1000;

export async function fetchConceptTree(force = false): Promise<ConceptTreeNode[]> {
  if (!force && cache && Date.now() - cacheTime < CACHE_MS) return cache;

  const { data: concepts, error: cErr } = await supabase.from('concepts').select('id, slug, name, topic_id');
  if (cErr) throw cErr;
  const { data: topics, error: tErr } = await supabase.from('topics').select('id, chapter_id');
  if (tErr) throw tErr;
  const { data: chapters, error: chErr } = await supabase.from('chapters').select('id, name, subject_id');
  if (chErr) throw chErr;
  const { data: subjects, error: sErr } = await supabase.from('subjects').select('id, name');
  if (sErr) throw sErr;

  const topicMap = new Map((topics ?? []).map((t) => [t.id, t.chapter_id]));
  const chapterMap = new Map((chapters ?? []).map((c) => [c.id, { subjectId: c.subject_id, name: c.name }]));
  const subjectMap = new Map((subjects ?? []).map((s) => [s.id, s.name]));

  cache = (concepts ?? []).map((c) => {
    const chapterId = topicMap.get(c.topic_id) ?? '';
    const chapterInfo = chapterMap.get(chapterId);
    const subjectId = chapterInfo?.subjectId ?? '';
    return {
      conceptId: c.id,
      conceptSlug: c.slug,
      conceptName: c.name,
      topicId: c.topic_id,
      chapterId,
      chapterName: chapterInfo?.name ?? '',
      subjectId,
      subjectName: subjectMap.get(subjectId) ?? '',
    };
  });
  cacheTime = Date.now();
  return cache;
}

export function buildConceptMaps(tree: ConceptTreeNode[]) {
  const conceptNames: Record<string, string> = {};
  const conceptSubjects: Record<string, string> = {};
  const subjectConcepts: Record<string, string[]> = {};

  tree.forEach((n) => {
    conceptNames[n.conceptId] = n.conceptName;
    conceptSubjects[n.conceptId] = n.subjectId;
    if (!subjectConcepts[n.subjectId]) subjectConcepts[n.subjectId] = [];
    subjectConcepts[n.subjectId].push(n.conceptId);
  });

  return { conceptNames, conceptSubjects, subjectConcepts };
}

export function buildChapterConceptMap(tree: ConceptTreeNode[]): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  tree.forEach((n) => {
    if (!map[n.chapterId]) map[n.chapterId] = [];
    map[n.chapterId].push(n.conceptId);
  });
  return map;
}

export function buildChapterNames(tree: ConceptTreeNode[]): Record<string, string> {
  const map: Record<string, string> = {};
  tree.forEach((n) => {
    map[n.chapterId] = n.chapterName;
  });
  return map;
}

export function subjectMasteryStats(
  subjectId: string,
  subjectConcepts: Record<string, string[]>,
  mastery: ConceptMastery[],
): { avg: number; mastered: number; needsReview: number } {
  const ids = new Set(subjectConcepts[subjectId] ?? []);
  const rows = mastery.filter((m) => ids.has(m.concept_id));
  if (rows.length === 0) return { avg: 0, mastered: 0, needsReview: 0 };
  const avg = Math.round(rows.reduce((s, m) => s + m.mastery_score, 0) / rows.length);
  return {
    avg,
    mastered: rows.filter((m) => m.mastery_score >= 80).length,
    needsReview: rows.filter((m) => m.mastery_score < 60).length,
  };
}

export function invalidateConceptTreeCache() {
  cache = null;
}
