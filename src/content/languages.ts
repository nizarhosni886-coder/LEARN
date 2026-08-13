import type { ChapterDef } from './types';

function skConcept(slug: string, name: string, description: string) {
  return {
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
    },
  };
}

function langChapter(slug: string, name: string, description: string, concepts: ReturnType<typeof skConcept>[]): ChapterDef {
  return {
    slug,
    name,
    description,
    topics: [{ slug: `${slug}-topic`, name, description, concepts }],
  };
}

const LANGUAGE_TRACK = [
  { slug: 'comprehension', name: 'Compréhension', desc: 'Lecture et analyse de textes.' },
  { slug: 'grammaire', name: 'Grammaire', desc: 'Règles et structures linguistiques.' },
  { slug: 'expression', name: 'Expression écrite', desc: 'Rédaction, argumentation, style.' },
  { slug: 'bac', name: 'Préparation BAC', desc: 'Sujets type examen et méthodologie.' },
];

function buildLanguageChapters(localeLabel: string, pdfFile?: string): ChapterDef[] {
  const pdfNote = pdfFile ? ` — Manuel : ${pdfFile}` : '';
  return LANGUAGE_TRACK.map((t) =>
    langChapter(t.slug, t.name, `${t.desc} (${localeLabel})${pdfNote}`, [
      skConcept(`${t.slug}-bases`, `${t.name} — bases`, t.desc),
      skConcept(`${t.slug}-exercices`, `${t.name} — exercices`, 'Séries et devoirs authentiques à importer.'),
    ]),
  );
}

export const frenchChapters = buildLanguageChapters('Français', 'french.pdf');
export const englishChapters = buildLanguageChapters('English', 'english.pdf');
export const arabicChapters = buildLanguageChapters('العربية', 'arabe.pdf');
export const germanChapters = buildLanguageChapters('Deutsch', 'german.pdf + germanPart2.pdf');
export const russianChapters = buildLanguageChapters('Русский');
