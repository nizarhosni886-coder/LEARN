/** Chemistry lab sim mapping — aligned to chimie.pdf chapters. */
import type { SimConfig } from '@/lib/sim/types';

export interface ChimieLabEntry {
  conceptSlug: string;
  chapterSlug: string;
  simType: string;
  title: string;
  investigation: string[];
  controls?: SimConfig['controls'];
}

export const CHIMIE_LAB_INDEX: ChimieLabEntry[] = [
  {
    conceptSlug: 'dosage-acide-base',
    chapterSlug: 'quantite-matiere-reaction',
    simType: 'titration_curve',
    title: 'Courbe de titrage acide-base',
    investigation: [
      'Repère le volume à l\'équivalence sur la courbe pH = f(V).',
      'Observe le saut de pH au voisinage de l\'équivalence.',
      'Relie le volume équivalent à n = C·V.',
    ],
    controls: [
      { key: 'C_acid', label: 'C acide (mol·L⁻¹)', min: 0.05, max: 0.2, step: 0.01, default: 0.1 },
      { key: 'V_acid', label: 'V acide (mL)', min: 10, max: 30, step: 1, default: 20 },
      { key: 'C_base', label: 'C base (mol·L⁻¹)', min: 0.05, max: 0.2, step: 0.01, default: 0.1 },
    ],
  },
  {
    conceptSlug: 'concentration',
    chapterSlug: 'quantite-matiere-mesure',
    simType: 'concentration_dilution',
    title: 'Dilution et concentration',
    investigation: [
      'Vérifie C₁V₁ = C₂V₂ lors d\'une dilution.',
      'Calcule n avant et après dilution.',
    ],
    controls: [
      { key: 'C1', label: 'C₁ (mol·L⁻¹)', min: 0.1, max: 2, step: 0.1, default: 1 },
      { key: 'V1', label: 'V₁ (mL)', min: 5, max: 50, step: 5, default: 10 },
      { key: 'V2', label: 'V₂ final (mL)', min: 20, max: 200, step: 10, default: 100 },
    ],
  },
  {
    conceptSlug: 'electrolyse-base',
    chapterSlug: 'electrolyse',
    simType: 'electrolysis_cell',
    title: 'Cellule d\'électrolyse',
    investigation: [
      'Identifie anode (oxydation) et cathode (réduction).',
      'Change le sens du courant et observe les demi-réactions.',
    ],
    controls: [
      { key: 'I', label: 'Intensité (A)', min: 0.1, max: 2, step: 0.1, default: 0.5 },
      { key: 't', label: 'Temps (min)', min: 1, max: 30, step: 1, default: 10 },
    ],
  },
  {
    conceptSlug: 'alcools-proprietes',
    chapterSlug: 'alcools',
    simType: 'alcohol_tests',
    title: 'Tests caractéristiques des alcools',
    investigation: [
      'Associe chaque test (Na, oxydant ménager) au résultat attendu.',
      'Distingue alcool primaire, secondaire, tertiaire.',
    ],
  },
  {
    conceptSlug: 'oxydation-menagee',
    chapterSlug: 'oxydation-alcools',
    simType: 'oxidation_pathway',
    title: 'Voies d\'oxydation ménagée',
    investigation: [
      'Prévois le produit (aldéhyde, cétone, acide) selon le type d\'alcool.',
      'Justifie pourquoi un alcool tertiaire ne s\'oxyde pas facilement.',
    ],
  },
  {
    conceptSlug: 'oxydoreduction-dosage',
    chapterSlug: 'quantite-matiere-reaction',
    simType: 'titration_curve',
    title: 'Dosage redox — courbe et équivalence',
    investigation: [
      'Relie le volume à l\'équivalence au transfert d\'électrons.',
      'Compare avec un dosage acide-base (même logique stœchiométrique).',
    ],
    controls: [
      { key: 'C_acid', label: 'C oxydant (mol·L⁻¹)', min: 0.05, max: 0.2, step: 0.01, default: 0.1 },
      { key: 'V_acid', label: 'V échantillon (mL)', min: 10, max: 30, step: 1, default: 20 },
      { key: 'C_base', label: 'C réducteur titrant (mol·L⁻¹)', min: 0.05, max: 0.2, step: 0.01, default: 0.1 },
    ],
  },
  {
    conceptSlug: 'mesure-physique',
    chapterSlug: 'quantite-matiere-mesure',
    simType: 'concentration_dilution',
    title: 'Mesure physique → quantité de matière',
    investigation: [
      'Relie une mesure de masse ou volume à n via n = m/M ou C = n/V.',
      'Vérifie la cohérence des unités (g, mol, L).',
    ],
    controls: [
      { key: 'C1', label: 'Concentration initiale (mol·L⁻¹)', min: 0.1, max: 2, step: 0.1, default: 0.5 },
      { key: 'V1', label: 'Volume prélèvement (mL)', min: 5, max: 50, step: 5, default: 10 },
      { key: 'V2', label: 'Volume final (mL)', min: 20, max: 200, step: 10, default: 100 },
    ],
  },
  {
    conceptSlug: 'accumulateurs',
    chapterSlug: 'electrolyse',
    simType: 'electrolysis_cell',
    title: 'Accumulateur — charge et décharge',
    investigation: [
      'Relie le sens du courant aux réactions aux électrodes.',
      'Compare pile (décharge) et électrolyse (charge).',
    ],
    controls: [
      { key: 'I', label: 'Intensité (A)', min: 0.1, max: 2, step: 0.1, default: 0.5 },
      { key: 't', label: 'Temps (min)', min: 1, max: 30, step: 1, default: 10 },
    ],
  },
  {
    conceptSlug: 'proprietes-chimiques-alcools',
    chapterSlug: 'alcools',
    simType: 'alcohol_tests',
    title: 'Propriétés chimiques des alcools',
    investigation: [
      'Associe tests (Na métallique, oxydants) aux propriétés.',
      'Distingue réactivité selon le type d\'alcool.',
    ],
  },
  {
    conceptSlug: 'synthese-chimie-organique',
    chapterSlug: 'alcools',
    simType: 'oxidation_pathway',
    title: 'Synthèse et transformations organiques',
    investigation: [
      'Enchaîne estérification / oxydation selon le schéma du manuel.',
      'Justifie le produit majoritaire attendu.',
    ],
  },
];

export function getChimieLabForConcept(conceptSlug: string): ChimieLabEntry | undefined {
  return CHIMIE_LAB_INDEX.find((e) => e.conceptSlug === conceptSlug);
}

export function getChimieLabByChapter(chapterSlug: string): ChimieLabEntry[] {
  return CHIMIE_LAB_INDEX.filter((e) => e.chapterSlug === chapterSlug);
}
