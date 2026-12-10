import csv
import tempfile
import unittest
from pathlib import Path

import helpers  # noqa: F401
from core.analysis import baca_log, cek_anonim, ringkasan_log
from core.logger import KOLOM_LOG
from core.scenario import load_scenarios


def baris(kode, total, kategori, lemah, ringkas):
    row = dict.fromkeys(KOLOM_LOG, "0")
    row.update(participant_code=kode, total_score=str(total), category=kategori,
               weakest_area=lemah, answers_summary=ringkas)
    return row


class TestAnalysis(unittest.TestCase):
    def setUp(self):
        self.scenarios = load_scenarios()

    def test_log_belum_ada(self):
        self.assertEqual(baca_log(Path("tidak-ada.csv")), [])

    def test_ringkasan(self):
        # P01: A (HIGH_RISK), P02: C (LOW_RISK), M01: B (HIGH_RISK)
        rows = [
            baris("P01", 40, "Berisiko Tinggi", "MFA", "P01:A;P02:C;M01:B"),
            baris("P02", 80, "Baik", "Update", "P01:D;P02:C;M01:B"),
        ]
        hasil = ringkasan_log(rows, self.scenarios)
        self.assertEqual(hasil["jumlah_peserta"], 2)
        self.assertEqual(hasil["rata_rata"], 60.0)
        self.assertEqual(hasil["tidak_aman"], {"M01": 2, "P01": 1})
        self.assertEqual(hasil["pola_terbanyak"][0], ("M01-B", 2))

    def test_ringkasan_log_rusak_tidak_crash(self):
        rows = [baris("P01", "abc", "?", "?", "???"), baris("P02", 50, "Berisiko Tinggi", "MFA", "P01:Z;;rusak")]
        hasil = ringkasan_log(rows, self.scenarios)
        self.assertEqual(hasil["jumlah_peserta"], 1)
        self.assertEqual(hasil["pola_terbanyak"], [])

    def test_cek_anonim(self):
        rows = [baris("P01", 1, "a", "b", ""), baris("Budi", 1, "a", "b", ""), baris("P1", 1, "a", "b", "")]
        self.assertEqual(cek_anonim(rows), [(3, "Budi"), (4, "P1")])

    def test_baca_log_dari_berkas(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "h.csv"
            with open(path, "w", encoding="utf-8", newline="") as f:
                w = csv.DictWriter(f, fieldnames=KOLOM_LOG)
                w.writeheader()
                w.writerow(baris("P01", 70, "Cukup", "Backup", "P01:D"))
            self.assertEqual(len(baca_log(path)), 1)


if __name__ == "__main__":
    unittest.main()
