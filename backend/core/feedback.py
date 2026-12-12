from typing import Any, Dict, List

from config import MAKS_POIN_SKENARIO, RECOMMENDATION_TEMPLATES, REKOMENDASI_SEMPURNA


def get_recommendation(area_terlemah: str) -> str:
    """Saran tindakan berdasarkan area terlemah."""
    if area_terlemah == "tidak ada":
        return REKOMENDASI_SEMPURNA
    return RECOMMENDATION_TEMPLATES[area_terlemah]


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
