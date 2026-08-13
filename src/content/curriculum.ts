import type { ImportPayload } from '@/lib/import/schema';
import { buildConceptLesson } from './lesson-builder';
import { stableId, PLATFORM_SOURCE_ID } from './stable-id';
import type { SubjectDef, ConceptDef } from './types';
import { mathChaptersPart1 } from './math-part1';
import { mathChaptersPart2 } from './math-part2';
import { physicsChapters } from './physics';
import { applyReferenceMetadata } from './apply-reference';
import {
  ALL_CHAPTER_PREREQUISITES,
  CONCEPT_PREREQUISITES,
} from './prerequisite-graph';
import { SUBJECT_REGISTRY_BY_SLUG } from '@/lib/subject-registry';
import {
  buildSkeletonLesson,
  buildTicPracticalIntro,
  buildLanguageSkeletonLesson,
} from './skeleton-lesson';
import { ticTheoryChapters, ticPracticalChapters } from './tic';
import {
  frenchChapters,
  englishChapters,
  arabicChapters,
  germanChapters,
  russianChapters,
} from './languages';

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
  {
    slug: 'tic-theorie',
    name: 'TIC — Théorie',
    description: 'Informatique théorique — Baccalauréat Informatique (Tunisie).',
    color: '#0891b2',
    chapters: ticTheoryChapters,
  },
  {
    slug: 'tic-pratique',
    name: 'TIC — Pratique',
    description: 'Programmation et projets — Baccalauréat Informatique (Tunisie).',
    color: '#0d9488',
    chapters: ticPracticalChapters,
  },
  {
    slug: 'francais',
    name: 'Français',
    description: 'Langue française — Baccalauréat Informatique (Tunisie).',
    color: '#dc2626',
    chapters: frenchChapters,
  },
  {
    slug: 'anglais',
    name: 'English',
    description: 'English language — Baccalauréat Informatique (Tunisie).',
    color: '#ea580c',
    chapters: englishChapters,
  },
  {
    slug: 'arabe',
    name: 'العربية',
    description: 'اللغة العربية — Baccalauréat Informatique (Tunisie).',
    color: '#16a34a',
    chapters: arabicChapters,
  },
  {
    slug: 'allemand',
    name: 'Deutsch',
    description: 'Deutsche Sprache — Baccalauréat Informatique (Tunisie).',
    color: '#ca8a04',
    chapters: germanChapters,
  },
  {
    slug: 'russe',
    name: 'Русский',
    description: 'Русский язык — Baccalauréat Informatique (Tunisie).',
    color: '#9333ea',
    chapters: russianChapters,
  },
];

const subjects = applyReferenceMetadata(rawSubjects);

function chapterPrereqSlugs(subjectSlug: string, chapterSlug: string): string[] {
  const def = ALL_CHAPTER_PREREQUISITES.find(
    (p) => p.subjectSlug === subjectSlug && p.chapterSlug === chapterSlug,
  );
  return def?.requiresChapterSlugs ?? [];
}

function conceptPrereqSlugs(subjectSlug: string, conceptSlug: string): string[] {
  const def = CONCEPT_PREREQUISITES.find(
    (p) => p.subjectSlug === subjectSlug && p.conceptSlug === conceptSlug,
  );
  return def?.requiresConceptSlugs ?? [];
}

function buildLessonBlocks(subjectSlug: string, concept: ConceptDef, chapterName: string) {
  const meta = SUBJECT_REGISTRY_BY_SLUG[subjectSlug];
  if (meta?.pedagogicalMode === 'language') {
    return buildLanguageSkeletonLesson(concept);
  }
  if (meta?.pedagogicalMode === 'tic_practical') {
    return buildTicPracticalIntro(concept);
  }
  if (meta?.family === 'tic') {
    return buildSkeletonLesson(concept);
  }
  return buildConceptLesson(concept, chapterName).map((b) => ({
    block_type: b.block_type,
    sort_order: b.sort_order,
    data: b.data,
  }));
}

/** Convert curriculum definitions to admin import payload. */
export function buildCurriculumImportPayload(): ImportPayload {
  return {
    version: 1,
    source: {
      name: 'BAC Master — curriculum officiel (structure chapitres)',
      type: 'platform',
      is_official: false,
    },
    subjects: subjects.map((subject) => {
      const meta = SUBJECT_REGISTRY_BY_SLUG[subject.slug];
      return {
        slug: subject.slug,
        name: subject.name,
        description: subject.description,
        color: subject.color,
        is_demo: false,
        sort_order: meta?.sortOrder,
        subject_family: meta?.family,
        pedagogical_mode: meta?.pedagogicalMode,
        content_locale: meta?.contentLocale,
        assessment_modes: meta?.assessmentModes,
        supported_exercise_types: meta?.supportedExerciseTypes,
        supported_block_types: meta?.supportedBlockTypes,
        practical_environment: meta?.practicalEnvironment ?? null,
        chapters: subject.chapters.map((chapter, ci) => ({
          slug: chapter.slug,
          name: chapter.name,
          description: chapter.description,
          prerequisites_text: chapter.prerequisites,
          prerequisite_chapter_slugs: chapterPrereqSlugs(subject.slug, chapter.slug),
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
              prerequisite_concept_slugs: conceptPrereqSlugs(subject.slug, concept.slug),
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
                  blocks: buildLessonBlocks(subject.slug, concept, chapter.name).map((b) => ({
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
      };
    }),
  };
}

export { subjects, stableId, PLATFORM_SOURCE_ID };
