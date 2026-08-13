import type { ImportLessonBlock } from '@/lib/import/schema';
import type { ConceptDef } from './types';
import { equationArrow } from '@/lib/chem-render';
import { getChimieLabForConcept } from './chimie-lab-index';
import { enrichInformatiqueConcept } from './informatique-pedagogy';
import { QT_STARTER_UI } from '@/lib/sandbox/qt-ui-validator';

function chemQData(
  q: ConceptDef['pedagogy']['practice'] | ConceptDef['pedagogy']['checkpoint'],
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

/** Minimal lesson blocks for non-STEM subjects (Phase G skeleton). */
export function buildSkeletonLesson(concept: {
  name: string;
  description: string;
  pedagogy?: ConceptDef['pedagogy'];
}): ImportLessonBlock[] {
  const verification = concept.pedagogy?.verificationState;
  const note =
    verification === 'ocr_unverified'
      ? 'Contenu OCR — à vérifier par un enseignant avant publication.'
      : verification === 'manual'
        ? 'Structure validée manuellement — enrichissement pédagogique en cours.'
        : 'Référence officielle à importer — aucun contenu fabriqué.';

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
        text: note,
        document: concept.pedagogy?.sourceDocument ?? null,
        pages: concept.pedagogy?.sourcePages ?? null,
        verification_state: verification ?? 'structure_only',
      },
    },
  ];
}

/** Algorithmique & théorie — Pascal is reference syntax, not the subject title. */
export function buildAlgorithmiqueLesson(concept: ConceptDef): ImportLessonBlock[] {
  const c = enrichInformatiqueConcept(concept);
  const traceSlugs = ['recursivite-base', 'recursivite-applications', 'tri-simples', 'pgcd-ppcm'];
  const blocks: ImportLessonBlock[] = [
    {
      block_type: 'heading',
      sort_order: 1,
      data: { text: concept.name, level: 2 },
    },
    {
      block_type: 'explanation',
      sort_order: 2,
      data: {
        text: c.pedagogy.intro || c.description,
      },
    },
    {
      block_type: 'definition',
      sort_order: 3,
      data: {
        title: 'Concepts algorithmiques',
        text: c.pedagogy.conceptual || c.description,
      },
    },
  ];

  if (traceSlugs.includes(c.slug)) {
    blocks.push({
      block_type: 'algorithm_trace',
      sort_order: 4,
      data: {
        title: 'Table de trace (exemple type BAC)',
        text: c.slug.includes('tri')
          ? 'Trace les comparaisons et échanges pour un petit tableau — repère O(n²).'
          : c.slug.includes('pgcd')
            ? 'Trace les étapes de l\'algorithme d\'Euclide jusqu\'à reste nul.'
            : 'Trace la pile d\'appels : cas de base, appels récursifs, valeur remontée.',
        note: 'Exercice de prédiction fréquent au BAC — complète la trace avant de coder.',
      },
    });
  }

  blocks.push(
    {
      block_type: 'pseudo_code',
      sort_order: traceSlugs.includes(c.slug) ? 5 : 4,
      data: {
        title: 'Référence syntaxique (Pascal — manuel CNP historique)',
        text: 'Les exemples du manuel officiel utilisent Pascal comme langage de référence. La logique algorithmique est indépendante du langage — la programmation pratique se fait en Python dans la matière Programmation.',
        note: 'Ne pas confondre syntaxe Pascal et objet de la matière.',
      },
    },
    {
      block_type: 'question',
      sort_order: traceSlugs.includes(c.slug) ? 6 : 5,
      data: {
        questionType: 'true_false',
        question: c.slug.includes('recursivite')
          ? 'Un algorithme récursif doit toujours posséder un cas de base.'
          : c.slug.includes('tri')
            ? 'Le tri par sélection a une complexité O(n²) dans le pire cas.'
            : 'Un algorithme itératif peut toujours se réécrire de façon équivalente en récursif (en théorie).',
        answer: true,
        explanation: 'Point clé du programme — voir trace et pseudo-code ci-dessus.',
      },
    },
    {
      block_type: 'source_reference',
      sort_order: traceSlugs.includes(c.slug) ? 7 : 6,
      data: {
        text: 'Référence curriculum — algorithmique et raisonnement formel.',
        document: c.pedagogy.sourceDocument ?? 'Manuel CNP — Algorithmique (Pascal)',
        reference_implementation: 'Pascal (manuel CNP historique)',
        verification_state: c.pedagogy.verificationState ?? 'structure_only',
      },
    },
  );

  return blocks;
}

