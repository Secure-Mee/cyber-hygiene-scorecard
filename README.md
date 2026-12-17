# Secure.me - Cyber Hygiene Scorecard

Aplikasi awareness untuk Mini PBL *Build Cybersecurity for Humans* (Rekayasa Keamanan Siber, Polibatam).
Peserta menjawab 15 skenario simulasi (5 area x 3 skenario). Server menghitung skor berbobot per area,
menentukan kategori, area terlemah, alasan, dan rekomendasi, lalu mencatat hasilnya ke log anonim.

Tidak ada data asli yang diminta: semua skenario dummy, peserta hanya dikenali lewat kode `P01`-`P99`.

## Pembagian tugas frontend dan backend

| Bagian | Tugas |
|---|---|
| Backend (Flask, `backend/`) | membaca skenario dari CSV, membuat kode peserta, validasi masukan, indikator, skor, kategori, rekomendasi, log anonim |
| Frontend (React, `src/`) | hanya menampilkan data dari backend dan mengirim pilihan A-D; tidak ada skenario atau rumus skor di frontend |

Alur: `Browser (localhost:3000)` -> proxy Vite `/api` -> `Flask (127.0.0.1:5000)`.
Mode terminal (`backend/main.py`) memakai modul `core/` yang sama.

## Struktur folder

```
secure-me/
├── backend/
│   ├── app.py              # server Flask
│   ├── main.py             # mode terminal: menu, assessment, ringkasan log
│   ├── config.py           # bobot, poin indikator, ambang kategori, jalur berkas
│   ├── core/               # scenario, indicator, decision, scoring, feedback, logger, analysis
│   ├── routes/             # endpoint /api/scenarios, /api/participant, /api/submit
│   └── utils/validators.py # validasi kode peserta dan payload
├── data/scenarios.csv      # 15 skenario dummy (teks, indikator, penjelasan, data simulasi)
├── log/hasil_uji.csv       # log anonim (dibuat otomatis)
├── docs/                   # flowchart.png, pseudocode.txt
├── scripts/linux_check.sh  # integrasi Linux: permission, grep, wc, sha256sum
├── tests/                  # 40 unit test
├── src/                    # frontend React (pages, components, services/api.ts, types)
└── public/flowchart.png
```

## Menjalankan dengan Docker

Prasyarat: Docker dan Docker Compose. Dari folder proyek:

```bash
docker compose up --build
```

Buka **http://localhost:3000**. nginx menyajikan frontend dan meneruskan `/api` ke backend Flask (gunicorn) di jaringan internal; port backend tidak dibuka ke host.

- Hentikan: `docker compose down` (log tetap tersimpan di volume `secureme-log`).
- Ambil log hasil uji: `docker compose cp backend:/app/log/hasil_uji.csv .`
- Ganti port host: ubah `"3000:80"` di `docker-compose.yml`.

## Menjalankan di VS Code (lokal)

Prasyarat: **Node.js 22 LTS** dan **Python 3.10+**. Di Windows pakai `python`; di Linux/WSL/macOS pakai `python3`.

1. Buka folder `secure-me` di VS Code (`File > Open Folder`), lalu buka dua terminal (`Terminal > New Terminal`).
2. **Terminal 1 - backend:**
   ```bash
   python -m venv .venv
   # Windows PowerShell:  .venv\Scripts\Activate.ps1
   # Linux/WSL/macOS:     source .venv/bin/activate
   pip install -r requirements.txt
   python backend/app.py
   ```
   Tunggu tulisan `Secure.me API berjalan di http://127.0.0.1:5000`. Biarkan terminal ini tetap terbuka:
   hasil setiap peserta tampil di sini.
3. **Terminal 2 - frontend:**
   ```bash
   npm install
   npm run dev
   ```
4. Buka **http://localhost:3000** di browser.

Tips VS Code: `Ctrl+Shift+P` > *Python: Select Interpreter* > pilih `.venv`.
Jika PowerShell menolak mengaktifkan venv: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
Jika muncul pesan "Server backend tidak merespons", backend di Terminal 1 belum jalan.

Port bisa diubah lewat environment variable `FLASK_HOST` dan `FLASK_PORT`; sesuaikan juga
`target` proxy di `vite.config.ts`.

### Perintah lain

```bash
python -m unittest discover tests     # jalankan semua tes backend
python backend/main.py                # versi terminal (menu 1/2/0)
npm run lint                          # cek tipe TypeScript
npm run build                         # build frontend ke dist/
```

## Aturan penilaian

| Indikator | Poin | | Area | Bobot |
|---|---|---|---|---|
| SAFE | 5 | | MFA | 25% |
| LOW_RISK | 4 | | Password | 20% |
| RISKY | 2 | | Backup | 20% |
| HIGH_RISK | 0 | | Message Handling | 20% |
| | | | Update | 15% |

