from typing import Any, Optional, Set, Tuple

from config import JUMLAH_SKENARIO, KODE_PESERTA_POLA, PILIHAN


def kode_valid(kode: Any) -> bool:
    """Kode peserta anonim: P01 sampai P99 (bukan nama atau NIM)."""
    return isinstance(kode, str) and KODE_PESERTA_POLA.fullmatch(kode) is not None


def pilihan_valid(pilihan: Any) -> bool:
    return isinstance(pilihan, str) and pilihan in PILIHAN


def validate_submission_payload(data: Any, id_valid: Set[str]) -> Tuple[bool, Optional[str]]:
    """Memeriksa isi request /api/submit sebelum diproses."""
    if not isinstance(data, dict):
        return False, "Payload harus berupa objek JSON"

    if not kode_valid(data.get("participant_code")):
        return False, "Kode peserta tidak valid (format P01 sampai P99)"

    answers = data.get("answers")
    if not isinstance(answers, list):
        return False, "Field 'answers' harus berupa list"
    if len(answers) != JUMLAH_SKENARIO:
        return False, f"Jumlah jawaban harus {JUMLAH_SKENARIO}"

    sudah = set()
    for idx, ans in enumerate(answers, start=1):
        if not isinstance(ans, dict):
            return False, f"Jawaban ke-{idx} tidak valid"
        sc_id = ans.get("scenario_id")
        if not isinstance(sc_id, str) or sc_id not in id_valid:
            return False, f"Jawaban ke-{idx}: skenario tidak dikenal"
        if sc_id in sudah:
            return False, f"Jawaban ke-{idx}: skenario dijawab lebih dari sekali"
        sudah.add(sc_id)
        if not pilihan_valid(ans.get("choice")):
            return False, f"Jawaban ke-{idx}: pilihan harus A, B, C, atau D"

    return True, None
