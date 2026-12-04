# HANDOFF — KANTOR AI YOUTUBE

**Diperbarui:** 2026-12-05
**Repo:** https://github.com/sutanmaulana209-dev/hyperframes
**Branch:** `ai-office-setup`
**Codespace yang dipakai:** `urban orbit` (jangan gunakan `effective lamp`).

## Tujuan
Kantor produksi AI YouTube pribadi yang nyaman dipakai dari HP, mempertahankan identitas dan video kanal lama, mengutamakan alat gratis, dan tidak menerbitkan apa pun tanpa persetujuan pengguna.

## Yang sudah dibuat dan diperiksa
- Dashboard terpadu: `ai-office/agents.html`, dirancang untuk HP.
- Simulasi kantor: `ai-office/office.html`, dengan divisi, karakter bergerak, kantin, dan lounge.
- Scene animasi demo: `ai-office/demo/index.html`.
- Server: `ai-office/server.mjs`, menyediakan dashboard, health, lima tahap agen, laporan, serta endpoint render.
- Lima peran: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube.
- Startup otomatis Codespaces disiapkan melalui `.devcontainer/devcontainer.json` dan `ai-office/start.sh`; belum diuji pada Codespace aktif dan perlu Rebuild Container satu kali untuk menerapkan konfigurasi baru.
- Workflow pemeriksaan sintaks/dashboard terakhir sukses: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47395989545
- **MP4 demo sudah berhasil dirender dan diverifikasi** oleh GitHub Actions. Artifact `kantor-ai-demo-mp4`, ukuran 1,48 MB, tersedia sampai 2026-12-18: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47395838264

## Satu penghalang aktivasi yang perlu tindakan pemilik
Agen AI memerlukan API key. Belum ada konfirmasi bahwa `GROQ_API_KEY` sudah disimpan sebagai GitHub Codespaces Secret. Buat key di https://console.groq.com/keys lalu simpan nilai key itu (bukan teks nama secret) di https://github.com/sutanmaulana209-dev/hyperframes/settings/secrets/codespaces dengan nama persis `GROQ_API_KEY`. Jangan kirim key ke chat atau commit ke repo.

Sesudah secret tersimpan, Codespace perlu dimulai ulang/rebuild satu kali agar konfigurasi startup otomatis berlaku. Port 8787 privat dan diarahkan ke dashboard. Codespace harus tetap aktif; Codespaces dapat berhenti saat idle dan memiliki kuota gratis terbatas.

## Batas kemampuan saat ini — jangan klaim lebih dari ini
- Lima peran diproses oleh satu model secara serial, bukan lima agen otonom independen.
- Belum ada integrasi otomatis YouTube Analytics atau pengambilan data channel.
- Riset web dan verifikasi sumber belum diotomatisasi di server.
- Scene MP4 yang sudah berhasil adalah demo kantor 12 detik, bukan video konten YouTube penuh dari naskah.
- Belum diuji runtime end-to-end di Codespace aktif: server, API key, eksekusi lima agen, dan penyimpanan laporan.
- Model/kuota gratis Groq dapat berubah dan tidak dijamin tanpa batas.
- Jangan mengunggah, menjadwalkan, atau mengubah video kanal tanpa persetujuan.

## Arsitektur dan cara pakai
- Dashboard: `/` atau `/agents.html`
- Simulasi: `/office.html`
- Scene: `/demo/index.html`
- Health: `/health`
- Agen: `POST /api/agents/run`
- Laporan: `GET /api/runs`
- Render: `POST /api/video/render`
- Node 18+ untuk server agen; Node 22.19+ dan FFmpeg untuk render HyperFrames.

## Pembaruan lanjutan — 2026-12-05
- Commit terbaru: `abd476ace47a7c0b3198d9475db281e681382a3d` — API privat diperketat: CORS wildcard dihapus, permintaan POST lintas-origin ditolak, dan satu proses tim agen dijalankan pada satu waktu untuk mencegah pemakaian kuota bersamaan.
- GitHub Actions pemeriksaan sintaks/dashboard dipicu oleh commit tersebut: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47404456107. Saat catatan ini diperbarui, run masih berjalan; jangan klaim lulus sebelum hasil final terlihat.
- Kode dan konfigurasi sudah diperiksa, tetapi server Codespace aktif dan status secret tidak dapat diverifikasi melalui akses repository. Jangan pernah meminta pengguna menempelkan API key ke chat.

## Pekerjaan berikutnya
1. Pemilik menyimpan `GROQ_API_KEY` di Codespaces Secret.
2. Rebuild/restart Codespace `urban orbit` satu kali.
3. Pastikan port 8787 terbuka privat dan halaman dashboard tampil.
4. Uji `/health`, lalu jalankan satu tugas kecil dan pastikan lima tahap serta laporan berhasil.
5. Setelah itu, baru tambah integrasi YouTube Analytics dan alur produksi video konten lengkap; minta persetujuan sebelum publikasi.

## Prompt chat baru
"Lanjutkan proyek Kantor AI YouTube dari HANDOFF.md di repository hyperframes, branch ai-office-setup. Baca catatan terakhir dan teruskan dari pekerjaan yang belum selesai tanpa mengulang."


## Perbaikan startup Codespaces — 2026-12-05
- Memperbaiki `ai-office/start.sh`: tidak lagi bergantung pada direktori kerja Codespaces, memeriksa Node.js, menunggu health check hingga 15 detik, dan menampilkan log jika server gagal menyala.
- Menambahkan `postAttachCommand` selain `postStartCommand` agar server diperiksa/dinyalakan saat Codespace dibuka kembali.
- Commit startup: `11e45bf14e5e79902934484977540508171d05d6`.
- Commit konfigurasi Codespaces: `61555e9f80984e5ae4f65dccac485b03d6b105b1`.
- GitHub Actions untuk commit startup tercatat berjalan: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47407008280. Tunggu hasil akhir sebelum menyatakan lulus.
- Catatan penting: perubahan `.devcontainer/devcontainer.json` memerlukan **Rebuild Container** agar konfigurasi baru diterapkan pada Codespace yang sudah dibuat. Saya tidak dapat mengoperasikan terminal atau menekan Rebuild di sesi Codespace pengguna dari koneksi GitHub repository.
- Setelah rebuild, startup otomatis akan mencoba menjalankan server dan memeriksa `/health`. Jika gagal, penyebabnya tercatat di `ai-office/logs/server.log`.
