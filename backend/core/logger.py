import csv
import datetime
import os
import threading
from pathlib import Path
from typing import Any, Dict, List, Optional

from config import KODE_PESERTA_MAKS, LOG_CSV_PATH
from utils.validators import kode_valid

KOLOM_LOG = [
    "timestamp", "participant_code", "total_score", "category", "weakest_area",
    "mfa_score", "password_score", "backup_score", "message_handling_score",
    "update_score", "answers_summary",
]

_kunci = threading.Lock()
_kode_terbit = set()  # diterbitkan server dan belum dipakai
_kode_terakhir = 0  # nomor kode terakhir yang dibagikan selama server berjalan


def _nomor_terbesar_di_log(path: Path) -> int:
    if not path.exists():
        return 0
    terbesar = 0
    with open(path, mode="r", encoding="utf-8", newline="") as f:
        for baris in list(csv.reader(f))[1:]:
            if len(baris) > 1 and kode_valid(baris[1]):
                terbesar = max(terbesar, int(baris[1][1:]))
    return terbesar


def buat_kode_peserta(csv_path: Optional[Path] = None) -> str:
    """
    Kode anonim berikutnya (P01, P02, ...), urut dari log dan dari kode yang sudah
    dibagikan di sesi ini sehingga dua peserta tidak mendapat kode yang sama.
    """
    global _kode_terakhir
    path = Path(csv_path) if csv_path else LOG_CSV_PATH
    with _kunci:
        terakhir = max(_nomor_terbesar_di_log(path), _kode_terakhir)
        if terakhir >= KODE_PESERTA_MAKS:
            raise ValueError("Kode peserta P01-P99 sudah habis")
        _kode_terakhir = terakhir + 1
        _kode_terbit.add(f"P{_kode_terakhir:02d}")
        return f"P{_kode_terakhir:02d}"


def pakai_kode(kode: str) -> bool:
    """True jika kode diterbitkan server dan belum dipakai; kode langsung hangus."""
    with _kunci:
        if kode not in _kode_terbit:
            return False
        _kode_terbit.remove(kode)
        return True


def save_assessment_log(
    participant_code: str,
    scorecard: Dict[str, Any],
    decisions: List[Dict[str, Any]],
    csv_path: Optional[Path] = None,
) -> str:
    """
    Menambah satu baris anonim ke log CSV (log/hasil_uji.csv).
    Hanya kode P01-P99, skor, dan pilihan A-D yang disimpan, tanpa nama atau NIM.
    File baru dibuat dengan izin 640 (pemilik baca-tulis, grup baca, lainnya tidak).
    """
    if not kode_valid(participant_code):
        raise ValueError("Kode peserta tidak valid")

    path = Path(csv_path) if csv_path else LOG_CSV_PATH
    skor = scorecard["skor_area"]
    ringkasan = ";".join(f"{d['scenario_id']}:{d['choice']}" for d in decisions)
    baris = [
        datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        participant_code,
        scorecard["total_skor"],
        scorecard["kategori"],
        scorecard["area_terlemah"],
        skor.get("MFA", 0),
        skor.get("Password", 0),
        skor.get("Backup", 0),
        skor.get("Message Handling", 0),
        skor.get("Update", 0),
        ringkasan,
    ]

    with _kunci:
        path.parent.mkdir(parents=True, exist_ok=True)
        baru = not path.exists() or path.stat().st_size == 0
        with open(path, mode="a", encoding="utf-8", newline="") as f:
            writer = csv.writer(f, lineterminator="\n")
            if baru:
                writer.writerow(KOLOM_LOG)
            writer.writerow(baris)
        if baru:
            try:
                os.chmod(path, 0o640)
            except OSError:
                pass  # sistem berkas tanpa izin Unix
    return str(path)


def print_terminal_log(
    participant_code: str,
    scorecard: Dict[str, Any],
    decisions: List[Dict[str, Any]],
) -> None:
    """Ringkasan hasil di terminal server untuk pemilik sistem."""
    print("\n" + "=" * 70)
    print(f"[HASIL BARU] {datetime.datetime.now().strftime('%d %b %Y, %H:%M:%S')}")
    print(f"Kode peserta : {participant_code}")
    print(f"Total skor   : {scorecard['total_skor_rounded']} / 100 ({scorecard['kategori']})")
    print(f"Area terlemah: {scorecard['area_terlemah']}")
    for area, skor in scorecard["skor_area"].items():
        print(f"  - {area.ljust(18)}: {skor}% ({scorecard['poin_area'][area]}/15 poin)")
    for d in decisions:
        print(f"  [{d['scenario_id']}] pilihan {d['choice']} -> {d['indicator']} ({d['points']} poin)")
    print("=" * 70 + "\n")