- Skor area = poin area / 15 x 100
- Total = jumlah (skor area x bobot / 100), dibulatkan; kategori ditentukan dari angka bulat yang tampil
- Kategori: **Baik** (80-100), **Cukup** (60-79), **Rentan** (40-59), **Berisiko Tinggi** (0-39)
- Area terlemah = poin terkecil; bila seri, area dengan bobot terbesar; bila semua sempurna: "tidak ada"
- Feedback berisi hasil, alasan (jawaban di area terlemah yang belum SAFE), dan saran

Bobot MFA dan Password dibuat lebih besar karena dampak pengambilalihan akun paling besar.
Tulis alasan bobot dan ambang ini di laporan (bagian e) sesuai analisis DKS kelompok.

## API

| Endpoint | Fungsi |
|---|---|
| `GET /api/health` | cek server |
| `POST /api/participant` | kode peserta anonim berikutnya |
| `GET /api/scenarios` | 15 skenario, **tanpa** indikator dan penjelasan |
| `POST /api/submit` | `{participant_code, answers:[{scenario_id, choice}]}` -> skor, rekomendasi, review |

## Integrasi Linux

Log `log/hasil_uji.csv` dibuat dengan izin `640` oleh program, lalu diperiksa dengan perintah Linux:

```bash
bash scripts/linux_check.sh
```

Isinya: `id`, `chmod 640` + `ls -l` (kerahasiaan log), `wc -l`, `grep -v -E` (memastikan semua kode
peserta pseudonim), `cut | sort | uniq -c` (rekap area terlemah dan kategori), `sha256sum` dan
`sha256sum -c` (bukti log tidak berubah setelah dianalisis). Di Windows jalankan lewat WSL atau Git Bash.

Kenapa relevan: log berisi hasil uji pengguna, jadi izin berkas menjaga confidentiality dan hash menjaga integrity.

## Keamanan yang diterapkan

- Skor dihitung di server dari CSV; klien hanya mengirim pilihan A-D dan tidak bisa memalsukan poin
- Payload divalidasi ketat: 15 jawaban, ID skenario unik dan dikenal, pilihan A-D, maksimum 16 KB
- Kode peserta wajib `P01`-`P99` (nama atau NIM ditolak); kode dibuat server secara berurutan
- Indikator dan penjelasan tidak dikirim sebelum peserta selesai menjawab
- Pesan kesalahan generik (tanpa detail internal); header `nosniff` dan `no-store`
- Server hanya mendengarkan `127.0.0.1`; tidak ada CORS terbuka karena frontend memakai proxy
- Tidak ada endpoint untuk membaca log lewat web; log dibaca lewat terminal/Linux

## Kesesuaian dengan syarat minimum Alpro

| Syarat | Bukti |
|---|---|
| Logika scoring + feedback yang bisa dijelaskan | `core/scoring.py`, `core/feedback.py`, aturan di atas |
| Skenario dummy dibaca dari berkas | `data/scenarios.csv`, `core/scenario.py` (`open()`) |
| Minimal 5 fungsi buatan sendiri | `load_scenarios`, `process_all_decisions`, `calculate_scorecard`, `susun_alasan`, `save_assessment_log`, dan lainnya |
| Minimal satu list dan satu dictionary | `scenarios` (list of dict), `AREA_WEIGHTS`, `INDICATOR_VALUES` |
| Validasi masukan + try/except | `utils/validators.py`, `minta_pilihan()` di `main.py`, `FileNotFoundError` di `load_scenarios` |
| Log anonim P01, P02, ... | `core/logger.py`, `log/hasil_uji.csv` |
| Menu CLI | `backend/main.py` |
| Flowchart/pseudocode cocok dengan kode | `docs/flowchart.png`, `docs/pseudocode.txt` |
| Integrasi Linux | `scripts/linux_check.sh`, izin 640 di `core/logger.py` |

## Keterbatasan

- Bobot dan ambang dibuat tim, belum diuji terhadap data pengguna nyata
- Penilaian berdasarkan pilihan di skenario simulasi, bukan perilaku sebenarnya
- Bila dua area sama-sama terendah, dipilih area dengan bobot lebih besar
- Dua peserta yang menekan "setuju" pada waktu bersamaan tetap mendapat kode berbeda, tetapi kode yang
  sudah dibagikan namun tidak diselesaikan peserta akan terlewat nomornya
- Server Flask bawaan hanya untuk penggunaan lokal/uji, bukan produksi

## Anggota dan peran

| Nama | NIM | Peran | Tanggung jawab utama |
| --- | --- | --- | --- |
| Bunga Tani Ansori Putri | 4332601007 | Ketua dan koordinator (integrator) | Repository, akses anggota, integrasi aplikasi, README, konfigurasi Docker |
| Aulia Maharani | 4332601014 | Perancang skenario dan UI/UX | Skenario, pembaca skenario, halaman dan komponen antarmuka |
| Muhammad Sheik Al Malik | 4332601019 | Integrasi Linux dan pengujian | Pencatatan hasil, validasi masukan, skrip Linux, pengujian, halaman hasil |
| Karla Angela Berantai Zalavika | 4332601020 | Perancang algoritma dan backend | Bobot dan skor, kategori, area terlemah, rekomendasi, pseudocode, flowchart |
