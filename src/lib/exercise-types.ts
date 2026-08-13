/** Shared exercise part / config types for atomic and multi-part exercises. */

export type QuestionType =
  | 'multiple_choice'
  | 'numeric'
  | 'text'
  | 'true_false'
  | 'multi_part'
  | 'gap_fill'
  | 'translation'
  | 'writing_prompt'
  | 'comprehension_mcq'
  | 'correction'
  | 'diagram_label'
  | 'trace_table'
  | 'pseudo_code'
  | 'write_code'
  | 'debug_code'
  | 'predict_output'
  | 'complete_code'
  | 'refactor_code';

export interface ExercisePartConfig {
  label: string;
  question_type: QuestionType;
  body?: string;
  answer?: string | number | boolean;
  tolerance?: number;
  options?: string[];
  correctIndex?: number;
  marks?: number;
}

export interface MultiPartExerciseConfig {
  parts: ExercisePartConfig[];
  /** Shared context shown above all parts (exam-style) */
  shared_context?: string;
}

export function getExerciseParts(config: Record<string, unknown>): ExercisePartConfig[] {
  const parts = config.parts;
  return Array.isArray(parts) ? (parts as ExercisePartConfig[]) : [];
}

export function sourceTypeLabel(sourceType: string | null | undefined): string | null {
  switch (sourceType) {
    case 'platform_generated':
      return 'Exercice plateforme';
    case 'bac':
      return 'BAC authentique';
    case 'lycee':
      return 'Lycée';
    case 'series':
      return 'Série';
    case 'devoir_controle':
      return 'Devoir de contrôle';
    case 'devoir_synthese':
      return 'Devoir de synthèse';
    case 'teacher':
      return 'Professeur';
    default:
      return null;
  }
}

export function collectionSourceLabel(sourceType: string): string {
  switch (sourceType) {
    case 'devoir_controle':
      return 'Devoir de contrôle';
    case 'devoir_synthese':
      return 'Devoir de synthèse';
    case 'series':
      return 'Série d\'exercices';
    case 'bac':
      return 'Entraînement BAC';
    case 'teacher':
      return 'Collection professeur';
    default:
      return 'Collection';
  }
}
