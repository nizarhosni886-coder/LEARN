/** Keyword-based concept/chapter tag suggestions for ingested content. */

export interface TagSuggestion {
  chapter_slug: string;
  concept_slug: string;
  confidence: number;
  reason: string;
}

const RULES: Array<{
  patterns: RegExp[];
  chapter_slug: string;
  concept_slug: string;
  confidence: number;
  reason: string;
}> = [
  {
    patterns: [/suite\s+arith/i, /u_n\s*=.*\+.*n/i, /raison\s+r/i, /arithmétique/i],
    chapter_slug: 'suites-reelles',
    concept_slug: 'suite-arithmetique',
    confidence: 0.92,
    reason: 'Mots-clés suites arithmétiques',
  },
  {
    patterns: [/suite\s+g[eé]o/i, /q\s*=\s*\d/i, /g[eé]om[eé]trique/i],
    chapter_slug: 'suites-reelles',
    concept_slug: 'suite-geometrique',
    confidence: 0.9,
    reason: 'Mots-clés suites géométriques',
  },
  {
    patterns: [/lim.*suite/i, /\\lim_\{n/i, /converg/i, /\\dfrac\{.*n/i],
    chapter_slug: 'suites-reelles',
    concept_slug: 'convergence-limite',
    confidence: 0.88,
    reason: 'Limite de suite',
  },
  {
    patterns: [/\\lim_\{x/i, /limite.*fonction/i, /factoris/i, /x\s*\\to/i],
    chapter_slug: 'limites-fonctions',
    concept_slug: 'limite-point',
    confidence: 0.85,
    reason: 'Limite en un point',
  },
  {
    patterns: [/\\lim_\{x\s*\\to\s*[+\-]?\\infty/i, /\\to\s*[+\-]?\\infty/i],
    chapter_slug: 'limites-fonctions',
    concept_slug: 'limite-infini',
    confidence: 0.82,
    reason: 'Limite à l\'infini',
  },
  {
    patterns: [/d[eé]riv/i, /f'\(/i, /tangente/i],
    chapter_slug: 'derivation',
    concept_slug: 'nombre-derive',
    confidence: 0.9,
    reason: 'Dérivation',
  },
  {
    patterns: [/int[eé]gr/i, /primitive/i],
    chapter_slug: 'integration',
    concept_slug: 'primitives-usuelles',
    confidence: 0.88,
    reason: 'Intégration',
  },
  {
    patterns: [/probabilit/i, /P\s*\(/i, /\\Omega/i],
    chapter_slug: 'probabilites',
    concept_slug: 'espace-probabilite',
    confidence: 0.86,
    reason: 'Probabilités',
  },
  {
    patterns: [/complexe/i, /i\s*\^2/i, /\\mathbb\{C\}/i],
    chapter_slug: 'nombres-complexes',
    concept_slug: 'forme-algebrique',
    confidence: 0.84,
    reason: 'Nombres complexes',
  },
  {
    patterns: [/condensateur/i, /\\tau/i, /RC/i],
    chapter_slug: 'dipoles-rc',
    concept_slug: 'charge-decharge-rc',
    confidence: 0.87,
    reason: 'Circuit RC',
  },
  {
    patterns: [/bobine/i, /RL/i, /induct/i],
    chapter_slug: 'dipoles-rl',
    concept_slug: 'montage-rl',
    confidence: 0.85,
    reason: 'Circuit RL',
  },
];

export function suggestConceptTags(text: string, limit = 5): TagSuggestion[] {
  const haystack = text.toLowerCase();
  const hits: TagSuggestion[] = [];

  for (const rule of RULES) {
    if (rule.patterns.some((p) => p.test(haystack) || p.test(text))) {
      hits.push({
        chapter_slug: rule.chapter_slug,
        concept_slug: rule.concept_slug,
        confidence: rule.confidence,
        reason: rule.reason,
      });
    }
  }

  return hits
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, limit);
}

export function pickBestConceptSlug(suggestions: TagSuggestion[]): string | null {
  return suggestions[0]?.concept_slug ?? null;
}

export function pickBestChapterSlug(suggestions: TagSuggestion[]): string | null {
  return suggestions[0]?.chapter_slug ?? null;
}
