export interface Question {
  id: number;
  title: string;
  description: string;
  buggyCode: string;
  correctCode: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'javascript' | 'typescript' | 'react';
  language: 'javascript' | 'typescript' | 'jsx' | 'tsx';
}

export interface SeedQuestion extends Omit<Question, 'id'> { }

export interface TestQuestion extends Question {
  userAnswer?: number;
  skipped?: boolean;
  hintsUsed?: number;
}

export interface TestResult {
  questions: TestQuestion[];
  score: number;
  total: number;
  categoryScores: {
    javascript: { correct: number; total: number };
    typescript: { correct: number; total: number };
    react: { correct: number; total: number };
  };
  timeTakenSeconds: number;
}

export interface ReseedResult {
  success: boolean;
  message: string;
  count?: number;
}
