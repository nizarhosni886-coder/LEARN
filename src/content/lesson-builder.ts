import type { ConceptDef } from './types';

type Block = {
  block_type: string;
  sort_order: number;
  data: Record<string, unknown>;
};

export function qData(
  q: ConceptDef['pedagogy']['practice'] | ConceptDef['pedagogy']['checkpoint']
): Record<string, unknown> {
  const base: Record<string, unknown> = {
    questionType: q.questionType,
    question: q.question,
    explanation: q.explanation,
  };
  if (q.questionType === 'multiple_choice') {
    base.options = q.options;
    base.correctIndex = q.correctIndex;
  } else if (q.questionType === 'numeric') {
    base.answer = String(q.answer);
    base.tolerance = q.tolerance ?? 0.01;
  } else {
    base.answer = q.answer;
  }
  return base;
}

/** Build a deep interactive lesson from structured pedagogical content. */
export function buildConceptLesson(concept: ConceptDef, chapterName: string): Block[] {
  const p = concept.pedagogy;
  const blocks: Block[] = [];
  let order = 1;

  blocks.push({
    block_type: 'heading',
    sort_order: order++,
    data: { text: concept.name },
  });

  blocks.push({
    block_type: 'explanation',
    sort_order: order++,
    data: {
      text: `**Chapitre : ${chapterName}**\n\n${p.intro}\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*`,
    },
  });

  blocks.push({
    block_type: 'explanation',
    sort_order: order++,
    data: { text: `### Comprendre l'idée\n\n${p.conceptual}` },
  });

  blocks.push({
    block_type: 'explanation',
    sort_order: order++,
    data: { text: `### Traitement formel\n\n${p.formal}` },
  });

  if (p.formula) {
    blocks.push({
      block_type: 'formula',
      sort_order: order++,
      data: {
        text: p.formula.text,
        meaning: p.formula.meaning,
        variables: p.formula.variables,
        conditions: p.formula.conditions,
        manipulation: p.formula.manipulation,
      },
    });
  }

  if (p.viz) {
    blocks.push({
      block_type: p.viz.kind === 'graph' ? 'interactive_graph' : 'interactive_simulation',
      sort_order: order++,
      data: {
        title: p.viz.title,
        config: p.viz.config,
        annotations: p.viz.annotations ?? [],
      },
    });
  }

  blocks.push({
    block_type: 'prediction',
    sort_order: order++,
    data: {
      question: p.prediction.question,
      hint: p.prediction.hint,
      explanation: p.prediction.explanation,
    },
  });

  blocks.push({
    block_type: 'worked_example',
    sort_order: order++,
    data: { title: p.workedExample.title, steps: p.workedExample.steps },
  });

  blocks.push({
    block_type: 'question',
    sort_order: order++,
    data: qData(p.practice),
  });

  blocks.push({
    block_type: 'common_mistakes',
    sort_order: order++,
    data: { mistakes: p.commonMistakes },
  });

  blocks.push({
    block_type: 'recognition_guide',
    sort_order: order++,
    data: {
      recognition: p.recognition,
      bacApplication: p.bacApplication,
    },
  });

  blocks.push({
    block_type: 'summary',
    sort_order: order++,
    data: { points: p.synthesis },
  });

  blocks.push({
    block_type: 'checkpoint',
    sort_order: order++,
    data: qData(p.checkpoint),
  });

  if (p.sourceDocument && p.sourcePages) {
    blocks.push({
      block_type: 'source_reference',
      sort_order: order++,
      data: {
        document: p.sourceDocument,
        pages: p.sourcePages,
        note: 'Référence pour vérification — le parcours d\'apprentissage reste interactif sur BAC Master.',
      },
    });
  }

  return blocks;
}
