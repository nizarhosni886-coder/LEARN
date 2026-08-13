import type { ChapterDef } from './types';

export function skConcept(
  slug: string,
  name: string,
  description: string,
  sourceDocument?: string,
  verificationState?: 'manual' | 'structure_only' | 'ocr_unverified' | 'reviewed',
) {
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
      sourceDocument,
      verificationState,
    },
  };
}

export function chapter(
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
