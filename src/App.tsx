import { useRef, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AnswerReviewModal } from './components/AnswerReviewModal';
import { BubbleCursor } from './components/BubbleCursor';

import { LandingView } from './pages/LandingView';
import { ConsentView } from './pages/ConsentView';
import { DeclinedView } from './pages/DeclinedView';
import { AnonymousCodeView } from './pages/AnonymousCodeView';
import { AssessmentView } from './pages/AssessmentView';
import { ThanksView } from './pages/ThanksView';
import { ResultView } from './pages/ResultView';

import { ScorecardResult, UserAnswer, Scenario } from './types';
import { fetchScenarios, requestParticipantCode, submitAssessment } from './services/api';

type AppStep = 'landing' | 'consent' | 'declined' | 'anonymous_code' | 'assessment' | 'thanks' | 'result';

// Latar per halaman: landing punya bagian sendiri, halaman lain memakai ilustrasi kamar.
const stepBackground: Record<AppStep, string> = {
  landing: 'page-landing',
  consent: 'bg-scene',
  declined: 'bg-scene',
  anonymous_code: 'bg-scene',
  thanks: 'bg-scene',
  assessment: 'bg-scene-wide',
  result: 'bg-scene-wide',
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>('landing');
  const [participantCode, setParticipantCode] = useState('');
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, UserAnswer>>(new Map());
  const [result, setResult] = useState<ScorecardResult | null>(null);

  const [errorMessage, setErrorMessage] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const busyRef = useRef(false);

  const [isAnswerReviewOpen, setIsAnswerReviewOpen] = useState(false);

  // Semua permintaan ke backend lewat sini: satu per satu, kesalahan tampil sebagai pesan.
  const runRequest = async (task: () => Promise<void>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setIsBusy(true);
    setErrorMessage('');
    try {
      await task();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Terjadi kesalahan tak terduga.');
    } finally {
      busyRef.current = false;
      setIsBusy(false);
    }
  };

  const handleStartAssessment = () => {
    setCurrentStep('consent');
    scrollToTop();
  };

  const handleConsentAccept = () =>
    runRequest(async () => {
      setParticipantCode(await requestParticipantCode());
      setCurrentStep('anonymous_code');
      scrollToTop();
    });

  const handleConsentDecline = () => {
    setCurrentStep('declined');
    scrollToTop();
  };

  const handleProceedToAssessment = () =>
    runRequest(async () => {
      setScenarios(await fetchScenarios());
      setScenarioIndex(0);
      setAnswers(new Map());
      setCurrentStep('assessment');
      scrollToTop();
    });

  const handleSelectAnswer = (answer: UserAnswer) => {
    setAnswers((prev) => new Map(prev).set(answer.scenarioId, answer));
  };

  const handleNextScenario = () => {
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex((prev) => prev + 1);
      scrollToTop();
    }
  };

  const handlePreviousScenario = () => {
    if (scenarioIndex > 0) {
      setScenarioIndex((prev) => prev - 1);
      scrollToTop();
    }
  };

  const handleFinishAssessment = () =>
    runRequest(async () => {
      setResult(await submitAssessment(participantCode, Array.from(answers.values())));
      setCurrentStep('thanks');
      scrollToTop();
    });

  const handleSeeResult = () => {
    setCurrentStep('result');
    scrollToTop();
  };

  const handleReset = () => {
    setScenarioIndex(0);
    setAnswers(new Map());
    setResult(null);
    setParticipantCode('');
    setErrorMessage('');
    setCurrentStep('landing');
    scrollToTop();
  };

  return (
    <div className={`min-h-screen text-ink flex flex-col font-body relative ${stepBackground[currentStep]}`}>
      <BubbleCursor />

      <Header onReset={handleReset} />

      {(errorMessage || isBusy) && (
        <div className="w-full max-w-6xl mx-auto px-4 pt-4 relative z-10">
          {errorMessage ? (
            <div
              role="alert"
              className="bg-[#FFF2F0] border-2 border-[#C9534A] rounded-xl px-4 py-3 text-sm text-[#9B2C24] flex items-start justify-between gap-3"
            >
              <span>{errorMessage}</span>
              <button
                onClick={() => setErrorMessage('')}
                className="font-semibold underline shrink-0 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          ) : (
            <p className="text-sm text-ink/70 text-center">Menghubungi server...</p>
          )}
        </div>
      )}

      <main className="flex-1 flex flex-col justify-center">
        {currentStep === 'landing' && (
          <LandingView onStartAssessment={handleStartAssessment} />
        )}

        {currentStep === 'consent' && (
          <ConsentView onAccept={handleConsentAccept} onDecline={handleConsentDecline} />
        )}

        {currentStep === 'declined' && <DeclinedView onBackHome={handleReset} />}

        {currentStep === 'anonymous_code' && (
          <AnonymousCodeView
            participantCode={participantCode}
            onProceedToAssessment={handleProceedToAssessment}
          />
        )}

        {currentStep === 'assessment' && scenarios.length > 0 && (
          <AssessmentView
            scenarios={scenarios}
            currentIndex={scenarioIndex}
            userAnswers={answers}
            onSelectAnswer={handleSelectAnswer}
            onNext={handleNextScenario}
            onPrevious={handlePreviousScenario}
            onFinish={handleFinishAssessment}
          />
        )}

        {currentStep === 'thanks' && <ThanksView onSeeResult={handleSeeResult} />}

        {currentStep === 'result' && result && (
          <ResultView
            result={result}
            onBackHome={handleReset}
            onOpenAnswerReview={() => setIsAnswerReviewOpen(true)}
          />
        )}
      </main>

      <Footer
        className={currentStep === 'landing' || currentStep === 'result' ? '' : 'md:hidden'}
      />

      {result && (
        <AnswerReviewModal
          isOpen={isAnswerReviewOpen}
          onClose={() => setIsAnswerReviewOpen(false)}
          result={result}
        />
      )}
    </div>
  );
}
