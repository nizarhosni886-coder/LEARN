/** Central registry for all BAC Master subjects — source of truth for Phase G metadata. */

export type SubjectFamily = 'stem' | 'tic' | 'language';

export type PedagogicalMode =
  | 'concept_viz'
  | 'concept_lab'
  | 'algo_theory'
  | 'programming'
  | 'web_lab'
  | 'database'
  | 'systems_theory'
  | 'chemistry'
  | 'language'
  /** @deprecated legacy — use algo_theory / systems_theory */
  | 'tic_theory'
  /** @deprecated legacy — use programming / web_lab */
  | 'tic_practical';

export type ContentLocale = 'fr' | 'en' | 'ar' | 'de' | 'ru';

export type PracticalEnvironment = 'python' | 'web' | 'php' | 'qt';

export type InformatiqueTrack = 'algorithmique' | 'programmation' | 'web' | 'bdd' | 'systemes';

export type ReferenceSyntax = 'pascal';

export type PracticalSyntax = 'python' | 'web' | 'sql';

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
  referenceSyntax?: ReferenceSyntax | null;
  practicalSyntax?: PracticalSyntax | null;
  informatiqueTrack?: InformatiqueTrack;
}

const STEM_BLOCKS = [
  'heading', 'explanation', 'formula', 'worked_example', 'interactive_graph',
  'interactive_simulation', 'prediction', 'summary', 'question', 'checkpoint',
  'common_mistakes', 'recognition_guide', 'source_reference',
];

const STEM_EXERCISES = ['multiple_choice', 'numeric', 'text', 'true_false', 'multi_part'];

const CHEMISTRY_BLOCKS = [
  ...STEM_BLOCKS,
  'chemical_equation', 'reaction_diagram', 'molar_calculation',
  'concentration_calculation', 'experimental_data',
];

const ALGO_THEORY_BLOCKS = [
  'heading', 'explanation', 'diagram', 'definition', 'algorithm_trace', 'pseudo_code',
  'question', 'checkpoint', 'common_mistakes', 'source_reference',
];

const ALGO_THEORY_EXERCISES = [
  'multiple_choice', 'true_false', 'text', 'diagram_label', 'trace_table', 'pseudo_code',
];

const PROGRAMMING_BLOCKS = [
  'heading', 'lab_instructions', 'code_starter', 'test_spec', 'explanation', 'source_reference',
];

const PROGRAMMING_EXERCISES = [
  'write_code', 'debug_code', 'predict_output', 'complete_code', 'refactor_code', 'text',
];

const WEB_BLOCKS = [
  'heading', 'lab_instructions', 'code_starter', 'test_spec', 'explanation', 'source_reference',
];

const DATABASE_BLOCKS = [
  'heading', 'explanation', 'diagram', 'definition', 'code_starter', 'question', 'checkpoint',
  'source_reference',
];

const DATABASE_EXERCISES = [
  'multiple_choice', 'true_false', 'text', 'write_code',
];

const SYSTEMS_BLOCKS = [
  'heading', 'explanation', 'diagram', 'definition', 'question', 'checkpoint',
  'common_mistakes', 'source_reference',
];

const LANGUAGE_BLOCKS = [
  'heading', 'vocabulary', 'grammar_rule', 'reading_passage', 'writing_prompt',
  'model_answer', 'correction_rubric', 'question', 'checkpoint', 'source_reference',
];

const LANGUAGE_EXERCISES = [
  'multiple_choice', 'true_false', 'text', 'gap_fill', 'translation',
  'writing_prompt', 'comprehension_mcq', 'correction',
];

