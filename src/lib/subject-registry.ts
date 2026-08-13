/** Central registry for all BAC Master subjects — source of truth for Phase G metadata. */

export type SubjectFamily = 'stem' | 'tic' | 'language';

export type PedagogicalMode =
  | 'concept_viz'
  | 'concept_lab'
  | 'tic_theory'
  | 'tic_practical'
  | 'language';

export type ContentLocale = 'fr' | 'en' | 'ar' | 'de' | 'ru';

export type PracticalEnvironment = 'python' | 'web' | 'php' | 'qt';

export interface SubjectMeta {
  slug: string;
  name: string;
  description: string;
  family: SubjectFamily;
  pedagogicalMode: PedagogicalMode;
  contentLocale: ContentLocale;
  assessmentModes: string[];
  supportedExerciseTypes: string[];
  supportedBlockTypes: string[];
  practicalEnvironment?: PracticalEnvironment | null;
  color: string;
  sortOrder: number;
}

const STEM_BLOCKS = [
  'heading', 'explanation', 'formula', 'worked_example', 'interactive_graph',
  'interactive_simulation', 'prediction', 'summary', 'question', 'checkpoint',
  'common_mistakes', 'recognition_guide', 'source_reference',
];

const STEM_EXERCISES = ['multiple_choice', 'numeric', 'text', 'true_false', 'multi_part'];

const TIC_THEORY_BLOCKS = [
  'heading', 'explanation', 'diagram', 'definition', 'algorithm_trace', 'pseudo_code',
  'question', 'checkpoint', 'common_mistakes', 'source_reference',
];

const TIC_THEORY_EXERCISES = [
  'multiple_choice', 'true_false', 'text', 'diagram_label', 'trace_table', 'pseudo_code',
];

const TIC_PRACTICAL_BLOCKS = [
  'heading', 'lab_instructions', 'code_starter', 'test_spec', 'explanation', 'source_reference',
];

const TIC_PRACTICAL_EXERCISES = [
  'write_code', 'debug_code', 'predict_output', 'complete_code', 'refactor_code', 'text',
];

const LANGUAGE_BLOCKS = [
  'heading', 'vocabulary', 'grammar_rule', 'reading_passage', 'writing_prompt',
  'model_answer', 'correction_rubric', 'question', 'checkpoint', 'source_reference',
];

const LANGUAGE_EXERCISES = [
  'multiple_choice', 'true_false', 'text', 'gap_fill', 'translation',
  'writing_prompt', 'comprehension_mcq', 'correction',
];

export const SUBJECT_REGISTRY: SubjectMeta[] = [
  {
    slug: 'mathematiques',
    name: 'Mathématiques',
    description: 'Programme de Mathématiques — Baccalauréat Informatique (Tunisie).',
    family: 'stem',
    pedagogicalMode: 'concept_viz',
    contentLocale: 'fr',
    assessmentModes: ['written'],
    supportedExerciseTypes: STEM_EXERCISES,
    supportedBlockTypes: STEM_BLOCKS,
    color: '#2563eb',
    sortOrder: 1,
  },
  {
    slug: 'physique',
    name: 'Physique',
    description: 'Programme de Physique — Baccalauréat Informatique (Tunisie).',
    family: 'stem',
    pedagogicalMode: 'concept_lab',
    contentLocale: 'fr',
    assessmentModes: ['written'],
    supportedExerciseTypes: STEM_EXERCISES,
    supportedBlockTypes: STEM_BLOCKS,
    color: '#7c3aed',
    sortOrder: 2,
  },
  {
    slug: 'tic-theorie',
    name: 'TIC — Théorie',
    description: 'Informatique théorique : architecture, réseaux, bases de données, sécurité.',
    family: 'tic',
    pedagogicalMode: 'tic_theory',
    contentLocale: 'fr',
    assessmentModes: ['written'],
    supportedExerciseTypes: TIC_THEORY_EXERCISES,
    supportedBlockTypes: TIC_THEORY_BLOCKS,
    color: '#0891b2',
    sortOrder: 3,
  },
  {
    slug: 'tic-pratique',
    name: 'TIC — Pratique',
    description: 'Programmation et projets : Python, Web, PHP, Qt Designer.',
    family: 'tic',
    pedagogicalMode: 'tic_practical',
    contentLocale: 'fr',
    assessmentModes: ['written', 'practical'],
    supportedExerciseTypes: TIC_PRACTICAL_EXERCISES,
    supportedBlockTypes: TIC_PRACTICAL_BLOCKS,
    practicalEnvironment: 'python',
    color: '#0d9488',
    sortOrder: 4,
  },
  {
    slug: 'francais',
    name: 'Français',
    description: 'Langue française — compréhension, grammaire, expression, préparation BAC.',
    family: 'language',
    pedagogicalMode: 'language',
    contentLocale: 'fr',
    assessmentModes: ['written', 'oral'],
    supportedExerciseTypes: LANGUAGE_EXERCISES,
    supportedBlockTypes: LANGUAGE_BLOCKS,
    color: '#dc2626',
    sortOrder: 5,
  },
  {
    slug: 'anglais',
    name: 'English',
    description: 'English language — reading, grammar, writing, BAC preparation.',
    family: 'language',
    pedagogicalMode: 'language',
    contentLocale: 'en',
    assessmentModes: ['written', 'oral'],
    supportedExerciseTypes: LANGUAGE_EXERCISES,
    supportedBlockTypes: LANGUAGE_BLOCKS,
    color: '#ea580c',
    sortOrder: 6,
  },
  {
    slug: 'arabe',
    name: 'العربية',
    description: 'اللغة العربية — فهم، قواعد، تعبير، تحضير للبكالوريا.',
    family: 'language',
    pedagogicalMode: 'language',
    contentLocale: 'ar',
    assessmentModes: ['written', 'oral'],
    supportedExerciseTypes: LANGUAGE_EXERCISES,
    supportedBlockTypes: LANGUAGE_BLOCKS,
    color: '#16a34a',
    sortOrder: 7,
  },
  {
    slug: 'allemand',
    name: 'Deutsch',
    description: 'Deutsche Sprache — Lesen, Grammatik, Schreiben, BAC-Vorbereitung.',
    family: 'language',
    pedagogicalMode: 'language',
    contentLocale: 'de',
    assessmentModes: ['written', 'oral'],
    supportedExerciseTypes: LANGUAGE_EXERCISES,
    supportedBlockTypes: LANGUAGE_BLOCKS,
    color: '#ca8a04',
    sortOrder: 8,
  },
  {
    slug: 'russe',
    name: 'Русский',
    description: 'Русский язык — чтение, грамматика, письмо, подготовка к BAC.',
    family: 'language',
    pedagogicalMode: 'language',
    contentLocale: 'ru',
    assessmentModes: ['written', 'oral'],
    supportedExerciseTypes: LANGUAGE_EXERCISES,
    supportedBlockTypes: LANGUAGE_BLOCKS,
    color: '#9333ea',
    sortOrder: 9,
  },
];

export const SUBJECT_REGISTRY_BY_SLUG = Object.fromEntries(
  SUBJECT_REGISTRY.map((s) => [s.slug, s]),
) as Record<string, SubjectMeta>;

export const FAMILY_LABELS: Record<SubjectFamily, string> = {
  stem: 'Sciences',
  tic: 'TIC',
  language: 'Langues',
};
