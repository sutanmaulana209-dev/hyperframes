# HANDOFF PROYEK — KANTOR AI YOUTUBE / INDONESIA LEAGUE

Dokumen ini adalah catatan utama agar pekerjaan dapat dilanjutkan di obrolan baru tanpa mengulang dari awal. Baca dokumen ini terlebih dahulu sebelum mengubah apa pun.

**Terakhir diperbarui:** 2026-12-05  
**Pemilik proyek:** Sutan Maulana  
**Repository:** https://github.com/sutanmaulana209-dev/hyperframes  
**Cabang kerja:** `ai-office-setup`  
**Codespace aktif yang pernah dipakai:** `urban orbit`  
**URL Codespace:** https://urban-orbit-jrwrw967v5w52q4x.github.dev/?editor=web  
**Catatan:** `effective lamp` adalah Codespace lama; jangan keliru menggunakannya.

## Tujuan utama

Bangun kantor AI produksi YouTube yang semaksimal mungkin otomatis, hemat biaya, dan mudah dikendalikan dari percakapan ChatGPT. Kantor divisualisasikan sebagai simulasi isometrik dengan karakter bergerak, ruang kerja tiap divisi, kantin, dan lounge. Sistem produksi harus mengembangkan video dan tema kanal yang sudah ada, bukan mengganti arah kanal sembarangan. Jangan mengunggah atau menjadwalkan video tanpa persetujuan pemilik kanal.

## Preferensi dan batasan pemilik

- Utamakan solusi gratis/open-source. Jangan membeli kredit, mengaktifkan langganan, atau menggunakan API berbayar tanpa izin.
- Pengguna tidak ingin diminta mengulang cerita, membuka banyak aplikasi, atau mengetik perintah teknis berulang kali.
- Kerjakan perubahan yang memang bisa dilakukan melalui konektor GitHub secara langsung.
- Jangan mengaku proses berjalan, server aktif, agen otomatis, atau video MP4 selesai jika belum benar-benar diuji.
- Pengguna menggunakan ChatGPT Free; percakapan dapat mencapai batas. Karena itu catatan ini harus selalu diperbarui setelah pekerjaan penting.
- Jangan pernah meminta pengguna menempelkan API key atau token rahasia ke percakapan.
- Pertahankan proyek HyperFrames utama; pekerjaan kantor AI berada di folder `ai-office/`.

## Identitas proyek yang sudah diketahui

- GitHub: `sutanmaulana209-dev`
- Repository: `sutanmaulana209-dev/hyperframes` (fork dari `heygen-com/hyperframes`)
- Branch kerja: `ai-office-setup`
- Codespace aktif: `urban orbit`
- URL: https://urban-orbit-jrwrw967v5w52q4x.github.dev/?editor=web

## Berkas yang sudah dibuat / diubah

| Berkas | Isi / status |
|---|---|
| `ai-office/README.md` | Tujuan, prinsip, status, petunjuk, dan integrasi Claude |
| `ai-office/.env.example` | Contoh variabel environment; tidak berisi secret |
| `ai-office/server.mjs` | Proxy server-side ke Anthropic Messages API; belum diuji runtime |
| `ai-office/office.html` | Prototipe simulasi kantor animasi mandiri |
| `ai-office/WORKFLOW.md` | Struktur tim dan alur produksi |
| `ai-office/STORYBOARD-TEMPLATE.md` | Template storyboard video |

### Fitur prototipe office.html
- Enam zona: Riset & Fakta, Penulis Naskah, Studio Produksi, Editing & QC, Strategi YouTube, Kantin & Lounge.
- Empat karakter bergerak otomatis.
- Tombol jeda/lanjut, kecepatan normal/cepat, dan tur divisi.
- Layout responsif untuk ponsel.
- Ini masih prototipe visual lokal; bukan simulasi 3D penuh dan belum menjalankan agen AI sungguhan.

## Integrasi Claude

- `ai-office/server.mjs` menyediakan `GET /health` dan `POST /api/claude`.
- Membaca `ANTHROPIC_API_KEY` hanya dari environment server.
- `ANTHROPIC_MODEL` default saat ini `claude-sonnet-4-5`; `AI_OFFICE_PORT` default `8787`.
- API key belum dibuat atau dipasang. Pengguna harus membuat/mengatur secret sendiri di GitHub Codespaces Secrets atau environment server. Jangan meminta key di chat.
- Claude API ditagih terpisah dari paket Claude chat; jangan menganggap gratis.
- GitHub connector yang tersedia belum menyediakan operasi untuk membuat Codespaces Secret.

