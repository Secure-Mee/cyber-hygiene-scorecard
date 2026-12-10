import React from 'react';
import { TerraButton } from '../components/DesignBits';

interface ThanksViewProps {
  onSeeResult: () => void;
}

export const ThanksView: React.FC<ThanksViewProps> = ({ onSeeResult }) => {
  return (
    <div className="w-full max-w-[860px] mx-auto px-5 sm:px-6 py-10 sm:py-16 text-center">
      <h1 className="font-body font-bold text-terra text-[26px] min-[400px]:text-3xl sm:text-5xl tracking-[0.22em] sm:tracking-[0.3em] leading-snug">
        Yeay, Kamu Sudah Selesai! <span aria-hidden="true">🎉</span>
      </h1>

      <p className="mt-6 sm:mt-9 font-body font-bold text-ink text-base sm:text-2xl tracking-[0.18em]">
        Terima kasih sudah berpartisipasi!
      </p>

      <p className="mt-3 sm:mt-4 font-body font-medium text-ink text-[13px] sm:text-xl tracking-[0.14em] leading-relaxed max-w-[640px] mx-auto">
        Kamu telah menyelesaikan seluruh pertanyaan. Sekarang, saatnya melihat hasil dan mengetahui sejauh mana tingkat keamanan digitalmu!
      </p>

      <div className="mt-8 sm:mt-14 flex justify-center">
        <TerraButton onClick={onSeeResult} className="w-full sm:w-auto sm:min-w-[410px] text-lg! sm:text-3xl!">
          Lihat Hasil Penilaian
        </TerraButton>
      </div>
    </div>
  );
};
