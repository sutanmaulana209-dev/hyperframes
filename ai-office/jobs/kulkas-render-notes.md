# Render notes — Sistem Kerja Kulkas

## Asset dibuat
- `ai-office/scenes/kulkas-isometric.html`: komposisi animasi vektor 720×1280, 45 detik, 6 segmen adegan, transisi fade, push-in kamera, jalur biru/oranye bergerak, label suhu dan subtitle Bahasa Indonesia.
- Visual dibangun sebagai aproksimasi editable, bukan rekonstruksi frame-per-frame. Referensi pemilik: `129498.mp4`.

## Penting sebelum MP4 final
1. Buka HTML di browser untuk inspeksi visual.
2. Jalankan melalui HyperFrames renderer lokal di branch ini dan pastikan renderer dapat seek ke waktu frame tertentu.
3. Ambil snapshot pada 0, 6, 14, 24, 34, 42 detik; perbaiki jika teks/objek terpotong.
4. Audio sengaja belum dipasang. Jangan memakai suara robot. Tambahkan hanya narator Bahasa Indonesia yang benar-benar natural dan gratis, atau serahkan track audio terpisah untuk diganti.
5. Ekspor MP4 H.264 720×1280 30fps; periksa hasil dan durasi tepat 45 detik.

## Status
- [x] Konsep visual editable dibuat.
- [x] Adegan, warna jalur dingin/panas, label dan subtitle disusun.
- [ ] Renderer HyperFrames dijalankan dan MP4 diperiksa.
- [ ] Narasi natural gratis ditambahkan.
