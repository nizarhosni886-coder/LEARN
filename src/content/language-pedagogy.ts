/** Per-locale language pedagogy merge + lesson builder entry point. */
import type { ConceptDef } from './types';
import { buildLanguageConceptLesson } from './language-lesson-builder';
import type { ImportLessonBlock } from '@/lib/import/schema';
import { FRENCH_PEDAGOGY } from './languages/french-pedagogy';
import { ENGLISH_PEDAGOGY } from './languages/english-pedagogy';
import { ARABE_PEDAGOGY } from './languages/arabe-pedagogy';
import { GERMAN_PEDAGOGY } from './languages/german-pedagogy';
import { RUSSIAN_PEDAGOGY } from './languages/russian-pedagogy';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

const PEDAGOGY_BY_SUBJECT: Record<string, Record<string, PartialPedagogy>> = {
  francais: FRENCH_PEDAGOGY,
  anglais: ENGLISH_PEDAGOGY,
  arabe: ARABE_PEDAGOGY,
  allemand: GERMAN_PEDAGOGY,
  russe: RUSSIAN_PEDAGOGY,
};

export function mergeLanguagePedagogy(concept: ConceptDef, subjectSlug: string): ConceptDef {
  const extra = PEDAGOGY_BY_SUBJECT[subjectSlug]?.[concept.slug];
  if (!extra) return concept;
  return {
    ...concept,
    pedagogy: {
      ...concept.pedagogy,
      ...extra,
      vocabulary: extra.vocabulary ?? concept.pedagogy.vocabulary,
      readingPassage: extra.readingPassage ?? concept.pedagogy.readingPassage,
      grammarRule: extra.grammarRule ?? concept.pedagogy.grammarRule,
      writingPrompt: extra.writingPrompt ?? concept.pedagogy.writingPrompt,
      modelAnswer: extra.modelAnswer ?? concept.pedagogy.modelAnswer,
      prediction: extra.prediction ?? concept.pedagogy.prediction,
      workedExample: extra.workedExample ?? concept.pedagogy.workedExample,
      practice: extra.practice ?? concept.pedagogy.practice,
      checkpoint: extra.checkpoint ?? concept.pedagogy.checkpoint,
    },
  };
}

export function buildLanguageLesson(concept: ConceptDef, chapterName: string): ImportLessonBlock[] {
  return buildLanguageConceptLesson(concept, chapterName);
}
