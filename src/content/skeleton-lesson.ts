import type { ImportLessonBlock } from '@/lib/import/schema';

/** Minimal lesson blocks for non-STEM subjects (Phase G skeleton). */
export function buildSkeletonLesson(concept: {
  name: string;
  description: string;
}): ImportLessonBlock[] {
  return [
    {
      block_type: 'heading',
      sort_order: 1,
      data: { text: concept.name, level: 2 },
    },
    {
      block_type: 'explanation',
      sort_order: 2,
      data: {
        text: concept.description
          || `Structure de cours prévue pour « ${concept.name} ». Le contenu pédagogique approuvé sera ajouté via import ou rédaction admin.`,
      },
    },
    {
      block_type: 'source_reference',
      sort_order: 3,
      data: {
        text: 'Référence officielle à importer — aucun contenu fabriqué.',
        document: null,
        pages: null,
      },
    },
  ];
}

/** TIC practical track intro blocks. */
export function buildTicPracticalIntro(concept: { name: string; description: string }): ImportLessonBlock[] {
  return [
    ...buildSkeletonLesson(concept),
    {
      block_type: 'lab_instructions',
      sort_order: 4,
      data: {
        text: `Atelier pratique : ${concept.name}. L'environnement d'exécution (Phase H) permettra de coder et tester directement ici.`,
        environment: 'pending',
      },
    },
  ];
}

/** Language lesson skeleton with vocabulary placeholder. */
export function buildLanguageSkeletonLesson(concept: {
  name: string;
  description: string;
}): ImportLessonBlock[] {
  return [
    {
      block_type: 'heading',
      sort_order: 1,
      data: { text: concept.name, level: 2 },
    },
    {
      block_type: 'vocabulary',
      sort_order: 2,
      data: {
        title: 'Vocabulaire',
        items: [],
        note: 'Liste de vocabulaire à importer depuis le manuel officiel.',
      },
    },
    {
      block_type: 'grammar_rule',
      sort_order: 3,
      data: {
        title: concept.name,
        text: concept.description || 'Règle grammaticale / point de langue — contenu à compléter.',
      },
    },
    {
      block_type: 'reading_passage',
      sort_order: 4,
      data: {
        title: 'Compréhension',
        text: 'Texte authentique à importer — aucun passage fabriqué.',
      },
    },
  ];
}
