import React from 'react';
import { Info } from 'lucide-react';
import catRentan from '../assets/images/design/kategori-rentan.png';
import { PageTitle, PeachPill, SagePanel, TerraButton } from '../components/DesignBits';

interface DeclinedViewProps {
  onBackHome: () => void;
}

export const DeclinedView: React.FC<DeclinedViewProps> = ({ onBackHome }) => {
  return (
    <div className="w-full max-w-[860px] mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-4 sm:space-y-5">
      <PageTitle>Partisipasi Dibatalkan</PageTitle>

      <SagePanel className="px-4 sm:px-8 py-3.5 sm:py-5">
        <p className="text-center font-body font-bold track-wider text-ink text-[13px] sm:text-lg leading-relaxed">
          Terima kasih telah meluangkan waktu untuk membaca informasi partisipasi Cyber Hygiene Scorecard.
        </p>
      </SagePanel>

      <SagePanel className="px-4 sm:px-8 py-4 sm:py-6">
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex-1">
            <h2 className="flex items-center gap-2 font-body font-bold track-wider text-ink text-sm sm:text-lg mb-2 sm:mb-3">
              <Info className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.8} />
              <span>Informasi</span>
            </h2>
            <p className="font-body font-medium track-wide text-ink text-[12px] sm:text-lg leading-relaxed sm:pl-7">
              Kamu Memilih untuk tidak melanjutkan pengujian. Tidak ada assessment yang akan dilakukan.
            </p>
          </div>
          <img
            src={catRentan}
            alt="Kucing lesu di depan laptop"
            className="w-24 sm:w-40 h-auto object-contain shrink-0 select-none"
            draggable={false}
          />
        </div>
      </SagePanel>

      <div className="flex justify-center">
        <PeachPill className="text-[12px] sm:text-lg">Terimakasih atas waktu dan perhatian anda</PeachPill>
      </div>

      <div className="flex justify-center pt-1">
        <TerraButton onClick={onBackHome} className="w-full sm:w-auto sm:min-w-[300px] text-lg! sm:text-2xl!">
          Back Home
        </TerraButton>
      </div>
    </div>
  );
};
