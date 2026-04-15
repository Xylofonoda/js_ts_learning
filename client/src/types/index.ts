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

export interface TestQuestion extends Question {
  userAnswer?: number;
  skipped?: boolean;
  hintsUsed?: number;
}

export interface CategoryScore {
  correct: number;
  total: number;
}

export interface TestResult {
  questions: TestQuestion[];
  score: number;
  total: number;
  categoryScores: {
    javascript: CategoryScore;
    typescript: CategoryScore;
    react: CategoryScore;
  };
  timeTakenSeconds: number;
}

export interface ReseedResult {
  success: boolean;
  message: string;
  count?: number;
}
