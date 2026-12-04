# Kantor AI YouTube — INDONESIA LEAGUE

Proyek pendamping di dalam repository HyperFrames. Folder ini tidak mengubah kode inti HyperFrames.

## Tujuan
Membangun alur produksi video YouTube yang hemat biaya dan bisa dijalankan bertahap:
1. Riset topik dan verifikasi fakta.
2. Penulisan naskah, hook, dan storyboard.
3. Rencana visual dan aset animasi.
4. Produksi video dengan HyperFrames.
5. Subtitle, narasi, dan audio.
6. Pemeriksaan kualitas sebelum publikasi.
7. Paket judul, deskripsi, thumbnail, dan evaluasi performa.

## Prinsip
- Utamakan alat gratis dan open-source.
- Kerjakan sebanyak mungkin melalui ChatGPT dan koneksi yang tersedia.
- Jangan mengunggah atau menjadwalkan video tanpa persetujuan pemilik channel.
- Simpan konfigurasi dan kunci API secara aman; jangan pernah menaruh rahasia di Git.
- Pertahankan kode inti HyperFrames; semua file kantor AI berada di folder `ai-office/`.

## Status awal
- [x] Koneksi GitHub terverifikasi.
- [x] Repository HyperFrames ditemukan.
- [x] Cabang kerja terpisah dibuat: `ai-office-setup`.
- [ ] Periksa cara menjalankan HyperFrames pada lingkungan yang tersedia.
- [ ] Buat template naskah dan storyboard.
- [ ] Buat contoh video animasi pendek.
- [ ] Uji proses render MP4.

## Cara bekerja bersama
Pengguna cukup memberi arahan di percakapan ChatGPT. Jika suatu langkah memerlukan tindakan di perangkat atau akun eksternal yang tidak dapat dilakukan melalui konektor, ChatGPT akan menjelaskan satu langkah paling kecil yang diperlukan.


## Integrasi Claude API (opsional)
Claude API dapat dipakai sebagai agen penulis/reviewer melalui server lokal yang terpisah dari UI HyperFrames.

- Simpan `ANTHROPIC_API_KEY` sebagai GitHub Codespaces Secret atau environment variable server.
- Jangan menaruh API key di source code, browser, commit, atau percakapan.
- API Claude ditagih terpisah dari langganan Claude chat; API key tidak menambah jatah pesan Claude gratis.
- Server contoh berada di `ai-office/server.mjs`; endpoint `GET /health` memeriksa konfigurasi dan `POST /api/claude` menerima prompt.
- Tidak ada key yang ditambahkan atau dibuat otomatis. Integrasi baru aktif setelah pemilik akun mengatur secret sendiri.
\n## Berkas yang sudah disiapkan\n- `office.html` — simulasi kantor animasi dengan karakter bergerak, tombol jeda/lanjut, pengaturan kecepatan, tur divisi, ruang produksi, kantin, dan lounge.\n- `WORKFLOW.md` — pembagian peran tim dan alur produksi video dari riset sampai evaluasi.\n- `STORYBOARD-TEMPLATE.md` — template storyboard yang dapat dipakai ulang.\n\n## Membuka simulasi kantor\nDari terminal Codespaces di root repository, jalankan `python3 -m http.server 8000 --directory ai-office`, lalu buka port 8000 pada tab Ports. File ini mandiri dan tidak membutuhkan API key. Ini prototipe visual, belum agen AI otomatis dan belum hasil MP4.\n
## Catatan untuk melanjutkan di obrolan baru
Baca `HANDOFF.md` terlebih dahulu. Dokumen tersebut menyimpan tujuan, preferensi, identitas repository/branch/Codespace, berkas yang sudah dibuat, status yang sudah diuji, dan daftar pekerjaan berikutnya agar tidak mengulang dari awal.
