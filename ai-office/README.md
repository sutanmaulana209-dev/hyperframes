# Kantor AI YouTube

Dashboard terpadu untuk mengelola tim AI, melihat simulasi kantor, membuat demo MP4, dan membuka laporan produksi dari satu halaman yang ramah HP.

## Isi sistem
- `agents.html`: dashboard utama dengan Beranda, Tim AI, Kantor, Produksi Video, dan laporan.
- `server.mjs`: server API untuk agen, laporan, simulasi, dan render HyperFrames.
- `office.html`: simulasi kantor dengan karakter bergerak, divisi, kantin, dan lounge.
- `demo/index.html`: scene animasi kantor 12 detik.
- `HANDOFF.md`: catatan kesinambungan dan status proyek yang paling akurat.

## Status yang sudah diverifikasi
- Dashboard dan server lolos pemeriksaan otomatis: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47395989545
- MP4 demo kantor berhasil dirender dan diverifikasi di GitHub Actions: https://github.com/sutanmaulana209-dev/hyperframes/actions/runs/47395838264
- Artifact demo tersedia sampai 18 Desember 2026. Unduh melalui halaman workflow Actions tersebut.

## Aktivasi AI (satu kali)
Agen memerlukan API key provider. Buat key di [Groq Console](https://console.groq.com/keys), lalu simpan sebagai Codespaces Secret pada [pengaturan secret repository](https://github.com/sutanmaulana209-dev/hyperframes/settings/secrets/codespaces):
- Nama: `GROQ_API_KEY`
- Nilai: key rahasia yang dibuat di Groq Console (jangan kirim ke chat atau commit ke Git).

Konfigurasi `.devcontainer/devcontainer.json` sudah menyiapkan server otomatis pada saat Codespace dimulai dan meneruskan port privat 8787. Codespace yang sudah ada perlu Rebuild Container satu kali agar pengaturan ini diterapkan. Startup otomatis belum diverifikasi di Codespace aktif.

## Fitur
- **Beranda:** pintasan fitur dan laporan terbaru.
- **Tim AI:** lima tahap serial: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube.
- **Kantor:** simulasi visual.
- **Produksi video:** pratinjau dan tombol render MP4.
- **Laporan:** membuka hasil produksi Markdown yang tersimpan.

## Batasan yang perlu diketahui
Lima peran masih memakai satu model secara berurutan, bukan lima agen independen. Integrasi YouTube Analytics, riset web terverifikasi otomatis, dan pembuatan video konten penuh dari naskah belum tersedia. MP4 yang sudah berhasil dibuat adalah demo animasi kantor 12 detik. Uji runtime end-to-end (server Codespace, API key, agen dan laporan) masih perlu dilakukan. Ketersediaan/kuota gratis provider dapat berubah. Tidak ada publikasi otomatis.

## Persyaratan
- Server agen: Node.js 18+.
- Render HyperFrames: Node.js 22.19+, FFmpeg, dan browser HyperFrames.
