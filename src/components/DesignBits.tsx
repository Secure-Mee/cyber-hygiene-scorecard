import React from 'react';
import logoSecureme from '../assets/images/design/logo-secureme.png';
import kataSecureme from '../assets/images/design/kata-secureme.png';
import logoPolibatam from '../assets/images/design/logo-polibatam.png';
import logoRks from '../assets/images/design/logo-rks.png';

export const brandLogos = { logoSecureme, kataSecureme, logoPolibatam, logoRks };

// Bilah header berbentuk pil (logo kiri, judul + logo kampus kanan).
export const SiteBar: React.FC<{ onReset?: () => void; className?: string }> = ({
  onReset,
  className = '',
}) => (
  <div
    className={`w-full bg-bar border-2 border-ink rounded-full px-3 sm:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2 ${className}`}
  >
    <button
      type="button"
      onClick={onReset}
      title="Kembali ke Beranda"
      className="flex items-center gap-1.5 sm:gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terra rounded-full"
    >
      <img src={logoSecureme} alt="Secure Me" className="h-7 sm:h-12 w-auto object-contain" draggable={false} />
      <img
        src={kataSecureme}
        alt="Secure Me Cyber Security"
        className="h-4 sm:h-7 w-auto object-contain"
        draggable={false}
      />
    </button>

    <div className="flex items-center gap-1.5 sm:gap-4">
      <span className="font-mono-ui text-[8px] min-[380px]:text-[9px] sm:text-sm lg:text-lg text-ink whitespace-nowrap">
        Cyber Hygiene Scorecard
      </span>
      <img src={logoPolibatam} alt="Polibatam" className="h-5 sm:h-10 w-auto object-contain" draggable={false} />
      <img src={logoRks} alt="RKS" className="h-5 sm:h-10 w-auto object-contain" draggable={false} />
    </div>
  </div>
);

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { wide?: boolean };

// Tombol pil putih berbingkai hitam ("Sebelumnya", "Back Home", "Tidak").
export const OutlineButton: React.FC<BtnProps> = ({ className = '', wide, children, ...rest }) => (
  <button
    {...rest}
    className={`press inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-white hover:bg-[#FFF3E3] text-ink font-display text-lg sm:text-2xl px-6 sm:px-9 py-1.5 sm:py-2.5 shadow-[0_3px_0_rgba(22,19,17,0.85)] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
      wide ? 'w-full' : ''
    } ${className}`}
  >
    {children}
  </button>
);

// Tombol terakota ("Mulai Assessment", "Lihat Hasil Penilaian", "Back Home").
export const TerraButton: React.FC<BtnProps> = ({ className = '', wide, children, ...rest }) => (
  <button
    {...rest}
    className={`press inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-terra hover:bg-terra-dark text-white font-display text-xl sm:text-3xl px-8 sm:px-14 py-2 sm:py-3 shadow-[0_3px_0_rgba(22,19,17,0.85)] cursor-pointer disabled:opacity-60 ${
      wide ? 'w-full' : ''
    } ${className}`}
  >
    {children}
  </button>
);

// Panel hijau muda berbingkai hitam.
export const SagePanel: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`bg-sage border-2 border-ink rounded-2xl shadow-[0_3px_0_rgba(22,19,17,0.85)] ${className}`}>
    {children}
  </div>
);

// Pil peach ("Apakah kamu bersedia berpartisipasi?", "Selamat Mengerjakan !").
export const PeachPill: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div
    className={`bg-peach border-2 border-ink rounded-2xl shadow-[0_3px_0_rgba(22,19,17,0.85)] px-5 py-2 text-center font-body font-bold track-wider text-ink ${className}`}
  >
    {children}
  </div>
);

// Judul halaman kecil di atas panel ("PERSETUJUAN PARTISIPASI").
export const PageTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h1 className="text-center font-body font-medium uppercase tracking-[0.04em] text-lg sm:text-2xl text-ink">
    {children}
  </h1>
);
