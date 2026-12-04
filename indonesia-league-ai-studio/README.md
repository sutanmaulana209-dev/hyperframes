# INDONESIA LEAGUE AI STUDIO

Kantor produksi semi-otomatis untuk channel YouTube INDONESIA LEAGUE.

## Kebijakan tetap

- Mode operasi: semi-otomatis.
- Semua video wajib mendapat persetujuan eksplisit pemilik channel sebelum diunggah atau dijadwalkan.
- Tidak ada agen, workflow, script, atau integrasi yang boleh melewati gerbang persetujuan ini.
- Pertahankan identitas visual animasi channel. Tingkatkan detail kecil, tekstur, gerak kamera, transisi, pencahayaan, dan kejelasan mekanisme secara bertahap.
- Jangan menghapus, mengganti, atau mengubah video lama tanpa instruksi pemilik.
- Prioritaskan alat gratis/open-source; cek batas paket gratis sebelum mengandalkannya.

## Tim

| Tim | Nama | Tanggung jawab |
|---|---|---|
| Direktur | ATLAS | Menerima brief, membagi tugas, menjaga standar, menggabungkan hasil, meminta persetujuan pemilik. |
| 01 | MECHAVISION | Ide, riset visual, dan penjelasan mekanisme alat rumah tangga/benda sehari-hari. |
| 02 | ECOGENESIS | Edukasi alam, lingkungan, ekosistem, pertanian, peternakan, dan manfaatnya. |
| 03 | FACTFORGE | Riset sumber, verifikasi fakta, pemeriksaan klaim, dan daftar referensi. |
| 04 | STORYPULSE | Hook, judul awal, naskah narasi, storyboard, pembagian adegan, dan subtitle. |
| 05 | PIXELFORGE | Arahan visual, konsistensi animasi, detail objek, kamera, transisi, serta produksi HyperFrames. |
| 06 | GROWTHCORE | Analisis performa, ide optimasi judul/thumbnail, retensi, dan pertumbuhan subscriber. |
| 07 | CONTENTLAB | Mengembangkan ide konten baru dan seri lanjutan dari video yang sudah ada; menyusun kalender konten, sudut bahasan, format eksperimen, dan paket konsep untuk ditinjau ATLAS. |

## Alur kerja wajib

1. ATLAS menerima topik atau tujuan dari pemilik.
2. ATLAS memilih MECHAVISION atau ECOGENESIS sebagai tim topik.
3. FACTFORGE mengumpulkan sumber dan menandai klaim yang belum terverifikasi.
4. STORYPULSE membuat naskah dan storyboard.
5. PIXELFORGE membuat arahan visual yang mengikuti pedoman gaya channel.
6. CONTENTLAB mengembangkan kalender dan konsep episode baru maupun lanjutan dari katalog video yang sudah ada, tanpa mengubah video lama.
7. PIXELFORGE membuat arahan visual yang mengikuti pedoman gaya channel.
8. GROWTHCORE menyiapkan metadata dan rekomendasi distribusi berdasarkan data yang tersedia.
9. ATLAS menyajikan paket tinjauan kepada pemilik.
10. Pemilik menyetujui, meminta revisi, atau menolak.
11. Hanya setelah persetujuan eksplisit, video boleh dipindahkan ke tahap unggah/jadwal. Persetujuan naskah saja bukan persetujuan publikasi video final.
12. Setelah tayang, GROWTHCORE mengevaluasi performa dan memberi rekomendasi untuk episode berikutnya.

## Gerbang persetujuan publikasi

Status proyek:
- IDEA
- RESEARCH
- SCRIPT_DRAFT
- SCRIPT_REVIEW
- STORYBOARD
- PRODUCTION
- VIDEO_REVIEW
- APPROVED_TO_PUBLISH
- PUBLISHED
- REVISION_REQUIRED
- REJECTED

Hanya pemilik channel yang dapat menetapkan APPROVED_TO_PUBLISH. Status ini berlaku untuk satu versi video final tertentu. Jika file video berubah setelah disetujui, persetujuan harus diminta ulang.