/** Canonical order for Informatique track pills in Learn / Mistakes. */
export const INFORMATIQUE_TRACK_ORDER: InformatiqueTrack[] = [
  'algorithmique',
  'programmation',
  'web',
  'bdd',
  'systemes',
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
    slug: 'chimie',
    name: 'Chimie',
    description: 'Programme de Chimie — Baccalauréat Informatique (CNP, Tunisie).',
    family: 'stem',
    pedagogicalMode: 'chemistry',
    contentLocale: 'fr',
    assessmentModes: ['written'],
    supportedExerciseTypes: STEM_EXERCISES,
    supportedBlockTypes: CHEMISTRY_BLOCKS,
    color: '#059669',
    sortOrder: 3,
  },
  {
    slug: 'informatique-algorithmique',
    name: 'Informatique — Algorithmique & Théorie',
    description: 'Raisonnement algorithmique, traces, exercices écrits — référence Pascal (manuel CNP historique).',
    family: 'tic',
    pedagogicalMode: 'algo_theory',
    contentLocale: 'fr',
    assessmentModes: ['written'],
    supportedExerciseTypes: ALGO_THEORY_EXERCISES,
    supportedBlockTypes: ALGO_THEORY_BLOCKS,
    referenceSyntax: 'pascal',
    informatiqueTrack: 'algorithmique',
    color: '#0891b2',
    sortOrder: 4,
  },
  {
    slug: 'informatique-programmation',
    name: 'Informatique — Programmation',
    description: 'Python, tests automatisés, débogage, prédictions de sortie, Qt Designer.',
    family: 'tic',
    pedagogicalMode: 'programming',
    contentLocale: 'fr',
    assessmentModes: ['written', 'practical'],
    supportedExerciseTypes: PROGRAMMING_EXERCISES,
    supportedBlockTypes: PROGRAMMING_BLOCKS,
    practicalEnvironment: 'python',
    practicalSyntax: 'python',
    informatiqueTrack: 'programmation',
    color: '#0d9488',
    sortOrder: 5,
  },
  {
    slug: 'informatique-web',
    name: 'Informatique — Web',
    description: 'HTML, CSS, JavaScript, PHP — atelier navigateur intégré.',
    family: 'tic',
    pedagogicalMode: 'web_lab',
    contentLocale: 'fr',
    assessmentModes: ['written', 'practical'],
    supportedExerciseTypes: [...PROGRAMMING_EXERCISES, 'text'],
    supportedBlockTypes: WEB_BLOCKS,
    practicalEnvironment: 'web',
    practicalSyntax: 'web',
    informatiqueTrack: 'web',
    color: '#14b8a6',
    sortOrder: 6,
  },
  {
    slug: 'informatique-bdd',
    name: 'Informatique — Bases de données',
    description: 'Modèle relationnel, SQL, conception — Manuel CNP (Database.pdf).',
    family: 'tic',
    pedagogicalMode: 'database',
    contentLocale: 'fr',
    assessmentModes: ['written', 'practical'],
    supportedExerciseTypes: DATABASE_EXERCISES,
    supportedBlockTypes: DATABASE_BLOCKS,
    practicalSyntax: 'sql',
    informatiqueTrack: 'bdd',
    color: '#6366f1',
    sortOrder: 7,
  },
  {
    slug: 'informatique-systemes',
    name: 'Informatique — Systèmes & Réseaux',
    description: 'Architecture, systèmes d\'exploitation, réseaux, sécurité informatique.',
    family: 'tic',
    pedagogicalMode: 'systems_theory',
    contentLocale: 'fr',
    assessmentModes: ['written'],
    supportedExerciseTypes: ALGO_THEORY_EXERCISES,
    supportedBlockTypes: SYSTEMS_BLOCKS,
    informatiqueTrack: 'systemes',
    color: '#0284c7',
    sortOrder: 8,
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
    sortOrder: 9,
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
    sortOrder: 10,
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
    sortOrder: 11,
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
    sortOrder: 12,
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
    sortOrder: 13,
  },
];

export const SUBJECT_REGISTRY_BY_SLUG = Object.fromEntries(
  SUBJECT_REGISTRY.map((s) => [s.slug, s]),
) as Record<string, SubjectMeta>;

export const FAMILY_LABELS: Record<SubjectFamily, string> = {
  stem: 'Sciences',
  tic: 'Informatique',
  language: 'Langues',
};
