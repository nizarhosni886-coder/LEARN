import type { ChapterDef, ConceptDef, SubjectDef } from './types';
import type { CurriculumReferenceMap } from './reference-types';
import { getReferenceChapter, manualPageRange } from './reference-types';

import mathMapJson from './reference/math-curriculum-map.json';
import physicsMapJson from './reference/physics-curriculum-map.json';

const mathMap = mathMapJson as CurriculumReferenceMap;
const physicsMap = physicsMapJson as CurriculumReferenceMap;

function mapForSubject(slug: string): CurriculumReferenceMap | undefined {
  if (slug === 'mathematiques') return mathMap;
  if (slug === 'physique') return physicsMap;
  return undefined;
}

/** Attach official manual page references to chapter/concept metadata. */
export function applyReferenceMetadata(subjects: SubjectDef[]): SubjectDef[] {
  return subjects.map((subject) => {
    const refMap = mapForSubject(subject.slug);
    if (!refMap) return subject;

    return {
      ...subject,
      chapters: subject.chapters.map((chapter) => {
        const ref = getReferenceChapter(refMap, chapter.slug);
        const pageRange = manualPageRange(ref?.manualPageStart ?? null, ref?.manualPageEnd ?? null);

        return {
          ...chapter,
          description:
            chapter.description +
            (pageRange ? `\n\nRéférence : ${ref?.sourceDocument ?? ''}, ${pageRange}.` : ''),
          topics: chapter.topics.map((topic) => ({
            ...topic,
            concepts: topic.concepts.map((concept) => enrichConcept(concept, ref?.sourceDocument, pageRange)),
          })),
        };
      }),
    };
  });
}

function enrichConcept(
  concept: ConceptDef,
  sourceDocument: string | undefined,
  pageRange: string | undefined,
): ConceptDef {
  if (!sourceDocument || !pageRange) return concept;
  return {
    ...concept,
    pedagogy: {
      ...concept.pedagogy,
      sourceDocument,
      sourcePages: pageRange,
    },
  };
}

export { mathMap, physicsMap };
