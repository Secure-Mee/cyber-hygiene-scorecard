import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR / "backend"))

AREAS = ["MFA", "Password", "Backup", "Message Handling", "Update"]


def keputusan(poin_per_area):
    """Membuat 15 keputusan palsu: tiga per area, tiap skenario bernilai poin yang sama."""
    out = []
    for area in AREAS:
        for i in range(3):
            out.append({
                "scenario_id": f"{area[:1]}{i + 1}",
                "area": area,
                "choice": "D",
                "indicator": "X",
                "points": poin_per_area[area],
            })
    return out
