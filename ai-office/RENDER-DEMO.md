# Render demo Kantor AI

Scene animasi ada di `ai-office/demo/index.html`. Dashboard utama di `ai-office/agents.html` menyediakan tab **Produksi video** dan tombol **Buat MP4 Demo**. Tombol itu mencoba menyiapkan browser dan menjalankan render otomatis.

## Persyaratan render
- Node.js **22.19 atau lebih baru**.
- FFmpeg tersedia.
- CLI HyperFrames dapat dijalankan dari root repository.
- Browser headless HyperFrames; dashboard mencoba menyiapkannya dengan `npx hyperframes browser ensure`.
- Koneksi internet untuk mengunduh browser/dependensi dan memuat GSAP dari CDN.

## Render manual bila diperlukan
Dari root repository:
```bash
npx hyperframes browser ensure
npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4
```

Jangan jalankan `npx hyperframes init` di root repository ini; proyek HyperFrames sudah ada.

## Status
HTML scene sudah disimpan di GitHub. MP4 belum dianggap selesai sampai render benar-benar berhasil dan hasilnya diputar ulang. Sesi GitHub connector tidak memiliki terminal Codespaces untuk menjalankan browser/FFmpeg. Jika dashboard menampilkan error, baca detail di tab Produksi video atau jalankan perintah manual di atas.
