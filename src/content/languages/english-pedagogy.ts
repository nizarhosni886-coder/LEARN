/** Auto-generated — npm run pdf:pedagogy -- english. Edit seeds or re-extract PDF. */
import type { ConceptDef } from '../types';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

export const ENGLISH_PEDAGOGY: Record<string, PartialPedagogy> = {
  "comprehension-bases": {
    intro: "Reading comprehension at BAC level requires identifying main idea, supporting details, and the author's purpose.",
    conceptual: "Skim the title and first/last paragraphs, then scan for key words. Distinguish fact from opinion.",
    formal: "Part A: short-answer questions; Part B: summary or analysis.",
    synthesis: [
      "Preview the text",
      "Find main idea",
      "Use own words",
      "Quote briefly if needed"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 1–30",
    verificationState: "manual",
    readingPassage: {
      title: "The value of reading fiction",
      text: "Reading fiction is more than entertainment: it builds empathy by letting us live other lives between the pages. Studies suggest that students who read novels regularly score higher on inference questions and write more coherent essays. Yet screens compete for attention every hour of the day. Defending fiction today means defending slow, focused thinking — a skill exams still reward even in a digital age.",
    },
    vocabulary: [
      {
        term: "main idea",
        definition: "Central point the author communicates",
      },
      {
        term: "inference",
        definition: "Conclusion drawn from evidence in the text",
      },
      {
        term: "supporting detail",
        definition: "Fact or example backing the main idea",
      },
      {
        term: "author's purpose",
        definition: "Why the text was written (inform, persuade, entertain)",
      }
    ],
    prediction: {
      question: "What is the author's main claim about fiction?",
      hint: "Look at the first two sentences.",
      explanation: "Fiction builds empathy and improves thinking skills, not just entertainment.",
    },
    workedExample: {
      title: "Finding the main idea",
      steps: [
        "Read title + conclusion",
        "Underline repeated concepts",
        "State main idea in one sentence"
      ],
    },
    practice: {
      question: "The passage is primarily:",
      questionType: "multiple_choice",
      options: [
        "Narrative",
        "Persuasive/argumentative",
        "Technical"
      ],
      correctIndex: 1,
      explanation: "Author defends reading fiction.",
    },
    checkpoint: {
      question: "An inference must be directly stated in the text.",
      questionType: "true_false",
      answer: false,
      explanation: "Inference goes beyond explicit statements.",
    },
    commonMistakes: [
      "Copying sentences from the passage",
      "Confusing topic with main idea"
    ],
    recognition: "Passage with comprehension questions.",
    bacApplication: "Summary in 80 words or analysis of author's purpose.",
  },
  "comprehension-exercices": {
    intro: "Comprehension drill — apply method to textbook passages.",
    conceptual: "Answer in your own words unless asked to quote.",
    formal: "",
    synthesis: [
      "Skim and scan",
      "Own words",
      "Inference"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 1–30",
    verificationState: "manual",
    practice: {
      question: "A good summary should:",
      questionType: "multiple_choice",
      options: [
        "Copy long passages",
        "Use your own words",
        "Add unrelated opinions"
      ],
      correctIndex: 1,
      explanation: "Concise faithful paraphrase.",
    },
    checkpoint: {
      question: "Main idea is always in the first sentence.",
      questionType: "true_false",
      answer: false,
      explanation: "May appear elsewhere or be implied.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Over-quoting"
    ],
    recognition: "Textbook comprehension section.",
    bacApplication: "Targeted reading practice.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "grammaire-bases": {
    intro: "Grammar focuses on verb tenses, passive voice, conditionals, and sentence transformation.",
    conceptual: "Identify the tense needed by time markers. Check subject-verb agreement and word order.",
    formal: "Transformation, gap-fill, or error correction with justification.",
    synthesis: [
      "Match tense to context",
      "Check agreement",
      "Name the rule used"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 31–58",
    verificationState: "manual",
    vocabulary: [
      {
        term: "present perfect",
        definition: "Links past action to present (have/has + past participle)",
      },
      {
        term: "passive voice",
        definition: "Object becomes subject (The book was read)",
      },
      {
        term: "conditional",
        definition: "If-clause expressing hypothesis (If I were…)",
      }
    ],
    grammarRule: {
      title: "Present Perfect vs Past Simple",
      rule: "Use present perfect for unfinished time or present relevance; past simple for completed past time with a definite marker.",
      examples: [
        "I have lived here for five years.",
        "I lived in London in 2019.",
        "She has just finished."
      ],
    },
    prediction: {
      question: "« I ___ (see) that film yesterday » — which tense?",
      hint: "Time marker yesterday.",
      explanation: "Past simple: I saw that film yesterday.",
    },
    workedExample: {
      title: "Choosing the tense",
      steps: [
        "Find time markers",
        "Decide finished vs connected to now",
        "Select tense"
      ],
    },
    practice: {
      question: "Correct form: She ___ to Paris last summer.",
      questionType: "multiple_choice",
      options: [
        "has gone",
        "went",
        "has been going"
      ],
      correctIndex: 1,
      explanation: "Past simple with definite past time.",
    },
    checkpoint: {
      question: "Passive voice: The letter was written by John.",
      questionType: "true_false",
      answer: true,
      explanation: "Object letter as subject + by-agent.",
    },
    commonMistakes: [
      "Mixing tenses without reason",
      "Forgetting past participle form"
    ],
    recognition: "Gap-fill, transformation, or error correction.",
    bacApplication: "Justify each answer with a named rule.",
  },
  "grammaire-exercices": {
    intro: "Grammar exercises: transformation and correction.",
    conceptual: "State the rule for each correction.",
    formal: "",
    synthesis: [
      "Time markers",
      "Rule naming"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 31–58",
    verificationState: "manual",
    practice: {
      question: "If I ___ rich, I would travel.",
      questionType: "multiple_choice",
      options: [
        "am",
        "was",
        "were"
      ],
      correctIndex: 2,
      explanation: "Second conditional: If I were…",
    },
    checkpoint: {
      question: "Past participle used in present perfect.",
      questionType: "true_false",
      answer: true,
      explanation: "have/has + past participle.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "No justification"
    ],
    recognition: "Textbook grammar section.",
    bacApplication: "Targeted grammar practice.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "expression-bases": {
    intro: "Written expression requires structured paragraphs with topic sentences and cohesive devices.",
    conceptual: "Use PEEL: Point, Evidence, Explanation, Link to next paragraph.",
    formal: "Opinion essay or letter — 250–300 words, formal register.",
    synthesis: [
      "Clear thesis",
      "One idea per paragraph",
      "Linking words",
      "Strong conclusion"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 59–85",
    verificationState: "manual",
    vocabulary: [
      {
        term: "topic sentence",
        definition: "Sentence stating paragraph main idea",
      },
      {
        term: "cohesive device",
        definition: "Linking word (however, furthermore, in conclusion)",
      },
      {
        term: "thesis statement",
        definition: "Clear position in introduction",
      }
    ],
    writingPrompt: {
      title: "Opinion essay",
      prompt: "« Is reading fiction still useful for teenagers today? » Write an argumentative essay of about 280 words.",
      rubric: [
        "Introduction with thesis",
        "Two developed arguments",
        "Examples",
        "Conclusion"
      ],
    },
    modelAnswer: {
      title: "Sample introduction",
      text: "In an age dominated by short videos and instant messages, reading full novels may seem outdated for teenagers. Yet asking whether fiction still matters is asking whether empathy and sustained attention still matter. I will argue that fiction remains essential, provided young people choose books that speak to their lives and read them regularly.",
    },
    prediction: {
      question: "Which linker contrasts two ideas?",
      hint: "Opposition.",
      explanation: "However / although / on the other hand.",
    },
    workedExample: {
      title: "PEEL paragraph",
      steps: [
        "Point (topic sentence)",
        "Evidence (example)",
        "Explanation",
        "Link"
      ],
    },
    practice: {
      question: "Each body paragraph should develop one main idea.",
      questionType: "true_false",
      answer: true,
      explanation: "Unity of paragraph.",
    },
    checkpoint: {
      question: "The thesis belongs in:",
      questionType: "multiple_choice",
      options: [
        "The conclusion only",
        "The introduction",
        "Every paragraph"
      ],
      correctIndex: 1,
      explanation: "Introduction presents position.",
    },
    commonMistakes: [
      "List of ideas without development",
      "Informal slang in formal essay"
    ],
    recognition: "Guided writing with word limit.",
    bacApplication: "Essay graded on content and language accuracy.",
  },
  "expression-exercices": {
    intro: "Writing practice: outlines and paragraphs.",
    conceptual: "Plan before writing the fair copy.",
    formal: "",
    synthesis: [
      "PEEL structure",
      "Formal register"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 59–85",
    verificationState: "manual",
    practice: {
      question: "Linking words improve coherence.",
      questionType: "true_false",
      answer: true,
      explanation: "Cohesive devices guide the reader.",
    },
    checkpoint: {
      question: "Conclusion should introduce brand-new arguments.",
      questionType: "true_false",
      answer: false,
      explanation: "Conclusion synthesises.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "No plan"
    ],
    recognition: "Textbook writing section.",
    bacApplication: "Targeted writing practice.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "bac-bases": {
    intro: "BAC preparation combines reading, grammar, and writing in exam-style tasks.",
    conceptual: "Allocate time: reading 30%, writing 60%, proofreading 10%.",
    formal: "Combined paper: passage + questions + guided writing.",
    synthesis: [
      "Time management",
      "Answer all tasks",
      "Proofread"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 86–112",
    verificationState: "manual",
    readingPassage: {
      title: "The value of reading fiction",
      text: "Reading fiction is more than entertainment: it builds empathy by letting us live other lives between the pages. Studies suggest that students who read novels regularly score higher on inference questions and write more coherent essays. Yet screens compete for attention every hour of the day. Defending fiction today means defending slow, focused thinking — a skill exams still reward even in a digital age.",
    },
    vocabulary: [
      {
        term: "main idea",
        definition: "Central point the author communicates",
      },
      {
        term: "inference",
        definition: "Conclusion drawn from evidence in the text",
      },
      {
        term: "supporting detail",
        definition: "Fact or example backing the main idea",
      },
      {
        term: "author's purpose",
        definition: "Why the text was written (inform, persuade, entertain)",
      }
    ],
    grammarRule: {
      title: "Present Perfect vs Past Simple",
      rule: "Use present perfect for unfinished time or present relevance; past simple for completed past time with a definite marker.",
      examples: [
        "I have lived here for five years.",
        "I lived in London in 2019.",
        "She has just finished."
      ],
    },
    writingPrompt: {
      title: "Opinion essay",
      prompt: "« Is reading fiction still useful for teenagers today? » Write an argumentative essay of about 280 words.",
      rubric: [
        "Introduction with thesis",
        "Two developed arguments",
        "Examples",
        "Conclusion"
      ],
    },
    modelAnswer: {
      title: "Sample introduction",
      text: "In an age dominated by short videos and instant messages, reading full novels may seem outdated for teenagers. Yet asking whether fiction still matters is asking whether empathy and sustained attention still matter. I will argue that fiction remains essential, provided young people choose books that speak to their lives and read them regularly.",
    },
    prediction: {
      question: "How much time for reading the passage in a combined exam?",
      hint: "Rough fraction.",
      explanation: "About one third of total time.",
    },
    workedExample: {
      title: "Exam timing",
      steps: [
        "15 min read + short answers",
        "35 min essay",
        "10 min proofread"
      ],
    },
    practice: {
      question: "First step in combined paper:",
      questionType: "multiple_choice",
      options: [
        "Write the essay",
        "Read and annotate passage",
        "Copy vocabulary"
      ],
      correctIndex: 1,
      explanation: "Active reading first.",
    },
    checkpoint: {
      question: "Proofreading spelling and tense is optional.",
      questionType: "true_false",
      answer: false,
      explanation: "Language accuracy counts in the mark scheme.",
    },
    commonMistakes: [
      "Skipping tasks",
      "Off-topic essay",
      "No time to proofread"
    ],
    recognition: "Full BAC-style combined paper.",
    bacApplication: "Timed mock under exam conditions.",
  },
  "bac-exercices": {
    intro: "Mock papers and model answers.",
    conceptual: "Follow the mark scheme: task achievement + language.",
    formal: "",
    synthesis: [
      "Timing",
      "Proofreading"
    ],
    sourceDocument: "Official textbook — English (english.pdf)",
    sourcePages: "pp. 86–112",
    verificationState: "manual",
    practice: {
      question: "Annotating while reading saves time later.",
      questionType: "true_false",
      answer: true,
      explanation: "Quick reference to line numbers.",
    },
    checkpoint: {
      question: "Writing before reading the passage saves time.",
      questionType: "true_false",
      answer: false,
      explanation: "Reading task usually comes first.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Running out of time"
    ],
    recognition: "Past papers.",
    bacApplication: "Full mock exam.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
};