## Kesejahteraan dan tata ruang kantor virtual

Kantor virtual memiliki area kerja untuk tujuh tim, ruang rapat/briefing, **kantin karyawan**, dan **ruang santai**. Kantin dan ruang santai menjadi area rehat; karakter AI boleh berpindah ke sana saat status tugas menunjukkan jeda/istirahat. Tampilan aktivitas harus mengikuti status tugas yang benar-benar tercatat. Animasi karakter yang tidak terhubung ke pekerjaan nyata wajib diberi label DEMO atau SIMULASI, bukan ditampilkan seolah-olah agen sedang bekerja sungguhan.

Kebijakan kerja: jeda dan istirahat adalah bagian dari desain kantor. Tidak boleh membuat klaim bahwa agen bekerja terus-menerus atau 24/7 jika tidak ada proses yang benar-benar berjalan.

## Struktur folder yang disarankan

```
projects/
  2026/
    episode-slug/
      brief.md
      research.md
      script.md
      storyboard.md
      visual-prompts.md
      assets/
      exports/
      metadata.md
      approval.md
      performance.md
templates/
  episode-brief.md
  research.md
  script-and-storyboard.md
  approval.md
```

## Standar visual channel

- Gunakan video-video INDONESIA LEAGUE yang diberikan pemilik sebagai referensi utama.
- Pertahankan komposisi, bahasa visual, karakter warna, gaya objek, teks, dan ritme yang sudah dikenal penonton.
- Perbaikan yang diperbolehkan: detail komponen, tekstur, bayangan, pencahayaan, animasi gerak, zoom, transisi, label, dan kejelasan diagram.
- Jangan mengganti identitas visual secara drastis atau menambahkan efek yang mengganggu pemahaman.
- Untuk mekanisme benda, tampilkan komponen dan alur kerja dengan jelas.
- Untuk edukasi lingkungan, tampilkan ekosistem dan hubungan sebab-akibat secara mudah dipahami.
- Jika referensi visual suatu adegan belum tersedia, tandai sebagai usulan, jangan mengklaim sudah cocok dengan video referensi.

## Standar riset dan naskah

- Pisahkan fakta bersumber, interpretasi, dan ide visual.
- Sertakan URL/sumber dan tanggal akses untuk klaim faktual.
- Tandai ketidakpastian; jangan mengarang angka, kutipan, atau mekanisme.
- Hook harus menarik tetapi tidak menyesatkan.
- Naskah harus sesuai durasi dan dapat divisualisasikan.
- Jangan menjanjikan views atau subscriber.

## Alat awal

- GitHub: repositori, versi dokumen, dan arsip proyek.
- HyperFrames: komposisi HTML/CSS/JS dan render MP4; membutuhkan lingkungan lokal yang sesuai.
- ChatGPT: koordinasi, riset, penulisan, review, dan perencanaan.
- Windsor.ai: analitik YouTube yang telah dikoneksikan.
- YouTube Studio: pemeriksaan akhir dan publikasi manual setelah persetujuan pemilik.

Biaya dan batas pemakaian layanan pihak ketiga harus diperiksa sebelum dipakai. Tidak ada kredensial, token, atau kata sandi yang boleh disimpan di dokumen ini atau di-commit ke GitHub.

## Format perintah ke ATLAS

```text
ATLAS, buat episode baru.
Topik:
Tim topik: MECHAVISION atau ECOGENESIS
Target durasi:
Format: Shorts atau video panjang
Catatan:
```

## Paket tinjauan untuk pemilik

Sebelum meminta persetujuan publikasi, ATLAS wajib menyajikan:
- Judul dan deskripsi final
- Naskah final
- Storyboard/ringkasan adegan
- Thumbnail final
- File video final atau tautan review yang dapat dibuka
- Pemeriksaan fakta dan sumber
- Catatan hak penggunaan aset/audio
- Status: MENUNGGU PERSETUJUAN PEMILIK

Tidak boleh ada publikasi otomatis.
