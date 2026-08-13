import type { ImportPayload } from '@/lib/import/schema';
import { buildConceptLesson } from './lesson-builder';
import { stableId, PLATFORM_SOURCE_ID } from './stable-id';
import type { SubjectDef } from './types';
import { mathChaptersPart1 } from './math-part1';
import { mathChaptersPart2 } from './math-part2';
import { physicsChapters } from './physics';
import { applyReferenceMetadata } from './apply-reference';

const rawSubjects: SubjectDef[] = [
  {
    slug: 'mathematiques',
    name: 'Mathématiques',
    description: 'Programme de Mathématiques — Baccalauréat Informatique (Tunisie).',
    color: '#2563eb',
    chapters: [...mathChaptersPart1, ...mathChaptersPart2],
  },
  {
    slug: 'physique',
    name: 'Physique',
    description: 'Programme de Physique — Baccalauréat Informatique (Tunisie).',
    color: '#7c3aed',
    chapters: physicsChapters,
  },
];

const subjects = applyReferenceMetadata(rawSubjects);

/** Convert curriculum definitions to admin import payload. */
export function buildCurriculumImportPayload(): ImportPayload {
  return {
    version: 1,
    source: {
      name: 'BAC Master — curriculum officiel (structure chapitres)',
      type: 'platform',
      is_official: false,
    },
    subjects: subjects.map((subject) => ({
      slug: subject.slug,
      name: subject.name,
      description: subject.description,
      color: subject.color,
      is_demo: false,
      chapters: subject.chapters.map((chapter, ci) => ({
        slug: chapter.slug,
        name: chapter.name,
        description: chapter.description,
        is_demo: false,
        sort_order: ci + 1,
        topics: chapter.topics.map((topic, ti) => ({
          slug: topic.slug,
          name: topic.name,
          description: topic.description,
          is_demo: false,
          sort_order: ti + 1,
          concepts: topic.concepts.map((concept, coi) => ({
            slug: concept.slug,
            name: concept.name,
            description: concept.description,
            is_demo: false,
            sort_order: coi + 1,
            recognition_guide: concept.pedagogy.recognition,
            bac_application: concept.pedagogy.bacApplication,
            source_document: concept.pedagogy.sourceDocument,
            source_pages: concept.pedagogy.sourcePages,
            skills: concept.skills.map((s) => ({
              slug: s.slug,
              name: s.name,
              description: s.description,
            })),
            lessons: [
              {
                slug: 'cours-principal',
                title: concept.name,
                summary: concept.description,
                estimated_minutes: 20,
                is_demo: false,
                blocks: buildConceptLesson(concept, chapter.name).map((b) => ({
                  block_type: b.block_type,
                  sort_order: b.sort_order,
                  data: b.data,
                  is_demo: false,
                })),
              },
            ],
            exercises: [],
          })),
        })),
      })),
    })),
  };
}

export { subjects, stableId, PLATFORM_SOURCE_ID };
