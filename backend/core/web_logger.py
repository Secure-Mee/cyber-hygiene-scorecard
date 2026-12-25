from typing import Any, Dict, List

from core.database import supabase
from utils.validators import kode_valid


def save_assessment_to_supabase(
    participant_code: str,
    scorecard: Dict[str, Any],
    decisions: List[Dict[str, Any]],
) -> None:
    """
    Menyimpan hasil assessment website ke Supabase.
    """
    if not kode_valid(participant_code):
        raise ValueError("Kode peserta tidak valid")

    if supabase is None:
        raise RuntimeError("Konfigurasi Supabase belum tersedia")

    skor = scorecard["skor_area"]
    ringkasan = ";".join(
        f"{d['scenario_id']}:{d['choice']}" for d in decisions
    )

    data = {
        "participant_code": participant_code,
        "total_score": scorecard["total_skor"],
        "category": scorecard["kategori"],
        "weakest_area": scorecard["area_terlemah"],
        "mfa_score": skor.get("MFA", 0),
        "password_score": skor.get("Password", 0),
        "backup_score": skor.get("Backup", 0),
        "message_handling_score": skor.get("Message Handling", 0),
        "update_score": skor.get("Update", 0),
        "answers_summary": ringkasan,
    }

    supabase.table("assessment_results").insert(data).execute()
