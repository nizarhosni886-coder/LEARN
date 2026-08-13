/** Structured prerequisite edges — source of truth for import + documentation. */

export interface ChapterPrerequisiteDef {
  subjectSlug: string;
  chapterSlug: string;
  requiresChapterSlugs: string[];
}

export interface ConceptPrerequisiteDef {
  subjectSlug: string;
  conceptSlug: string;
  requiresConceptSlugs: string[];
  /** 1 = soft, 2 = standard, 3 = essential */
  strength?: number;
}

/** Official Math chapter chain (8 chapters). */
export const CHAPTER_PREREQUISITES: ChapterPrerequisiteDef[] = [
  { subjectSlug: 'mathematiques', chapterSlug: 'limites-fonctions', requiresChapterSlugs: ['suites-reelles'] },
  { subjectSlug: 'mathematiques', chapterSlug: 'continuite', requiresChapterSlugs: ['limites-fonctions'] },
  {
    subjectSlug: 'mathematiques',
    chapterSlug: 'derivation-primitives',
    requiresChapterSlugs: ['limites-fonctions', 'continuite'],
  },
  { subjectSlug: 'mathematiques', chapterSlug: 'etude-fonctions', requiresChapterSlugs: ['derivation-primitives'] },
  {
    subjectSlug: 'mathematiques',
    chapterSlug: 'logarithme-neperien',
    requiresChapterSlugs: ['derivation-primitives', 'etude-fonctions'],
  },
  {
    subjectSlug: 'mathematiques',
    chapterSlug: 'fonctions-exponentielles',
    requiresChapterSlugs: ['logarithme-neperien', 'derivation-primitives'],
  },
  {
    subjectSlug: 'mathematiques',
    chapterSlug: 'calcul-integral',
    requiresChapterSlugs: ['derivation-primitives', 'etude-fonctions'],
  },
];

/** Official Physics chapter chain (13 chapters). */
export const PHYSICS_CHAPTER_PREREQUISITES: ChapterPrerequisiteDef[] = [
  { subjectSlug: 'physique', chapterSlug: 'bobine-dipole-rl', requiresChapterSlugs: ['condensateur-dipole-rc'] },
  {
    subjectSlug: 'physique',
    chapterSlug: 'oscillations-electriques-libres',
    requiresChapterSlugs: ['condensateur-dipole-rc', 'bobine-dipole-rl'],
  },
  {
    subjectSlug: 'physique',
    chapterSlug: 'oscillations-electriques-entretenues',
    requiresChapterSlugs: ['oscillations-electriques-libres'],
  },
  {
    subjectSlug: 'physique',
    chapterSlug: 'oscillations-forcees-sinusoidal',
    requiresChapterSlugs: ['oscillations-electriques-libres', 'oscillations-electriques-entretenues'],
  },
  { subjectSlug: 'physique', chapterSlug: 'generalites-filtres', requiresChapterSlugs: ['oscillations-forcees-sinusoidal'] },
  { subjectSlug: 'physique', chapterSlug: 'exemples-filtres', requiresChapterSlugs: ['generalites-filtres'] },
  {
    subjectSlug: 'physique',
    chapterSlug: 'production-signaux-non-sinusoidaux',
    requiresChapterSlugs: ['exemples-filtres', 'oscillations-forcees-sinusoidal'],
  },
  { subjectSlug: 'physique', chapterSlug: 'conversion-signaux', requiresChapterSlugs: ['production-signaux-non-sinusoidaux'] },
  { subjectSlug: 'physique', chapterSlug: 'interactions-onde-matiere', requiresChapterSlugs: ['ondes-mecaniques-progressives'] },
  {
    subjectSlug: 'physique',
    chapterSlug: 'transmission-signaux',
    requiresChapterSlugs: ['conversion-signaux', 'ondes-mecaniques-progressives'],
  },
  { subjectSlug: 'physique', chapterSlug: 'modulation-demodulation', requiresChapterSlugs: ['transmission-signaux'] },
];

/** Key cross-chapter concept dependencies for diagnosis. */
export const CONCEPT_PREREQUISITES: ConceptPrerequisiteDef[] = [
  // Math: Suites → Limites → Continuité → Dérivation → Étude → ln/exp → Intégrale
  { subjectSlug: 'mathematiques', conceptSlug: 'limite-point', requiresConceptSlugs: ['convergence-limite', 'operations-limites-suites'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'limite-infini', requiresConceptSlugs: ['limite-point', 'lien-suite-fonction'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'operations-limites', requiresConceptSlugs: ['limite-point', 'limite-infini'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'formes-indeterminees', requiresConceptSlugs: ['operations-limites'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'continuite-point', requiresConceptSlugs: ['limite-point'], strength: 3 },
  { subjectSlug: 'mathematiques', conceptSlug: 'continuite-intervalle', requiresConceptSlugs: ['continuite-point'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'tvi-enonce', requiresConceptSlugs: ['continuite-intervalle'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'taux-accroissement', requiresConceptSlugs: ['limite-point', 'continuite-point'], strength: 3 },
  { subjectSlug: 'mathematiques', conceptSlug: 'regles-derivation', requiresConceptSlugs: ['taux-accroissement'], strength: 3 },
  { subjectSlug: 'mathematiques', conceptSlug: 'notion-primitive', requiresConceptSlugs: ['regles-derivation'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'primitives-usuelles', requiresConceptSlugs: ['notion-primitive'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'tableau-variations', requiresConceptSlugs: ['regles-derivation'], strength: 3 },
  { subjectSlug: 'mathematiques', conceptSlug: 'extremums-optimisation', requiresConceptSlugs: ['tableau-variations'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'convexite-concavite', requiresConceptSlugs: ['tableau-variations'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'definition-ln', requiresConceptSlugs: ['regles-derivation'], strength: 2 },
  { subjectSlug: 'mathematiques', conceptSlug: 'definition-exp', requiresConceptSlugs: ['definition-ln'], strength: 3 },
  { subjectSlug: 'mathematiques', conceptSlug: 'definition-integrale', requiresConceptSlugs: ['notion-primitive', 'regles-derivation'], strength: 3 },
  // Physics: RC → RL → LC → forced → filters → signals → waves → transmission
  { subjectSlug: 'physique', conceptSlug: 'self-induction', requiresConceptSlugs: ['constante-temps-rc'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'etablissement-courant-rl', requiresConceptSlugs: ['charge-decharge-rc'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'echanges-energie-lc', requiresConceptSlugs: ['charge-decharge-rc', 'etablissement-courant-rl'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'pulsation-propre-lc', requiresConceptSlugs: ['echanges-energie-lc'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'regimes-rlc', requiresConceptSlugs: ['pulsation-propre-lc'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'impedance-complexe', requiresConceptSlugs: ['regimes-rlc'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'gain-decibel', requiresConceptSlugs: ['impedance-complexe'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'longueur-onde-celerite', requiresConceptSlugs: ['pulsation-propre-lc'], strength: 1 },
  { subjectSlug: 'physique', conceptSlug: 'ouverture-figure-diffraction', requiresConceptSlugs: ['longueur-onde-celerite'], strength: 2 },
  { subjectSlug: 'physique', conceptSlug: 'am-spectre', requiresConceptSlugs: ['echantillonnage-numerique'], strength: 1 },
];

export const ALL_CHAPTER_PREREQUISITES = [...CHAPTER_PREREQUISITES, ...PHYSICS_CHAPTER_PREREQUISITES];
