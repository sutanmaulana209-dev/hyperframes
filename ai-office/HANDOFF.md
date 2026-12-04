# HANDOFF — KANTOR AI YOUTUBE

**Diperbarui:** 2026-12-05  
**Repo:** https://github.com/sutanmaulana209-dev/hyperframes  
**Branch:** `ai-office-setup`  
**Codespace aktif yang pernah dipakai:** `urban orbit`  
**URL:** https://urban-orbit-jrwrw967v5w52q4x.github.dev/?editor=web  
**Jangan gunakan Codespace lama:** `effective lamp`.

## Tujuan dan batasan
Bangun kantor produksi AI untuk mengembangkan kanal YouTube yang sudah ada, mempertahankan identitas dan video lama. Utamakan gratis/open-source; jangan membeli kredit/berlangganan tanpa izin. Jangan mengunggah atau menjadwalkan video tanpa persetujuan. Jangan meminta API key di chat. Jangan mengklaim runtime, render, atau MP4 berhasil sebelum diuji. Pengguna ingin satu halaman dari HP dan langkah sesingkat mungkin.

## Implementasi terbaru: dashboard satu halaman
`ai-office/agents.html` sekarang menjadi dashboard terpadu dengan tab:
- Beranda dan pintasan.
- Tim AI: menjalankan lima peran, menampilkan hasil, mengunduh Markdown.
- Kantor: memuat simulasi `office.html` dalam iframe.
- Produksi video: memuat pratinjau `demo/index.html?preview=1` dan panduan render.
- Laporan: menampilkan laporan tersimpan.

`ai-office/server.mjs` sekarang menyajikan:
- `/` dan `/agents.html`: dashboard terpadu.
- `/office.html`: simulasi kantor.
- `/demo/index.html`: scene animasi.
- `/health`: status provider dan key.
- `/api/agents/run`: jalankan lima peran.
- `/api/runs`: daftar laporan Markdown tersimpan.
- `/api/runs/:filename`: buka satu laporan.

`demo/index.html` menjalankan animasi otomatis jika dibuka dengan query `?preview=1`, untuk pratinjau di dashboard. Scene HyperFrames sumbernya tetap berada di `demo/index.html`.

## Agen dan provider
Lima peran: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube. Satu model dipanggil lima kali secara serial, bukan lima agen otonom independen.
Default: Groq-compatible endpoint `https://api.groq.com/openai/v1/chat/completions`, model `openai/gpt-oss-120b`, port 8787. Secret yang diperlukan: `GROQ_API_KEY`.
Belum otomatis membaca analytics YouTube, melakukan penelusuran web/verifikasi langsung, atau menerbitkan video.

## Render demo
Periksa `ai-office/RENDER-DEMO.md`. CLI HyperFrames perlu Node.js >=22.19, FFmpeg, browser siap via `npx hyperframes browser ensure`. Render:
`npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4`
MP4 belum dihasilkan atau diuji. Konektor GitHub tidak menyediakan terminal Codespace untuk menjalankan render.

## Aktivasi yang masih dibutuhkan
API key belum terkonfirmasi dipasang. Pengguna sedang diarahkan:
- Name secret: `GROQ_API_KEY`
- Secret: nilai API key hasil Groq Console, jangan dibagikan.
Setelah secret dibuat, satu langkah terminal untuk menyalakan server:
`node ai-office/server.mjs` dari root Codespace. Buka tab Ports, port 8787. Setelah server berjalan, seluruh fungsi dashboard ada pada satu halaman.

## Pemeriksaan otomatis
Workflow `.github/workflows/ai-office-check.yml` menjalankan `node --check` dan cek file/rute dashboard. Ini bukan uji runtime provider, browser, atau render. Run sebelumnya 47393832332 berhasil untuk checks lama sebelum dashboard satu halaman; run terbaru perlu diperiksa setelah commit workflow baru.

## Pekerjaan berikutnya
1. Periksa GitHub Actions terbaru.
2. Pengguna selesaikan secret `GROQ_API_KEY` jika belum.
3. Jalankan server sekali di Codespace dan gunakan dashboard root port 8787.
4. Uji `/health`, jalankan satu topik, pastikan laporan muncul.
5. Render demo MP4; QC hasil.
6. Lanjut integrasi data kanal YouTube dan workflow produksi dengan persetujuan sebelum publikasi.

## Commit penting
- Unified dashboard: `1373d434701c0e5ce04de29e0a8e188a918c2f52`
- API routes/static views: `2d86ad9e069c6bd05f185d2be521111af7273dd6`
- Demo preview autoplay: `af01a54dfa893450a14ab812f73e4bdfeca7a446`
- Scene demo: `ffddb0ea04d99c52f259e3faa0b83048f60e4a1f`
- Render guide: `db4db0c2dc00b6f578a8616c62657e0a6876af0b`

## Prompt chat baru
"Lanjutkan proyek Kantor AI YouTube dari HANDOFF.md di repository hyperframes, branch ai-office-setup. Baca catatan terakhir dulu dan teruskan dari pekerjaan yang belum selesai tanpa mengulang."


## Update 2026-12-05 — dashboard terpadu satu halaman

Dashboard utama sekarang menggabungkan:
- Beranda dengan pintasan fitur dan laporan terbaru.
- Tab Tim AI untuk menjalankan lima tahap dan mengunduh Markdown.
- Tab Kantor yang memuat simulasi melalui `/office.html`.
- Tab Produksi Video dengan pratinjau scene dan tombol satu kali klik untuk mencoba render MP4.
- Daftar laporan dari folder `ai-office/runs/`.

