"""Pengaturan terpusat: jalur berkas, bobot area, nilai indikator, dan ambang kategori."""
import os
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
LOG_DIR = BASE_DIR / "log"

SCENARIOS_CSV_PATH = DATA_DIR / "scenarios.csv"
LOG_CSV_PATH = LOG_DIR / "hasil_uji.csv"

# Lima area penilaian dan bobotnya (total 100)
AREAS = ["MFA", "Password", "Backup", "Message Handling", "Update"]
AREA_WEIGHTS = {
    "MFA": 25,
    "Password": 20,
    "Backup": 20,
    "Message Handling": 20,
    "Update": 15,
}

# Poin tiap indikator keamanan
INDICATOR_VALUES = {
    "SAFE": 5,
    "LOW_RISK": 4,
    "RISKY": 2,
    "HIGH_RISK": 0,
}
INDIKATOR_TIDAK_AMAN = ("RISKY", "HIGH_RISK")

JUMLAH_SKENARIO = 15
SKENARIO_PER_AREA = 3
MAKS_POIN_SKENARIO = max(INDICATOR_VALUES.values())
MAKS_POIN_AREA = SKENARIO_PER_AREA * MAKS_POIN_SKENARIO  # 15

# Ambang kategori pada total skor yang sudah dibulatkan
BATAS_BAIK = 80
BATAS_CUKUP = 60
BATAS_RENTAN = 40

# [REVISI 3] Area terlemah dengan skor (dibulatkan) minimal ini dianggap hampir sempurna
BATAS_AREA_HAMPIR_SEMPURNA = 90

# [REVISI 4] Kalimat penutup per kategori skor (batasnya memakai BATAS_BAIK/CUKUP/RENTAN)
KALIMAT_PENUTUP = {
    "Baik": "Kebiasaan amanmu keren, pertahankan ya!",
    "Cukup": "Tetap Semangat Yah!",
    "Rentan": "Pelan-pelan, mulai dari satu kebiasaan ya!",
    "Berisiko Tinggi": "Yuk mulai sekarang, amankan MFA dan password dulu!",
}

# Kode peserta anonim: P01 sampai P99
KODE_PESERTA_POLA = re.compile(r"P(0[1-9]|[1-9][0-9])")
KODE_PESERTA_MAKS = 99

PILIHAN = ("A", "B", "C", "D")

# Tipe tampilan simulasi yang dikenali frontend (SimulationMockup.tsx)
SIMULATION_TYPES = (
    "portal", "breach", "chat", "mfa_prompt", "push_prompt", "incoming_call",
    "popup_warning", "system_update", "app_eol", "file_backup", "external_disk",
    "ransomware", "phishing_sms", "courier_chat", "phishing_email",
)

RECOMMENDATION_TEMPLATES = {
    "MFA": "Aktifkan MFA pada akun email dan media sosial, dan gunakan aplikasi authenticator bila tersedia.",
    "Password": "Gunakan password unik di setiap akun dan simpan di password manager.",
    "Backup": "Cadangkan berkas penting secara rutin ke cloud atau drive eksternal.",
    "Message Handling": "Jangan klik tautan dari pesan mendesak sebelum memeriksa pengirimnya.",
    "Update": "Aktifkan pembaruan otomatis dan pasang update hanya dari sumber resmi.",
}
REKOMENDASI_SEMPURNA = "Pertahankan kebiasaan amanmu dan tetap perbarui secara berkala."

# Pengaturan server (bisa diubah lewat environment variable)
API_HOST = os.environ.get("FLASK_HOST", "127.0.0.1")
API_PORT = int(os.environ.get("FLASK_PORT", "5000"))
MAX_REQUEST_BYTES = 16 * 1024
