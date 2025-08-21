import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import LearningMaterial from './components/LearningMaterial';
import Quiz from './components/Quiz';
import QuizResult from './components/QuizResult';
import { QUIZ_QUESTIONS } from './constants';
import type { AppState, UserAnswers, PoA_CODE } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>('learning');
  
  const initialAnswers = useMemo(() => 
    QUIZ_QUESTIONS.reduce((acc, q) => {
      acc[q.id] = null;
      return acc;
    }, {} as UserAnswers), 
  []);

  const [userAnswers, setUserAnswers] = useState<UserAnswers>(initialAnswers);

  const handleAnswerChange = useCallback((questionId: number, answer: PoA_CODE) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  }, []);

  const handleStartQuiz = useCallback(() => {
    setAppState('quiz');
  }, []);

  const handleSubmitQuiz = useCallback(() => {
    setAppState('results');
  }, []);

  const handleRestart = useCallback(() => {
    setUserAnswers(initialAnswers);
    setAppState('learning');
  }, [initialAnswers]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />
      <main className="p-4 sm:p-8">
        {appState === 'learning' && (
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">입원 시 상병(PoA) 분류 가이드</h2>
            <p className="text-center text-gray-500 mb-8">
              정확한 PoA 코딩을 위한 핵심 지침을 학습하세요.
            </p>
            <LearningMaterial />
            <div className="mt-12 text-center">
              <button
                onClick={handleStartQuiz}
                className="bg-blue-600 text-white font-bold py-3 px-12 rounded-lg hover:bg-blue-700 transition-colors shadow-lg transform hover:scale-105"
              >
                퀴즈 풀고 실력 점검하기
              </button>
            </div>
          </div>
        )}

        {appState === 'quiz' && (
          <Quiz 
            userAnswers={userAnswers}
            onAnswer={handleAnswerChange}
            onSubmit={handleSubmitQuiz}
          />
        )}

        {appState === 'results' && (
          <QuizResult 
            userAnswers={userAnswers}
            onRestart={handleRestart}
          />
        )}
      </main>
      <footer className="text-center p-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} PoA Coding Education Assistant. All rights reserved.</p>
        <p className="mt-1">교육 목적으로 생성되었으며, 실제 코딩 시에는 최신 공식 지침을 반드시 확인하시기 바랍니다.</p>
      </footer>
    </div>
  );
}

export default App;