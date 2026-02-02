import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { Brain, Check, X, ArrowRight, RefreshCw, Trophy } from 'lucide-react';

const Training: React.FC = () => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentQIndex];
  const isFinished = currentQIndex >= QUIZ_QUESTIONS.length;

  const handleSelect = (idx: number) => {
    if (selectedOption !== null) return; // Prevent changing answer
    setSelectedOption(idx);
    
    if (idx === currentQ.correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQIndex < QUIZ_QUESTIONS.length - 1) {
        setCurrentQIndex(currentQIndex + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="h-full flex items-center justify-center bg-stone-100 p-4">
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-amber-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-2">Quiz Complete!</h2>
          <p className="text-stone-600 mb-6">You scored {score} out of {QUIZ_QUESTIONS.length}</p>
          
          <div className="w-full bg-stone-200 h-4 rounded-full mb-8 overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all duration-1000" 
              style={{width: `${(score / QUIZ_QUESTIONS.length) * 100}%`}}
            ></div>
          </div>

          <button 
            onClick={restart}
            className="bg-stone-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-stone-800 transition flex items-center gap-2 mx-auto"
          >
            <RefreshCw size={18} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-stone-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-2xl font-serif font-bold text-stone-800 flex items-center gap-2">
            <Brain className="text-amber-600" /> Daily Luthier Quiz
          </h2>
          <span className="text-stone-500 font-mono text-sm">Question {currentQIndex + 1}/{QUIZ_QUESTIONS.length}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-stone-200 overflow-hidden relative">
          {/* Progress Bar */}
          <div className="h-2 bg-stone-100 w-full">
            <div 
              className="h-full bg-amber-500 transition-all duration-300"
              style={{width: `${((currentQIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`}}
            ></div>
          </div>

          <div className="p-8 md:p-12">
            <h3 className="text-xl md:text-2xl font-medium text-stone-900 mb-8 leading-relaxed">
              {currentQ.question}
            </h3>

            <div className="grid gap-3">
              {currentQ.options.map((opt, idx) => {
                let stateClass = "border-stone-200 hover:border-amber-400 hover:bg-amber-50";
                let icon = null;

                if (selectedOption !== null) {
                   if (idx === currentQ.correctAnswer) {
                     stateClass = "border-green-500 bg-green-50 text-green-800";
                     icon = <Check size={20} />;
                   } else if (idx === selectedOption) {
                     stateClass = "border-red-500 bg-red-50 text-red-800";
                     icon = <X size={20} />;
                   } else {
                     stateClass = "opacity-50 border-stone-100";
                   }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ${stateClass}`}
                  >
                    <span className="font-medium">{opt}</span>
                    {icon}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Training;