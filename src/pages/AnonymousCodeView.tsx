import React from 'react';
import { Copy, Check } from 'lucide-react';
import { PageTitle, PeachPill, SagePanel, TerraButton } from '../components/DesignBits';

interface AnonymousCodeViewProps {
  participantCode: string;
  onProceedToAssessment: () => void;
}

export const AnonymousCodeView: React.FC<AnonymousCodeViewProps> = ({
  participantCode,
  onProceedToAssessment,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(participantCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-[820px] mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-4 sm:space-y-5">
      <PageTitle>Partisipasi Anonim</PageTitle>

      <SagePanel className="px-4 sm:px-8 py-5 sm:py-7">
        <div className="flex flex-col sm:flex-row sm:items-stretch gap-4 sm:gap-0">
          <div className="sm:w-[48%] sm:pr-8 sm:border-r-2 sm:border-ink space-y-4 sm:space-y-6 font-body font-medium track-wider text-ink text-[13px] sm:text-lg leading-relaxed">
            <p>Persetujuan Anda telah dicatat untuk keperluan pengujian pada sesi ini.</p>
            <p>kode ini anonim dan bukan identitas pribadi.</p>
          </div>

          <div className="h-0.5 bg-ink sm:hidden" aria-hidden="true" />

          <div className="sm:flex-1 flex flex-col items-center justify-center sm:pl-6">
            <span className="font-body font-medium track-wide text-ink text-[13px] sm:text-xl">
              Kode Partisipasi Anda:
            </span>
            <div className="flex items-center gap-3 sm:gap-4 mt-1 sm:mt-3">
              <span className="font-serifx text-6xl sm:text-8xl leading-none text-ink tracking-[0.06em]">
                {participantCode}
              </span>
              <span className="hidden sm:flex flex-col gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-3 h-3 rounded-full border border-[#8f8f86] bg-white" />
                ))}
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="mt-2 inline-flex items-center gap-2 font-body font-semibold track-wide text-[12px] sm:text-sm text-brown hover:underline cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#3E7A23]" />
                  <span>Kode tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin kode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </SagePanel>

      <div className="flex justify-center">
        <PeachPill className="w-full sm:w-auto sm:min-w-[516px] text-sm sm:text-xl">Selamat Mengerjakan !</PeachPill>
      </div>

      <div className="flex justify-center">
        <TerraButton onClick={onProceedToAssessment} className="w-full sm:w-auto sm:min-w-[256px] text-lg! sm:text-2xl!">
          Mulai Assessment
        </TerraButton>
      </div>
    </div>
  );
};
