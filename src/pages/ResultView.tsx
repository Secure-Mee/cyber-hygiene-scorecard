import React, { useRef, useState, useEffect } from 'react';
import { ScorecardResult, ScoreCategory } from '../types';
import { RadarChart } from '../components/RadarChart';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { BookOpen, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import signCatCheck from '../assets/images/design/sign-cat-check.png';
import catSaba from '../assets/images/design/kategori-sangat-baik.png';
import catCuko from '../assets/images/design/kategori-cukup.png';
import catRere from '../assets/images/design/kategori-rentan.png';
import catBegi from '../assets/images/design/kategori-berisiko-tinggi.png';
import { OutlineButton, SiteBar } from '../components/DesignBits';

interface ResultViewProps {
  result: ScorecardResult;
  onBackHome: () => void;
  onOpenAnswerReview: () => void;
}

// Karakter + label sesuai desain; kategori dari backend tidak diubah.
const categoryStyle: Record<ScoreCategory, { code: string; label: string; img: string; bg: string }> = {
  Baik: { code: 'SABA', label: 'Sangat Baik', img: catSaba, bg: 'bg-[#A1D5FC]' },
  Cukup: { code: 'CUKO', label: 'Cukup', img: catCuko, bg: 'bg-[#FED3A7]' },
  Rentan: { code: 'RERE', label: 'Rentan', img: catRere, bg: 'bg-[#FEDDD6]' },
  'Berisiko Tinggi': { code: 'BEGI', label: 'Berisiko Tinggi', img: catBegi, bg: 'bg-[#C1D1A7]' },
};

// PNG selalu disusun seperti tampilan ponsel selebar ini.
const LEBAR_PNG = 390;

// Salinan area ekspor: buang kelas responsif yang hanya berlaku di layar lebih lebar dari ponsel.
function pakaiTataLetakPonsel(root: HTMLElement) {
  [root, ...Array.from(root.querySelectorAll('*'))].forEach((el) => {
    const kelas = el.getAttribute('class');
    if (!kelas) return;
    const baru = kelas.split(/\s+/).filter((k) => {
      if (/^(sm|md|lg|xl|2xl):/.test(k)) return false;
      const min = k.match(/^min-\[(\d+)px\]:/);
      return !min || Number(min[1]) <= LEBAR_PNG;
    });
    el.setAttribute('class', baru.join(' ').replace('bg-scene-wide', 'bg-export-mobile'));
  });
}

const TabLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative z-10 mx-1 sm:mx-2 bg-brown text-[#FBEBD6] rounded-t-lg py-0.5 sm:py-1 text-center font-serifx text-[11px] sm:text-lg tracking-[0.2em]">
    {children}
  </div>
);

const Card: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white/95 border-2 border-ink rounded-xl ${className}`}>{children}</div>
);

export const ResultView: React.FC<ResultViewProps> = ({ result, onBackHome, onOpenAnswerReview }) => {
  const scorecardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const style = categoryStyle[result.category];

  // Confetti hanya untuk kategori Baik
  useEffect(() => {
    if (result.category === 'Baik') {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D98F57', '#FED3A7', '#A1D5FC', '#C1D1A7'],
        });
      } catch {
        // confetti hanya hiasan; abaikan bila canvas tidak tersedia
      }
    }
  }, [result.category]);

  const handleDownloadPng = async () => {
    if (!scorecardRef.current) return;
    setIsExporting(true);
    let wadah: HTMLDivElement | null = null;
    try {
      // Tunggu state ekspor ter-render (header + pita bawah) dan font siap.
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (document.fonts?.ready) await document.fonts.ready;

      // Susun salinan di luar layar, supaya tampilan desktop tidak ikut berubah.
      const node = scorecardRef.current.cloneNode(true) as HTMLDivElement;
      pakaiTataLetakPonsel(node);
      wadah = document.createElement('div');
      wadah.style.cssText = `position:fixed;top:0;left:-10000px;width:${LEBAR_PNG}px`;
      wadah.appendChild(node);
      document.body.appendChild(wadah);
      await Promise.all(Array.from(node.querySelectorAll('img')).map((img) => img.decode().catch(() => {})));
      await new Promise((resolve) => setTimeout(resolve, 150));

      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: '#FFFFFF',
        width: LEBAR_PNG,
        height: Math.ceil(node.scrollHeight),
      });
      const link = document.createElement('a');
      link.download = `Cyber_Hygiene_Scorecard_${result.participantCode}.png`;
      link.href = dataUrl;
      link.click();
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to generate scorecard image', err);
    } finally {
      wadah?.remove();
      setIsExporting(false);
    }
  };

  const weakest = result.weakestArea;

  // [REVISI 3] Ditentukan backend; frontend hanya menampilkan.
  const nearPerfect = result.weakestNearPerfect;

  return (
    <div className="w-full pb-6 sm:pb-8">
      {/* ===== Area yang diekspor menjadi PNG ===== */}
      <div className="w-full max-w-[1400px] mx-auto">
        <div ref={scorecardRef} className={`w-full ${isExporting ? 'bg-scene-wide' : ''}`}>
          {/* Header hanya muncul di PNG */}
          <div className={isExporting ? 'relative z-10 block px-2.5 sm:px-5 pt-2.5 sm:pt-5' : 'hidden'}>
            <SiteBar />
          </div>

          <div className="relative px-3 sm:px-8 lg:px-10 pt-0 sm:pt-6">
            <div className="text-center">
              <img src={signCatCheck} alt="Cat-Check" className={`md:hidden relative z-0 mx-auto w-40 h-auto select-none ${isExporting ? '-mt-2' : '-mt-px'}`} draggable={false} />
              <h1 className="hidden md:block font-display text-ink text-5xl lg:text-6xl leading-none">Cat-Check</h1>
              <p className="mt-1 sm:mt-2 font-mono-ui text-[10px] sm:text-xs text-ink/70">
                Participant: <strong className="text-ink">{result.participantCode}</strong>
              </p>
            </div>

            <div className="mt-3 sm:mt-4 grid grid-cols-2 lg:grid-cols-[228fr_216fr_233fr_395fr] gap-x-3 gap-y-3 lg:gap-x-6 lg:gap-y-5">
              {/* Kategori */}
              <div className="row-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-2 flex flex-col">
                <p className="font-body font-medium text-ink text-[11px] sm:text-lg tracking-[0.14em] mb-1 sm:mb-1.5">
                  Kategori Kamu..
                </p>
                <div className="bg-white border-2 border-ink rounded-full text-center py-0.5 sm:py-1 font-body font-medium text-ink text-[12px] sm:text-lg tracking-[0.2em]">
                  {style.code}
                </div>
                <div
                  className={`mt-2 sm:mt-3 flex-1 min-h-[150px] ${style.bg} border-2 border-ink rounded-xl flex items-center justify-center p-2 sm:p-4`}
                >
                  <img
                    src={style.img}
                    alt={`Karakter kategori ${style.label}`}
                    className="w-[92%] h-auto object-contain select-none"
                    draggable={false}
                  />
                </div>
                <div className="mt-2 sm:mt-3 bg-white/95 border-2 border-ink rounded-full text-center py-0.5 sm:py-1 font-body font-medium text-ink text-[12px] sm:text-lg tracking-[0.18em]">
                  {style.label}
                </div>
              </div>

              {/* Radar */}
              <div className="lg:col-start-2 lg:row-start-1 flex flex-col">
                <TabLabel>Score Area</TabLabel>
                <Card className="-mt-1 flex-1 flex items-center justify-center px-1 py-1 sm:p-2 overflow-hidden">
                  <RadarChart scores={result.scoresPerArea} />
                </Card>
              </div>

              {/* Skor akhir */}
              <div className="lg:col-start-3 lg:row-start-1 flex flex-col">
                <TabLabel>Score Akhir</TabLabel>
                <Card className="-mt-1 flex-1 flex items-center justify-center px-2 py-4 min-h-[110px]">
                  <p className="font-serifx text-ink leading-none whitespace-nowrap">
                    <span className={`${result.totalScoreRounded >= 100 ? 'text-5xl sm:text-7xl' : 'text-6xl sm:text-8xl'} tabular-nums`}>{result.totalScoreRounded}</span>{/* [REVISI 2] angka 100 diperkecil agar tidak mepet tepi kartu */}
                    <span className="text-xl sm:text-4xl">/100</span>
                  </p>
                </Card>
              </div>

              {/* Area terlemah */}
              <Card className="relative col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-1 px-4 py-3 sm:px-5 sm:py-4 min-h-[110px] overflow-hidden">
                {/* [REVISI] judul menyesuaikan skor area */}
                <p className="font-body font-medium text-ink text-[12px] sm:text-lg tracking-[0.16em]">{weakest !== 'tidak ada' && nearPerfect ? 'Area yang masih bisa ditingkatkan:' : 'Area Terlemah:'}{/* [REVISI 2] skor 100 (tidak ada area terlemah) memakai judul awal */}</p>
                {weakest === 'tidak ada' ? (
                  <p className="mt-2 flex items-start gap-2 font-body font-bold text-ink text-[12px] sm:text-base pr-16 sm:pr-24 leading-snug">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#4C7524] shrink-0 mt-0.5" />
                    <span>Luar biasa! Tidak ada area terlemah (semua area 100%).</span>
                  </p>
                ) : (
                  <div className="mt-2 flex flex-wrap items-center gap-2 pr-16 sm:pr-24">
                    {/* [REVISI] ikon centang bila area terlemah hampir sempurna */}
                    {nearPerfect
                      ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#4C7524] shrink-0" />
                      : <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-terra shrink-0" />}
                    <span className="font-body font-bold text-ink text-sm sm:text-xl tracking-[0.08em]">{weakest}</span>
                    <span className="font-mono-ui text-[11px] sm:text-xs font-bold bg-peach text-brown px-2 py-0.5 rounded-lg border border-[#E9B98A]">
                      Skor: {Math.round(result.scoresPerArea[weakest])}%
                    </span>
                  </div>
                )}
                <img
                  src={nearPerfect ? catSaba : catRere /* [REVISI] kucing senang bila area terlemah hampir sempurna */}
                  alt=""
                  aria-hidden="true"
                  className="absolute right-2 bottom-1 w-14 sm:w-24 h-auto select-none"
                  draggable={false}
                />
              </Card>

              {/* Rekomendasi */}
              <Card className="col-span-2 lg:col-span-3 lg:col-start-2 lg:row-start-2 px-4 py-3 sm:px-5 sm:py-4 min-h-[90px]">
                <p className="font-body font-medium text-ink text-[12px] sm:text-lg tracking-[0.16em]">Rekomendasi:</p>
                <p className="mt-1.5 font-body font-medium text-ink text-[12px] sm:text-base leading-relaxed tracking-[0.04em]">
                  {result.recommendation}
                </p>
              </Card>
            </div>

            {/* Kutipan */}
            <div className="mt-4 sm:mt-6 mx-auto max-w-[900px] bg-[#FFFBEF]/95 border-2 border-ink rounded-xl px-4 py-3 sm:py-4 text-center font-serifx text-ink text-[13px] sm:text-xl leading-relaxed tracking-[0.12em]">
              <p className="font-body font-medium text-[11px] sm:text-sm tracking-[0.06em] mb-2 text-ink/80">
                Kategori: {categoryStyle[result.category].label}. {result.feedback}{/* [REVISI] label sama dengan kartu kategori (Baik tampil sebagai Sangat Baik) */}
              </p>
              <p>{result.closingLine}</p>
              <p>Stay aware, stay secure.</p>
              <p>-cat quotes</p>
            </div>
          </div>

          <div className="mt-5 sm:mt-8 h-0.5 w-full bg-ink" aria-hidden="true" />

          {/* Pita bawah hanya muncul di PNG */}
          <div
            className={
              isExporting
                ? '@container bg-footer px-4 sm:px-10 py-5 sm:py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6'
                : 'hidden'
            }
          >
            <span className="shrink-0 whitespace-nowrap font-body font-bold text-brown text-[clamp(22px,4.2cqw,48px)] leading-tight tracking-[0.03em]">
              Seaman Apa Kebiasaanmu?
            </span>
            <span className="min-w-0 font-serifx text-ink text-[11px] min-[400px]:text-xs sm:text-base lg:text-xl leading-snug tracking-[0.1em] sm:text-right">
              Mau coba juga? yuks pantau ig kami <strong className="font-body font-black">@pbl_secureme</strong>
            </span>
          </div>
        </div>
      </div>

      {/* ===== Tombol ===== */}
      <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 lg:px-10 mt-4 sm:mt-5 flex items-center justify-between gap-1.5 sm:gap-4">
        <OutlineButton onClick={onBackHome} className="text-[11px]! min-[390px]:text-[12px]! sm:text-2xl! px-2! sm:px-9! whitespace-nowrap flex-1 sm:flex-none">
          <span>Back Home</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </OutlineButton>

        <div className="flex flex-[2] sm:flex-none items-center justify-end gap-1.5 sm:gap-4">
          <OutlineButton
            onClick={onOpenAnswerReview}
            className="text-[11px]! min-[390px]:text-[12px]! sm:text-2xl! px-2! sm:px-9! whitespace-nowrap flex-1 sm:flex-none"
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-5 sm:h-5 hidden sm:block" />
            <span>Tinjau Jawaban anda</span>
          </OutlineButton>

          <OutlineButton
            onClick={handleDownloadPng}
            disabled={isExporting}
            className="text-[11px]! min-[390px]:text-[12px]! sm:text-2xl! px-2! sm:px-9! whitespace-nowrap flex-1 sm:flex-none"
          >
            {isExporting ? 'Menyimpan PNG...' : exportSuccess ? 'PNG Tersimpan! ✓' : 'Download PNG Here'}
          </OutlineButton>
        </div>
      </div>

      <p className="text-center font-body font-medium text-[10px] sm:text-sm tracking-[0.04em] text-ink/75 italic pt-3 sm:pt-4 px-5">
        Catatan: Hasil skor bukan bukti pasti tingkat keamanan seseorang, melainkan indikator kesadaran dan kebiasaan digital.
      </p>
    </div>
  );
};
