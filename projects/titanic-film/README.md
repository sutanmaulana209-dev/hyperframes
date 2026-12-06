# TITANIC: Kisah Kapal yang Menantang Samudra

Proyek film dokumenter-cerita animasi berbahasa Indonesia tentang RMS Titanic.

## Status
- [x] Struktur proyek khusus Titanic dibuat di repositori HyperFrames.
- [x] Komposisi awal 16:9, 1920×1080, 24 fps, target 10 menit.
- [x] Sepuluh bab visual tersusun di timeline.
- [ ] Naskah narasi final disinkronkan ke setiap bab.
- [ ] Rekaman narator, musik, dan efek suara ditambahkan.
- [ ] Footage AI / ilustrasi sinematik tambahan dimasukkan.
- [ ] Pemeriksaan HyperFrames dan render MP4 dilakukan.

## Cara kerja
Proyek ini menggunakan HyperFrames untuk menyusun animasi HTML/SVG menjadi MP4. Komposisi awal berada di `index.html`. Sumber visual berbasis SVG dan CSS merupakan animasi grafis, bukan footage AI fotorealistis. Footage AI dapat ditambahkan kemudian sebagai klip media tanpa mengubah alur cerita.

## Menjalankan saat lingkungan render tersedia
Dari folder proyek:
```bash
npx hyperframes check --json
npx hyperframes preview
npx hyperframes render
```

Persyaratan: Node.js 22.19+ dan FFmpeg. Render penuh 10 menit membutuhkan waktu dan sumber daya lebih besar daripada preview singkat.

## Urutan bab
1. Pembangunan di Belfast
2. Peluncuran kapal — 31 Mei 1911
3. Pelayaran perdana — 10 April 1912
4. Kehidupan di atas kapal
5. Peringatan gunung es
6. Tabrakan pada malam 14 April 1912
7. Evakuasi penumpang
8. Kapal tenggelam pada dini hari 15 April 1912
9. Penyelamatan oleh RMS Carpathia
10. Warisan Titanic dan perubahan keselamatan pelayaran

## Catatan sejarah
Film harus membedakan fakta sejarah dari dramatisasi. Hindari dialog rekaan yang disajikan sebagai kutipan asli, serta gambaran sensasional terhadap para korban.
