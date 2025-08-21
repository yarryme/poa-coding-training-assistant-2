import React from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import type { UserAnswers, PoA_CODE } from '../types';

interface QuizProps {
  userAnswers: UserAnswers;
  onAnswer: (questionId: number, answer: PoA_CODE) => void;
  onSubmit: () => void;
}

const Quiz: React.FC<QuizProps> = ({ userAnswers, onAnswer, onSubmit }) => {
  const allAnswered = QUIZ_QUESTIONS.every(q => userAnswers[q.id] !== null);

  return (
    <div className="max-w-4xl w-full mx-auto bg-white p-8 rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">실전 코딩 퀴즈</h2>
      <div className="space-y-10">
        {QUIZ_QUESTIONS.map((question, index) => (
          <div key={question.id} className="border-t pt-6">
            <p className="font-semibold text-lg text-gray-700 mb-2">
              문제 {index + 1}. (진단코드: {question.code})
            </p>
            <p className="text-gray-600 mb-4 bg-gray-50 p-4 rounded-md">{question.scenario}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {question.options.map(option => (
                <button
                  key={option.value}
                  onClick={() => onAnswer(question.id, option.value)}
                  className={`w-14 h-12 flex items-center justify-center rounded-lg transition-all duration-200 font-bold text-base
                    ${userAnswers[question.id] === option.value
                      ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-300'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                    }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <button
          onClick={onSubmit}
          disabled={!allAnswered}
          className="w-full sm:w-auto bg-green-600 text-white font-bold py-3 px-12 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none shadow-lg"
        >
          {allAnswered ? '결과 확인하기' : '모든 문제에 답해주세요'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;