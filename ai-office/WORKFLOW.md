# Struktur Tim dan Alur Kerja — Kantor AI

## Tim virtual
1. **Koordinator produksi (ChatGPT):** menerima arahan pemilik kanal, membagi tugas, menjaga daftar pekerjaan, dan meminta persetujuan sebelum publikasi.
2. **Riset & pemeriksa fakta:** mencari ide yang masih satu jalur dengan video kanal, memeriksa klaim, mencatat sumber, dan menghindari pengulangan.
3. **Penulis naskah:** menyusun hook, narasi, struktur babak, CTA yang wajar, dan storyboard.
4. **Desainer visual & animator:** menyiapkan arahan visual, aset, gerak karakter, transisi, dan komposisi.
5. **Produser audio:** menyiapkan naskah voice-over, musik/efek yang legal digunakan, serta level audio.
6. **Editor & QC:** menyusun adegan, subtitle, memeriksa ejaan, kontinuitas, audio, rasio, dan hasil render.
7. **Strategi YouTube:** membuat opsi judul, deskripsi, thumbnail brief, chapter, dan evaluasi metrik.
8. **Kru komunitas:** merangkum komentar dan menyusun balasan; tidak mengirim tanpa persetujuan.
9. **Kesejahteraan tim:** menyediakan jadwal jeda, kantin, dan lounge dalam simulasi kantor.

## Alur setiap video
- **Brief:** topik, tujuan, durasi, audiens, dan hubungan dengan video kanal yang sudah ada.
- **Riset:** kumpulkan sumber primer/tepercaya dan tandai klaim yang belum terverifikasi.
- **Naskah:** hook 5–15 detik, isi terstruktur, penutup; hindari clickbait yang tidak sesuai isi.
- **Storyboard:** setiap adegan memiliki durasi, narasi, visual, gerak, teks layar, dan audio.
- **Produksi:** buat adegan HTML/CSS/JS atau aset visual yang dapat dirender dengan HyperFrames.
- **QC:** cek fakta, hak penggunaan aset, audio, subtitle, keterbacaan di ponsel, dan hasil MP4.
- **Persetujuan:** pemilik kanal memeriksa video dan metadata.
- **Publikasi & evaluasi:** hanya setelah persetujuan; catat views, retention, CTR, dan subscriber secara berkala.

## Aturan biaya dan keamanan
- Prioritaskan fitur lokal/gratis dan alat open-source.
- Jangan menganggap API gratis. Cek harga dan batas penggunaan sebelum mengaktifkan provider.
- Simpan token hanya sebagai secret server-side. Jangan commit token atau menempelkannya ke chat.
- Jangan membeli kredit, mengaktifkan langganan, mengunggah, atau menjadwalkan tanpa izin.
- Jika provider AI belum terhubung, koordinator tetap dapat menyiapkan dokumen, naskah, storyboard, dan aset statis tanpa mengaku agen otomatis aktif.

## Status implementasi
- Simulasi kantor HTML/CSS/JS mandiri: prototipe visual.
- Server proxy Claude: scaffold; perlu secret API dan uji runtime.
- Render MP4: belum diverifikasi di Codespaces.
