/** Seed language exercises for Practice / BAC prep — wired into curriculum import. */
export interface LanguageSeedExercise {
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

const SUBJECTS = ['francais', 'anglais', 'arabe', 'allemand', 'russe'] as const;

function comprehensionExercises(subject: string): LanguageSeedExercise[] {
  return [
    {
      slug: `${subject}-comp-mcq`,
      subject_slug: subject,
      concept_slug: 'comprehension-bases',
      question_type: 'multiple_choice',
      difficulty: 1,
      body: subject === 'anglais'
        ? 'The main idea of a passage is usually found by:'
        : subject === 'francais'
          ? 'La thèse d\'un texte argumentatif se repère en :'
          : 'Comprehension: identify the main idea (MCQ).',
      config: {
        options: subject === 'anglais'
          ? ['Copying the first sentence', 'Reading title, intro and conclusion', 'Ignoring the conclusion']
          : ['Recopiant la première phrase', 'Lisant titre, intro et conclusion', 'Ignorant la conclusion'],
        correctIndex: 1,
      },
      solution: '1',
      hints: ['Active reading'],
      tags: ['comprehension'],
    },
    {
      slug: `${subject}-comp-tf`,
      subject_slug: subject,
      concept_slug: 'comprehension-exercices',
      question_type: 'true_false',
      difficulty: 1,
      body: subject === 'francais'
        ? 'Un bon résumé peut recopier des phrases entières du texte.'
        : subject === 'anglais'
          ? 'A good summary may copy whole sentences from the passage.'
          : 'Summary must use your own words.',
      config: {},
      solution: 'false',
      tags: ['comprehension', 'summary'],
    },
  ];
}

function grammarExercises(subject: string): LanguageSeedExercise[] {
  return [
    {
      slug: `${subject}-gram-mcq`,
      subject_slug: subject,
      concept_slug: 'grammaire-bases',
      question_type: 'multiple_choice',
      difficulty: 2,
      body: subject === 'francais'
        ? 'Avec l\'auxiliaire être, le participe passé s\'accorde avec :'
        : subject === 'anglais'
          ? 'Present perfect uses:'
          : 'Grammar MCQ from textbook.',
      config: {
        options: subject === 'francais'
          ? ['Le COD', 'Le sujet', 'Le complément circonstanciel']
          : subject === 'anglais'
            ? ['have/has + past participle', 'did + base verb', 'will + past participle']
            : ['Option A', 'Option B', 'Option C'],
        correctIndex: subject === 'francais' || subject === 'anglais' ? 1 : 0,
      },
      solution: subject === 'francais' || subject === 'anglais' ? '1' : '0',
      tags: ['grammar'],
    },
    {
      slug: `${subject}-gram-tf`,
      subject_slug: subject,
      concept_slug: 'grammaire-exercices',
      question_type: 'true_false',
      difficulty: 1,
      body: subject === 'francais'
        ? 'Toute correction grammaticale doit être justifiée par une règle.'
        : 'Grammar corrections should name the rule used.',
      config: {},
      solution: 'true',
      tags: ['grammar'],
    },
  ];
}

function expressionExercises(subject: string): LanguageSeedExercise[] {
  return [
    {
      slug: `${subject}-expr-text`,
      subject_slug: subject,
      concept_slug: 'expression-bases',
      question_type: 'text',
      difficulty: 2,
      body: subject === 'francais'
        ? 'Rédigez une introduction (80–100 mots) pour le sujet : « La lecture est-elle utile au lycéen ? »'
        : subject === 'anglais'
          ? 'Write an introduction (80–100 words) for: « Is reading still useful for teenagers? »'
          : 'Write a structured introduction for the chapter writing prompt.',
      config: {
        rubric: ['Clear thesis', 'Hook/amorce', 'Formal register'],
        minWords: 60,
      },
      solution: subject === 'francais'
        ? 'Introduction avec amorce, problématique et annonce du plan — voir corrigé modèle dans la leçon.'
        : 'Introduction with hook, thesis and outline — see model answer in lesson.',
      hints: ['Plan before writing', 'One idea per paragraph'],
      tags: ['writing'],
    },
    {
      slug: `${subject}-expr-tf`,
      subject_slug: subject,
      concept_slug: 'expression-exercices',
      question_type: 'true_false',
      difficulty: 1,
      body: 'Each body paragraph should develop one main idea.',
      config: {},
      solution: 'true',
      tags: ['writing'],
    },
  ];
}

function bacExercises(subject: string): LanguageSeedExercise[] {
  return [
    {
      slug: `${subject}-bac-mcq`,
      subject_slug: subject,
      concept_slug: 'bac-bases',
      question_type: 'multiple_choice',
      difficulty: 2,
      body: subject === 'francais'
        ? 'À l\'épreuve combinée BAC, la première étape recommandée est :'
        : 'In a combined BAC paper, the recommended first step is:',
      config: {
        options: subject === 'francais'
          ? ['Rédiger immédiatement', 'Lire et annoter le texte', 'Recopier le texte']
          : ['Start writing immediately', 'Read and annotate the passage', 'Copy vocabulary lists'],
        correctIndex: 1,
      },
      solution: '1',
      tags: ['bac', 'exam'],
    },
    {
      slug: `${subject}-bac-tf`,
      subject_slug: subject,
      concept_slug: 'bac-exercices',
      question_type: 'true_false',
      difficulty: 1,
      body: subject === 'francais'
        ? 'La relecture finale est optionnelle au BAC.'
        : 'Final proofreading is optional in BAC exams.',
      config: {},
      solution: 'false',
      tags: ['bac'],
    },
  ];
}

export const LANGUAGE_EXERCISES: LanguageSeedExercise[] = SUBJECTS.flatMap((s) => [
  ...comprehensionExercises(s),
  ...grammarExercises(s),
  ...expressionExercises(s),
  ...bacExercises(s),
]);

export function exercisesForLanguageConcept(subjectSlug: string, conceptSlug: string): LanguageSeedExercise[] {
  return LANGUAGE_EXERCISES.filter(
    (e) => e.subject_slug === subjectSlug && e.concept_slug === conceptSlug,
  );
}
