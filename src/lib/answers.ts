// Answer checking utilities for different question types.

export interface CheckResult {
  correct: boolean;
  explanation?: string;
}

export function checkMultipleChoice(userIndex: number, correctIndex: number): CheckResult {
  return { correct: userIndex === correctIndex };
}

export function checkNumeric(userAnswer: string, correctAnswer: string, tolerance = 0.01): CheckResult {
  const user = parseFloat(userAnswer);
  const correct = parseFloat(correctAnswer);
  if (isNaN(user)) return { correct: false, explanation: 'Please enter a valid number.' };
  return { correct: Math.abs(user - correct) <= tolerance };
}

export function checkTrueFalse(userAnswer: boolean, correctAnswer: boolean): CheckResult {
  return { correct: userAnswer === correctAnswer };
}

export function checkText(userAnswer: string, correctAnswer: string): CheckResult {
  const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.]/g, '');
  const u = normalize(userAnswer);
  const c = normalize(correctAnswer);
  if (u === c) return { correct: true };
  if (u.length > 0 && c.length > 0) {
    const correctWords = c.split(' ').filter((w) => w.length > 3);
    const matched = correctWords.filter((w) => u.includes(w)).length;
    if (correctWords.length > 0 && matched / correctWords.length >= 0.7) {
      return { correct: true };
    }
  }
  return { correct: false };
}

export function getExerciseConfig(exercise: { config: Record<string, unknown> }): {
  options?: string[];
  correctIndex?: number;
  answer?: string;
  tolerance?: number;
} {
  return exercise.config as { options?: string[]; correctIndex?: number; answer?: string; tolerance?: number };
}
