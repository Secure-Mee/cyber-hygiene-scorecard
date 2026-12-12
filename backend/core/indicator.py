from typing import Any, Dict

from config import INDICATOR_VALUES


def get_indicator_for_choice(scenario: Dict[str, Any], choice: str) -> str:
    """Mengambil indikator (SAFE, LOW_RISK, RISKY, HIGH_RISK) dari pilihan A-D."""
    for opt in scenario["options"]:
        if opt["label"] == choice:
            return opt["indicator"]
    raise ValueError(f"Pilihan tidak valid untuk skenario {scenario['id']}")


def get_points_for_indicator(indicator: str) -> int:
    """Mengubah indikator menjadi poin."""
    if indicator not in INDICATOR_VALUES:
        raise ValueError("Indikator tidak dikenal")
    return INDICATOR_VALUES[indicator]
