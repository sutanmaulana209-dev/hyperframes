# Kantor AI YouTube

Sistem pendamping produksi untuk mengembangkan kanal YouTube yang sudah ada. Prioritasnya workflow produksi yang bisa dijalankan; simulasi kantor hanya visual pendukung.

## Isi folder
- `server.mjs`: server API dan koordinator lima tahap agen.
- `agents.html`: dashboard mobile satu perintah.
- `demo/index.html`: scene animasi kantor untuk pipeline HyperFrames.
- `RENDER-DEMO.md`: persyaratan dan perintah render scene demo.
- `office.html`: prototipe simulasi kantor interaktif.
- `WORKFLOW.md`, `STORYBOARD-TEMPLATE.md`: alur dan template produksi.
- `HANDOFF.md`: catatan status untuk melanjutkan proyek tanpa mengulang.

## Menjalankan dashboard agen
1. Buat API key di [Groq Console](https://console.groq.com/keys), lalu simpan di GitHub repository Codespaces Secret dengan nama `GROQ_API_KEY`. Isi Secret adalah nilai API key yang disalin dari Groq. Jangan kirim key lewat chat atau commit ke Git.
2. Di Codespace aktif pada root repository, jalankan `node ai-office/server.mjs`.
3. Buka tab **Ports**, buka port `8787`, lalu jalankan satu perintah produksi di dashboard.
4. Unduh hasil Markdown setelah kelima tahap selesai.

Server agen memerlukan Node.js 18+ dan tidak perlu install paket tambahan.

## Provider
Default:
- `AI_API_URL=https://api.groq.com/openai/v1/chat/completions`
- `AI_MODEL=openai/gpt-oss-120b`
- `AI_OFFICE_PORT=8787`

Ketersediaan model dan kuota free-tier dapat berubah. Tidak ada jaminan penggunaan tanpa batas. Jangan aktifkan layanan berbayar tanpa persetujuan pemilik.

## Render scene demo HyperFrames
Scene sumber ada di `demo/index.html`. Panduan lengkap: [RENDER-DEMO.md](./RENDER-DEMO.md).

CLI HyperFrames pada repository ini memerlukan Node.js **22.19+**, FFmpeg, dan browser headless yang disiapkan melalui `npx hyperframes browser ensure`. Dari root repository:
```bash
npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4
```
MP4 belum dianggap jadi sebelum perintah tersebut berhasil dan hasilnya diputar ulang. Sesi GitHub connector tidak memiliki terminal Codespaces untuk menjalankan render.

## Batas kemampuan saat ini
- Orkestrator memakai satu model yang dipanggil lima kali berurutan; bukan lima model otonom yang berjalan sendiri.
- Agen belum otomatis membaca analytics/video kanal YouTube, melakukan penelusuran web dan verifikasi sumber langsung, menghasilkan MP4, atau menerbitkan video.
- Scene demo adalah HTML/GSAP yang disiapkan mengikuti template Blank bawaan HyperFrames; belum dirender atau diuji di browser.
- Tidak ada video yang diunggah/dijadwalkan tanpa persetujuan pemilik.

## Keamanan
API key hanya boleh berada di Codespaces Secret atau environment server. Jangan taruh key di HTML, browser, Git, screenshot, atau percakapan.
