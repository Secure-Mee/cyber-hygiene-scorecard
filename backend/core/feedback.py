import math
from typing import Any, Dict, List

from config import (
    BATAS_AREA_HAMPIR_SEMPURNA,
    KALIMAT_PENUTUP,
    MAKS_POIN_SKENARIO,
    RECOMMENDATION_TEMPLATES,
    REKOMENDASI_SEMPURNA,
)
from core.scoring import tentukan_kategori


def get_recommendation(area_terlemah: str) -> str:
    """Saran tindakan berdasarkan area terlemah."""
    if area_terlemah == "tidak ada":
        return REKOMENDASI_SEMPURNA
    return RECOMMENDATION_TEMPLATES[area_terlemah]


# [REVISI 4]
def pilih_kalimat_penutup(total_bulat: int) -> str:
    """Kalimat penutup mengikuti kategori skor."""
    return KALIMAT_PENUTUP[tentukan_kategori(total_bulat)[0]]


# [REVISI 3]
def area_hampir_sempurna(area_terlemah: str, skor_area: Dict[str, float]) -> bool:
    """True bila skor area terlemah (dibulatkan) sudah mencapai batas, atau tidak ada area terlemah."""
    if area_terlemah == "tidak ada":
        return True
    return math.floor(skor_area[area_terlemah] + 0.5) >= BATAS_AREA_HAMPIR_SEMPURNA


def susun_alasan(area_terlemah: str, decisions: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Jawaban di area terlemah yang belum SAFE: alasan area itu dianggap lemah."""
    if area_terlemah == "tidak ada":
        return []
    return [
        {
            "scenario_id": d["scenario_id"],
            "choice": d["choice"],
            "indicator": d["indicator"],
            "points": d["points"],
        }
        for d in decisions
        if d["area"] == area_terlemah and d["points"] < MAKS_POIN_SKENARIO
    ]


def susun_review(scenarios: List[Dict[str, Any]], decisions: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Rincian tiap skenario setelah dijawab: pilihan peserta, pilihan SAFE, dan penjelasannya."""
    by_id = {sc["id"]: sc for sc in scenarios}
    review = []
    for d in decisions:
        sc = by_id[d["scenario_id"]]
        dipilih = next(o for o in sc["options"] if o["label"] == d["choice"])
        aman = next(o for o in sc["options"] if o["indicator"] == "SAFE")
        review.append({
            "scenario_id": sc["id"],
            "area": sc["area"],
            "question": sc["question"],
            "choice": d["choice"],
            "choice_text": dipilih["text"],
            "indicator": d["indicator"],
            "points": d["points"],
            "safe_choice": aman["label"],
            "safe_text": aman["text"],
            "explanation": sc["explanation"],
        })
    return review
