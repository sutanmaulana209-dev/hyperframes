# Demo render Kantor AI

Scene demo dibuat di `ai-office/demo/index.html` dengan pola komposisi HyperFrames yang diambil dari template Blank bawaan CLI: elemen root `data-composition-id`, `data-start`, `data-duration`, `data-width`, `data-height`, timeline GSAP tersimpan pada `window.__timelines["main"]`.

## Persyaratan
- Node.js **22.19 atau lebih baru** (syarat CLI HyperFrames saat ini; server AI Office sendiri memakai Node 18+).
- FFmpeg tersedia.
- Browser headless HyperFrames terpasang: `npx hyperframes browser ensure`.
- Koneksi internet saat render untuk memuat GSAP dari CDN.

## Render dari root repository
Jalankan:
```bash
npx hyperframes render -c ai-office/demo/index.html -o ai-office/demo/kantor-ai-demo.mp4
```

Jika CLI belum tersedia di lingkungan, gunakan versi CLI yang cocok dengan repository. Jangan jalankan `npx hyperframes init` di root repository ini karena itu akan membuat proyek baru yang tidak diperlukan.

## Status
Berkas HTML adalah scene sumber yang sudah disiapkan. MP4 **belum dihasilkan atau diuji** karena sesi GitHub ini tidak menyediakan akses terminal Codespaces untuk menjalankan browser/FFmpeg. Setelah render, periksa MP4 dari awal sampai akhir sebelum dipakai atau diunggah.
