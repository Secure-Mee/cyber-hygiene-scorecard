from flask import Blueprint, current_app, jsonify, request

from core.decision import process_all_decisions
from core.feedback import (
    area_hampir_sempurna,
    get_recommendation,
    pilih_kalimat_penutup,
    susun_alasan,
    susun_review,
)
from core.logger import pakai_kode, print_terminal_log, save_assessment_log
from core.scenario import load_scenarios
from core.scoring import calculate_scorecard
from utils.validators import validate_submission_payload

results_bp = Blueprint("results", __name__, url_prefix="/api")


@results_bp.post("/submit")
def submit_assessment():
    """
    Memproses hasil assessment di server:
    validasi -> keputusan per skenario -> skor berbobot -> rekomendasi -> log anonim.
    """
    try:
        scenarios = load_scenarios()
    except (OSError, ValueError) as err:
        current_app.logger.error("Gagal memuat skenario: %s", err)
        return jsonify({"status": "error", "message": "Skenario tidak dapat dimuat."}), 500

    payload = request.get_json(silent=True)
    valid, pesan = validate_submission_payload(payload, {sc["id"] for sc in scenarios})
    if not valid:
        return jsonify({"status": "fail", "message": pesan}), 400

    kode = payload["participant_code"]
    try:
        decisions = process_all_decisions(scenarios, payload["answers"])
    except ValueError as err:
        return jsonify({"status": "fail", "message": str(err)}), 400

    if not pakai_kode(kode):
        return jsonify({"status": "fail", "message": "Kode peserta tidak berlaku. Muat ulang halaman."}), 403

    scorecard = calculate_scorecard(decisions)
    scorecard["rekomendasi"] = get_recommendation(scorecard["area_terlemah"])
    scorecard["alasan"] = susun_alasan(scorecard["area_terlemah"], decisions)
    # [REVISI 3] aturan tampilan hasil ditentukan di backend
    scorecard["kalimat_penutup"] = pilih_kalimat_penutup(scorecard["total_skor_rounded"])
    scorecard["area_hampir_sempurna"] = area_hampir_sempurna(scorecard["area_terlemah"], scorecard["skor_area"])

    try:
        save_assessment_log(kode, scorecard, decisions)
    except OSError as err:
        # Hasil tetap ditampilkan ke peserta; pemilik melihat masalah ini di terminal server
        current_app.logger.error("Gagal menulis log: %s", err)
    print_terminal_log(kode, scorecard, decisions)

    return jsonify({
        "status": "success",
        "participant_code": kode,
        "data": scorecard,
        "review": susun_review(scenarios, decisions),
    })
