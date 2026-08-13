import type { ConceptDef } from './types';
import { qData } from './lesson-builder';
import type { ImportLessonBlock } from '@/lib/import/schema';

/** Build a full language lesson — same pedagogic loop as math/physics with language blocks. */
export function buildLanguageConceptLesson(concept: ConceptDef, chapterName: string): ImportLessonBlock[] {
  const p = concept.pedagogy;
  const blocks: ImportLessonBlock[] = [];
  let order = 1;

  blocks.push({
    block_type: 'heading',
    sort_order: order++,
    data: { text: concept.name, level: 2 },
  });

  blocks.push({
    block_type: 'explanation',
    sort_order: order++,
    data: {
      text: `**Chapitre : ${chapterName}**\n\n${p.intro}`,
    },
  });

  if (p.conceptual) {
    blocks.push({
      block_type: 'explanation',
      sort_order: order++,
      data: { text: `### Comprendre la méthode\n\n${p.conceptual}` },
    });
  }

  if (p.formal) {
    blocks.push({
      block_type: 'explanation',
      sort_order: order++,
      data: { text: `### Format BAC\n\n${p.formal}` },
    });
  }

  if (p.readingPassage?.text) {
    blocks.push({
      block_type: 'reading_passage',
      sort_order: order++,
      data: {
        title: p.readingPassage.title,
        text: p.readingPassage.text,
        questions: p.readingPassage.questions,
      },
    });
  }

  if (p.vocabulary?.length) {
    blocks.push({
      block_type: 'vocabulary',
      sort_order: order++,
      data: {
        title: 'Vocabulaire clé',
        items: p.vocabulary,
      },
    });
  }

  if (p.grammarRule?.rule) {
    blocks.push({
      block_type: 'grammar_rule',
      sort_order: order++,
      data: {
        title: p.grammarRule.title,
        text: p.grammarRule.rule,
        examples: p.grammarRule.examples,
      },
    });
  }

  if (p.writingPrompt?.prompt) {
    blocks.push({
      block_type: 'writing_prompt',
      sort_order: order++,
      data: {
        title: p.writingPrompt.title,
        text: p.writingPrompt.prompt,
        rubric: p.writingPrompt.rubric,
      },
    });
  }

  if (p.modelAnswer?.text) {
    blocks.push({
      block_type: 'model_answer',
      sort_order: order++,
      data: {
        title: p.modelAnswer.title,
        text: p.modelAnswer.text,
      },
    });
  }

  if (p.prediction?.question) {
    blocks.push({
      block_type: 'prediction',
      sort_order: order++,
      data: {
        question: p.prediction.question,
        hint: p.prediction.hint,
        explanation: p.prediction.explanation,
      },
    });
  }

  if (p.workedExample?.steps?.length) {
    blocks.push({
      block_type: 'worked_example',
      sort_order: order++,
      data: { title: p.workedExample.title, steps: p.workedExample.steps },
    });
  }

  if (p.practice?.question) {
    blocks.push({
      block_type: 'question',
      sort_order: order++,
      data: qData(p.practice),
    });
  }

  if (p.commonMistakes?.length) {
    blocks.push({
      block_type: 'common_mistakes',
      sort_order: order++,
      data: { mistakes: p.commonMistakes },
    });
  }

  if (p.recognition) {
    blocks.push({
      block_type: 'recognition_guide',
      sort_order: order++,
      data: {
        recognition: p.recognition,
        bacApplication: p.bacApplication,
      },
    });
  }

  if (p.synthesis?.length) {
    blocks.push({
      block_type: 'summary',
      sort_order: order++,
      data: { points: p.synthesis },
    });
  }

  if (p.checkpoint?.question) {
    blocks.push({
      block_type: 'checkpoint',
      sort_order: order++,
      data: qData(p.checkpoint),
    });
  }

  blocks.push({
    block_type: 'source_reference',
    sort_order: order++,
    data: {
      text: 'Contenu authentique — langue de la matière (pas de traduction automatique).',
      document: p.sourceDocument ?? 'Manuel officiel',
      pages: p.sourcePages ?? null,
      verification_state: p.verificationState ?? 'manual',
    },
  });

  return blocks;
}