/** Systèmes & réseaux — diagram-heavy theory track. */
export function buildSystemsLesson(concept: ConceptDef): ImportLessonBlock[] {
  return [
    ...buildSkeletonLesson(concept),
    {
      block_type: 'diagram',
      sort_order: 4,
      data: {
        title: 'Schéma / architecture',
        text: 'Diagramme à compléter depuis le manuel ou rédaction admin.',
        note: 'Matière Systèmes & Réseaux — pas de code.',
      },
    },
  ];
}

/** Programmation — Python practical track (+ Qt chapter). */
export function buildProgrammingLesson(concept: ConceptDef): ImportLessonBlock[] {
  const c = enrichInformatiqueConcept(concept);
  const isQt = c.slug.startsWith('qt-');
  return [
    ...buildSkeletonLesson(c),
    {
      block_type: 'lab_instructions',
      sort_order: 4,
      data: {
        text: isQt
          ? `Atelier Qt Designer : ${c.name}. Installe Qt Designer, édite le fichier .ui, puis uploade-le dans l'atelier Lab (filtre Qt).`
          : `Atelier Python : ${c.name}. Implémentation pratique en Python (Pyodide).`,
        environment: isQt ? 'qt' : 'python',
        practical_syntax: isQt ? 'qt' : 'python',
      },
    },
    {
      block_type: 'code_starter',
      sort_order: 5,
      data: {
        title: isQt ? 'Fichier .ui (XML)' : 'Code de départ Python',
        text: isQt ? QT_STARTER_UI : '# Python\n',
      },
    },
    {
      block_type: 'source_reference',
      sort_order: 6,
      data: {
        text: isQt ? 'Qt Designer — validation XML sans exécution Qt.' : 'Implémentation pratique : Python',
        practical_implementation: isQt ? 'Qt (.ui upload)' : 'Python',
        document: c.pedagogy.sourceDocument ?? null,
      },
    },
  ];
}

/** Web — HTML/CSS/JS/PHP browser lab. */
export function buildWebLabLesson(concept: ConceptDef): ImportLessonBlock[] {
  const c = enrichInformatiqueConcept(concept);
  const isPhp = c.slug.startsWith('php-');
  return [
    {
      block_type: 'heading',
      sort_order: 1,
      data: { text: c.name, level: 2 },
    },
    {
      block_type: 'explanation',
      sort_order: 2,
      data: { text: `${c.pedagogy.intro || c.description}\n\n${c.pedagogy.conceptual || ''}` },
    },
    {
      block_type: 'lab_instructions',
      sort_order: 3,
      data: {
        text: `Atelier Web : ${c.name}. ${isPhp ? 'PHP — prédiction de sortie (pas d\'exécution serveur).' : 'HTML/CSS/JS — lab navigateur intégré.'}`,
        environment: isPhp ? 'php' : 'web',
        practical_syntax: 'web',
      },
    },
    {
      block_type: 'code_starter',
      sort_order: 4,
      data: {
        title: isPhp ? 'Script PHP' : 'Page Web',
        text: isPhp ? '<?php\n// complète\n?>' : '<!DOCTYPE html>\n<html>\n<body>\n</body>\n</html>',
        environment: isPhp ? 'php' : 'web',
        runnable: !isPhp,
        html: isPhp ? undefined : '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>',
        css: isPhp ? undefined : 'body { font-family: sans-serif; }',
        js: isPhp ? undefined : '',
      },
    },
    {
      block_type: 'source_reference',
      sort_order: 5,
      data: {
        text: 'Référence manuel Web (idk.pdf).',
        document: c.pedagogy.sourceDocument ?? 'idk.pdf',
        verification_state: c.pedagogy.verificationState ?? 'structure_only',
      },
    },
  ];
}

/** Database — manual structure, OCR gated. */
export function buildDatabaseLesson(concept: ConceptDef): ImportLessonBlock[] {
  const c = enrichInformatiqueConcept(concept);
  const verification = c.pedagogy.verificationState ?? 'manual';
  return [
    {
      block_type: 'heading',
      sort_order: 1,
      data: { text: c.name, level: 2 },
    },
    {
      block_type: 'explanation',
      sort_order: 2,
      data: { text: `${c.pedagogy.intro || c.description}\n\n${c.pedagogy.conceptual || ''}` },
    },
    {
      block_type: 'diagram',
      sort_order: 4,
      data: {
        title: 'Modèle / schéma',
        text: 'Schéma relationnel ou MCD — structure curriculum uniquement.',
        note: verification === 'ocr_unverified'
          ? '⚠ Texte OCR non vérifié — ne pas utiliser comme fait pédagogique.'
          : 'Structure manuelle — enrichissement après vérification.',
      },
    },
    {
      block_type: 'code_starter',
      sort_order: 5,
      data: {
        title: 'Requête SQL (exemple)',
        text: '-- SELECT ... FROM ... WHERE ...\n',
      },
    },
    {
      block_type: 'source_reference',
      sort_order: 6,
      data: {
        text: 'Contenu BDD — jamais promu automatiquement depuis OCR.',
        document: c.pedagogy.sourceDocument ?? 'Database.pdf',
        verification_state: verification,
      },
    },
  ];
}

