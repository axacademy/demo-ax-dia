import React, { useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { SURVEY_DATA, ALL_SUB_CATEGORIES, RATING_LABELS } from '../constants';
import type { Answers, Question as QuestionType } from '../types';
import Card from '../components/Card';
import { useAppContext } from '../contexts/AppContext';

const Question: React.FC<{ question: QuestionType; value: number | undefined; onChange: (value: number) => void; }> = ({ question, value, onChange }) => {
    return (
        <div className="py-6 border-b border-slate-700/80 last:border-b-0">
            <p className="text-lg font-medium text-slate-100 mb-4">{question.text}</p>
             <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {Object.entries(RATING_LABELS).map(([score, label]) => (
                    <div key={score} className="text-center">
                        <label className={`block cursor-pointer p-3 sm:p-4 rounded-xl border transition-all duration-200 ease-in-out ${value === parseInt(score) ? 'bg-blue-500 text-white border-transparent shadow-lg transform scale-105 shadow-blue-500/20' : 'bg-slate-700/60 hover:bg-slate-700 border-slate-600'}`}>
                            <input
                                type="radio"
                                name={question.id}
                                value={score}
                                checked={value === parseInt(score)}
                                onChange={(e) => onChange(parseInt(e.target.value))}
                                className="sr-only" // Hide original radio
                            />
                            <span className="font-bold text-lg">{score}</span>
                        </label>
                        <span className="text-xs text-slate-400 mt-2 block">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Survey: React.FC = () => {
  const { showResults, goToWelcome } = useAppContext();
  const [answers, setAnswers] = useLocalStorage<Answers>('surveyAnswers', {});

  // The step is now fixed to 0 to only show the first sample.
  const currentStep = 0;
  const currentSubCategory = useMemo(() => ALL_SUB_CATEGORIES[currentStep], [currentStep]);
  const currentCategory = useMemo(() => SURVEY_DATA.find(cat => cat.subCategories.some(sub => sub.id === currentSubCategory.id)), [currentSubCategory]);

  const handleAnswerChange = (questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  return (
    <Card>
      <div className="text-center mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
        <p className="font-bold text-yellow-300">AI트랜스포메이션 역량진단 설문샘플입니다.</p>
        <p className="text-sm text-slate-400 mt-1">전체 설문 중 첫 번째 항목만 표시되며, 답변 내용은 결과에 반영되지 않습니다.</p>
      </div>

      <div className="mb-6 text-center">
        <p className="text-sm font-semibold text-blue-400 uppercase tracking-wide">{currentCategory?.title}</p>
        <h2 className="text-2xl font-bold text-white mt-1">{currentSubCategory.title}</h2>
      </div>
      
      <div>
        {currentSubCategory.questions.map(q => (
          <Question
            key={q.id}
            question={q}
            value={answers[q.id]}
            onChange={(value) => handleAnswerChange(q.id, value)}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8 pt-6 border-t border-slate-700">
          <button
            onClick={goToWelcome}
            className="w-full sm:w-auto bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-3 px-8 rounded-xl shadow-md border border-slate-600 transition-all"
          >
            처음으로 돌아가기
          </button>
          <button
            onClick={showResults}
            className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all"
          >
            샘플 결과보기
          </button>
      </div>
    </Card>
  );
};

export default Survey;