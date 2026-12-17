import csv
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from config import INDIKATOR_TIDAK_AMAN, LOG_CSV_PATH
from utils.validators import kode_valid


def baca_log(csv_path: Optional[Path] = None) -> List[Dict[str, str]]:
    """Membaca log hasil uji. Log yang belum ada dianggap kosong."""
    path = Path(csv_path) if csv_path else LOG_CSV_PATH
    try:
        with open(path, mode="r", encoding="utf-8", newline="") as f:
            return list(csv.DictReader(f))
    except FileNotFoundError:
        return []


def cek_anonim(rows: List[Dict[str, str]]) -> List[Tuple[int, str]]:
    """Daftar (nomor baris, isi kolom kode) yang bukan pseudonim P01-P99."""
    return [
        (no, str(row.get("participant_code")))
        for no, row in enumerate(rows, start=2)
        if not kode_valid(row.get("participant_code"))
    ]


def ringkasan_log(rows: List[Dict[str, str]], scenarios: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Analisis hasil user testing: rata-rata skor, sebaran kategori, area terlemah
    terbanyak, skenario dengan keputusan tidak aman (RISKY/HIGH_RISK), dan tiga
    pola kesalahan terbanyak (pasangan skenario-pilihan).
    """
    indikator = {
        (sc["id"], o["label"]): o["indicator"] for sc in scenarios for o in sc["options"]
    }
    total: List[float] = []
    kategori: Counter = Counter()
    terlemah: Counter = Counter()
    tidak_aman: Counter = Counter()
    pola: Counter = Counter()

    for row in rows:
        try:
            total.append(float(row["total_score"]))
        except (KeyError, TypeError, ValueError):
            continue
        kategori[row.get("category", "?")] += 1
        terlemah[row.get("weakest_area", "?")] += 1
        for token in (row.get("answers_summary") or "").split(";"):
            sc_id, _, pilihan = token.partition(":")
            if indikator.get((sc_id, pilihan)) in INDIKATOR_TIDAK_AMAN:
                tidak_aman[sc_id] += 1
                pola[f"{sc_id}-{pilihan}"] += 1

    return {
        "jumlah_peserta": len(total),
        "rata_rata": round(sum(total) / len(total), 2) if total else 0,
        "kategori": dict(kategori),
        "area_terlemah": dict(terlemah),
        "tidak_aman": dict(tidak_aman.most_common()),
        "pola_terbanyak": pola.most_common(3),
    }
