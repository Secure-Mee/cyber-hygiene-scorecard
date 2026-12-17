import React from 'react';
import { X, CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';
import { ScorecardResult } from '../types';

interface AnswerReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ScorecardResult;
}

export const AnswerReviewModal: React.FC<AnswerReviewModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  if (!isOpen) return null;

  const getIndicatorBadge = (indicator: string) => {
    switch (indicator) {
      case 'SAFE':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2A4913] bg-[#E1EFCB] px-2.5 py-0.5 rounded-full border border-[#BBD495]">
            <CheckCircle2 className="w-3 h-3" /> SAFE (5 Poin)
          </span>
        );
      case 'LOW_RISK':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1F4275] bg-[#E3EEFC] px-2.5 py-0.5 rounded-full border border-[#B1CEF7]">
            <CheckCircle2 className="w-3 h-3" /> LOW RISK (4 Poin)
          </span>
        );
      case 'RISKY':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#824F11] bg-[#FDF0DF] px-2.5 py-0.5 rounded-full border border-[#F6D09F]">
            <AlertTriangle className="w-3 h-3" /> RISKY (2 Poin)
          </span>
        );
      case 'HIGH_RISK':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8C231A] bg-[#FCE8E6] px-2.5 py-0.5 rounded-full border border-[#F3B7B1]">
            <XCircle className="w-3 h-3" /> HIGH RISK (0 Poin)
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/60 backdrop-blur-xs">
      <div className="bg-cream border-2 border-ink rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        <div className="px-6 py-4 bg-peach border-b-2 border-ink flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-ink text-[#FED9B7] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-editorial text-lg md:text-xl font-bold text-[#2C2825]">
                Review 15 Skenario & Rekomendasi Edukasi
              </h2>
              <p className="text-xs text-[#6F6759]">
                Kode Partisipan: <span className="font-mono font-bold text-[#3B4721]">{result.participantCode}</span> • Total Skor: <span className="font-mono font-bold text-[#3B4721]">{result.totalScoreRounded} ({result.category})</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6E6659] hover:text-[#2C2825] hover:bg-[#DDD5C2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-[#FFF9EC]">
          {result.review.map((item, idx) => (
            <div
              key={item.scenarioId}
              className="bg-white border-2 border-ink/80 rounded-2xl p-4 md:p-5 shadow-2xs space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE3D4] pb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-peach text-brown px-2 py-0.5 rounded-md">
                    {item.scenarioId}
                  </span>
                  <span className="text-xs font-semibold text-[#544D42] uppercase tracking-wider">
                    {item.area}
                  </span>
                </div>
                {getIndicatorBadge(item.indicator)}
              </div>

              <p className="font-editorial text-sm md:text-base text-[#2C2825] font-medium leading-relaxed">
                {idx + 1}. {item.question}
              </p>

              <div className="p-3 bg-[#FAF8F2] rounded-xl border border-[#E7DFCE] text-xs">
                <p className="text-[#756D5E] font-medium mb-1">Pilihan Anda:</p>
                <p className="font-semibold text-[#2C2825]">
                  {item.choice}. {item.choiceText}
                </p>
              </div>

              <div className="p-3 bg-[#EFF6E4] rounded-xl border border-[#CFDFB3] text-xs text-[#303E19]">
                <p className="font-bold flex items-center gap-1.5 mb-1 text-[#222E10]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#516F2A]" />
                  Edukasi Praktik Terbaik (SAFE):
                </p>
                <p className="leading-relaxed">
                  {item.safeChoice}. {item.safeText}
                </p>
                <p className="mt-1 text-[11px] text-[#4A5D29] italic border-t border-[#D7E5C1] pt-1">
                  Penjelasan: {item.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-3 bg-peach border-t-2 border-ink flex justify-between items-center">
          <span className="text-xs text-[#6F6759]">
            Catatan: Hasil skor adalah acuan kesadaran keamanan digital personal.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-1.5 rounded-xl bg-terra hover:bg-terra-dark text-white border-2 border-ink font-display text-sm transition-all cursor-pointer"
          >
            Tutup Review
          </button>
        </div>
      </div>
    </div>
  );
};
