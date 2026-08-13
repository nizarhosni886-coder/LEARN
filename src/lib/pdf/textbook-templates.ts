/** Admin wizard templates — chapter defs aligned to curriculum-map-defs.cjs */
import type { TextbookTemplate } from '@/lib/pdf/textbook-proposal';

export interface TextbookTemplateDef {
  id: TextbookTemplate;
  label: string;
  subjectSlug: string;
  subjectName: string;
  sourceDocument: string;
  ocrLikely?: boolean;
  chapters: Array<{ slug: string; name: string; manualStart: number }>;
}

export const TEXTBOOK_TEMPLATES: TextbookTemplateDef[] = [
  {
    id: 'chemistry',
    label: 'Chimie (CNP)',
    subjectSlug: 'chimie',
    subjectName: 'Chimie',
    sourceDocument: 'Manuel officiel — Chimie 4ème SI (CNP, Tunisie)',
    chapters: [
      { slug: 'quantite-matiere-reaction', name: 'Quantité de matière — réaction chimique', manualStart: 7 },
      { slug: 'quantite-matiere-mesure', name: 'Quantité de matière — mesure physique', manualStart: 45 },
      { slug: 'electrolyse', name: 'Électrolyse', manualStart: 95 },
      { slug: 'alcools', name: 'Alcools aliphatiques saturés', manualStart: 130 },
      { slug: 'oxydation-alcools', name: 'Oxydation ménagée des alcools', manualStart: 165 },
    ],
  },
  {
    id: 'algo_theory',
    label: 'Algorithmique (Pascal CNP)',
    subjectSlug: 'informatique-algorithmique',
    subjectName: 'Informatique — Algorithmique & Théorie',
    sourceDocument: 'Manuel officiel — Algorithmique et programmation 4ème SI (CNP, Pascal)',
    chapters: [
      { slug: 'enregistrements-fichiers', name: 'Enregistrements et fichiers', manualStart: 7 },
      { slug: 'recursivite', name: 'Récursivité', manualStart: 73 },
      { slug: 'algorithmes-tri', name: 'Algorithmes de tri', manualStart: 95 },
      { slug: 'algorithmes-recurrents', name: 'Algorithmes récurrents', manualStart: 123 },
      { slug: 'algorithmes-arithmetique', name: 'Algorithmes d\'arithmétique', manualStart: 151 },
      { slug: 'algorithmes-approximation', name: 'Algorithmes d\'approximation', manualStart: 187 },
      { slug: 'algorithmes-avances', name: 'Algorithmes avancés', manualStart: 213 },
    ],
  },
  {
    id: 'web_lab',
    label: 'Web (HTML/CSS/JS/PHP)',
    subjectSlug: 'informatique-web',
    subjectName: 'Informatique — Web',
    sourceDocument: 'Cours professeur — STI/TIC Web (idk.pdf)',
    chapters: [
      { slug: 'html5-css', name: 'HTML5 et CSS', manualStart: 2 },
      { slug: 'css3-animations', name: 'CSS3 — animations', manualStart: 28 },
      { slug: 'javascript', name: 'JavaScript', manualStart: 36 },
      { slug: 'php', name: 'PHP', manualStart: 137 },
    ],
  },
  {
    id: 'database',
    label: 'Bases de données',
    subjectSlug: 'informatique-bdd',
    subjectName: 'Informatique — Bases de données',
    sourceDocument: 'Database.pdf (structure manuelle — OCR en attente)',
    ocrLikely: true,
    chapters: [
      { slug: 'modele-relationnel', name: 'Modèle relationnel', manualStart: 1 },
      { slug: 'normalisation', name: 'Normalisation', manualStart: 40 },
      { slug: 'sql-fondamental', name: 'SQL fondamental', manualStart: 80 },
      { slug: 'sql-avance', name: 'SQL avancé', manualStart: 120 },
      { slug: 'conception-bdd', name: 'Conception de base de données', manualStart: 160 },
      { slug: 'tp-pratiques', name: 'TP pratiques SQL', manualStart: 200 },
      { slug: 'transactions-securite', name: 'Transactions et intégrité', manualStart: 240 },
    ],
  },
  {
    id: 'language',
    label: 'Langue (français)',
    subjectSlug: 'francais',
    subjectName: 'Français',
    sourceDocument: 'Manuel officiel — Français BAC',
    chapters: [
      { slug: 'comprehension', name: 'Compréhension', manualStart: 1 },
      { slug: 'grammaire', name: 'Grammaire', manualStart: 30 },
      { slug: 'expression', name: 'Expression écrite', manualStart: 60 },
      { slug: 'bac', name: 'Préparation BAC', manualStart: 90 },
    ],
  },
];

export function getTextbookTemplate(id: TextbookTemplate): TextbookTemplateDef | undefined {
  return TEXTBOOK_TEMPLATES.find((t) => t.id === id);
}
