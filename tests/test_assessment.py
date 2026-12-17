import tempfile
import unittest
from pathlib import Path

import helpers  # noqa: F401
from core.decision import process_all_decisions, process_participant_decision
from core.feedback import susun_alasan, susun_review
from core.scenario import load_scenarios, public_scenario


class TestAssessment(unittest.TestCase):
    def setUp(self):
        self.scenarios = load_scenarios()

    def jawab(self, pilihan, ubah=None):
        data = [{"scenario_id": sc["id"], "choice": pilihan} for sc in self.scenarios]
        return ubah(data) if ubah else data

    def test_jumlah_dan_sebaran_skenario(self):
        self.assertEqual(len(self.scenarios), 15)
        per_area = {}
        for sc in self.scenarios:
            per_area[sc["area"]] = per_area.get(sc["area"], 0) + 1
        self.assertEqual(set(per_area.values()), {3})

    def test_satu_pilihan_safe_per_skenario(self):
        for sc in self.scenarios:
            self.assertTrue(any(o["indicator"] == "SAFE" for o in sc["options"]), sc["id"])

    def test_keputusan_normal(self):
        p01 = self.scenarios[0]
        self.assertEqual(process_participant_decision(p01, "B")["points"], 5)
        self.assertEqual(process_participant_decision(p01, "a")["points"], 0)

    def test_pilihan_aneh_ditolak(self):
        for aneh in ["E", "", "AB", "1"]:
            with self.assertRaises(ValueError):
                process_participant_decision(self.scenarios[0], aneh)

    def test_skenario_ganda_ditolak(self):
        def dobel(data):
            return [data[0]] * 15
        with self.assertRaises(ValueError):
            process_all_decisions(self.scenarios, self.jawab("A", dobel))

    def test_skenario_kurang_ditolak(self):
        with self.assertRaises(ValueError):
            process_all_decisions(self.scenarios, self.jawab("A")[:14])

    def test_hasil_urut_sesuai_csv(self):
        acak = list(reversed(self.jawab("A")))
        hasil = process_all_decisions(self.scenarios, acak)
        self.assertEqual([d["scenario_id"] for d in hasil], [sc["id"] for sc in self.scenarios])

    def test_skenario_publik_tanpa_jawaban(self):
        publik = public_scenario(self.scenarios[0])
        self.assertNotIn("explanation", publik)
        for opt in publik["options"]:
            self.assertNotIn("indicator", opt)

    def test_alasan_dan_review(self):
        hasil = process_all_decisions(self.scenarios, self.jawab("A"))
        alasan = susun_alasan("MFA", hasil)
        self.assertEqual(len(alasan), 2)
        self.assertEqual(susun_alasan("tidak ada", hasil), [])
        review = susun_review(self.scenarios, hasil)
        self.assertEqual(len(review), 15)
        self.assertEqual(review[0]["indicator"], "HIGH_RISK")

    def test_berkas_tidak_ada(self):
        with self.assertRaises(FileNotFoundError):
            load_scenarios(Path("tidak-ada.csv"))

    def test_baris_rusak_dilewati_lalu_gagal_hitung(self):
        asli = (Path(__file__).resolve().parent.parent / "data" / "scenarios.csv").read_text(encoding="utf-8")
        baris = asli.splitlines()
        baris[2] = "RUSAK,MFA"  # kolom kurang
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "s.csv"
            path.write_text("\n".join(baris), encoding="utf-8")
            with self.assertRaises(ValueError):
                load_scenarios(path)


if __name__ == "__main__":
    unittest.main()