/** @deprecated use buildProgrammingLesson */
export function buildTicPracticalIntro(concept: { name: string; description: string }): ImportLessonBlock[] {
  return buildProgrammingLesson({
    slug: 'legacy',
    name: concept.name,
    description: concept.description,
    skills: [],
    pedagogy: {
      intro: concept.description,
      conceptual: concept.description,
      formal: '',
      prediction: { question: '', hint: '', explanation: '' },
      workedExample: { title: '', steps: [] },
      practice: { question: '', questionType: 'true_false', answer: true, explanation: '' },
      commonMistakes: [],
      recognition: '',
      bacApplication: '',
      synthesis: [],
      checkpoint: { question: '', questionType: 'true_false', answer: true, explanation: '' },
    },
  });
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
        text: 'Passage à importer depuis le manuel.',
      },
    },
    {
      block_type: 'source_reference',
      sort_order: 5,
      data: { text: 'Contenu authentique à importer — pas de traduction automatique inter-matières.' },
    },
  ];
}

/** Chemistry lesson — full pipeline for all concepts with optional lab sim. */
export function buildChemistryLesson(concept: ConceptDef, chapterName: string): ImportLessonBlock[] {
  const p = concept.pedagogy;
  const lab = getChimieLabForConcept(concept.slug);
  let order = 1;
  const blocks: ImportLessonBlock[] = [
    { block_type: 'heading', sort_order: order++, data: { text: concept.name, level: 2 } },
    {
      block_type: 'explanation',
      sort_order: order++,
      data: { text: `**Chapitre : ${chapterName}**\n\n${p.intro}\n\n${p.conceptual}` },
    },
  ];

  if (p.formal) {
    blocks.push({ block_type: 'explanation', sort_order: order++, data: { text: `### Traitement formel\n\n${p.formal}` } });
  }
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

  blocks.push({
    block_type: 'chemical_equation',
    sort_order: order++,
    data: {
      reactants: concept.slug.includes('dosage') ? 'H3O+ + OH-' : 'Réactifs',
      products: concept.slug.includes('dosage') ? '2 H2O' : 'Produits',
      conditions: concept.slug.includes('dosage') ? 'neutralisation' : undefined,
      note: concept.slug.includes('dosage') ? equationArrow('H3O+ + OH-', '2 H2O', 'neutralisation') : 'Équation — voir manuel CNP.',
    },
  });

  if (p.workedExample?.steps?.length) {
    blocks.push({ block_type: 'worked_example', sort_order: order++, data: { title: p.workedExample.title, steps: p.workedExample.steps } });
  }

  if (lab) {
    blocks.push({
      block_type: 'interactive_simulation',
      sort_order: order++,
      data: {
        title: lab.title,
        config: {
          simType: lab.simType,
          controls: lab.controls,
          investigation: lab.investigation.length
            ? { prompt: lab.investigation[0], hint: lab.investigation[1], reveal: lab.investigation[2] }
            : undefined,
        },
        chemLabLink: `#/chem-lab?concept=${concept.slug}`,
      },
    });
  }

  if (p.prediction?.question) {
    blocks.push({
      block_type: 'prediction',
      sort_order: order++,
      data: { question: p.prediction.question, hint: p.prediction.hint, explanation: p.prediction.explanation },
    });
  }

  if (p.practice?.question) {
    blocks.push({
      block_type: 'question',
      sort_order: order++,
      data: chemQData(p.practice),
    });
  }

  if (p.checkpoint?.question) {
    blocks.push({
      block_type: 'checkpoint',
      sort_order: order++,
      data: chemQData(p.checkpoint),
    });
  }

  if (p.commonMistakes?.length) {
    blocks.push({ block_type: 'common_mistakes', sort_order: order++, data: { mistakes: p.commonMistakes } });
  }

  if (p.recognition) {
    blocks.push({
      block_type: 'recognition_guide',
      sort_order: order++,
      data: { recognition: p.recognition, bacApplication: p.bacApplication },
    });
  }

  blocks.push({
    block_type: 'source_reference',
    sort_order: order++,
    data: {
      text: 'Contenu chimie — pipeline dédié aligné sur chimie.pdf (CNP).',
      document: p.sourceDocument ?? 'chimie.pdf',
      pages: p.sourcePages ?? null,
      verification_state: p.verificationState ?? 'manual',
    },
  });

  return blocks;
}
