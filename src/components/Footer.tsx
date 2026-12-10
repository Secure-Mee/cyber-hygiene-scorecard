import React from 'react';
import { Instagram } from 'lucide-react';
import { brandLogos } from './DesignBits';

// Pita peach di bagian bawah. Dipakai juga sebagai pita "What Your Category?" pada kartu PNG (lihat ResultView).
const INSTAGRAM_URL = 'https://www.instagram.com/pbl_secureme?bqrl=MnZiYTR1cXdwb3N3';

export const Footer: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <footer className={`w-full bg-footer ${className}`}>
      <div className="w-full max-w-[1880px] mx-auto px-4 sm:px-12 py-3 sm:py-8 flex items-center justify-between gap-2 sm:gap-6">
        <p className="font-mono-ui text-[8px] min-[380px]:text-[9px] sm:text-sm lg:text-base text-ink tracking-[0.12em] whitespace-nowrap">
          © 2026 Secure Me
        </p>

        <p className="hidden min-[330px]:block font-mono-ui text-[8px] min-[380px]:text-[9px] sm:text-sm lg:text-base text-ink tracking-[0.12em] text-center">
          Cyber Hygiene Scorecard
        </p>

        <div className="flex items-center gap-1.5 sm:gap-4">
          <img src={brandLogos.logoSecureme} alt="Secure Me" className="h-5 sm:h-12 w-auto object-contain" draggable={false} />
          <img src={brandLogos.logoRks} alt="RKS" className="h-5 sm:h-11 w-auto object-contain" draggable={false} />
          <img src={brandLogos.logoPolibatam} alt="Polibatam" className="h-5 sm:h-11 w-auto object-contain" draggable={false} />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Kunjungi Instagram Kami"
            aria-label="Instagram Secure Me"
            className="press ml-0.5 sm:ml-4 w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-[#F3E7C9] flex items-center justify-center cursor-pointer hover:bg-[#EBDDB8]"
          >
            <Instagram className="w-3.5 h-3.5 sm:w-6 sm:h-6 text-ink" />
          </a>
        </div>
      </div>
    </footer>
  );
};