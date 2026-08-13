import type { ChapterDef } from './types';
import { mergeLanguagePedagogy } from './language-pedagogy';

function skConcept(subjectSlug: string, slug: string, name: string, description: string) {
  return mergeLanguagePedagogy(
    {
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
    },
    subjectSlug,
  );
}

function langChapter(
  subjectSlug: string,
  slug: string,
  name: string,
  description: string,
  concepts: ReturnType<typeof skConcept>[],
): ChapterDef {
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

function buildLanguageChapters(subjectSlug: string, localeLabel: string, pdfFile?: string): ChapterDef[] {
  const pdfNote = pdfFile ? ` — Manuel : ${pdfFile}` : '';
  return LANGUAGE_TRACK.map((t) =>
    langChapter(subjectSlug, t.slug, t.name, `${t.desc} (${localeLabel})${pdfNote}`, [
      skConcept(subjectSlug, `${t.slug}-bases`, `${t.name} — bases`, t.desc),
      skConcept(subjectSlug, `${t.slug}-exercices`, `${t.name} — exercices`, 'Séries et devoirs authentiques.'),
    ]),
  );
}

export const frenchChapters = buildLanguageChapters('francais', 'Français', 'french.pdf');
export const englishChapters = buildLanguageChapters('anglais', 'English', 'english.pdf');
export const arabicChapters = buildLanguageChapters('arabe', 'العربية', 'arabe.pdf');
export const germanChapters = buildLanguageChapters('allemand', 'Deutsch', 'german.pdf + germanPart2.pdf');
export const russianChapters = buildLanguageChapters('russe', 'Русский');
