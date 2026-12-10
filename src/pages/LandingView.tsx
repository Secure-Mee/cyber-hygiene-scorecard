import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroDesktop from '../assets/images/design/latar-desktop-2.png';
import heroRoom from '../assets/images/design/landing-hero-room.png';
import catSabaImg from '../assets/images/design/kategori-sangat-baik.png';
import catCukoImg from '../assets/images/design/kategori-cukup.png';
import catRereImg from '../assets/images/design/kategori-rentan.png';
import catBegiImg from '../assets/images/design/kategori-berisiko-tinggi.png';

interface LandingViewProps {
  onStartAssessment: () => void;
}

const steps = [
  { title: '01. Baca Skenario', text: 'Hadapi berbagai skenario keamanan digital yang sering terjadi dalam kehidupan sehari-hari.' },
  { title: '02. Pilih tindakan', text: 'Tentukan langkah yang paling tepat untuk menghadapi setiap ancaman digital.' },
  { title: '03. Pelajari Feedback', text: 'Pahami alasan di balik setiap pilihan dan pelajari cara melindungi diri dari ancaman siber.' },
  { title: '04. Lihat Hasil', text: 'Dapatkan skor cyber hygiene dan temukan aspek keamanan digital yang perlu ditingkatkan.' },
];

// Posisi gelembung (persen dari kotak ilustrasi) hanya dipakai di layar lebar; di ponsel kartu ditumpuk.
const weights = [
  { title: '01. Password: 20%', text: 'Seberapa baik kamu membuat, mengelola, dan menjaga keamanan kata sandi?', pos: 'lg:left-[19%] lg:top-[17%]' },
  { title: '02. MFA : 25%', text: 'Seberapa konsisten kamu menggunakan autentikasi multifaktor untuk melindungi akun?', pos: 'lg:left-[55%] lg:top-[17%]' },
  { title: '03. Backup : 20%', text: 'Seberapa siap kamu memulihkan data ketika terjadi kehilangan atau kerusakan?', pos: 'lg:left-[2%] lg:top-[41.5%]' },
  { title: '04. Message Handling : 20%', text: 'Seberapa cermat kamu mengenali pesan mencurigakan, phishing, dan upaya penipuan digital?', pos: 'lg:left-[36.5%] lg:top-[41.5%]' },
  { title: '05. Update : 15%', text: 'Seberapa rutin kamu memperbarui sistem operasi dan aplikasi untuk menutup celah keamanan?', pos: 'lg:left-[72%] lg:top-[41.5%]' },
];

const characters = [
  { code: 'SABA', img: catSabaImg, bg: 'bg-[#A1D5FC]', alt: 'Kucing profesor (kategori Baik)' },
  { code: 'CUKO', img: catCukoImg, bg: 'bg-[#FED3A7]', alt: 'Kucing berjas dengan laptop (kategori Cukup)' },
  { code: 'RERE', img: catRereImg, bg: 'bg-[#FEDDD6]', alt: 'Kucing lesu dengan laptop (kategori Rentan)' },
  { code: 'BEGI', img: catBegiImg, bg: 'bg-[#C1D1A7]', alt: 'Kucing menangis membawa ransel (kategori Berisiko Tinggi)' },
];

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-center">
    <h2 className="inline-block font-slab font-bold text-ink text-[1.65rem] sm:text-4xl lg:text-[2.6rem] leading-tight">
      {children}
    </h2>
    <div className="mx-auto mt-2 h-0.5 bg-ink w-40 sm:w-72" aria-hidden="true" />
  </div>
);

