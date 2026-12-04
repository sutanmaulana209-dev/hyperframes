# HANDOFF — KANTOR AI YOUTUBE

Catatan sumber utama untuk melanjutkan pekerjaan tanpa mengulang. Baca ini sebelum mengubah repository.

**Diperbarui:** 2026-12-05  
**Repository:** https://github.com/sutanmaulana209-dev/hyperframes  
**Branch:** `ai-office-setup`  
**Codespace yang pernah dipakai:** `urban orbit`  
**URL Codespace:** https://urban-orbit-jrwrw967v5w52q4x.github.dev/?editor=web  
**Codespace lama yang jangan dipakai:** `effective lamp`

## Tujuan dan batasan pemilik
- Bangun kantor produksi YouTube dengan workflow AI yang nyata dan semaksimal mungkin otomatis.
- Pertahankan tema dan identitas kanal yang sudah ada; kembangkan bertahap, jangan menyuruh hapus/ganti video lama.
- Utamakan gratis/open-source. Jangan membeli kredit, mengaktifkan langganan, atau memakai layanan berbayar tanpa izin.
- Pengguna ingin langkah sesingkat mungkin dan tidak ingin mengulang cerita.
- Jangan mengunggah atau menjadwalkan apa pun tanpa persetujuan eksplisit.
- Jangan pernah meminta API key/token ditempelkan ke chat.
- Jangan mengklaim server, agen, render, atau MP4 berhasil sebelum benar-benar dites.

## Status pekerjaan yang sudah ada

### Dashboard agen
File:
- `ai-office/server.mjs`
- `ai-office/agents.html`
- `ai-office/.env.example`
- `ai-office/README.md`

Server menggunakan API OpenAI-compatible, default Groq:
- Endpoint: `https://api.groq.com/openai/v1/chat/completions`
- Model default: `openai/gpt-oss-120b`
- Port: `8787`
- Env key: `GROQ_API_KEY` (alternatif `OPENAI_API_KEY`)

Endpoint:
- `GET /` dan `GET /agents.html`: dashboard
- `GET /health`: status konfigurasi
- `POST /api/chat`: koordinator
- `POST /api/agents/run`: menjalankan lima peran berurutan

Lima peran: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube. Hasil digabung ke Markdown dan disimpan di `ai-office/runs/` pada mesin Codespace.

**Batas penting:** ini satu model yang dipanggil lima kali secara serial, bukan lima agen otonom independen. Belum otomatis membaca analytics/channel YouTube, belum menelusuri web untuk verifikasi sumber, belum merender MP4, dan belum mempublikasikan.

### Simulasi dan scene demo
- `ai-office/office.html`: prototipe kantor interaktif dengan enam zona, karakter bergerak, kontrol, kantin/lounge.
- `ai-office/demo/index.html`: scene animasi 12 detik untuk render HyperFrames; berisi intro, lima divisi, empat karakter, kantin/lounge, dan timeline GSAP.
- `ai-office/RENDER-DEMO.md`: langkah render.
- Scene demo mengikuti pola template Blank bawaan repository: root `data-composition-id`, metadata durasi/ukuran, `window.__timelines["main"]`.
- Posisi meja dan cangkir pada area lounge sudah diperbaiki setelah review kode.
- Scene masih berupa sumber HTML; **belum diuji render dan belum ada MP4 yang terverifikasi**.

### HyperFrames yang diperiksa
- CLI README: `packages/cli/README.md`
- Template Blank: `packages/cli/src/templates/blank/index.html`
- CLI render command mendukung `hyperframes render -c <composition.html> -o <output.mp4>`.
- CLI mensyaratkan Node.js **>=22.19**, FFmpeg, dan browser headless yang sesuai. Server AI Office saja cukup Node.js 18+.
- Persiapan browser: `npx hyperframes browser ensure`.
- Perintah render dari root repo:
  `npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4`
- Render belum dapat dieksekusi lewat GitHub connector karena tidak ada akses terminal Codespaces dari tool yang tersedia.

### Workflow checks
- `.github/workflows/ai-office-check.yml` menjalankan `node --check ai-office/server.mjs` dan cek keberadaan berkas.
- Run terdahulu `47392476705` berakhir success. Ini hanya cek sintaks dan file, bukan uji runtime Groq, browser, atau render MP4.

## Aktivasi yang masih memerlukan pengguna
API key belum terkonfirmasi terpasang. Pengguna sedang dipandu mengisi Codespaces Secret:
- **Name:** `GROQ_API_KEY`
- **Secret:** nilai API key yang dibuat di https://console.groq.com/keys (bukan teks GROQ_API_KEY, bukan password GitHub).
- Jangan pernah minta pengguna membagikan nilainya.

Setelah secret ditambahkan, satu langkah minimum untuk dashboard:
1. Buka Codespace `urban orbit`, terminal di root repository, jalankan `node ai-office/server.mjs`.
2. Buka port 8787 dari tab Ports dan uji dashboard.

Untuk render demo:
1. Pastikan Node 22.19+, FFmpeg, browser HyperFrames tersedia.
2. Jalankan `npx hyperframes browser ensure` sekali bila browser belum siap.
3. Jalankan perintah render di bagian HyperFrames di atas.
4. Putar ulang MP4 untuk QC.

## Pekerjaan berikutnya
1. Lanjutkan dari aktivasi secret/dashboard tanpa mengulang instruksi pembuatan key yang sudah dijelaskan.
2. Setelah server hidup, cek `/health`, lalu jalankan topik uji kecil; perbaiki error runtime bila muncul.
3. Render `ai-office/demo/index.html` menjadi MP4, lalu periksa hasilnya.
4. Sesudah agen dan render terbukti, bangun integrasi data kanal YouTube yang aman dan riset sumber nyata.
5. Buat workflow produksi video yang mempertahankan identitas kanal; minta persetujuan sebelum publikasi.
6. Update HANDOFF ini setelah setiap perubahan dan hasil tes.

## Riwayat commit terbaru
- Server: `5e2f352703b58b94dbc92b5c65a3c1c12e03d864`
- Dashboard: `e7017b241434dd2d88326721e1124728b1cfa492`
- README agen: `99df5a41bc92fd56c593a578b48018429f55d6fd`
- CI workflow: `1ff7bfc65213c9a58f718c2a1375578a72b7e39a`
- Scene demo: `ffddb0ea04d99c52f259e3faa0b83048f60e4a1f`
- Panduan render: `db4db0c2dc00b6f578a8616c62657e0a6876af0b`
- Perbaikan posisi furnitur lounge: `ecb2ef0f12e0e066101490bff54343fb87946ed1`
- Workflow cek scene demo diperluas; run terbaru `47393832332` sempat terlihat berjalan, hasil akhir belum terkonfirmasi.

## Kalimat untuk melanjutkan di chat baru
"Lanjutkan proyek Kantor AI YouTube dari HANDOFF.md di repository hyperframes, branch ai-office-setup. Baca catatan terakhir dulu dan teruskan dari pekerjaan yang belum selesai tanpa mengulang."
