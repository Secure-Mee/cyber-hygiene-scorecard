import React, { useState } from 'react';
import { X, ZoomIn, Info, CheckCircle2, ChevronRight, Layers } from 'lucide-react';

interface FlowchartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlowchartModal: React.FC<FlowchartModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'image' | 'interactive'>('image');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#FAF7EE] border border-[#D5CCBA] rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        <div className="px-6 py-4 bg-[#EBE4D3] border-b border-[#D8D0BF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#2C2825] text-[#C9D69E] flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-editorial text-lg md:text-xl font-bold text-[#2C2825]">
                Flowchart Cara Kerja Website
              </h2>
              <p className="text-xs text-[#6F6759]">
                Diagram Alur & Metodologi Cyber Hygiene Scorecard (Secure.me)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-[#DFD8C8] p-1 rounded-xl text-xs font-medium">
              <button
                onClick={() => setActiveTab('image')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'image'
                    ? 'bg-white text-[#2C2825] shadow-xs'
                    : 'text-[#615A4F] hover:text-[#2C2825]'
                }`}
              >
                Diagram Resmi
              </button>
              <button
                onClick={() => setActiveTab('interactive')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'interactive'
                    ? 'bg-white text-[#2C2825] shadow-xs'
                    : 'text-[#615A4F] hover:text-[#2C2825]'
                }`}
              >
                Penjelasan Tahapan
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#6E6659] hover:text-[#2C2825] hover:bg-[#DDD5C2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#F5EFE3]">
          {activeTab === 'image' ? (
            <div className="flex flex-col items-center">
              <div className="bg-white p-3 rounded-2xl shadow-md border border-[#DCD4C2] max-w-full overflow-hidden">
                <img
                  src="/flowchart.png"
                  alt="Flowchart Cara Kerja Website Secure.me"
                  className="w-full h-auto rounded-xl object-contain max-h-[70vh]"
                />
              </div>
              <p className="mt-3 text-xs text-[#7A7365] flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#5B6C3C]" />
                <span>
                  Alur website: persetujuan, kode anonim, 15 skenario, perhitungan skor berbobot, hasil, dan log anonim.
                </span>
              </p>
            </div>
          ) : (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="bg-white border border-[#DFD7C4] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#E5ECCB] text-[#344018] font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-editorial text-base font-bold text-[#2A2723]">
                    Alur Pengguna (UI/UX)
                  </h3>
                </div>
                <p className="text-xs text-[#5C5548] leading-relaxed mb-3">
                  Pengguna memulai dari Halaman Utama, membaca ringkasan dan bobot. Saat memilih &quot;Mulai Assessment&quot;, sistem menampilkan lembar persetujuan partisipasi riset anonim. Jika ditolak, sesi berakhir aman; jika disetujui, kode anonim (contoh: P01) di-generate.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#4E473C] font-mono">
                  <span className="bg-[#EBE5D6] px-2.5 py-1 rounded-md">Mulai</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="bg-[#EBE5D6] px-2.5 py-1 rounded-md">Persetujuan</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="bg-[#E5ECCB] px-2.5 py-1 rounded-md font-bold text-[#354318]">Generate Kode (P01)</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="bg-[#EBE5D6] px-2.5 py-1 rounded-md">15 Skenario</span>
                </div>
              </div>

              <div className="bg-white border border-[#DFD7C4] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#E5ECCB] text-[#344018] font-bold text-xs flex items-center justify-center">
                    2
                  </span>
                  <h3 className="font-editorial text-base font-bold text-[#2A2723]">
                    Proses Assessment & Indikator Keamanan
                  </h3>
                </div>
                <p className="text-xs text-[#5C5548] leading-relaxed mb-3">
                  Terdapat 15 skenario (3 skenario per area). Setiap pilihan jawaban dipetakan ke indikator keamanan dengan bobot poin:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  <div className="bg-[#E9F4DC] border border-[#C5DDA8] p-2.5 rounded-xl">
                    <p className="font-bold text-[#324C16]">SAFE (S)</p>
                    <p className="text-sm font-bold text-[#233510]">5 Poin</p>
                  </div>
                  <div className="bg-[#EBF1FA] border border-[#BDD4F5] p-2.5 rounded-xl">
                    <p className="font-bold text-[#1C3D6E]">LOW RISK (L)</p>
                    <p className="text-sm font-bold text-[#142B4E]">4 Poin</p>
                  </div>
                  <div className="bg-[#FFF4E5] border border-[#F5D4A8] p-2.5 rounded-xl">
                    <p className="font-bold text-[#8A5112]">RISKY (R)</p>
                    <p className="text-sm font-bold text-[#6B3F0E]">2 Poin</p>
                  </div>
                  <div className="bg-[#FDECEB] border border-[#F5BDB8] p-2.5 rounded-xl">
                    <p className="font-bold text-[#96261D]">HIGH RISK (H)</p>
                    <p className="text-sm font-bold text-[#721D16]">0 Poin</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#DFD7C4] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#E5ECCB] text-[#344018] font-bold text-xs flex items-center justify-center">
                    3
                  </span>
                  <h3 className="font-editorial text-base font-bold text-[#2A2723]">
                    Perhitungan Skor & Normalisasi Bobot
                  </h3>
                </div>
                <div className="space-y-2 text-xs text-[#534C40]">
                  <p>
                    • <strong>Skor Tiap Area (0 - 100):</strong>{' '}
                    <code className="bg-[#EFE9DC] px-1.5 py-0.5 rounded text-[#2F2920]">
                      (Total Poin Area / 15) × 100
                    </code>
                  </p>
                  <p>
                    • <strong>Total Skor Berbobot (0 - 100):</strong>{' '}
                    <code className="bg-[#EFE9DC] px-1.5 py-0.5 rounded text-[#2F2920]">
                      Σ (Skor Area × Bobot Area / 100)
                    </code>
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 text-center">
                    <div className="bg-[#FAF7EE] p-2 rounded-lg border border-[#DDD5C2]">
                      <p className="font-semibold">MFA</p>
                      <p className="font-bold text-[#516330]">25%</p>
                    </div>
                    <div className="bg-[#FAF7EE] p-2 rounded-lg border border-[#DDD5C2]">
                      <p className="font-semibold">Password</p>
                      <p className="font-bold text-[#516330]">20%</p>
                    </div>
                    <div className="bg-[#FAF7EE] p-2 rounded-lg border border-[#DDD5C2]">
                      <p className="font-semibold">Backup</p>
                      <p className="font-bold text-[#516330]">20%</p>
                    </div>
                    <div className="bg-[#FAF7EE] p-2 rounded-lg border border-[#DDD5C2]">
                      <p className="font-semibold">Message</p>
                      <p className="font-bold text-[#516330]">20%</p>
                    </div>
                    <div className="bg-[#FAF7EE] p-2 rounded-lg border border-[#DDD5C2]">
                      <p className="font-semibold">Update</p>
                      <p className="font-bold text-[#516330]">15%</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#DFD7C4] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#E5ECCB] text-[#344018] font-bold text-xs flex items-center justify-center">
                    4
                  </span>
                  <h3 className="font-editorial text-base font-bold text-[#2A2723]">
                    Kategori Hasil & Tindak Lanjut
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#EAF2D7] text-[#293612]">
                    <span className="font-bold">80 - 100: Baik</span>
                    <p className="text-[11px] mt-0.5">Kebiasaan keamanan sudah baik. Pertahankan & terus perbarui.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#E8EEF7] text-[#162B4A]">
                    <span className="font-bold">60 - 79: Cukup</span>
                    <p className="text-[11px] mt-0.5">Sebagian aman, tetapi masih ada area celah yang perlu dibenahi.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFF1DE] text-[#693E0D]">
                    <span className="font-bold">40 - 59: Rentan</span>
                    <p className="text-[11px] mt-0.5">Beberapa kebiasaan berisiko. Prioritaskan area dengan skor terendah.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FDE9E7] text-[#781B13]">
                    <span className="font-bold">0 - 39: Berisiko Tinggi</span>
                    <p className="text-[11px] mt-0.5">Banyak celah tinggi. Segera perbaiki mulai dari MFA & Password.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-3 bg-[#EBE4D3] border-t border-[#D8D0BF] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-1.5 rounded-xl bg-[#2C2825] hover:bg-[#1C1917] text-white text-xs font-medium transition-all shadow-xs cursor-pointer"
          >
            Tutup Diagram
          </button>
        </div>
      </div>
    </div>
  );
};
