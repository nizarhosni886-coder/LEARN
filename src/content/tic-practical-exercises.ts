/** Demo TIC practical exercises — platform training, not official BAC. */

export interface TicSeedExercise {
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

export const TIC_PRACTICAL_EXERCISES: TicSeedExercise[] = [
  {
    slug: 'py-hello-stdout',
    subject_slug: 'tic-pratique',
    concept_slug: 'python-base',
    question_type: 'write_code',
    difficulty: 1,
    body: 'Écris un programme Python qui affiche exactement `Bonjour BAC` (sans guillemets).',
    config: {
      environment: 'python',
      starter_code: '# Utilise print()\n',
      tests: [
        { id: 't1', name: 'Sortie exacte', type: 'stdout_equals', expected: 'Bonjour BAC' },
      ],
    },
    solution: 'print("Bonjour BAC")',
    hints: ['La fonction print() affiche du texte.'],
    tags: ['python', 'lab-demo'],
  },
  {
    slug: 'py-sum-loop',
    subject_slug: 'tic-pratique',
    concept_slug: 'python-base',
    question_type: 'write_code',
    difficulty: 2,
    body: 'Calcule et affiche la somme des entiers de 1 à 5 (résultat attendu : 15).',
    config: {
      environment: 'python',
      starter_code: 'total = 0\n# complète la boucle\nfor i in range(1, 6):\n    pass\nprint(total)\n',
      tests: [
        { id: 't1', name: 'Somme 1..5', type: 'stdout_equals', expected: '15' },
      ],
    },
    hints: ['range(1, 6) produit 1, 2, 3, 4, 5.'],
  },
  {
    slug: 'py-debug-off-by-one',
    subject_slug: 'tic-pratique',
    concept_slug: 'python-base',
    question_type: 'debug_code',
    difficulty: 2,
    body: 'Ce code devrait afficher les carrés de 1 à 3 (1, 4, 9). Corrige la boucle.',
    config: {
      environment: 'python',
      broken_code: 'for i in range(1, 3):\n    print(i * i)\n',
      tests: [
        { id: 't1', name: 'Trois lignes', type: 'stdout_equals', expected: '1\n4\n9' },
      ],
    },
  },
  {
    slug: 'py-predict-range',
    subject_slug: 'tic-pratique',
    concept_slug: 'python-base',
    question_type: 'predict_output',
    difficulty: 1,
    body: 'Sans exécuter sur papier, prédit la sortie exacte de ce programme :',
    config: {
      environment: 'python',
      predict_code: 'print(list(range(2, 5)))',
      predict_answer: '[2, 3, 4]',
    },
    solution: '[2, 3, 4]',
  },
  {
    slug: 'web-hello-dom',
    subject_slug: 'tic-pratique',
    concept_slug: 'html-css',
    question_type: 'write_code',
    difficulty: 2,
    body: 'Modifie le HTML pour que `#app` affiche le texte **Hello Web**.',
    config: {
      environment: 'web',
      starter_html: '<div id="app"></div>',
      starter_css: '#app { font-family: sans-serif; }',
      starter_js: '// optionnel',
      tests: [
        { id: 't1', name: 'Texte dans #app', type: 'js_dom_text', expected: '#app|Hello Web' },
      ],
    },
    hints: ['Place le texte à l\'intérieur de la div #app.'],
  },
  {
    slug: 'web-button-color',
    subject_slug: 'tic-pratique',
    concept_slug: 'javascript-base',
    question_type: 'write_code',
    difficulty: 3,
    body: 'Style le bouton avec un fond bleu (`background: #2563eb`) via CSS.',
    config: {
      environment: 'web',
      starter_html: '<button id="btn">Clique</button>',
      starter_css: '/* ajoute le style du bouton */',
      starter_js: '',
      tests: [
        { id: 't1', name: 'Règle CSS présente', type: 'html_contains', expected: '#2563eb' },
        { id: 't2', name: 'Bouton présent', type: 'html_contains', expected: 'id="btn"' },
      ],
    },
  },
  {
    slug: 'php-predict-echo',
    subject_slug: 'tic-pratique',
    concept_slug: 'php-base',
    question_type: 'predict_output',
    difficulty: 2,
    body: 'Prédit la sortie de ce script PHP (exercice papier — pas d\'exécution serveur) :',
    config: {
      environment: 'php',
      predict_code: '<?php\n$x = 3;\necho $x * 4;\n?>',
      predict_answer: '12',
    },
    solution: '12',
  },
];
