import type { ImportPayload, ImportExercise } from '@/lib/import/schema';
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
  buildAlgorithmiqueLesson,
  buildSystemsLesson,
  buildProgrammingLesson,
  buildWebLabLesson,
  buildDatabaseLesson,
  buildChemistryLesson,
} from './skeleton-lesson';
import { buildLanguageLesson } from './language-pedagogy';
import { informatiqueAlgorithmiqueChapters } from './informatique-algorithmique';
import { informatiqueSystemesChapters } from './informatique-systemes';
import { informatiqueProgrammationChapters } from './informatique-programmation';
import { informatiqueWebChapters } from './informatique-web';
import { informatiqueBddChapters } from './informatique-bdd';
import { chimieChapters } from './chimie';
import { CHIMIE_EXERCISES } from './chimie-exercises';
import { LANGUAGE_EXERCISES } from './languages/language-exercises';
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
    slug: 'chimie',
    name: 'Chimie',
    description: 'Programme de Chimie — Baccalauréat Informatique (CNP, chimie.pdf).',
    color: '#059669',
    chapters: chimieChapters,
  },
  {
    slug: 'informatique-algorithmique',
    name: 'Informatique — Algorithmique & Théorie',
    description: 'Raisonnement algorithmique — référence Pascal (manuel CNP historique).',
    color: '#0891b2',
    chapters: informatiqueAlgorithmiqueChapters,
  },
  {
    slug: 'informatique-programmation',
    name: 'Informatique — Programmation',
    description: 'Python, tests, débogage, Qt Designer.',
    color: '#0d9488',
    chapters: informatiqueProgrammationChapters,
  },
  {
    slug: 'informatique-web',
    name: 'Informatique — Web',
    description: 'HTML, CSS, JavaScript, PHP — atelier navigateur.',
    color: '#14b8a6',
    chapters: informatiqueWebChapters,
  },
  {
    slug: 'informatique-bdd',
    name: 'Informatique — Bases de données',
    description: 'Modèle relationnel, SQL, conception — Manuel CNP (Database.pdf).',
    color: '#6366f1',
    chapters: informatiqueBddChapters,
  },
  {
    slug: 'informatique-systemes',
    name: 'Informatique — Systèmes & Réseaux',
    description: 'Architecture, OS, réseaux, sécurité.',
    color: '#0284c7',
    chapters: informatiqueSystemesChapters,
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

function exercisesForConcept(subjectSlug: string, conceptSlug: string): ImportExercise[] {
  const seeds = [
    ...LANGUAGE_EXERCISES.filter(
      (e) => e.subject_slug === subjectSlug && e.concept_slug === conceptSlug,
    ),
    ...CHIMIE_EXERCISES.filter(
      (e) => e.subject_slug === subjectSlug && e.concept_slug === conceptSlug,
    ),
  ];
  return seeds.map((e) => ({
    slug: e.slug,
    question_type: e.question_type,
    difficulty: e.difficulty,
    body: e.body,
    config: e.config,
    solution: e.solution,
    hints: e.hints,
    tags: e.tags,
  }));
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
    return buildLanguageLesson(concept, chapterName);
  }
  if (meta?.pedagogicalMode === 'chemistry') {
    return buildChemistryLesson(concept, chapterName);
  }
  if (meta?.pedagogicalMode === 'algo_theory') {
    return buildAlgorithmiqueLesson(concept);
  }
  if (meta?.pedagogicalMode === 'systems_theory') {
    return buildSystemsLesson(concept);
  }
  if (meta?.pedagogicalMode === 'programming') {
    return buildProgrammingLesson(concept);
  }
  if (meta?.pedagogicalMode === 'web_lab') {
    return buildWebLabLesson(concept);
  }
  if (meta?.pedagogicalMode === 'database') {
    return buildDatabaseLesson(concept);
  }
  if (meta?.pedagogicalMode === 'tic_practical') {
    return buildProgrammingLesson(concept);
  }
  if (meta?.family === 'tic' || meta?.pedagogicalMode === 'tic_theory') {
    return buildSkeletonLesson(concept);
  }
  return buildConceptLesson(concept, chapterName).map((b) => ({
    block_type: b.block_type,
    sort_order: b.sort_order,
    data: b.data,
  }));
}

function subjectMetadata(slug: string): Record<string, unknown> {
  const meta = SUBJECT_REGISTRY_BY_SLUG[slug];
  if (!meta) return {};
  return {
    reference_syntax: meta.referenceSyntax ?? null,
    practical_syntax: meta.practicalSyntax ?? null,
    informatique_track: meta.informatiqueTrack ?? null,
  };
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
        metadata: subjectMetadata(subject.slug),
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
              exercises: exercisesForConcept(subject.slug, concept.slug),
            })),
          })),
        })),
      };
    }),
  };
}

export { subjects, stableId, PLATFORM_SOURCE_ID };
