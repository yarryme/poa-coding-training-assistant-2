import { ReactNode } from 'react';

export type AppState = 'learning' | 'quiz' | 'results';

export type PoA_CODE = 'Y' | 'N' | 'E' | 'U' | 'W';

export interface QuizOption {
  value: PoA_CODE;
  label: string;
}

export interface QuizQuestion {
  id: number;
  scenario: string;
  code: string;
  options: QuizOption[];
  correctAnswer: PoA_CODE;
  feedback: {
    correct: string;
    incorrect: string;
    w_info?: string;
  };
}

export type UserAnswers = Record<number, PoA_CODE | null>;