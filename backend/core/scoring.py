import math
from typing import Any, Dict, List, Tuple

from config import AREA_WEIGHTS, AREAS, BATAS_BAIK, BATAS_CUKUP, BATAS_RENTAN, MAKS_POIN_AREA


def tentukan_kategori(total_bulat: int) -> Tuple[str, str]:
    """Kategori dan umpan balik dari total skor yang sudah dibulatkan."""
    if total_bulat >= BATAS_BAIK:
        return "Baik", "Kebiasaan keamanan sudah baik. Pertahankan dan tetap perbarui kebiasaan Anda."
    if total_bulat >= BATAS_CUKUP:
        return "Cukup", "Sebagian kebiasaan sudah aman, tetapi masih ada area yang perlu diperbaiki."
    if total_bulat >= BATAS_RENTAN:
        return "Rentan", "Beberapa kebiasaan berisiko. Prioritaskan area dengan skor terendah."
    return "Berisiko Tinggi", "Banyak celah tinggi. Segera perbaiki, mulai dari MFA dan password."


def cari_area_terlemah(poin_area: Dict[str, int]) -> str:
    """
    Area dengan poin terkecil. Bila sama: bobot terbesar dulu, lalu urutan di AREAS.
    Bila semua area sempurna, hasilnya 'tidak ada'.
    """
    if all(poin_area[a] == MAKS_POIN_AREA for a in AREAS):
        return "tidak ada"
    return min(AREAS, key=lambda a: (poin_area[a], -AREA_WEIGHTS[a], AREAS.index(a)))


def calculate_scorecard(decisions: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    1. Jumlahkan poin per area (0-15)
    2. Skor area = poin / 15 * 100
    3. Total = jumlah (skor area * bobot / 100), lalu dibulatkan (0.5 ke atas)
    4. Kategori ditentukan dari total yang dibulatkan, sama dengan angka yang tampil
    5. Area terlemah dengan tie-breaker bobot
    """
    poin_area: Dict[str, int] = {area: 0 for area in AREAS}
    for item in decisions:
        if item["area"] in poin_area:
            poin_area[item["area"]] += item["points"]

    skor_area = {a: poin_area[a] / MAKS_POIN_AREA * 100 for a in AREAS}
    total = sum(skor_area[a] * AREA_WEIGHTS[a] / 100 for a in AREAS)
    total_bulat = math.floor(total + 0.5)

    kategori, umpan_balik = tentukan_kategori(total_bulat)
    return {
        "poin_area": poin_area,
        "skor_area": {a: round(s, 2) for a, s in skor_area.items()},
        "total_skor": round(total, 2),
        "total_skor_rounded": total_bulat,
        "kategori": kategori,
        "umpan_balik": umpan_balik,
        "area_terlemah": cari_area_terlemah(poin_area),
    }
