# Kantor AI YouTube

Dashboard terpadu untuk mengelola tim AI, melihat simulasi kantor, membuat demo MP4, dan membuka laporan produksi dari satu halaman yang ramah HP.

## Dashboard satu pintu
- `agents.html`: halaman utama dengan tab Beranda, Tim AI, Kantor, Produksi Video, dan laporan.
- `server.mjs`: server API untuk agen, daftar laporan, pratinjau kantor, dan render HyperFrames.
- `office.html`: simulasi kantor dengan karakter bergerak, divisi, kantin, dan lounge.
- `demo/index.html`: scene animasi kantor 12 detik untuk MP4.
- `RENDER-DEMO.md`: panduan render manual jika render satu tombol belum bisa dijalankan.
- `HANDOFF.md`: catatan kesinambungan proyek.

## Aktivasi awal (satu kali)
1. Buat API key di [Groq Console](https://console.groq.com/keys), lalu simpan di GitHub Codespaces Secret dengan nama `GROQ_API_KEY`. Isi Secret adalah nilai key dari Groq. Jangan kirim key melalui chat atau commit ke Git.
2. Konfigurasi `.devcontainer/devcontainer.json` sekarang memulai server otomatis saat Codespace dimulai dan meneruskan port privat 8787. Helper `ai-office/start.sh` mencegah server ganda.
3. Perubahan konfigurasi devcontainer mungkin perlu diterapkan dengan **Rebuild Container** satu kali pada Codespace yang sudah ada. Setelah itu server otomatis hidup setiap Codespace dimulai; tidak perlu mengetik perintah terminal setiap hari.

Setelah server berjalan, pekerjaan harian dilakukan dari satu halaman dashboard. Server agen memerlukan Node.js 18+ dan tidak perlu install paket tambahan.

## Fitur dashboard
- **Beranda:** pintasan ke semua bagian dan laporan terakhir.
- **Tim AI:** menjalankan lima tahap (Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube), lalu mengunduh laporan Markdown.
- **Kantor:** simulasi visual kantor dan ruang santai.
- **Produksi video:** pratinjau scene, tombol render MP4, status render, dan pemutar/tautan simpan MP4.
- **Laporan:** daftar dan buka hasil produksi yang tersimpan di `ai-office/runs/`.

## Render MP4 dari dashboard
Tombol **Buat MP4 Demo** akan mencoba menjalankan:
1. `npx hyperframes browser ensure`
2. `npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4`

Render memerlukan Node.js **22.19+**, FFmpeg, CLI HyperFrames dan browser yang dapat diunduh di Codespace. Jika versi Node tidak cocok atau dependensi tidak tersedia, dashboard menampilkan kendala. Panduan manual ada di [RENDER-DEMO.md](./RENDER-DEMO.md).

## Provider dan batasan
Default provider:
- `AI_API_URL=https://api.groq.com/openai/v1/chat/completions`
- `AI_MODEL=openai/gpt-oss-120b`
- `AI_OFFICE_PORT=8787`

Ketersediaan model dan kuota free-tier dapat berubah; tidak dijamin tanpa batas. Orkestrator memanggil satu model lima kali secara berurutan, bukan lima agen independen. Belum otomatis mengambil analytics YouTube, melakukan riset web terverifikasi, membuat video lengkap dari setiap naskah, atau mempublikasikan video. Hasil AI perlu diperiksa sebelum dipakai. Tidak ada publikasi tanpa persetujuan pemilik.

## Keamanan
API key hanya berada di Codespaces Secret/environment server. Jangan masukkan key ke HTML, browser, Git, screenshot, atau percakapan.
