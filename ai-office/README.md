# Kantor AI YouTube

Sistem pendamping untuk membantu produksi konten kanal YouTube yang sudah ada. Fokusnya adalah agen yang mengerjakan tugas nyata, bukan simulasi kantor.

## Yang tersedia
- `server.mjs`: server API dan koordinator agen.
- `agents.html`: dashboard mobile satu perintah.
- Lima agen berurutan: Peneliti, Penulis Naskah, Produser Visual, Editor/Pemeriksa, Strategi YouTube.
- Hasil tiap proses disimpan ke folder `ai-office/runs/` di Codespace dan dapat diunduh sebagai Markdown dari dashboard.
- `WORKFLOW.md`: pembagian peran dan alur produksi.
- `STORYBOARD-TEMPLATE.md`: format storyboard.
- `HANDOFF.md`: catatan kesinambungan proyek untuk obrolan berikutnya.

## Menjalankan dashboard
1. Tambahkan secret bernama `GROQ_API_KEY` di pengaturan Codespaces untuk repository ini. Buat kunci di [Groq Console](https://console.groq.com/keys). Jangan pernah mengirim kunci melalui chat atau menyimpannya di Git.
2. Di terminal Codespaces pada root repository, jalankan:
   ```bash
   node ai-office/server.mjs
   ```
3. Buka tab **Ports**, pastikan port `8787` terlihat, lalu buka alamat port tersebut. Dashboard Kantor AI YouTube akan muncul.
4. Masukkan satu perintah produksi dan tekan **Jalankan 5 Agen**. Tunggu hingga semua agen selesai, lalu unduh hasil Markdown.

Node.js 18 atau lebih baru diperlukan. Tidak perlu memasang paket tambahan untuk server agen ini.

## Konfigurasi provider
Default menggunakan endpoint Groq yang kompatibel dengan format OpenAI:
- `AI_API_URL=https://api.groq.com/openai/v1/chat/completions`
- `AI_MODEL=openai/gpt-oss-120b`
- `AI_OFFICE_PORT=8787`

Bila provider mengubah model atau batas free-tier, ubah `AI_MODEL` atau `AI_API_URL` melalui environment Codespaces. Free tier memiliki batas dan ketersediaannya dapat berubah; tidak dijamin tanpa batas.

## Batas kemampuan saat ini
- Ini adalah satu koordinator yang memanggil model AI lima kali secara berurutan, bukan lima model otonom yang berjalan sendiri.
- Agen membuat draf riset, naskah, storyboard, pemeriksaan, dan paket metadata. Agen belum otomatis mengambil analytics YouTube, memverifikasi sumber web secara langsung, merender MP4, atau menerbitkan video.
- Hasil harus diperiksa manusia sebelum produksi dan publikasi.
- Server belum dapat dinyatakan aktif sampai secret ditambahkan dan uji runtime dilakukan.
- Kode inti HyperFrames tidak diubah; semua komponen Kantor AI berada di folder ini.

## Keamanan
Simpan API key hanya sebagai Codespaces Secret atau environment variable server. Jangan commit file rahasia, jangan taruh key di HTML/browser, dan jangan paste key ke percakapan.
