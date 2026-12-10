import csv
import json
from pathlib import Path
from typing import Any, Dict, List, Optional

from config import (
    AREAS,
    INDICATOR_VALUES,
    JUMLAH_SKENARIO,
    PILIHAN,
    SCENARIOS_CSV_PATH,
    SIMULATION_TYPES,
    SKENARIO_PER_AREA,
)


def _teks(row: Dict[str, Optional[str]], kolom: str, wajib: bool = True) -> str:
    nilai = row.get(kolom)
    if nilai is None:
        raise ValueError(f"kolom '{kolom}' tidak ada")
    nilai = nilai.strip()
    if wajib and not nilai:
        raise ValueError(f"kolom '{kolom}' kosong")
    return nilai


def _baca_meta(teks: str) -> Dict[str, str]:
    if not teks:
        return {}
    meta = json.loads(teks)
    if not isinstance(meta, dict) or not all(
        isinstance(k, str) and isinstance(v, str) for k, v in meta.items()
    ):
        raise ValueError("sim_meta harus objek JSON berisi teks")
    return meta


def _proses_baris(row: Dict[str, Optional[str]]) -> Dict[str, Any]:
    area = _teks(row, "area")
    if area not in AREAS:
        raise ValueError(f"area '{area}' tidak dikenal")

    options = []
    for label in PILIHAN:
        indikator = _teks(row, f"indicator_{label.lower()}")
        if indikator not in INDICATOR_VALUES:
            raise ValueError(f"indikator '{indikator}' tidak dikenal")
        options.append({
            "label": label,
            "text": _teks(row, f"option_{label.lower()}"),
            "indicator": indikator,
        })
    if not any(o["indicator"] == "SAFE" for o in options):
        raise ValueError("tidak ada pilihan SAFE")

    sim_type = _teks(row, "sim_type")
    if sim_type not in SIMULATION_TYPES:
        raise ValueError(f"sim_type '{sim_type}' tidak dikenal")

    return {
        "id": _teks(row, "id"),
        "area": area,
        "question": _teks(row, "question"),
        "options": options,
        "explanation": _teks(row, "explanation"),
        "simulation": {
            "type": sim_type,
            "title": _teks(row, "sim_title", wajib=False),
            "subtitle": _teks(row, "sim_subtitle", wajib=False),
            "content": _teks(row, "sim_content", wajib=False),
            "meta": _baca_meta(_teks(row, "sim_meta", wajib=False)),
        },
    }


def load_scenarios(csv_path: Optional[Path] = None) -> List[Dict[str, Any]]:
    """
    Membaca skenario dari data/scenarios.csv.
    Baris rusak dilewati dengan pemberitahuan; setelah itu jumlahnya harus
    tepat 15 skenario (3 per area) dengan ID unik.
    """
    path = Path(csv_path) if csv_path else SCENARIOS_CSV_PATH
    if not path.exists():
        raise FileNotFoundError(f"File skenario tidak ditemukan di {path}")

    scenarios: List[Dict[str, Any]] = []
    with open(path, mode="r", encoding="utf-8-sig", newline="") as f:
        for no, row in enumerate(csv.DictReader(f), start=2):
            try:
                scenarios.append(_proses_baris(row))
            except (ValueError, json.JSONDecodeError) as err:
                print(f"Baris {no} di {path.name} dilewati: {err}")

    ids = [sc["id"] for sc in scenarios]
    if len(set(ids)) != len(ids):
        raise ValueError("ID skenario harus unik")
    if len(scenarios) != JUMLAH_SKENARIO:
        raise ValueError(f"Jumlah skenario harus {JUMLAH_SKENARIO}, ditemukan {len(scenarios)}")

    per_area: Dict[str, int] = {}
    for sc in scenarios:
        per_area[sc["area"]] = per_area.get(sc["area"], 0) + 1
    for area in AREAS:
        if per_area.get(area, 0) != SKENARIO_PER_AREA:
            raise ValueError(
                f"Area '{area}' harus punya {SKENARIO_PER_AREA} skenario, ditemukan {per_area.get(area, 0)}"
            )
    return scenarios


def public_scenario(scenario: Dict[str, Any]) -> Dict[str, Any]:
    """
    Versi skenario untuk dikirim ke browser: tanpa indikator dan penjelasan,
    agar jawaban 'aman' tidak terlihat sebelum peserta memilih.
    """
    return {
        "id": scenario["id"],
        "area": scenario["area"],
        "question": scenario["question"],
        "options": [{"label": o["label"], "text": o["text"]} for o in scenario["options"]],
        "simulation": scenario["simulation"],
    }
