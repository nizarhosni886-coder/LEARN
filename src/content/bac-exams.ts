/**
 * BAC exam seed content — platform-authored exam-type problems.
 * NOT official Tunisian BAC documents. Clearly labeled for training.
 */

export interface SeedExamSubquestion {
  label: string;
  body?: string;
  question_type: 'numeric' | 'true_false' | 'text' | 'multiple_choice';
  marks: number;
  sort_order: number;
  config: Record<string, unknown>;
  solution?: string;
  hints?: string[];
}

export interface SeedExamQuestion {
  slug: string;
  label: string;
  title?: string;
  body: string;
  marks: number;
  sort_order: number;
  chapter_slugs: string[];
  concept_slugs: string[];
  explanation_text?: string;
  /** Standalone exercise slug (created + linked for individual study) */
  exercise_slug: string;
  subquestions: SeedExamSubquestion[];
}

export interface SeedExamSection {
  title: string;
  instructions?: string;
  marks: number;
  sort_order: number;
  questions: SeedExamQuestion[];
}

export interface SeedBacExam {
  slug: string;
  subject_slug: string;
  title: string;
  year: number;
  session: string;
  section?: string;
  category?: string;
  time_limit_minutes: number;
  total_marks: number;
  instructions?: string;
  source_url?: string;
  original_document?: string;
  verification_state: 'verified' | 'unknown' | 'unverified';
  content_status: 'approved' | 'draft';
  chapter_slugs: string[];
  concept_slugs: string[];
  tags: string[];
  sections: SeedExamSection[];
}

/** Exam-type BAC training paper — Math (Suites + Limites). Platform original wording. */
export const SEED_BAC_EXAMS: SeedBacExam[] = [
  {
    slug: 'bac-type-math-2022-demo',
    subject_slug: 'mathematiques',
    title: 'Examen type BAC — Mathématiques (entraînement)',
    year: 2022,
    session: 'type-bac',
    section: 'Sciences Informatiques',
    category: 'Entraînement',
    time_limit_minutes: 120,
    total_marks: 20,
    instructions:
      'Durée : 2 h — Barème indicatif. Calculatrice autorisée. Rédiger les étapes de raisonnement.',
    verification_state: 'verified',
    content_status: 'approved',
    chapter_slugs: ['suites-reelles', 'limites-fonctions'],
    concept_slugs: ['suite-arithmetique', 'convergence-limite', 'limite-point'],
    tags: ['bac-type', 'entrainement', 'math'],
    sections: [
      {
        title: 'Exercices',
        instructions: 'Répondre aux questions en justifiant chaque étape.',
        marks: 20,
        sort_order: 1,
        questions: [
          {
            slug: 'exercice-1',
            label: 'Exercice 1',
            title: 'Suites arithmétiques',
            body: 'On considère la suite arithmétique $(u_n)$ définie par $u_0 = 5$ et de raison $r = 3$.',
            marks: 6,
            sort_order: 1,
            chapter_slugs: ['suites-reelles'],
            concept_slugs: ['suite-arithmetique'],
            explanation_text:
              'Une suite arithmétique augmente (ou diminue) toujours du même nombre $r$ à chaque rang.',
            exercise_slug: 'bac-type-ex1-suites',
            subquestions: [
              {
                label: '1.a',
                body: 'Exprimer $u_n$ en fonction de $n$.',
                question_type: 'text',
                marks: 2,
                sort_order: 1,
                config: { answer: 'u_n = 5 + 3n' },
                solution: '$u_n = u_0 + nr = 5 + 3n$.',
                hints: ['Utilise $u_n = u_0 + nr$.'],
              },
              {
                label: '1.b',
                body: 'Calculer $u_{10}$.',
                question_type: 'numeric',
                marks: 2,
                sort_order: 2,
                config: { answer: '35', tolerance: 0.01 },
                solution: '$u_{10} = 5 + 30 = 35$.',
              },
              {
                label: '1.c',
                body: 'La suite $(u_n)$ est-elle croissante ?',
                question_type: 'true_false',
                marks: 2,
                sort_order: 3,
                config: { answer: true },
                solution: 'Oui, car $r = 3 > 0$.',
              },
            ],
          },
          {
            slug: 'exercice-2',
            label: 'Exercice 2',
            title: 'Limites de suites',
            body: 'Soit $(v_n)$ la suite définie par $v_n = \\dfrac{4n - 1}{2n + 3}$ pour tout $n \\in \\mathbb{N}$.',
            marks: 7,
            sort_order: 2,
            chapter_slugs: ['suites-reelles'],
            concept_slugs: ['convergence-limite'],
            explanation_text:
              'Pour une fraction rationnelle en $n$, compare les degrés du numérateur et du dénominateur.',
            exercise_slug: 'bac-type-ex2-limites-suite',
            subquestions: [
              {
                label: '2.a',
                body: 'Calculer $v_0$ et $v_1$.',
                question_type: 'numeric',
                marks: 2,
                sort_order: 1,
                config: { answer: '-0.333', tolerance: 0.05 },
                solution: '$v_0 = -\\frac{1}{3}$, $v_1 = \\frac{3}{5}$.',
                hints: ['Substitue $n = 0$ puis $n = 1$.'],
              },
              {
                label: '2.b',
                body: 'Calculer $\\lim_{n \\to +\\infty} v_n$.',
                question_type: 'numeric',
                marks: 3,
                sort_order: 2,
                config: { answer: '2', tolerance: 0.01 },
                solution: 'Degrés égaux → limite = rapport des coefficients dominants = $\\frac{4}{2} = 2$.',
              },
              {
                label: '2.c',
                body: 'La suite $(v_n)$ est convergente.',
                question_type: 'true_false',
                marks: 2,
                sort_order: 3,
                config: { answer: true },
                solution: 'Oui, elle admet une limite finie.',
              },
            ],
          },
          {
            slug: 'exercice-3',
            label: 'Exercice 3',
            title: 'Limites de fonctions',
            body: 'On considère la fonction $f$ définie sur $\\mathbb{R} \\setminus \\{2\\}$ par $f(x) = \\dfrac{x^2 - 4}{x - 2}$.',
            marks: 7,
            sort_order: 3,
            chapter_slugs: ['limites-fonctions'],
            concept_slugs: ['limite-point'],
            explanation_text: 'Forme indéterminée $\\frac{0}{0}$ : factorise le numérateur.',
            exercise_slug: 'bac-type-ex3-limites-fonction',
            subquestions: [
              {
                label: '3.a',
                body: 'Factoriser $x^2 - 4$.',
                question_type: 'text',
                marks: 2,
                sort_order: 1,
                config: { answer: '(x-2)(x+2)' },
                solution: '$x^2 - 4 = (x-2)(x+2)$ (identité remarquable).',
              },
              {
                label: '3.b',
                body: 'Calculer $\\lim_{x \\to 2} f(x)$.',
                question_type: 'numeric',
                marks: 3,
                sort_order: 2,
                config: { answer: '4', tolerance: 0.01 },
                solution: 'Après simplification : $\\lim_{x \\to 2} (x+2) = 4$.',
              },
              {
                label: '3.c',
                body: '$f$ admet une limite finie en $x = 2$.',
                question_type: 'true_false',
                marks: 2,
                sort_order: 3,
                config: { answer: true },
                solution: 'Vrai.',
              },
            ],
          },
        ],
      },
    ],
  },
];
