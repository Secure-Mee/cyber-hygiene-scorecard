from flask import Blueprint, current_app, jsonify

from core.web_participant import buat_kode_peserta_website
from core.scenario import load_scenarios, public_scenario

assessment_bp = Blueprint("assessment", __name__, url_prefix="/api")


@assessment_bp.get("/scenarios")
def get_scenarios():
    """15 skenario dari data/scenarios.csv, tanpa indikator dan penjelasan."""
    try:
        scenarios = load_scenarios()
    except (OSError, ValueError) as err:
        current_app.logger.error("Gagal memuat skenario: %s", err)
        return jsonify({"status": "error", "message": "Skenario tidak dapat dimuat."}), 500
    return jsonify({
        "status": "success",
        "count": len(scenarios),
        "data": [public_scenario(sc) for sc in scenarios],
    })


@assessment_bp.post("/participant")
def new_participant():
    """Membuat kode peserta anonim berikutnya melalui Supabase."""
    try:
        kode = buat_kode_peserta_website()
    except Exception:
        current_app.logger.exception(
            "Gagal membuat kode peserta melalui Supabase"
        )
        return jsonify({
            "status": "error",
            "message": "Kode peserta tidak dapat dibuat."
        }), 500

    return jsonify({
        "status": "success",
        "participant_code": kode
    })