export const LandingView: React.FC<LandingViewProps> = ({ onStartAssessment }) => {
  return (
    <div className="w-full">
      {/* ===== Hero ===== */}
      <section className="relative w-full mt-3 sm:mt-0 overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:block relative w-full aspect-[713/335]">
          <img
            src={heroDesktop}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-bottom select-none"
            draggable={false}
          />
          <div className="absolute inset-x-0 top-[12%] text-center">
            <h1 className="font-display text-ink text-[clamp(2rem,3.6vw,4.4rem)] leading-none">Cat-Check</h1>
            <p className="mt-[1.4%] font-serifx text-ink text-[clamp(0.8rem,1.25vw,1.6rem)] tracking-[0.32em] [text-shadow:1px 2px 3px_rgba(0,0,0,0.18)]">
              Seaman Apa Kebiasaanmu?
            </p>
          </div>
          <div className="absolute left-[9%] top-[70%] w-[34%] bg-white border-2 border-ink rounded-2xl shadow-[0_3px_0_rgba(22,19,17,0.85)] px-[1.6%] py-[1.2%] text-center">
            <p className="font-display text-ink text-[clamp(0.85rem,1.7vw,2.1rem)] leading-snug">
              Seberapa kenal kamu dengan keamanan digital?!
            </p>
          </div>
          <button
            onClick={onStartAssessment}
            className="press absolute left-[76%] top-[74%] inline-flex items-center gap-2 bg-white border-2 border-ink rounded-full px-[2.4%] py-[0.9%] shadow-[0_3px_0_rgba(22,19,17,0.85)] font-display text-ink text-[clamp(0.9rem,1.65vw,2rem)] hover:bg-[#FFF3E3] cursor-pointer"
          >
            <span>Yuk, Mulai!</span>
            <ArrowRight className="w-[1.1em] h-[1.1em]" />
          </button>
        </div>

        {/* Mobile */}
        <div className="md:hidden relative px-3 pt-5 pb-8">
          <div className="text-center">
            <h1 className="font-display text-ink text-4xl leading-none">Cat-Check</h1>
            <p className="mt-2 font-serifx text-ink text-[13px] tracking-[0.28em]">Seaman Apa Kebiasaanmu?</p>
          </div>
          <div className="relative mt-3">
            <img src={heroRoom} alt="" aria-hidden="true" className="w-full h-auto select-none" draggable={false} />
            <div className="absolute left-0 bottom-[10%] w-[64%] bg-white border-2 border-ink rounded-xl shadow-[0_3px_0_rgba(22,19,17,0.85)] px-3 py-2 text-center">
              <p className="font-display text-ink text-[15px] leading-snug">
                Seberapa kenal kamu dengan keamanan digital?!
              </p>
            </div>
            <button
              onClick={onStartAssessment}
              className="press absolute right-0 -bottom-5 inline-flex items-center gap-1.5 bg-white border-2 border-ink rounded-full px-4 py-1.5 shadow-[0_3px_0_rgba(22,19,17,0.85)] font-display text-ink text-base cursor-pointer"
            >
              <span>Yuk, Mulai!</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== Intro ===== */}
      <section className="w-full bg-transparent md:bg-white px-6 pt-8 sm:pt-14 pb-8 sm:pb-12">
        <p className="max-w-[640px] mx-auto text-center font-serifx text-ink text-[13px] sm:text-xl leading-relaxed tracking-[0.12em] sm:tracking-[0.16em]">
          Ikuti 15 skenario simulasi, pelajari tindakan yang lebih aman, dan temukan area yang perlu ditingkatkan.
        </p>
        <div className="mx-auto mt-6 sm:mt-10 h-0.5 bg-ink w-[88%] max-w-[1180px]" aria-hidden="true" />
      </section>

      {/* ===== Cara Kerja ===== */}
      <section className="w-full bg-transparent md:bg-white px-4 sm:px-8 pt-4 sm:pt-12 pb-10 sm:pb-20">
        <SectionHeading>Cara Kerja</SectionHeading>

        <div className="max-w-[1180px] mx-auto mt-8 sm:mt-14 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-5 lg:gap-8">
          {[steps.slice(0, 2), steps.slice(2)].map((col, ci) => (
            <React.Fragment key={ci}>
              {ci === 1 && (
                <img
                  src={catSabaImg}
                  alt="Kucing profesor menunjuk papan"
                  className="w-32 sm:w-44 lg:w-56 h-auto mx-auto select-none order-none"
                  draggable={false}
                />
              )}
              <div className="flex flex-col gap-5 lg:gap-9">
                {col.map((s) => (
                  <div
                    key={s.title}
                    className="bg-paper border-2 border-dashed border-ink px-4 sm:px-6 py-3.5 sm:py-5 text-left lg:text-center"
                  >
                    <h3 className="font-body font-bold text-ink text-[13px] sm:text-lg tracking-[0.1em]">{s.title}</h3>
                    <p className="mt-1.5 font-serifx text-ink text-[12px] sm:text-base leading-relaxed tracking-[0.08em]">
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ===== Bobot Area Penilaian ===== */}
      <section className="w-full bg-transparent md:bg-white px-4 sm:px-8 pt-2 sm:pt-6">
        <div className="max-w-[1180px] mx-auto">
          {/* Ponsel: judul + kartu bertumpuk */}
          <div className="lg:hidden">
            <SectionHeading>Bobot Area Penilaian</SectionHeading>
            <div className="mt-6 flex flex-col gap-3.5">
              {weights.map((w) => (
                <div key={w.title} className="bg-[#F3EBE7] border-2 border-ink rounded-2xl px-4 py-3">
                  <h3 className="font-body font-bold text-ink text-[13px] sm:text-base tracking-[0.08em]">{w.title}</h3>
                  <p className="mt-1 font-serifx text-ink text-[12px] sm:text-sm leading-relaxed tracking-[0.06em]">{w.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: gelembung di atas ilustrasi kamar; lantai peach menembus ke bagian karakter */}
          <div className="hidden lg:block relative w-[92%] mx-auto">
            <div
              className="absolute left-1/2 -ml-[50vw] w-screen top-[73%] bottom-0 bg-peach-soft z-0"
              aria-hidden="true"
            />
            <img src={heroRoom} alt="" aria-hidden="true" className="relative z-10 w-full h-auto select-none" draggable={false} />
            <div className="absolute z-10 inset-x-0 top-[3%] text-center">
              <SectionHeading>Bobot Area Penilaian</SectionHeading>
            </div>
            {weights.map((w) => (
              <div
                key={w.title}
                className={`absolute z-10 w-[27%] bg-[#F3EBE7] border-2 border-ink rounded-2xl px-4 py-2.5 text-center shadow-[0_2px_0_rgba(22,19,17,0.85)] ${w.pos}`}
              >
                <h3 className="font-body font-bold text-ink text-[clamp(0.7rem,1vw,1.15rem)] tracking-[0.1em]">{w.title}</h3>
                <p className="mt-0.5 font-serifx text-ink text-[clamp(0.6rem,0.82vw,0.95rem)] leading-snug tracking-[0.05em]">{w.text}</p>
              </div>
            ))}
            <button
              onClick={onStartAssessment}
              className="press absolute z-20 left-1/2 -translate-x-1/2 bottom-[7%] whitespace-nowrap bg-white border-2 border-ink rounded-full px-10 py-2.5 shadow-[0_3px_0_rgba(22,19,17,0.85)] font-display text-[#C0201A] text-[clamp(1rem,1.75vw,2.1rem)] hover:bg-[#FFF3E3] cursor-pointer"
            >
              Temukan Level Keamanan Digitalmu!
            </button>
          </div>
        </div>
      </section>

      {/* ===== Temukan level ===== */}
      <section className="relative w-full">
        {/* Ponsel: ilustrasi kamar + pil ajakan di atas latar polkadot */}
        <div className="lg:hidden px-3 pt-8">
          <div className="relative">
            <img src={heroRoom} alt="" aria-hidden="true" className="w-full h-auto select-none" draggable={false} />
            <button
              onClick={onStartAssessment}
              className="press absolute left-1/2 -translate-x-1/2 -bottom-4 whitespace-nowrap bg-white border-2 border-ink rounded-full px-4 py-1.5 shadow-[0_3px_0_rgba(22,19,17,0.85)] font-display text-[#C0201A] text-base cursor-pointer"
            >
              Temukan Level Keamanan Digitalmu!
            </button>
          </div>
        </div>

        <div className="md:bg-peach-soft w-full px-4 sm:px-8 pt-10 sm:pt-12 pb-12 sm:pb-20">
          <div className="max-w-[1180px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-x-10 lg:gap-x-12">
            {characters.map((c) => (
              <div key={c.code} className="flex flex-col items-center gap-3 sm:gap-5">
                <div className="w-full max-w-[250px] bg-white border-2 border-ink rounded-full text-center py-1 sm:py-1.5 font-display text-ink text-lg sm:text-2xl tracking-[0.18em] shadow-[0_2px_0_rgba(22,19,17,0.85)]">
                  {c.code}
                </div>
                <div className={`w-full max-w-[250px] aspect-[4/5] ${c.bg} border-2 border-ink rounded-xl flex items-center justify-center p-3`}>
                  <img src={c.img} alt={c.alt} className="w-[88%] h-auto object-contain select-none" draggable={false} />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 sm:mt-14 text-center font-body font-bold text-ink text-[13px] sm:text-base tracking-[0.1em]">
            Karakter mana yang akan menjadi representasimu?
          </p>
          <p className="mt-2 sm:mt-3 mx-auto max-w-[760px] text-center font-body font-medium text-ink text-[11px] sm:text-sm tracking-[0.08em] leading-relaxed">
            Yuk, uji pengetahuanmu seputar keamanan digital dan temukan karakter yang sesuai dengan hasil assessment-mu!
          </p>
        </div>
      </section>
    </div>
  );
};
