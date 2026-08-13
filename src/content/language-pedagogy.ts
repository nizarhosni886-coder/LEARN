/** Per-locale language pedagogy from official PDF structure. */
import type { ConceptDef } from './types';

const VOCAB: Record<string, Record<string, string[]>> = {
  francais: {
    'comprehension-bases': ['argument', 'thèse', 'exemple', 'connecteur logique'],
    'grammaire-bases': ['subordonnée', 'accord', 'temps composés'],
  },
  anglais: {
    'comprehension-bases': ['main idea', 'supporting details', 'inference'],
    'grammaire-bases': ['present perfect', 'passive voice', 'conditional'],
  },
  arabe: {
    'comprehension-bases': ['الفكرة الرئيسية', 'استنتاج', 'فهم المقروء'],
    'grammaire-bases': ['الجملة الاسمية', 'الفعل الماضي', 'الإعراب'],
  },
  allemand: {
    'comprehension-bases': ['Hauptgedanke', 'Textverständnis', 'Schlussfolgerung'],
    'grammaire-bases': ['Konjugation', 'Nebensatz', 'Perfekt'],
  },
  russe: {
    'comprehension-bases': ['главная мысль', 'понимание текста', 'вывод'],
    'grammaire-bases': ['спряжение', 'причастие', 'вид глагола'],
  },
};

const PASSAGES: Record<string, Record<string, string>> = {
  francais: {
    'comprehension-bases': 'Lisez le texte du manuel (french.pdf) et identifiez la thèse de l\'auteur.',
    'expression-bases': 'Rédigez une introduction avec amorce, définition et problématique.',
  },
  anglais: {
    'comprehension-bases': 'Read the passage from english.pdf and identify the author\'s purpose.',
    'expression-bases': 'Write a structured paragraph with topic sentence and supporting details.',
  },
  arabe: {
    'comprehension-bases': 'اقرأ النص من arabe.pdf وحدد الفكرة الرئيسية.',
  },
  allemand: {
    'comprehension-bases': 'Lesen Sie den Text aus german.pdf / germanPart2.pdf und fassen Sie die Kernaussage zusammen.',
  },
  russe: {
    'comprehension-bases': 'Прочитайте текст из официального учебника и определите основную мысль.',
  },
};

const METHODOLOGY_NOTE =
  'Cette matière couvre la méthodologie et le format BAC. Le vocabulaire et les passages authentiques seront importés depuis le manuel officiel via Admin → Import PDF.';

export function buildLanguageLesson(concept: ConceptDef, subjectSlug: string): import('@/lib/import/schema').ImportLessonBlock[] {
  const vocab = VOCAB[subjectSlug]?.[concept.slug] ?? [];
  const passage = PASSAGES[subjectSlug]?.[concept.slug];
  const hasAuthenticContent = vocab.length > 0 || Boolean(passage);

  const blocks: import('@/lib/import/schema').ImportLessonBlock[] = [
    { block_type: 'heading', sort_order: 1, data: { text: concept.name, level: 2 } },
    { block_type: 'explanation', sort_order: 2, data: { text: concept.pedagogy.intro || concept.description } },
  ];

  if (hasAuthenticContent) {
    blocks.push({
      block_type: 'vocabulary',
      sort_order: 3,
      data: {
        title: 'Vocabulaire clé',
        items: vocab.map((w) => ({ term: w, definition: 'Voir manuel officiel' })),
      },
    });
  } else {
    blocks.push({
      block_type: 'explanation',
      sort_order: 3,
      data: { text: `**Portée du contenu**\n\n${METHODOLOGY_NOTE}` },
    });
  }

  blocks.push(
    {
      block_type: 'grammar_rule',
      sort_order: 4,
      data: { title: concept.name, text: concept.pedagogy.conceptual || concept.description },
    },
    {
      block_type: 'reading_passage',
      sort_order: 5,
      data: {
        title: 'Compréhension',
        text: passage ?? `Méthodologie de compré écrite — importer le passage depuis le manuel (${subjectSlug}).`,
      },
    },
    {
      block_type: 'writing_prompt',
      sort_order: 6,
      data: { title: 'Expression', text: 'Rédigez une réponse structurée (type BAC) sur le thème du chapitre.' },
    },
    {
      block_type: 'source_reference',
      sort_order: 7,
      data: {
        text: 'Contenu authentique — langue de la matière (pas de traduction automatique).',
        document: concept.pedagogy.sourceDocument,
        pages: concept.pedagogy.sourcePages,
        verification_state: hasAuthenticContent ? 'manual' : 'structure_only',
      },
    },
  );

  return blocks;
}
