/** Seed chemistry exercises for Practice / BAC prep. */
export interface ChimieSeedExercise {
  slug: string;
  subject_slug: string;
  concept_slug: string;
  question_type: string;
  difficulty: number;
  body: string;
  config: Record<string, unknown>;
  solution?: string;
  hints?: string[];
  tags?: string[];
}

export const CHIMIE_EXERCISES: ChimieSeedExercise[] = [
  {
    slug: 'chim-n-dosage',
    subject_slug: 'chimie',
    concept_slug: 'dosage-acide-base',
    question_type: 'numeric',
    difficulty: 2,
    body: 'On titre 20 mL de HCl 0,10 mol·L⁻¹ avec NaOH 0,10 mol·L⁻¹. Quel volume de base (mL) à l\'équivalence ?',
    config: { tolerance: 0.5 },
    solution: '20',
    hints: ['Stœchiométrie 1:1 → n_acide = n_base', 'V_base = n / C_base'],
  },
  {
    slug: 'chim-C-dilution',
    subject_slug: 'chimie',
    concept_slug: 'concentration',
    question_type: 'numeric',
    difficulty: 2,
    body: 'On dilue 10 mL d\'une solution C₁=1,0 mol·L⁻¹ jusqu\'à V₂=100 mL. Calcule C₂ (mol·L⁻¹).',
    config: { tolerance: 0.01 },
    solution: '0.1',
    hints: ['C₁V₁ = C₂V₂', 'Convertir mL en L si besoin'],
  },
  {
    slug: 'chim-n-masse',
    subject_slug: 'chimie',
    concept_slug: 'mesure-physique',
    question_type: 'numeric',
    difficulty: 1,
    body: 'Quelle quantité de matière (mol) dans m = 8,8 g de CO₂ ? (M = 44 g·mol⁻¹)',
    config: { tolerance: 0.01 },
    solution: '0.2',
  },
  {
    slug: 'chim-electrolyse-tf',
    subject_slug: 'chimie',
    concept_slug: 'electrolyse-base',
    question_type: 'true_false',
    difficulty: 1,
    body: 'Lors d\'une électrolyse, la réduction se produit à la cathode.',
    config: {},
    solution: 'true',
  },
  {
    slug: 'chim-alcool-mcq',
    subject_slug: 'chimie',
    concept_slug: 'oxydation-menagee',
    question_type: 'multiple_choice',
    difficulty: 2,
    body: 'L\'oxydation ménagée d\'un alcool **secondaire** donne principalement :',
    config: { options: ['Un aldéhyde', 'Une cétone', 'Un éther', 'Un alcane'], correctIndex: 1 },
    solution: '1',
  },
];
