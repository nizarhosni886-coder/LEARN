/** Auto-generated — npm run pdf:pedagogy -- french. Edit seeds or re-extract PDF. */
import type { ConceptDef } from '../types';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

export const FRENCH_PEDAGOGY: Record<string, PartialPedagogy> = {
  "comprehension-bases": {
    intro: "La compréhension écrite au BAC exige une lecture active : repérer la thèse, les arguments et les connecteurs logiques du texte du manuel.",
    conceptual: "Identifiez le type de texte (argumentatif, narratif, descriptif), puis paraphrasez la thèse en une phrase. Repérez exemples et contre-exemples.",
    formal: "Deux parties : A) questions de compréhension (2–4 pts) ; B) résumé ou analyse (4–6 pts).",
    synthesis: [
      "Lire le titre et les intertitres",
      "Repérer thèse et arguments",
      "Utiliser des citations courtes",
      "Synthétiser sans copier"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 1–28",
    verificationState: "manual",
    readingPassage: {
      title: "La lecture, une fenêtre ouverte",
      text: "La lecture n'est pas une simple décoration de l'esprit : elle construit notre rapport au monde. Lorsqu'un adolescent ouvre un roman, il ne consomme pas seulement une histoire ; il expérimente d'autres regards, d'autres époques. Les études montrent que la lecture régulière enrichit le vocabulaire actif et améliore la capacité d'argumentation. Pourtant, face aux écrans, le livre papier semble parfois dépassé. Défendre la lecture, c'est défendre une forme de lenteur nécessaire à la réflexion.",
    },
    vocabulary: [
      {
        term: "thèse",
        definition: "Idée principale défendue par l'auteur",
      },
      {
        term: "argument",
        definition: "Raisonnement appuyant la thèse",
      },
      {
        term: "connecteur",
        definition: "Mot qui lie les idées (cependant, ainsi)",
      },
      {
        term: "paraphrase",
        definition: "Reformulation fidèle sans copier",
      }
    ],
    prediction: {
      question: "Quelle est la thèse de l'auteur sur la lecture ?",
      hint: "Relisez le troisième phrase du second paragraphe.",
      explanation: "La lecture construit notre rapport au monde et reste essentielle malgré les écrans.",
    },
    workedExample: {
      title: "Repérer la thèse",
      steps: [
        "Lire titre + conclusion",
        "Souligner verbes d'opinion",
        "Formuler la thèse en une phrase"
      ],
    },
    practice: {
      question: "Le texte est surtout :",
      questionType: "multiple_choice",
      options: [
        "Narratif",
        "Argumentatif",
        "Descriptif"
      ],
      correctIndex: 1,
      explanation: "L'auteur défend une thèse sur la lecture.",
    },
    checkpoint: {
      question: "Paraphraser signifie copier mot pour mot le texte.",
      questionType: "true_false",
      answer: false,
      explanation: "Paraphrase = reformulation fidèle.",
    },
    commonMistakes: [
      "Recopier des phrases entières",
      "Confondre thème et thèse",
      "Ignorer les connecteurs"
    ],
    recognition: "Texte avec opinion de l'auteur + questions de compréhension.",
    bacApplication: "Résumé en 80 mots ou analyse de la thèse.",
  },
  "comprehension-exercices": {
    intro: "Série de compréhension — appliquez la méthode sur des textes variés du manuel.",
    conceptual: "Entraînez-vous à répondre sans recopier le texte.",
    formal: "",
    synthesis: [
      "Méthode en 4 temps",
      "Paraphrase",
      "Citation courte"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 1–28",
    verificationState: "manual",
    practice: {
      question: "Un résumé doit :",
      questionType: "multiple_choice",
      options: [
        "Citer longuement",
        "Synthétiser avec vos mots",
        "Ajouter des opinions personnelles"
      ],
      correctIndex: 1,
      explanation: "Synthèse fidèle et concise.",
    },
    checkpoint: {
      question: "La thèse se trouve toujours dans la première phrase.",
      questionType: "true_false",
      answer: false,
      explanation: "Souvent implicite ou en conclusion.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Réponses trop longues"
    ],
    recognition: "Série du manuel — chapitre compréhension.",
    bacApplication: "Entraînement ciblé compréhension.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "grammaire-bases": {
    intro: "La grammaire au BAC porte sur l'analyse de phrases complexes, les accords et les temps du récit et de l'argumentation.",
    conceptual: "Analysez la phrase : proposition principale, subordonnées, nature et fonction. Vérifiez accords sujet-verbe et participe passé.",
    formal: "Transformation, correction ou analyse grammaticale — justifiez par la règle.",
    synthesis: [
      "Identifier propositions",
      "Vérifier accords",
      "Nommer les subordonnées",
      "Justifier chaque correction"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 29–55",
    verificationState: "manual",
    vocabulary: [
      {
        term: "subordonnée relative",
        definition: "Introduite par qui, que, dont, où",
      },
      {
        term: "participe passé",
        definition: "Accord avec COD antérieur ou avec le sujet (être)",
      },
      {
        term: "proposition principale",
        definition: "Proposition indépendante de la phrase",
      }
    ],
    grammarRule: {
      title: "Accord du participe passé avec être",
      rule: "Le participe passé conjugué avec être s'accorde en genre et en nombre avec le sujet.",
      examples: [
        "Elle est partie.",
        "Ils sont arrivés.",
        "Les lettres sont écrites."
      ],
    },
    prediction: {
      question: "« Les fleurs que j'ai ___ (cueillir) » — quel accord ?",
      hint: "COD antérieur.",
      explanation: "COD « que » = les fleurs → cueillies.",
    },
    workedExample: {
      title: "Accord COD antérieur",
      steps: [
        "Repérer auxiliaire avoir",
        "Chercher COD avant le verbe",
        "Accorder le participe"
      ],
    },
    practice: {
      question: "Accord correct :",
      questionType: "multiple_choice",
      options: [
        "Il est venu",
        "Elle est venu",
        "Elles est venues"
      ],
      correctIndex: 0,
      explanation: "Avec être, accord avec le sujet masculin singulier.",
    },
    checkpoint: {
      question: "Avec avoir, le participe passé s'accorde toujours avec le sujet.",
      questionType: "true_false",
      answer: false,
      explanation: "Avec avoir, accord avec COD antérieur si placé avant.",
    },
    commonMistakes: [
      "Oublier accord avec COD antérieur",
      "Confondre imparfait et passé simple"
    ],
    recognition: "Phrase à corriger ou à analyser grammaticalement.",
    bacApplication: "Justifier chaque correction par une règle nommée.",
  },
  "grammaire-exercices": {
    intro: "Exercices de grammaire : analyse, transformation et correction.",
    conceptual: "Justifiez chaque réponse par une règle précise.",
    formal: "",
    synthesis: [
      "Analyse systématique",
      "Justification"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 29–55",
    verificationState: "manual",
    practice: {
      question: "« Les devoirs que nous avons ___ » :",
      questionType: "multiple_choice",
      options: [
        "fait",
        "faits",
        "faite"
      ],
      correctIndex: 1,
      explanation: "COD que = les devoirs → faits.",
    },
    checkpoint: {
      question: "Une subordonnée relative complète un nom.",
      questionType: "true_false",
      answer: true,
      explanation: "Fonction adjective.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Correction sans justification"
    ],
    recognition: "Série du manuel — chapitre grammaire.",
    bacApplication: "Entraînement ciblé grammaire.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "expression-bases": {
    intro: "L'expression écrite demande une production structurée : amorce, problématique, développement et conclusion.",
    conceptual: "Plan dialectique ou analytique selon le sujet. Chaque paragraphe = une idée + exemple + mini-conclusion.",
    formal: "Sujet d'opinion ou d'invention — 250 à 350 mots, registre soutenu.",
    synthesis: [
      "Amorce accrocheuse",
      "Problématique claire",
      "Paragraphes équilibrés",
      "Conclusion qui ouvre"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 56–82",
    verificationState: "manual",
    vocabulary: [
      {
        term: "amorce",
        definition: "Entrée en matière du paragraphe introductif",
      },
      {
        term: "problématique",
        definition: "Question qui guide le développement",
      },
      {
        term: "connecteur logique",
        definition: "Organise le raisonnement (d'abord, en outre, en conclusion)",
      }
    ],
    writingPrompt: {
      title: "Sujet d'opinion",
      prompt: "« La lecture de romans est-elle encore utile à l'adolescent d'aujourd'hui ? » Rédigez un texte argumentatif d'environ 300 mots.",
      rubric: [
        "Introduction avec problématique",
        "Deux arguments développés",
        "Exemples précis",
        "Conclusion ouverte"
      ],
    },
    modelAnswer: {
      title: "Introduction modèle",
      text: "À l'heure où les réseaux sociaux captent l'attention des jeunes, la lecture de romans paraît parfois dépassée. Pourtant, s'interroger sur son utilité revient à questionner la place de l'imaginaire dans la formation de l'esprit critique. Le roman, loin d'être un simple divertissement, demeure-t-il un outil irremplaçable ? Nous tenterons de montrer qu'il l'est encore, sous réserve d'une pratique régulière et choisie.",
    },
    prediction: {
      question: "Quels connecteurs pour structurer deux arguments ?",
      hint: "Opposition puis addition.",
      explanation: "D'abord / en outre / cependant / en conclusion.",
    },
    workedExample: {
      title: "Plan dialectique",
      steps: [
        "Thèse + argument 1",
        "Antithèse nuancée",
        "Synthèse personnelle"
      ],
    },
    practice: {
      question: "Une amorce peut être une question rhétorique.",
      questionType: "true_false",
      answer: true,
      explanation: "Procédé classique d'introduction.",
    },
    checkpoint: {
      question: "La problématique se place :",
      questionType: "multiple_choice",
      options: [
        "Dans la conclusion",
        "En fin d'introduction",
        "Au milieu du devoir"
      ],
      correctIndex: 1,
      explanation: "Après la présentation du sujet.",
    },
    commonMistakes: [
      "Plan en liste sans développement",
      "Absence de conclusion",
      "Registre familier"
    ],
    recognition: "Sujet d'opinion ou d'invention avec consigne de longueur.",
    bacApplication: "Production écrite notée sur fond et forme.",
  },
  "expression-exercices": {
    intro: "Entraînement à la rédaction : plans et paragraphes types.",
    conceptual: "Rédigez au brouillon avant la copie propre.",
    formal: "",
    synthesis: [
      "Plan obligatoire",
      "Connecteurs"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 56–82",
    verificationState: "manual",
    practice: {
      question: "Un paragraphe peut contenir plusieurs idées principales.",
      questionType: "true_false",
      answer: false,
      explanation: "Une idée principale par paragraphe.",
    },
    checkpoint: {
      question: "La conclusion doit répéter mot pour mot l'introduction.",
      questionType: "true_false",
      answer: false,
      explanation: "Elle ouvre ou synthétise.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Oublier le brouillon"
    ],
    recognition: "Série du manuel — chapitre expression.",
    bacApplication: "Entraînement ciblé expression.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "bac-bases": {
    intro: "La préparation BAC combine compréhension, grammaire et expression dans des sujets type examen.",
    conceptual: "Gérez le temps : 1/3 lecture, 2/3 rédaction. Commencez par le brouillon du plan.",
    formal: "Épreuve combinée : texte + questions + production écrite.",
    synthesis: [
      "Lecture active",
      "Plan rapide",
      "Gestion du temps",
      "Relecture des accords"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 83–110",
    verificationState: "manual",
    readingPassage: {
      title: "La lecture, une fenêtre ouverte",
      text: "La lecture n'est pas une simple décoration de l'esprit : elle construit notre rapport au monde. Lorsqu'un adolescent ouvre un roman, il ne consomme pas seulement une histoire ; il expérimente d'autres regards, d'autres époques. Les études montrent que la lecture régulière enrichit le vocabulaire actif et améliore la capacité d'argumentation. Pourtant, face aux écrans, le livre papier semble parfois dépassé. Défendre la lecture, c'est défendre une forme de lenteur nécessaire à la réflexion.",
    },
    vocabulary: [
      {
        term: "thèse",
        definition: "Idée principale défendue par l'auteur",
      },
      {
        term: "argument",
        definition: "Raisonnement appuyant la thèse",
      },
      {
        term: "connecteur",
        definition: "Mot qui lie les idées (cependant, ainsi)",
      },
      {
        term: "paraphrase",
        definition: "Reformulation fidèle sans copier",
      }
    ],
    grammarRule: {
      title: "Accord du participe passé avec être",
      rule: "Le participe passé conjugué avec être s'accorde en genre et en nombre avec le sujet.",
      examples: [
        "Elle est partie.",
        "Ils sont arrivés.",
        "Les lettres sont écrites."
      ],
    },
    writingPrompt: {
      title: "Sujet d'opinion",
      prompt: "« La lecture de romans est-elle encore utile à l'adolescent d'aujourd'hui ? » Rédigez un texte argumentatif d'environ 300 mots.",
      rubric: [
        "Introduction avec problématique",
        "Deux arguments développés",
        "Exemples précis",
        "Conclusion ouverte"
      ],
    },
    modelAnswer: {
      title: "Introduction modèle",
      text: "À l'heure où les réseaux sociaux captent l'attention des jeunes, la lecture de romans paraît parfois dépassée. Pourtant, s'interroger sur son utilité revient à questionner la place de l'imaginaire dans la formation de l'esprit critique. Le roman, loin d'être un simple divertissement, demeure-t-il un outil irremplaçable ? Nous tenterons de montrer qu'il l'est encore, sous réserve d'une pratique régulière et choisie.",
    },
    prediction: {
      question: "Combien de temps consacrer à la lecture du texte au BAC ?",
      hint: "Proportion du temps total.",
      explanation: "Environ un tiers du temps total.",
    },
    workedExample: {
      title: "Organisation du temps",
      steps: [
        "15 min lecture + questions",
        "35 min rédaction",
        "10 min relecture"
      ],
    },
    practice: {
      question: "Première étape à l'épreuve combinée :",
      questionType: "multiple_choice",
      options: [
        "Rédiger l'introduction",
        "Lire le texte et annoter",
        "Copier le texte"
      ],
      correctIndex: 1,
      explanation: "Lecture active d'abord.",
    },
    checkpoint: {
      question: "La relecture des accords est optionnelle.",
      questionType: "true_false",
      answer: false,
      explanation: "La relecture évite des pertes de points faciles.",
    },
    commonMistakes: [
      "Négliger la relecture",
      "Réponse hors sujet",
      "Mauvaise gestion du temps"
    ],
    recognition: "Sujet type BAC combinant plusieurs compétences.",
    bacApplication: "Simuler conditions d'examen : durée limitée, sujet complet.",
  },
  "bac-exercices": {
    intro: "Sujets blancs et corrigés type BAC.",
    conceptual: "Respectez le barème : fond, forme, pertinence.",
    formal: "",
    synthesis: [
      "Timing",
      "Relecture"
    ],
    sourceDocument: "Manuel officiel — Français (french.pdf)",
    sourcePages: "pp. 83–110",
    verificationState: "manual",
    practice: {
      question: "Annoter le texte pendant la lecture est recommandé.",
      questionType: "true_false",
      answer: true,
      explanation: "Repérage rapide des passages clés.",
    },
    checkpoint: {
      question: "Commencer par la rédaction sans lire le texte fait gagner du temps.",
      questionType: "true_false",
      answer: false,
      explanation: "Lecture indispensable.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Panique sur le timing"
    ],
    recognition: "Annales et sujets blancs.",
    bacApplication: "Simulation examen complet.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
};
