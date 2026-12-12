from typing import Any, Dict, List

from config import PILIHAN
from core.indicator import get_indicator_for_choice, get_points_for_indicator


def process_participant_decision(scenario: Dict[str, Any], choice: str) -> Dict[str, Any]:
    """Memproses satu jawaban: pilihan -> indikator -> poin."""
    pilihan = str(choice).strip().upper()
    if pilihan not in PILIHAN:
        raise ValueError("Pilihan harus salah satu dari A, B, C, D")

    indicator = get_indicator_for_choice(scenario, pilihan)
    return {
        "scenario_id": scenario["id"],
        "area": scenario["area"],
        "choice": pilihan,
        "indicator": indicator,
        "points": get_points_for_indicator(indicator),
    }


def process_all_decisions(
    scenarios: List[Dict[str, Any]],
    raw_answers: List[Dict[str, Any]],
) -> List[Dict[str, Any]]:
    """
    Memproses semua jawaban. Tiap skenario harus dijawab tepat satu kali;
    hasilnya diurutkan mengikuti urutan skenario di CSV.
    """
    by_id = {sc["id"]: sc for sc in scenarios}
    jawaban: Dict[str, str] = {}

    for item in raw_answers:
        sc_id = item.get("scenario_id")
        choice = item.get("choice")
        if not isinstance(sc_id, str) or not isinstance(choice, str):
            raise ValueError("Format jawaban tidak valid")
        if sc_id not in by_id:
            raise ValueError("Ada skenario yang tidak dikenal")
        if sc_id in jawaban:
            raise ValueError("Ada skenario yang dijawab lebih dari sekali")
        jawaban[sc_id] = choice

    belum = [sc_id for sc_id in by_id if sc_id not in jawaban]
    if belum:
        raise ValueError("Skenario belum dijawab: " + ", ".join(belum))

    return [process_participant_decision(sc, jawaban[sc["id"]]) for sc in scenarios]