Perubahan server:
- Melayani `/office.html` dan `/demo/index.html` agar iframe dashboard dapat memuat simulasi dan scene.
- Menambahkan `GET /api/runs` dan `GET /api/runs/:filename` untuk daftar dan membaca laporan yang telah dibuat.
- Menambahkan `GET /api/video/status`, `POST /api/video/render`, dan `GET /video/demo`.
- Render otomatis mencoba `npx hyperframes browser ensure`, kemudian render MP4 ke `ai-office/demo/kantor-ai-demo.mp4`.
- Render membutuhkan Node.js 22.19+, FFmpeg, CLI HyperFrames, dan browser. Server agen saja cukup Node 18+.
- Belum ada bukti runtime dashboard atau MP4 karena belum dijalankan dari terminal Codespace. Tombol render hanya disiapkan; jangan menyatakan MP4 sudah ada.

Berkas terbaru:
- `ai-office/agents.html`: dashboard terpadu mobile.
- `ai-office/server.mjs`: server dengan routes laporan dan render.
- `ai-office/README.md`: petunjuk dashboard satu pintu.

Commit dashboard/server:
- Server routes: `2cb562f8ad14ed052d25d306899249ad0167c792`
- UI tombol render: `514aaf11ebdf67f6f43ead8a383274f7bd819ace`
- README: `14d96662ab2aba818d6f411d9c0149fcadc1bffd`

Langkah aktivasi yang masih dibutuhkan:
1. Pastikan secret `GROQ_API_KEY` sudah disimpan di Codespaces Secrets (nilai key Groq, bukan nama secret).
2. Di Codespace `urban orbit`, jalankan server dari root repo: `node ai-office/server.mjs`.
3. Buka port 8787 satu kali; setelah itu gunakan tab dashboard yang sama.
4. Uji tim AI dan tombol render. Jika Codespace menggunakan Node di bawah 22.19, render MP4 akan memberi pesan versi Node yang perlu diperbarui.


### Update dashboard satu pintu — lanjutan implementasi

Dashboard utama kini memakai empat tab navigasi: Beranda, Tim AI, Kantor, dan Produksi video; laporan terbaru/semua laporan dapat dibuka dari Beranda. Simulasi kantor dan scene video dimuat di iframe dari server yang sama.

Tambahan yang tersimpan:
- Server menyajikan `/office.html` dan `/demo/index.html`.
- API laporan: `GET /api/runs` dan `GET /api/runs/:filename`.
- API render: `GET /api/video/status`, `POST /api/video/render`, `GET /video/demo`.
- Tab Produksi video memiliki tombol **Buat MP4 Demo**, status proses, tampilan video, dan tautan simpan ke HP. Server mencoba menjalankan browser ensure lalu HyperFrames render; versi Node di bawah 22.19 ditolak dengan pesan yang jelas.
- Log render terakhir ditampilkan di dashboard jika proses gagal.
- `README.md` dan `RENDER-DEMO.md` sudah diperbarui untuk alur satu dashboard.
- CSS utilitas `.hidden` ditambahkan agar elemen unduh/video tidak tampil sebelum tersedia.

Commit penting:
- Dashboard awal terpadu: `39e029503e0289983d97af862511083bde8a597d`
- Routes server: `2cb562f8ad14ed052d25d306899249ad0167c792`
- Tombol render dashboard: `514aaf11ebdf67f6f43ead8a383274f7bd819ace`
- Pembersihan route laporan ganda: `0465ce65b852d40ae33f0bb03c30eb9241653db5`
- CSS dashboard: `26fd3710daff3f0a09294c551d11afbba11d8556`
- Diagnostik render UI: `896c64b1b8655658162dec05d634a55a2930a282`
- README: `14d96662ab2aba818d6f411d9c0149fcadc1bffd`
- Panduan render: `650d62c6000daa74762eda73245834a941b0ba8a`

Status belum teruji runtime:
- Belum ada bukti server dijalankan dari Codespace.
- Belum ada bukti dashboard dibuka melalui port 8787.
- Belum ada bukti API Groq berhasil menjalankan lima tahap.
- Belum ada MP4 yang dirender/ditonton.
- Workflow check yang lebih baru belum terkonfirmasi selesai; run sukses terdahulu hanya cek sintaks dan keberadaan file.

Langkah pemilik paling ringkas:
1. Pastikan Codespaces Secret `GROQ_API_KEY` sudah ditambahkan.
2. Jalankan satu kali dari terminal root repo di Codespace: `node ai-office/server.mjs`.
3. Buka port 8787. Gunakan halaman itu untuk semua fitur; tidak perlu pindah-pindah halaman lagi.


### Pengurangan langkah manual — startup otomatis Codespaces

- Ditambahkan `.devcontainer/devcontainer.json` dengan `postStartCommand` untuk menjalankan server Kantor AI, port 8787 otomatis diteruskan, dan visibilitas port privat.
- Ditambahkan `ai-office/start.sh` untuk memulai server di latar belakang dan menghindari proses ganda bila health endpoint sudah aktif.
- Codespace lama mungkin perlu **Rebuild Container** satu kali agar konfigurasi devcontainer baru berlaku. Setelah itu server seharusnya otomatis mulai setiap container start.
- Ini belum diuji di Codespace aktif; jangan menyatakan auto-start sudah terbukti sampai health endpoint di port 8787 berhasil dicek.
