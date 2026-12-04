# Kantor AI YouTube

Satu dashboard mobile untuk mengelola workflow produksi kanal YouTube yang sudah ada.

## Dashboard terpadu
Buka dashboard pada root server: `/` atau `/agents.html`. Di dalamnya tersedia:
- **Beranda:** pintasan pekerjaan dan laporan terbaru.
- **Tim AI:** jalankan lima peran berurutan dan unduh hasil Markdown.
- **Kantor:** simulasi visual melalui tab yang sama.
- **Produksi video:** pratinjau scene animasi dan petunjuk render MP4.
- **Laporan:** daftar hasil produksi yang disimpan di Codespace.

Server menyediakan `GET /health`, `GET /api/runs`, `GET /api/runs/:filename`, dan `POST /api/agents/run`.

## Aktivasi (satu kali)
1. Buat API key di [Groq Console](https://console.groq.com/keys), simpan sebagai GitHub Codespaces Secret bernama `GROQ_API_KEY`. Isi Secret adalah nilai API key. Jangan pernah membagikannya di chat atau Git.
2. Pada Codespace aktif, dari root repository jalankan `node ai-office/server.mjs`.
3. Buka port `8787` dari tab Ports. Setelah itu semua menu dashboard berada pada satu halaman.

Node.js 18+ diperlukan untuk server agen. Tidak perlu install paket tambahan untuk server ini.

## Provider
Default endpoint `https://api.groq.com/openai/v1/chat/completions`, model `openai/gpt-oss-120b`, port `8787`. Ketersediaan model dan kuota free-tier dapat berubah; tidak dijamin tanpa batas.

## Render MP4
Scene sumber ada di `demo/index.html`. Untuk merender melalui HyperFrames dibutuhkan Node.js 22.19+, FFmpeg, dan browser HyperFrames:
```bash
npx hyperframes browser ensure
npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4
```
Pratinjau scene pada dashboard bukan file MP4. MP4 belum dianggap selesai sampai render berhasil dan hasilnya diperiksa.

## Batas kemampuan
- Lima peran dijalankan oleh satu model yang dipanggil berurutan, bukan lima agen independen.
- Belum otomatis membaca analytics YouTube, melakukan verifikasi web langsung, atau mempublikasikan video.
- Tidak ada upload/jadwal tayang tanpa persetujuan pemilik.
- Workflow GitHub Actions memeriksa sintaks dan keberadaan berkas, bukan menguji API provider atau render runtime.

## Keamanan
API key hanya di Codespaces Secret/environment server. Jangan letakkan di HTML, browser, Git, screenshot, atau percakapan.
