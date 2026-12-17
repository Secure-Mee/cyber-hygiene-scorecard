import React, { useState } from 'react';
import { Scenario, UserAnswer } from '../types';
import { SimulationMockup } from '../components/SimulationMockup';
import { AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { OutlineButton } from '../components/DesignBits';

interface AssessmentViewProps {
  scenarios: Scenario[];
  currentIndex: number;
  userAnswers: Map<string, UserAnswer>;
  onSelectAnswer: (answer: UserAnswer) => void;
  onNext: () => void;
  onPrevious: () => void;
  onFinish: () => void;
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  scenarios,
  currentIndex,
  userAnswers,
  onSelectAnswer,
  onNext,
  onPrevious,
  onFinish,
}) => {
  const currentScenario = scenarios[currentIndex];
  const isLastScenario = currentIndex === scenarios.length - 1;
  const currentAnswer = userAnswers.get(currentScenario.id);

  const [validationError, setValidationError] = useState(false);

  const handleOptionClick = (optionLabel: 'A' | 'B' | 'C' | 'D') => {
    setValidationError(false);
    onSelectAnswer({ scenarioId: currentScenario.id, selectedOption: optionLabel });
  };

  const handleNextClick = () => {
    if (!currentAnswer) {
      setValidationError(true);
      return;
    }
    if (isLastScenario) {
      onFinish();
    } else {
      onNext();
    }
  };

  const progressPercent = ((currentIndex + 1) / scenarios.length) * 100;

  return (
    <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 py-5 sm:py-8 flex flex-col gap-4 sm:gap-6">
      {/* Progress */}
      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={scenarios.length}
        aria-valuenow={currentIndex + 1}
        aria-label={`Skenario ${currentIndex + 1} dari ${scenarios.length}`}
        title={`${currentIndex + 1} / ${scenarios.length}`}
        className="w-full h-4 sm:h-5 rounded-full border-2 border-ink bg-white/80 overflow-hidden"
      >
        <div
          className="h-full bg-[#C9F2B0] border-r-2 border-ink transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Simulasi + pertanyaan + pilihan */}
      <div className="w-full max-w-[860px] mx-auto flex flex-col gap-3 sm:gap-4">
        <div className="w-full max-w-[470px] mx-auto">
          <SimulationMockup scenario={currentScenario} />
        </div>

        <p className="mx-auto max-w-[760px] bg-peach/95 border-2 border-ink rounded-2xl shadow-[0_3px_0_rgba(22,19,17,0.85)] px-4 py-2 text-center font-body font-bold text-ink text-[13px] sm:text-base leading-snug tracking-wide">
          {currentScenario.question}
        </p>

        <div className="flex flex-col gap-2.5 sm:gap-3" role="group" aria-label="Pilihan tindakan">
          {currentScenario.options.map((option) => {
            const isSelected = currentAnswer?.selectedOption === option.label;

            return (
              <button
                key={option.label}
                onClick={() => handleOptionClick(option.label)}
                aria-pressed={isSelected}
                className={`press w-full text-center px-4 sm:px-8 py-2 sm:py-2.5 rounded-2xl border-2 border-ink font-body font-medium track-wide text-ink text-[13px] sm:text-lg leading-snug cursor-pointer shadow-[0_2px_0_rgba(22,19,17,0.85)] ${
                  isSelected ? 'bg-[#BEE29A] ring-2 ring-ink' : 'bg-sage hover:bg-[#E3EAC2]'
                }`}
              >
                <span className="sr-only">{option.label}. </span>
                {option.text}
              </button>
            );
          })}
        </div>

        {validationError && (
          <div
            role="alert"
            className="bg-[#FFF2F0] border-2 border-[#C9534A] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#9B2C24] flex items-center gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Silakan pilih salah satu tindakan di atas sebelum melanjutkan.</span>
          </div>
        )}
      </div>

      {/* Navigasi */}
      <div className="flex items-center justify-between gap-3 mt-1 sm:mt-6">
        {currentIndex === 0 ? (
          <span aria-hidden="true" />
        ) : (
          <OutlineButton onClick={onPrevious} className="text-base! sm:text-3xl! px-4! sm:px-9!">
            <ArrowLeft className="w-4 h-4 sm:w-7 sm:h-7" />
            <span>Sebelumnya</span>
          </OutlineButton>
        )}

        <OutlineButton onClick={handleNextClick} className="text-base! sm:text-3xl! px-5! sm:px-12!">
          <span>{isLastScenario ? 'Selesai' : 'Berikutnya'}</span>
          <ArrowRight className="w-4 h-4 sm:w-7 sm:h-7" />
        </OutlineButton>
      </div>
    </div>
  );
};
