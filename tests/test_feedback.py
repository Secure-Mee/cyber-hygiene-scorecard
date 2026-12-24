# [REVISI 3] Tes kalimat penutup dan penanda area hampir sempurna
import unittest

import helpers  # noqa: F401  (mengatur sys.path)
from core.feedback import area_hampir_sempurna, pilih_kalimat_penutup


class TestFeedback(unittest.TestCase):
    def test_batas_kalimat_penutup(self):
        baik = "Kebiasaan amanmu keren, pertahankan ya!"
        cukup = "Tetap Semangat Yah!"
        rentan = "Pelan-pelan, mulai dari satu kebiasaan ya!"
        tinggi = "Yuk mulai sekarang, amankan MFA dan password dulu!"
        kasus = {100: baik, 80: baik, 79: cukup, 60: cukup,
                 59: rentan, 40: rentan, 39: tinggi, 0: tinggi}
        for skor, kalimat in kasus.items():
            with self.subTest(skor=skor):
                self.assertEqual(pilih_kalimat_penutup(skor), kalimat)

    def test_batas_area_hampir_sempurna(self):
        for skor, hasil in ((93.33, True), (90, True), (89.5, True), (89, False), (86.67, False)):
            with self.subTest(skor=skor):
                self.assertIs(area_hampir_sempurna("MFA", {"MFA": skor}), hasil)

    def test_tanpa_area_terlemah(self):
        self.assertIs(area_hampir_sempurna("tidak ada", {}), True)


if __name__ == "__main__":
    unittest.main()
