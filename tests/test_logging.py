import csv
import os
import stat
import tempfile
import unittest
from pathlib import Path

import helpers  # noqa: F401
from core import logger
from core.logger import buat_kode_peserta, save_assessment_log

SCORECARD = {
    "total_skor": 85.0,
    "kategori": "Baik",
    "area_terlemah": "Update",
    "skor_area": {"MFA": 100, "Password": 80, "Backup": 80, "Message Handling": 80, "Update": 60},
}
DECISIONS = [{"scenario_id": "P01", "choice": "D"}, {"scenario_id": "P02", "choice": "C"}]


class TestLogging(unittest.TestCase):
    def setUp(self):
        logger._kode_terakhir = 0

    def test_tulis_log(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "log" / "hasil.csv"
            save_assessment_log("P07", SCORECARD, DECISIONS, csv_path=path)
            save_assessment_log("P08", SCORECARD, DECISIONS, csv_path=path)
            with open(path, encoding="utf-8", newline="") as f:
                rows = list(csv.reader(f))
            self.assertEqual(len(rows), 3)  # header + 2 baris, header tidak diulang
            self.assertEqual(rows[1][1], "P07")
            self.assertEqual(rows[1][-1], "P01:D;P02:C")

    def test_izin_640(self):
        if os.name != "posix":
            self.skipTest("izin Unix")
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "hasil.csv"
            save_assessment_log("P01", SCORECARD, DECISIONS, csv_path=path)
            self.assertEqual(stat.S_IMODE(path.stat().st_mode), 0o640)

    def test_kode_bukan_pseudonim_ditolak(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "hasil.csv"
            for buruk in ["Budi", "P1", "P00", "P100", "p01", "=1+1", "P01\n", ""]:
                with self.assertRaises(ValueError, msg=repr(buruk)):
                    save_assessment_log(buruk, SCORECARD, DECISIONS, csv_path=path)
            self.assertFalse(path.exists())

    def test_kode_peserta_berurutan(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "hasil.csv"
            self.assertEqual(buat_kode_peserta(path), "P01")
            self.assertEqual(buat_kode_peserta(path), "P02")
            save_assessment_log("P05", SCORECARD, DECISIONS, csv_path=path)
            self.assertEqual(buat_kode_peserta(path), "P06")

    def test_kode_habis(self):
        with tempfile.TemporaryDirectory() as tmp:
            logger._kode_terakhir = 99
            with self.assertRaises(ValueError):
                buat_kode_peserta(Path(tmp) / "hasil.csv")


if __name__ == "__main__":
    unittest.main()