## Status terverifikasi terakhir

- GitHub berhasil menerima dan mengembalikan isi lima file utama: `office.html`, `WORKFLOW.md`, `STORYBOARD-TEMPLATE.md`, `server.mjs`, `README.md`.
- Perubahan sudah di-commit ke branch `ai-office-setup`.
- Server belum dijalankan dan endpoint belum dites.
- Simulasi belum diverifikasi tampil di browser Codespaces.
- HyperFrames render pipeline belum diuji untuk menghasilkan MP4.
- Integrasi Claude belum aktif karena secret belum tersedia.
- Belum ada video yang diunggah atau dijadwalkan.

## Urutan pekerjaan berikutnya (lanjutkan dari sini)

1. Periksa isi folder `ai-office/` dan struktur HyperFrames yang relevan; jangan mengasumsikan perintah atau port tanpa memeriksa dokumentasi/proyek.
2. Buat cara membuka prototipe kantor di Codespaces dengan langkah sesedikit mungkin. Jika terminal tidak dapat diakses melalui konektor, jelaskan hanya satu tindakan minimum yang perlu dilakukan pengguna.
3. Periksa mekanisme HyperFrames untuk membuat contoh scene animasi sederhana yang benar-benar bisa dirender. Gunakan pola dan versi yang cocok dengan repository, bukan contoh API yang ditebak.
4. Buat satu video demo pendek dengan karakter/ruang kantor atau scene pengenalan divisi, lalu uji render MP4 jika runtime tersedia.
5. Setelah demo stabil, tingkatkan simulasi kantor dan hubungkan peran agen bertahap. Pilih model/provider gratis atau lokal lebih dahulu; cek batas dan biaya.
6. Lanjutkan workflow YouTube: analisis video yang sudah ada, pertahankan tema/identitas kanal, riset ide lanjutan, naskah, storyboard, produksi, QC, paket metadata, lalu minta persetujuan sebelum publikasi.
7. Perbarui dokumen ini setiap kali ada perubahan, tes, kendala, atau keputusan penting.

## Cara melanjutkan di obrolan baru

Kirim kalimat ini:
**"Lanjutkan proyek Kantor AI YouTube dari HANDOFF.md di repository hyperframes, branch ai-office-setup. Baca catatan terakhir dulu dan teruskan dari pekerjaan yang belum selesai tanpa mengulang."**

Asisten harus membaca dokumen ini dari GitHub sebelum bertanya ulang. Jika konteks percakapan lama tidak tersedia, dokumen ini adalah sumber status proyek yang harus diutamakan.

## Update 2026-12-05 — fokus agen AI yang benar-benar bekerja

Prioritas proyek sekarang bukan simulasi kantor, melainkan workflow agen YouTube yang dapat dijalankan.
File baru/diubah:
- `ai-office/server.mjs`: server HTTP memakai endpoint OpenAI-compatible (default Groq), menyediakan `GET /` dan `GET /agents.html` untuk dashboard, `GET /health`, `POST /api/chat`, dan `POST /api/agents/run`.
- `ai-office/agents.html`: dashboard mobile untuk memasukkan satu perintah dan menjalankan lima agen secara berurutan.
- `ai-office/.env.example`: variabel `GROQ_API_KEY`, `AI_API_URL`, `AI_MODEL`, `AI_OFFICE_PORT`.
Agen: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube.
Default endpoint/model: Groq-compatible `https://api.groq.com/openai/v1/chat/completions`, model `openai/gpt-oss-120b`. Free-tier availability and model availability can change; check provider dashboard.
Required next steps:
1. User creates a provider API key (suggested Groq free tier) and adds it as Codespaces Secret named `GROQ_API_KEY`; never paste key into chat or commit it.
2. Start server from Codespaces terminal in repository root with `node ai-office/server.mjs` (no package install required; Node 18+ fetch support).
3. Open forwarded port 8787; dashboard root route should appear.
4. Test `/health`, then run a small topic through the five agents.
5. Fix runtime errors and only then call the agent system operational.
Important: this is an orchestrator calling one model five times in sequence, not five independent autonomous model instances. It does not yet fetch the user's YouTube analytics/channel data automatically, render video, or publish. It generates draft production outputs for review.
No API key is installed and no runtime test has been performed. Do not claim the system is running until tested.
