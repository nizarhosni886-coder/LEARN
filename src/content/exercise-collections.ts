import type { ImportExercise } from '@/lib/import/schema';

/** Standalone exercise with concept reference by slug (within subject). */
export interface SeedExercise extends ImportExercise {
  slug: string;
  subject_slug: string;
  concept_slug: string;
}

export interface SeedCollectionItem {
  exercise_slug: string;
  label?: string;
  part_group?: string;
  sort_order: number;
}

export interface SeedCollection {
  slug: string;
  subject_slug: string;
  title: string;
  description?: string;
  source_type: 'series' | 'devoir_controle' | 'devoir_synthese' | 'lycee' | 'teacher';
  source_year?: number;
  author?: string;
  intended_duration_minutes?: number;
  difficulty?: number;
  chapter_slugs?: string[];
  concept_slugs?: string[];
  tags?: string[];
  content_status?: 'approved' | 'unreviewed' | 'reviewed';
  items: SeedCollectionItem[];
}

/** Approved starter exercises + collections for Math (Suites, Limites). */
export const SEED_EXERCISES: SeedExercise[] = [
  {
    slug: 'suite-arith-01',
    subject_slug: 'mathematiques',
    concept_slug: 'suite-arithmetique',
    question_type: 'numeric',
    difficulty: 2,
    body: 'Une suite arithmétique $(u_n)$ a $u_0 = 3$ et raison $r = 5$. Calcule $u_7$.',
    config: { answer: '38' },
    solution: '$u_7 = u_0 + 7r = 3 + 35 = 38$.',
    solution_steps: ['$u_n = u_0 + nr$', '$u_7 = 3 + 7 \\times 5 = 38$'],
    hints: ['Utilise $u_n = u_0 + nr$.'],
    content_status: 'approved',
    source_type: 'series',
    estimated_seconds: 120,
  },
  {
    slug: 'suite-geo-01',
    subject_slug: 'mathematiques',
    concept_slug: 'suite-geometrique',
    question_type: 'numeric',
    difficulty: 2,
    body: 'Une suite géométrique $(v_n)$ a $v_0 = 2$ et raison $q = 3$. Calcule $v_4$.',
    config: { answer: '162' },
    solution: '$v_4 = 2 \\times 3^4 = 162$.',
    hints: ['$v_n = v_0 \\cdot q^n$.'],
    content_status: 'approved',
    source_type: 'series',
    estimated_seconds: 120,
  },
  {
    slug: 'suite-limite-01',
    subject_slug: 'mathematiques',
    concept_slug: 'convergence-limite',
    question_type: 'numeric',
    difficulty: 3,
    body: 'Calcule $\\lim_{n \\to +\\infty} \\dfrac{2n+1}{n+3}$.',
    config: { answer: '2', tolerance: 0.01 },
    solution: '$\\lim = 2$ (degrés égaux, rapport des coefficients dominants).',
    content_status: 'approved',
    source_type: 'series',
    estimated_seconds: 180,
  },
  {
    slug: 'limite-point-01',
    subject_slug: 'mathematiques',
    concept_slug: 'limite-point',
    question_type: 'numeric',
    difficulty: 3,
    body: 'Calcule $\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$.',
    config: { answer: '4', tolerance: 0.01 },
    solution: 'Forme $\\frac{0}{0}$ : factorise $x^2-4=(x-2)(x+2)$ → limite $= 4$.',
    content_status: 'approved',
    source_type: 'series',
    estimated_seconds: 180,
  },
  {
    slug: 'limite-infini-01',
    subject_slug: 'mathematiques',
    concept_slug: 'limite-infini',
    question_type: 'true_false',
    difficulty: 2,
    body: '$\\lim_{x \\to +\\infty} \\dfrac{1}{x} = 0$. Vrai ou faux ?',
    config: { answer: true },
    solution: 'Vrai.',
    content_status: 'approved',
    source_type: 'series',
    estimated_seconds: 60,
  },
  {
    slug: 'suite-exam-multi-01',
    subject_slug: 'mathematiques',
    concept_slug: 'convergence-limite',
    question_type: 'multi_part',
    difficulty: 4,
    body: 'On considère la suite $(u_n)$ définie par $u_n = \\dfrac{3n+1}{n+2}$ pour tout $n \\in \\mathbb{N}$.',
    config: {
      parts: [
        {
          label: '1.a',
          question_type: 'numeric',
          body: 'Calcule $u_0$ et $u_1$.',
          answer: '0.5',
          tolerance: 0.01,
        },
        {
          label: '1.b',
          question_type: 'numeric',
          body: 'Calcule $\\lim_{n \\to +\\infty} u_n$.',
          answer: '3',
          tolerance: 0.01,
        },
        {
          label: '1.c',
          question_type: 'true_false',
          body: 'La suite $(u_n)$ est convergente.',
          answer: true,
        },
      ],
    },
    solution: 'a) $u_0=\\frac{1}{2}$, $u_1=\\frac{4}{3}$ — b) limite 3 — c) convergente.',
    content_status: 'approved',
    source_type: 'devoir_controle',
    estimated_seconds: 300,
  },
];

export const SEED_COLLECTIONS: SeedCollection[] = [
  {
    slug: 'serie-01-suites',
    subject_slug: 'mathematiques',
    title: 'Série 01 — Suites réelles',
    description: 'Suites arithmétiques, géométriques et limites de suites — niveau lycée.',
    source_type: 'series',
    source_year: 2025,
    intended_duration_minutes: 25,
    difficulty: 2,
    chapter_slugs: ['suites-reelles'],
    concept_slugs: ['suite-arithmetique', 'suite-geometrique', 'convergence-limite'],
    tags: ['suites', 'bac-prep'],
    content_status: 'approved',
    items: [
      { exercise_slug: 'suite-arith-01', label: 'Exercice 1', sort_order: 1 },
      { exercise_slug: 'suite-geo-01', label: 'Exercice 2', sort_order: 2 },
      { exercise_slug: 'suite-limite-01', label: 'Exercice 3', sort_order: 3 },
      { exercise_slug: 'suite-exam-multi-01', label: 'Exercice 4', part_group: 'A', sort_order: 4 },
    ],
  },
  {
    slug: 'serie-02-limites',
    subject_slug: 'mathematiques',
    title: 'Série 02 — Limites de fonctions',
    description: 'Limites en un point et à l\'infini — entraînement ciblé.',
    source_type: 'series',
    source_year: 2025,
    intended_duration_minutes: 20,
    difficulty: 3,
    chapter_slugs: ['limites-fonctions'],
    concept_slugs: ['limite-point', 'limite-infini'],
    tags: ['limites'],
    content_status: 'approved',
    items: [
      { exercise_slug: 'limite-point-01', label: 'Exercice 1', sort_order: 1 },
      { exercise_slug: 'limite-infini-01', label: 'Exercice 2', sort_order: 2 },
    ],
  },
];
