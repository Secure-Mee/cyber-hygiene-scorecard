import unittest

import helpers  # noqa: F401  (mengatur sys.path)
from core.scoring import calculate_scorecard, cari_area_terlemah, tentukan_kategori

SEMUA = {"MFA": 5, "Password": 5, "Backup": 5, "Message Handling": 5, "Update": 5}


class TestScoring(unittest.TestCase):
    def test_nilai_sempurna(self):
        hasil = calculate_scorecard(helpers.keputusan(SEMUA))
        self.assertEqual(hasil["total_skor_rounded"], 100)
        self.assertEqual(hasil["kategori"], "Baik")
        self.assertEqual(hasil["area_terlemah"], "tidak ada")

    def test_nilai_nol(self):
        hasil = calculate_scorecard(helpers.keputusan({a: 0 for a in SEMUA}))
        self.assertEqual(hasil["total_skor_rounded"], 0)
        self.assertEqual(hasil["kategori"], "Berisiko Tinggi")
        self.assertEqual(hasil["area_terlemah"], "MFA")  # seri semua: bobot terbesar

    def test_bobot_dihitung(self):
        # Hanya MFA (bobot 25) sempurna -> total 25
        poin = {a: 0 for a in SEMUA}
        poin["MFA"] = 5
        self.assertEqual(calculate_scorecard(helpers.keputusan(poin))["total_skor_rounded"], 25)

    def test_tiebreaker_bobot(self):
        poin = dict(SEMUA, Password=0, Update=0)
        self.assertEqual(calculate_scorecard(helpers.keputusan(poin))["area_terlemah"], "Password")

    def test_area_terlemah_poin_terkecil(self):
        poin = {a: 15 for a in SEMUA}
        poin["Backup"] = 3
        self.assertEqual(cari_area_terlemah(poin), "Backup")

    def test_batas_kategori(self):
        self.assertEqual(tentukan_kategori(80)[0], "Baik")
        self.assertEqual(tentukan_kategori(79)[0], "Cukup")
        self.assertEqual(tentukan_kategori(60)[0], "Cukup")
        self.assertEqual(tentukan_kategori(59)[0], "Rentan")
        self.assertEqual(tentukan_kategori(40)[0], "Rentan")
        self.assertEqual(tentukan_kategori(39)[0], "Berisiko Tinggi")
        self.assertEqual(tentukan_kategori(0)[0], "Berisiko Tinggi")

    def test_kategori_sesuai_angka_tampil(self):
        # total 79.67 tampil sebagai 80 -> harus kategori Baik, bukan Cukup
        poin = {"MFA": 4, "Password": 4, "Backup": 4, "Message Handling": 4, "Update": 4}
        hasil = calculate_scorecard(helpers.keputusan(poin))  # 12/15 = 80% tiap area
        self.assertEqual(hasil["total_skor_rounded"], 80)
        self.assertEqual(hasil["kategori"], "Baik")
        campur = calculate_scorecard(helpers.keputusan(dict(poin, Update=2)))
        self.assertEqual(campur["total_skor_rounded"], round(campur["total_skor"]))


if __name__ == "__main__":
    unittest.main()
