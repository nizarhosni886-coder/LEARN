import type { ChapterDef } from './types';
import { mergeChimiePedagogy } from './chimie-pedagogy';

function skConcept(slug: string, name: string, description: string) {
  return mergeChimiePedagogy({
    slug,
    name,
    description,
    skills: [{ slug: `${slug}-skill`, name }],
    pedagogy: {
      intro: description,
      conceptual: description,
      formal: '',
      prediction: { question: '', hint: '', explanation: '' },
      workedExample: { title: '', steps: [] },
      practice: {
        question: '',
        questionType: 'true_false' as const,
        answer: true,
        explanation: '',
      },
      commonMistakes: [],
      recognition: '',
      bacApplication: '',
      synthesis: [],
      checkpoint: {
        question: '',
        questionType: 'true_false' as const,
        answer: true,
        explanation: '',
      },
      sourceDocument: 'Manuel officiel — Chimie 4ème SI (CNP, Tunisie)',
    },
  });
}

function chapter(slug: string, name: string, description: string, concepts: ReturnType<typeof skConcept>[]): ChapterDef {
  return {
    slug,
    name,
    description,
    topics: [{ slug: `${slug}-topic`, name, description, concepts }],
  };
}

/** From chimie.pdf sommaire — CNP 4ème SI Sciences de l'informatique. */
export const chimieChapters: ChapterDef[] = [
  chapter(
    'quantite-matiere-reaction',
    'Quantité de matière — réaction chimique',
    'Dosage acide-base, équivalence, oxydoréduction (Manuel CNP, thème I, ch. 1).',
    [
      skConcept('dosage-acide-base', 'Dosage acide-base', 'Réaction acide fort / base forte, équivalence.'),
      skConcept('oxydoreduction-dosage', 'Dosage par oxydoréduction', 'Quantité de matière via réaction redox.'),
    ],
  ),
  chapter(
    'quantite-matiere-mesure',
    'Quantité de matière — mesure physique',
    'Détermination par mesure d\'une grandeur physique (Manuel CNP, thème I, ch. 2).',
    [
      skConcept('mesure-physique', 'Mesure et quantité de matière', 'Lien entre grandeur mesurée et n, m, V.'),
      skConcept('concentration', 'Concentration et solutions', 'C, dilutions, préparation de solutions.'),
    ],
  ),
  chapter(
    'electrolyse',
    'Électrolyse',
    'Phénomène d\'électrolyse, électrodes, accumulateurs (Manuel CNP, thème I, ch. 4).',
    [
      skConcept('electrolyse-base', 'Électrolyse', 'Réaction imposée, sens du courant.'),
      skConcept('accumulateurs', 'Accumulateurs', 'Charge, décharge, applications.'),
    ],
  ),
  chapter(
    'alcools',
    'Alcools aliphatiques saturés',
    'Structure, nomenclature, propriétés (Manuel CNP, chimie organique, ch. 5).',
    [
      skConcept('alcools-structure', 'Structure des alcools', 'Groupe OH, nomenclature.'),
      skConcept('alcools-proprietes', 'Propriétés et réactivité', 'Solubilité, tests caractéristiques.'),
    ],
  ),
  chapter(
    'oxydation-alcools',
    'Oxydation ménagée des alcools',
    'Oxydants, produits de réaction (Manuel CNP, ch. 6).',
    [
      skConcept('oxydation-menagee', 'Oxydation ménagée', 'Alcool → aldéhyde / acide selon conditions.'),
      skConcept('applications-alcools', 'Applications BAC', 'Synthèse et identification.'),
    ],
  ),
];
