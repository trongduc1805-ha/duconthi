import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { Quiz } from '../types';

interface PlayingViewProps {
  quiz: Quiz;
  onBack: () => void;
  onFinish: (score: number) => void;
}

export const PlayingView: React.FC<PlayingViewProps> = ({ quiz, onBack, onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);

  // Reset state when question changes
  useEffect(() => {
    setShowExplanation(false);
    setSelectedOptionIndex(null);
  }, [currentQuestionIndex]);

  const currentQ = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  const handleOptionSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedOptionIndex(index);
    setShowExplanation(true);
    if (currentQ.correctIndexes.includes(index)) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onFinish(score);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center p-2 md:p-6 font-sans">
      <div className="w-full max-w-4xl bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden flex flex-col h-[90vh]">
        
        {/* Header */}
        <div className="bg-gray-900 px-6 py-4 border-b border-gray-800 flex justify-between items-center shrink-0">
          <button 
            onClick={onBack} 
            className="text-gray-400 hover:text-white flex items-center gap-2 text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Thư viện
          </button>
          <div className="font-bold text-gray-200 truncate px-4 max-w-[50%]">{quiz.title}</div>
          <div className="font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-lg text-sm">
             {score}/{quiz.questions.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-800 h-1">
          <div 
            className="bg-blue-500 h-1 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth custom-scrollbar">
          <div className="max-w-3xl mx-auto">
              <div className="mb-2 text-xs font-bold uppercase text-gray-500 tracking-wider">
                Câu hỏi {currentQuestionIndex + 1} / {quiz.questions.length}
              </div>
              
              {/* Question Text */}
              <h2 
                className="text-xl md:text-2xl font-bold text-gray-100 mb-8 leading-relaxed" 
                dangerouslySetInnerHTML={{ __html: currentQ.question }} 
              />

              {/* Options */}
              <div className="space-y-3">
              {currentQ.options.map((option, index) => {
                  const isSelected = selectedOptionIndex === index;
                  const isCorrect = currentQ.correctIndexes.includes(index);
                  
                  let baseClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 relative group flex items-start gap-4 ";
                  let statusClass = "bg-gray-800/50 border-gray-700 hover:border-blue-500 hover:bg-gray-800 text-gray-300 cursor-pointer";
                  
                  if (showExplanation) {
                      if (isCorrect) {
                        statusClass = "border-emerald-500/50 bg-emerald-500/10 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.1)]";
                      } else if (isSelected && !isCorrect) {
                        statusClass = "border-rose-500/50 bg-rose-500/10 text-rose-300";
                      } else {
                        statusClass = "border-gray-800 bg-gray-900/50 text-gray-600 opacity-50 cursor-default";
                      }
                  } else if (isSelected) {
                     // Active state before explanation shown (rare in instant feedback, but good for structure)
                     statusClass = "border-blue-500 bg-blue-500/10 text-blue-300";
                  }

                  return (
                  <button 
                    key={index} 
                    onClick={() => handleOptionSelect(index)} 
                    disabled={showExplanation} 
                    className={baseClass + statusClass}
                  >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border shrink-0 transition-colors
                          ${!showExplanation ? 'bg-gray-800 border-gray-600 text-gray-400 group-hover:border-blue-500 group-hover:text-blue-500' : ''}
                          ${showExplanation && isCorrect ? 'bg-emerald-600 border-emerald-600 text-white' : ''}
                          ${showExplanation && isSelected && !isCorrect ? 'bg-rose-600 border-rose-600 text-white' : ''}
                          ${showExplanation && !isSelected && !isCorrect ? 'bg-gray-800 border-gray-700 text-gray-600' : ''}
                      `}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <div 
                        className="flex-1 pt-1 font-medium text-lg leading-snug" 
                        dangerouslySetInnerHTML={{ __html: option }} 
                      />
                      {showExplanation && isCorrect && <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />}
                      {showExplanation && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-500 shrink-0" />}
                  </button>
                  );
              })}
              </div>

              {/* Explanation Box */}
              {showExplanation && (
              <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 relative">
                      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 rounded-l-xl"></div>
                      <h3 className="text-blue-400 font-bold text-sm uppercase mb-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4"/> Giải thích chi tiết
                      </h3>
                      <div 
                        className="text-gray-300 leading-relaxed" 
                        dangerouslySetInnerHTML={{ __html: currentQ.explanation }} 
                      />
                  </div>
                  <div className="mt-6 flex justify-end">
                      <button 
                        onClick={nextQuestion} 
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-900/30 hover:shadow-blue-600/40 transition-all flex items-center gap-2 border border-blue-500/50"
                      >
                          {currentQuestionIndex < quiz.questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'} 
                          <ChevronRight className="w-5 h-5" />
                      </button>
                  </div>
              </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};