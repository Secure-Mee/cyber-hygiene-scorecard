#!/usr/bin/env bash
# Integrasi Linux: memeriksa dan melindungi log hasil uji (log/hasil_uji.csv).
# Jalankan dari folder utama proyek:  bash scripts/linux_check.sh
set -u
LOG="log/hasil_uji.csv"

if [ ! -f "$LOG" ]; then
  echo "Log belum ada. Jalankan assessment dulu (web atau python3 backend/main.py)."
  exit 1
fi

echo "== 1. User dan izin berkas (confidentiality) =="
id -un
chmod 640 "$LOG"            # pemilik baca-tulis, grup baca, lainnya tidak punya akses
ls -l "$LOG"

echo
echo "== 2. Jumlah peserta tercatat (wc) =="
tail -n +2 "$LOG" | wc -l

echo
echo "== 3. Cek anonim (grep): baris yang kode pesertanya BUKAN P01-P99 =="
tail -n +2 "$LOG" | grep -v -E '^[^,]+,P(0[1-9]|[1-9][0-9]),' || echo "Semua baris memakai kode pseudonim."

echo
echo "== 4. Area terlemah terbanyak (cut, sort, uniq) =="
tail -n +2 "$LOG" | cut -d, -f5 | sort | uniq -c | sort -rn

echo
echo "== 5. Kategori hasil (cut, sort, uniq) =="
tail -n +2 "$LOG" | cut -d, -f4 | sort | uniq -c | sort -rn

echo
echo "== 6. Integritas log (sha256sum) =="
sha256sum "$LOG" > log/hasil_uji.sha256
sha256sum -c log/hasil_uji.sha256
echo "Jalankan 'sha256sum -c log/hasil_uji.sha256' lagi nanti; jika log diubah hasilnya FAILED."
