
import React from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import type { UserAnswers } from '../types';

interface QuizResultProps {
  userAnswers: UserAnswers;
  onRestart: () => void;
}

const QuizResult: React.FC<QuizResultProps> = ({ userAnswers, onRestart }) => {
  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return userAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
  }, 0);

  const getResultBackgroundColor = (isCorrect: boolean) => {
    return isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
  };
  
  const getResultTextColor = (isCorrect: boolean) => {
    return isCorrect ? 'text-green-700' : 'text-red-700';
  }

  return (
    <div className="max-w-4xl w-full mx-auto bg-white p-8 rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">퀴즈 결과</h2>
      <p className="text-center text-xl text-blue-600 font-semibold mb-8">
        총 {QUIZ_QUESTIONS.length}문제 중 {score}개를 맞추셨습니다!
      </p>
      <div className="space-y-8">
        {QUIZ_QUESTIONS.map((question, index) => {
          const userAnswer = userAnswers[question.id];
          const isCorrect = userAnswer === question.correctAnswer;
          
          return (
            <div key={question.id} className={`p-6 rounded-lg border-2 ${getResultBackgroundColor(isCorrect)}`}>
              <p className="font-semibold text-lg text-gray-800 mb-2">
                문제 {index + 1}. (진단코드: {question.code})
              </p>
              <p className="text-gray-600 mb-4 bg-white/50 p-3 rounded-md">{question.scenario}</p>
              <div className="text-sm space-y-3">
                <p><strong>정답:</strong> <span className="font-mono bg-gray-200 px-2 py-1 rounded">{question.correctAnswer}</span></p>
                <p><strong>나의 답변:</strong> <span className={`font-mono px-2 py-1 rounded ${isCorrect ? 'bg-green-200' : 'bg-red-200'}`}>{userAnswer}</span></p>
                <div className={`mt-2 p-3 rounded-md ${getResultBackgroundColor(isCorrect)}`}>
                  <p className={`font-bold ${getResultTextColor(isCorrect)}`}>
                    {isCorrect ? '해설' : '오답 노트'}
                  </p>
                  <p className="text-gray-700 mt-1">
                    {isCorrect ? question.feedback.correct : question.feedback.incorrect}
                    {userAnswer === 'W' && question.feedback.w_info && <span className="block mt-2 text-blue-600">{question.feedback.w_info}</span>}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-12 text-center">
        <button
          onClick={onRestart}
          className="bg-blue-600 text-white font-bold py-3 px-12 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          학습으로 돌아가기
        </button>
      </div>
    </div>
  );
};

export default QuizResult;