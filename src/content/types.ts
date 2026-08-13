export interface SkillDef {
  slug: string;
  name: string;
  description?: string;
}

export interface ConceptPedagogy {
  intro: string;
  conceptual: string;
  formal: string;
  formula?: {
    text: string;
    meaning: string;
    variables: string;
    conditions: string;
    manipulation: string;
  };
  viz?: {
    kind: 'graph' | 'simulation';
    title: string;
    config: Record<string, unknown>;
    annotations?: string[];
  };
  prediction: { question: string; hint: string; explanation: string };
  workedExample: { title: string; steps: string[] };
  practice: {
    question: string;
    questionType: 'numeric' | 'multiple_choice' | 'true_false';
    answer: string | number | boolean;
    options?: string[];
    correctIndex?: number;
    tolerance?: number;
    explanation: string;
  };
  commonMistakes: string[];
  recognition: string;
  bacApplication: string;
  synthesis: string[];
  checkpoint: {
    question: string;
    questionType: 'numeric' | 'multiple_choice' | 'true_false';
    answer: string | number | boolean;
    options?: string[];
    correctIndex?: number;
    tolerance?: number;
    explanation: string;
  };
  sourceDocument?: string;
  sourcePages?: string;
  verificationState?: 'manual' | 'structure_only' | 'ocr_unverified' | 'reviewed';
}

export interface ConceptDef {
  slug: string;
  name: string;
  description: string;
  skills: SkillDef[];
  pedagogy: ConceptPedagogy;
}

export interface TopicDef {
  slug: string;
  name: string;
  description: string;
  concepts: ConceptDef[];
}

export interface ChapterDef {
  slug: string;
  name: string;
  description: string;
  prerequisites?: string;
  /** Official manual reference (filled by apply-reference). */
  sourceDocument?: string;
  manualPageStart?: number | null;
  manualPageEnd?: number | null;
  topics: TopicDef[];
}

export interface SubjectDef {
  slug: string;
  name: string;
  description: string;
  color: string;
  chapters: ChapterDef[];
}
