# HANDOFF — KANTOR AI YOUTUBE

**Diperbarui:** 2026-12-05
**Repo:** https://github.com/sutanmaulana209-dev/hyperframes
**Branch:** `ai-office-setup`
**Codespace:** `urban orbit` (jangan gunakan `effective lamp`).

## Tujuan
Kantor produksi AI YouTube pribadi yang nyaman dipakai dari HP, mempertahankan identitas kanal dan video lama, mengutamakan alat gratis, dan tidak menerbitkan apa pun tanpa persetujuan pengguna.

## Yang sudah dibuat
- Dashboard HP: `ai-office/agents.html`.
- Simulasi kantor: `ai-office/office.html`, dengan divisi, karakter bergerak, kantin, lounge.
- Scene demo: `ai-office/demo/index.html`.
- Server: `ai-office/server.mjs`, dashboard, health, lima tahap agen, laporan, endpoint render.
- Lima peran: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube.
- Startup Codespaces: `ai-office/start.sh` dan `.devcontainer/devcontainer.json`.
- MP4 demo 12 detik sudah berhasil dirender oleh GitHub Actions; artifact `kantor-ai-demo-mp4` (1,48 MB), tersedia sampai 2026-12-18: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47395838264

## Fakta penting yang sudah dikonfirmasi pengguna — JANGAN MINTA DIULANG
- Pengguna sudah membuat dan menyimpan secret `GROQ_API_KEY` di GitHub Codespaces.
- Pengguna sudah menjalankan ulang/restart Codespace `urban orbit`.
- Konfirmasi pengguna tercatat dalam percakapan 2026-12-04 sekitar 18:39 UTC: “sudah tersimpan” dan “sudah saya jalankan”.
- Pengguna kemudian menekan **Stop codespace** pada `urban orbit` (dikonfirmasi 2026-12-04 sekitar 19:02 UTC). Ini mematikan mesin Codespace dan server di dalamnya. Langkah operasional selanjutnya adalah membuka kembali Codespace `urban orbit`; jangan menganggap server hidup saat Codespace berhenti.
- Jangan minta pengguna membuat API key lagi, menyalin key, menyimpan secret lagi, atau mengulang restart sebagai langkah awal.
- Secret tidak boleh diminta lewat chat dan tidak boleh dimasukkan ke Git.

## Perbaikan terakhir dan verifikasi
- Commit `abd476ace47a7c0b3198d9475db281e681382a3d`: API privat diperketat, CORS wildcard dihapus, POST lintas-origin ditolak, proses agen tidak boleh tumpang tindih.
- Commit `11e45bf14e5e79902934484977540508171d05d6`: startup script diperbaiki agar tidak bergantung pada working directory, memeriksa Node, menunggu health check 15 detik, menyimpan log dan PID.
- Commit `61555e9f80984e5ae4f65dccac485b03d6b105b1`: `postStartCommand` dan `postAttachCommand` menjalankan startup script; port 8787 privat.
- GitHub Actions run https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47407008280: job `syntax` completed dengan conclusion `success`, termasuk pemeriksaan sintaks server dan rute dashboard. Ini tidak membuktikan server Codespace aktif.
- Commit catatan koreksi ini akan menyusul.

## Status yang benar-benar belum terverifikasi
- Apakah server Node benar-benar hidup di Codespace aktif dan port 8787 ter-forward.
- Apakah proses server menerima secret Groq di environment.
- Apakah eksekusi satu tugas berhasil menyelesaikan lima tahap dan menyimpan laporan.
- Web tool tidak dapat membuka URL Codespace privat; koneksi GitHub repository tidak menyediakan akses terminal, port-forward, atau tombol Rebuild untuk Codespace.

## Batas kemampuan aplikasi
- Lima peran diproses oleh satu model secara serial, bukan lima agen otonom independen.
- Belum ada integrasi YouTube Analytics otomatis atau pengambilan data channel.
- Riset web dan verifikasi sumber belum diotomatisasi dalam server.
- MP4 yang sudah ada adalah demo kantor 12 detik, bukan video konten YouTube penuh.
- Model/kuota gratis Groq dapat berubah dan tidak dijamin tanpa batas.
- Jangan mengunggah, menjadwalkan, atau mengubah video kanal tanpa persetujuan pengguna.

## Arsitektur
- Dashboard: `/` atau `/agents.html`
- Simulasi: `/office.html`
- Scene: `/demo/index.html`
- Health: `/health`
- Agen: `POST /api/agents/run`
- Laporan: `GET /api/runs`
- Render: `POST /api/video/render`
- Node 18+ untuk server agen; Node 22.19+ dan FFmpeg untuk render HyperFrames.

## Langkah kerja berikutnya — jangan ulang setup secret
1. Pengguna harus membuka kembali Codespace `urban orbit` yang sebelumnya dihentikan; gunakan link IDE Codespace yang sudah diketahui: https://urban-orbit-jrwrw967v5w52q4x.github.dev/ .
2. Jika server hidup, buka dashboard melalui forwarded port 8787 dan jalankan satu tes ringan; cek `/health`, `configured:true`, lima agen, dan laporan.
3. Jika server tidak hidup, diagnosa log `ai-office/logs/server.log` atau konfigurasi Codespace; jangan menebak.
4. Setelah runtime lolos, lanjutkan integrasi YouTube Analytics dan produksi video konten lengkap dengan persetujuan sebelum publikasi.

## Prompt chat baru
"Lanjutkan Kantor AI YouTube dari HANDOFF.md di repo hyperframes, branch ai-office-setup. Pengguna SUDAH menyimpan GROQ_API_KEY dan SUDAH restart Codespace urban orbit. Jangan minta mengulang setup. Lanjutkan diagnosis runtime/port 8787."
