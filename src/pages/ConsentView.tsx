import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import catProfessor from '../assets/images/design/kategori-sangat-baik.png';
import { OutlineButton, PageTitle, PeachPill, SagePanel } from '../components/DesignBits';

interface ConsentViewProps {
  onAccept: () => void;
  onDecline: () => void;
}

const points = [
  'Partisipasi dicatat secara anonim.',
  'Data digunakan untuk evaluasi aplikasi dan laporan proyek.',
  'Partisipasi bersifat sukarela dan dapat dihentikan kapan saja.',
  'Jangan masukkan password, OTP, atau data pribadi sensitif.',
];

export const ConsentView: React.FC<ConsentViewProps> = ({ onAccept, onDecline }) => {
  return (
    <div className="w-full max-w-[860px] mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-4 sm:space-y-5">
      <PageTitle>Persetujuan Partisipasi</PageTitle>

      <SagePanel className="px-4 sm:px-8 py-3.5 sm:py-5">
        <p className="text-center font-body font-bold track-wider text-ink text-[13px] sm:text-lg leading-relaxed">
          Kami sedang menguji website SecureMe sebagai bagian dari tugas perkuliahan. Seluruh skenario di dalamnya merupakan simulasi edukasi keamanan digital.
        </p>
      </SagePanel>

      <SagePanel className="px-4 sm:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <div className="flex-1">
            <h2 className="font-body font-bold track-wider text-ink text-sm sm:text-lg mb-2 sm:mb-3">
              Sebelum memulai:
            </h2>
            <ul className="space-y-1.5 sm:space-y-2">
              {points.map((t) => (
                <li key={t} className="flex items-start gap-2.5 font-body font-medium track-wide text-ink text-[12px] sm:text-base leading-snug">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-px text-ink" strokeWidth={1.6} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={catProfessor}
            alt="Kucing profesor membawa tongkat penunjuk"
            className="w-24 sm:w-40 h-auto object-contain self-center shrink-0 select-none"
            draggable={false}
          />
        </div>
      </SagePanel>

      <div className="flex justify-center">
        <PeachPill className="text-sm sm:text-xl">Apakah kamu bersedia berpartisipasi?</PeachPill>
      </div>

      <div className="flex items-center justify-between gap-3 pt-1 sm:pt-3">
        <OutlineButton onClick={onDecline} className="flex-1 sm:flex-none sm:min-w-[210px] uppercase text-base! sm:text-xl!">
          Tidak
        </OutlineButton>
        <OutlineButton onClick={onAccept} className="flex-1 sm:flex-none sm:min-w-[210px] uppercase text-base! sm:text-xl!">
          Ya, Bersedia
        </OutlineButton>
      </div>
    </div>
  );
};
