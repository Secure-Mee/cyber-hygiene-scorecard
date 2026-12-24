"""Mode terminal (CLI): menu, assessment 15 skenario, dan ringkasan log."""
import sys
from typing import Any, Dict, List

from core.banner import tampilkan_banner
from core.analysis import baca_log, cek_anonim, ringkasan_log
from core.decision import process_participant_decision
from core.feedback import get_recommendation, pilih_kalimat_penutup, susun_alasan
from core.logger import buat_kode_peserta, print_terminal_log, save_assessment_log
from core.scenario import load_scenarios
from core.scoring import calculate_scorecard


def minta_pilihan(tanya: str, sah: List[str]) -> str:
    """Mengulang pertanyaan sampai jawaban termasuk daftar pilihan sah."""
    while True:
        jawab = input(tanya).strip().upper()
        if jawab in sah:
            return jawab
        print("Pilihan tidak valid. Pilih salah satu dari:", ", ".join(sah))


def tampilkan_menu() -> None:
    print("\n=== Secure.me - Cyber Hygiene Scorecard ===")
    print("1) Mulai assessment")
    print("2) Ringkasan log hasil uji")
    print("0) Keluar")


def tampilkan_feedback(scorecard: Dict[str, Any], alasan: List[Dict[str, Any]]) -> None:
    """Feedback tiga bagian: hasil, alasan, saran."""
    print("\n" + "=" * 60)
    print(f"Skor total : {scorecard['total_skor_rounded']} / 100 - {scorecard['kategori']}")
    print(f"             {scorecard['umpan_balik']}")
    for area, skor in scorecard["skor_area"].items():
        print(f"  - {area.ljust(18)}: {skor}%")
    print(f"Terlemah   : {scorecard['area_terlemah']}")
    for item in alasan:
        print(f"Alasan     : {item['scenario_id']} dipilih {item['choice']} ({item['indicator']}, {item['points']} poin)")
    print(f"Saran      : {scorecard['rekomendasi']}")
    print(f"Penutup    : {pilih_kalimat_penutup(scorecard['total_skor_rounded'])}")  # [REVISI 3]
    print("Catatan: skor bukan bukti pasti tingkat keamanan seseorang.")
    print("=" * 60)


def jalankan_assessment(scenarios: List[Dict[str, Any]]) -> None:
    print("\nLEMBAR PERSETUJUAN: skenario hanya simulasi, tidak ada password/OTP/data pribadi")
    print("yang diminta, dan hasil dicatat anonim dengan kode peserta.")
    if minta_pilihan("Apakah Anda setuju berpartisipasi? (Y/T): ", ["Y", "T"]) == "T":
        print("Partisipasi dibatalkan. Terima kasih.")
        return

    kode = buat_kode_peserta()
    print(f"Kode peserta anonim Anda: {kode}")

    decisions = []
    for no, sc in enumerate(scenarios, start=1):
        print("-" * 60)
        print(f"[{no}/{len(scenarios)}] Area: {sc['area']} ({sc['id']})")
        print(sc["question"], "\n")
        for opt in sc["options"]:
            print(f"  {opt['label']}. {opt['text']}")
        pilihan = minta_pilihan("\nTindakan Anda (A/B/C/D): ", ["A", "B", "C", "D"])
        keputusan = process_participant_decision(sc, pilihan)
        decisions.append(keputusan)
        print(f"\nFeedback   : {keputusan['indicator']} ({keputusan['points']} poin)")
        print(f"Penjelasan : {sc['explanation']}")
        input("Tekan Enter untuk lanjut...")

    scorecard = calculate_scorecard(decisions)
    scorecard["rekomendasi"] = get_recommendation(scorecard["area_terlemah"])
    alasan = susun_alasan(scorecard["area_terlemah"], decisions)

    jalur = save_assessment_log(kode, scorecard, decisions)
    print_terminal_log(kode, scorecard, decisions)
    tampilkan_feedback(scorecard, alasan)
    print(f"Log anonim tersimpan di: {jalur}")


def tampilkan_ringkasan(scenarios: List[Dict[str, Any]]) -> None:
    rows = baca_log()
    if not rows:
        print("Log masih kosong. Jalankan assessment dulu.")
        return

    for no, kode in cek_anonim(rows):
        print(f"PERINGATAN baris {no}: '{kode}' bukan kode pseudonim P01-P99")

    hasil = ringkasan_log(rows, scenarios)
    print(f"\nPeserta tercatat : {hasil['jumlah_peserta']}")
    print(f"Rata-rata skor   : {hasil['rata_rata']}")
    print(f"Sebaran kategori : {hasil['kategori']}")
    print(f"Area terlemah    : {hasil['area_terlemah']}")
    print(f"Keputusan tidak aman per skenario: {hasil['tidak_aman']}")
    print("Pola kesalahan terbanyak:")
    for kunci, jumlah in hasil["pola_terbanyak"]:
        print(f"  {kunci}: {jumlah} kali")


def main() -> None:
    # Agar karakter blok pada banner tampil di terminal Windows (UTF-8).
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except (AttributeError, OSError):
        pass
    tampilkan_banner()

    try:
        scenarios = load_scenarios()
    except (OSError, ValueError) as err:
        print(f"Skenario tidak dapat dimuat: {err}")
        sys.exit(1)

    try:
        while True:
            tampilkan_menu()
            pilih = minta_pilihan("Pilih: ", ["1", "2", "0"])
            if pilih == "1":
                jalankan_assessment(scenarios)
            elif pilih == "2":
                tampilkan_ringkasan(scenarios)
            else:
                print("Sampai jumpa.")
                break
    except (EOFError, KeyboardInterrupt):
        print("\nProgram dihentikan.")


if __name__ == "__main__":
    main()
