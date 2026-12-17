import unittest

import helpers  # noqa: F401
from core.scenario import load_scenarios
from utils.validators import kode_valid, validate_submission_payload


class TestValidators(unittest.TestCase):
    def setUp(self):
        self.ids = [sc["id"] for sc in load_scenarios()]

    def payload(self, **ubah):
        data = {
            "participant_code": "P01",
            "answers": [{"scenario_id": i, "choice": "D"} for i in self.ids],
        }
        data.update(ubah)
        return data

    def cek(self, data):
        return validate_submission_payload(data, set(self.ids))

    def test_payload_normal(self):
        self.assertEqual(self.cek(self.payload()), (True, None))

    def test_kode(self):
        for sah in ["P01", "P09", "P10", "P99"]:
            self.assertTrue(kode_valid(sah))
        for buruk in ["P00", "P100", "P1", "p01", "Budi", " P01", "P01\n", None, 1]:
            self.assertFalse(kode_valid(buruk), repr(buruk))

    def test_payload_aneh(self):
        buruk = [
            None, [], "teks", {},
            self.payload(participant_code="Budi"),
            self.payload(answers="x"),
            self.payload(answers=[]),
            self.payload(answers=self.payload()["answers"][:14]),
            self.payload(answers=[{"scenario_id": self.ids[0], "choice": "D"}] * 15),
            self.payload(answers=[{"scenario_id": 1, "choice": "D"}] * 15),
            self.payload(answers=[{"scenario_id": i, "choice": "Z"} for i in self.ids]),
            self.payload(answers=[{"scenario_id": i, "choice": 1} for i in self.ids]),
            self.payload(answers=[{"scenario_id": "X99", "choice": "A"} for _ in self.ids]),
            self.payload(answers=["A"] * 15),
        ]
        for data in buruk:
            self.assertFalse(self.cek(data)[0], repr(data)[:80])


if __name__ == "__main__":
    unittest.main()
