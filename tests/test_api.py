import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import helpers  # noqa: F401
from app import create_app
from core import logger
from core.scenario import load_scenarios


class TestApi(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.log_path = Path(self.tmp.name) / "hasil.csv"
        patcher = mock.patch.object(logger, "LOG_CSV_PATH", self.log_path)
        patcher.start()
        self.addCleanup(patcher.stop)
        self.addCleanup(self.tmp.cleanup)
        logger._kode_terakhir = 0
        logger._kode_terbit.clear()
        self.client = create_app().test_client()
        self.scenarios = load_scenarios()

    def jawaban(self, pilihan="SAFE"):
        """pilihan 'SAFE' = pilihan paling aman tiap skenario; selain itu satu huruf untuk semua."""
        out = []
        for sc in self.scenarios:
            if pilihan == "SAFE":
                huruf = next(o["label"] for o in sc["options"] if o["indicator"] == "SAFE")
            else:
                huruf = pilihan
            out.append({"scenario_id": sc["id"], "choice": huruf})
        return out

    def kirim(self, payload):
        return self.client.post("/api/submit", json=payload)

    def test_health(self):
        self.assertEqual(self.client.get("/api/health").status_code, 200)

    def test_scenarios_tanpa_jawaban(self):
        res = self.client.get("/api/scenarios")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()["data"]
        self.assertEqual(len(data), 15)
        teks = json.dumps(data)
        self.assertNotIn("indicator", teks)
        self.assertNotIn("explanation", teks)
        self.assertIn("simulation", data[0])

    def test_kode_peserta_berurutan(self):
        a = self.client.post("/api/participant").get_json()["participant_code"]
        b = self.client.post("/api/participant").get_json()["participant_code"]
        self.assertEqual((a, b), ("P01", "P02"))

    def test_submit_normal(self):
        res = self.kirim({"participant_code": self.ambil_kode(), "answers": self.jawaban()})
        self.assertEqual(res.status_code, 200)
        body = res.get_json()
        self.assertEqual(body["data"]["total_skor_rounded"], 100)
        self.assertEqual(body["data"]["kategori"], "Baik")
        self.assertEqual(len(body["review"]), 15)
        # [REVISI 3]
        self.assertEqual(body["data"]["kalimat_penutup"], "Kebiasaan amanmu keren, pertahankan ya!")
        self.assertIs(body["data"]["area_hampir_sempurna"], True)
        self.assertEqual(len(self.log_path.read_text(encoding="utf-8").strip().splitlines()), 2)

    def test_submit_terburuk(self):
        body = self.kirim({"participant_code": self.ambil_kode(), "answers": self.jawaban("A")}).get_json()
        self.assertEqual(body["data"]["kategori"], "Berisiko Tinggi")
        self.assertTrue(body["data"]["alasan"])

    def test_submit_ditolak_dan_tidak_masuk_log(self):
        buruk = [
            {"participant_code": "Budi", "answers": self.jawaban()},
            {"participant_code": "P01", "answers": self.jawaban()[:3]},
            {"participant_code": "P01", "answers": [self.jawaban()[0]] * 15},
            {"participant_code": "P01", "answers": self.jawaban("Z")},
            {"participant_code": "P01"},
            [],
        ]
        for payload in buruk:
            res = self.kirim(payload)
            self.assertEqual(res.status_code, 400, str(payload)[:60])
            self.assertNotIn("Traceback", res.get_data(as_text=True))
        self.assertFalse(self.log_path.exists())

    def ambil_kode(self):
        return self.client.post("/api/participant").get_json()["participant_code"]

    def test_kode_tidak_diterbitkan_ditolak(self):
        res = self.kirim({"participant_code": "P99", "answers": self.jawaban()})
        self.assertEqual(res.status_code, 403)
        self.assertFalse(self.log_path.exists())

    def test_kode_hanya_sekali_pakai(self):
        payload = {"participant_code": self.ambil_kode(), "answers": self.jawaban()}
        self.assertEqual(self.kirim(payload).status_code, 200)
        self.assertEqual(self.kirim(payload).status_code, 403)

    def test_bukan_json(self):
        res = self.client.post("/api/submit", data="bukan json", content_type="text/plain")
        self.assertEqual(res.status_code, 400)

    def test_payload_terlalu_besar(self):
        res = self.client.post("/api/submit", data="x" * 40000, content_type="application/json")
        self.assertEqual(res.status_code, 413)

    def test_halaman_tak_dikenal_dan_header(self):
        res = self.client.get("/api/owner/logs")
        self.assertEqual(res.status_code, 404)
        self.assertEqual(res.headers["X-Content-Type-Options"], "nosniff")


if __name__ == "__main__":
    unittest.main()
