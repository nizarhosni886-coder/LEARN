import type { ChapterDef, ConceptDef, SubjectDef } from './types';
import type { CurriculumReferenceMap } from './reference-types';
import { getReferenceChapter, manualPageRange } from './reference-types';

import mathMapJson from './reference/math-curriculum-map.json';
import physicsMapJson from './reference/physics-curriculum-map.json';
import chimieMapJson from './reference/chimie-curriculum-map.json';
import programationMapJson from './reference/programation-curriculum-map.json';
import idkMapJson from './reference/idk-curriculum-map.json';
import databaseMapJson from './reference/database-curriculum-map.json';
import frenchMapJson from './reference/french-curriculum-map.json';
import englishMapJson from './reference/english-curriculum-map.json';
import arabeMapJson from './reference/arabe-curriculum-map.json';
import germanMapJson from './reference/german-curriculum-map.json';
import russianMapJson from './reference/russian-curriculum-map.json';

const MAP_BY_SUBJECT_SLUG: Record<string, CurriculumReferenceMap> = {
  mathematiques: mathMapJson as CurriculumReferenceMap,
  physique: physicsMapJson as CurriculumReferenceMap,
  chimie: chimieMapJson as CurriculumReferenceMap,
  'informatique-algorithmique': programationMapJson as CurriculumReferenceMap,
  'informatique-web': idkMapJson as CurriculumReferenceMap,
  'informatique-bdd': databaseMapJson as CurriculumReferenceMap,
  francais: frenchMapJson as CurriculumReferenceMap,
  anglais: englishMapJson as CurriculumReferenceMap,
  arabe: arabeMapJson as CurriculumReferenceMap,
  allemand: germanMapJson as CurriculumReferenceMap,
  russe: russianMapJson as CurriculumReferenceMap,
};

function mapForSubject(slug: string): CurriculumReferenceMap | undefined {
  return MAP_BY_SUBJECT_SLUG[slug];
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
            (pageRange ? `\n\nRéférence : ${ref?.sourceDocument ?? refMap.sourceDocument.title}, ${pageRange}.` : ''),
          sourceDocument: ref?.sourceDocument,
          manualPageStart: ref?.manualPageStart ?? undefined,
          manualPageEnd: ref?.manualPageEnd ?? undefined,
          topics: chapter.topics.map((topic) => ({
            ...topic,
            concepts: topic.concepts.map((concept) =>
              enrichConcept(concept, ref?.sourceDocument ?? refMap.sourceDocument.title, pageRange),
            ),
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
      verificationState: concept.pedagogy.verificationState ?? 'manual',
    },
  };
}

export { MAP_BY_SUBJECT_SLUG, mathMapJson as mathMap, physicsMapJson as physicsMap };
