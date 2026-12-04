# Membuka Indonesia League AI Studio

Dashboard kantor berada di folder `indonesia-league-ai-studio/office-dashboard`.

## Publikasi gratis melalui GitHub Pages

Workflow otomatis sudah disiapkan di `.github/workflows/deploy-office.yml`. Setiap perubahan dashboard pada branch `indonesia-league-ai-studio` akan mencoba menerbitkan situs.

**Aktivasi satu kali yang masih perlu dilakukan pemilik repository:**

1. Buka repository: https://github.com/sutanmaulana209-dev/hyperframes
2. Masuk ke **Settings**.
3. Pilih **Pages** pada menu Code and automation.
4. Pada **Build and deployment**, ubah **Source** menjadi **GitHub Actions**.
5. Kembali ke tab **Actions**, buka workflow **Publish Indonesia League AI Studio**, lalu jalankan **Run workflow** bila belum berjalan otomatis.
6. Setelah job Deploy selesai dengan status hijau, buka alamat Pages yang ditampilkan pada ringkasan deployment. Biasanya berbentuk `https://USERNAME.github.io/REPOSITORY/`.

Jangan gunakan link file GitHub untuk melihat aplikasi. Gunakan URL Pages setelah deployment sukses.

## Batas versi sekarang

- Antarmuka responsif untuk ponsel dan komputer.
- Karakter figur balok mainan merupakan ilustrasi CSS, bukan model 3D interaktif.
- Antrean tugas disimpan secara lokal di browser yang digunakan.
- Belum ada agen AI yang menjalankan tugas di belakang layar dan belum terhubung ke YouTube Studio.
- Jangan menganggap indikator avatar sebagai bukti pekerjaan AI selesai.
- Publikasi video tetap memerlukan persetujuan pemilik channel.
