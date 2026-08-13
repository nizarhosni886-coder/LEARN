export interface TutorMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface TutorContext {
  conceptName?: string;
  exerciseBody?: string;
  recentMistake?: string;
  masteryScore?: number;
}

export interface AIProvider {
  chat(messages: TutorMessage[], context?: TutorContext): Promise<string>;
  generateHint(question: string, context?: TutorContext): Promise<string>;
  explainMistake(mistake: string, userAnswer: string, context?: TutorContext): Promise<string>;
  generatePractice(conceptName: string, difficulty: number): Promise<string>;
  isConfigured(): boolean;
}
