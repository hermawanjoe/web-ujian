# Aplikasi Ujian Online (SPA)

Aplikasi ujian berbasis web single-page application (SPA) menggunakan HTML5, CSS3, dan Vanilla JavaScript. Mendukung rumus matematika (KaTeX), gambar, 4 tipe soal, dan integrasi Google Drive.

## 🚀 Cara Menjalankan Secara Lokal
1. Simpan keempat file (`index.html`, `style.css`, `app.js`, `questions.js`) dalam satu folder.
2. Buka file `index.html` di browser modern (Chrome/Firefox/Edge).
3. Aplikasi siap digunakan (mode offline/local storage aktif).

## ☁️ Cara Deploy Backend (Google Apps Script)
1. Buka [script.google.com](https://script.google.com/).
2. Buat proyek baru, hapus kode default, dan tempelkan isi `google-apps-script/Code.gs`.
3. Simpan proyek (beri nama "Backend Ujian").
4. Klik **Deploy** > **New Deployment**.
5. Pilih type: **Web app**.
6. Konfigurasi:
   - Description: `Versi 1`
   - Execute as: **Me** (akun Google Anda)
   - Who has access: **Anyone** (Penting agar fetch dari frontend tidak diblokir CORS).
7. Klik **Deploy**, salin **Web App URL**.
8. Buka file `app.js`, ganti nilai `CONFIG.gasEndpoint` dengan URL yang baru disalin.

## 📊 Cara Melihat Hasil
1. Data otomatis masuk ke Spreadsheet di Google Drive Anda (Sheet bernama "Hasil Ujian").
2. File CSV bernama `Hasil_Ujian_YYYYMMDD.csv` otomatis dibuat di root Google Drive Anda setiap kali ada submission (bisa dibuka di Excel).
3. *Opsional*: Untuk ekspor `.xlsx` murni, ikuti petunjuk komentar di dalam `Code.gs` untuk mengaktifkan Google Drive Advanced Service.

## ✨ Fitur Utama
- **Persistensi**: Jawaban tersimpan di LocalStorage, aman dari refresh halaman.
- **Matematika**: Render LaTeX otomatis via KaTeX (`$rumus$`).
- **Responsif**: Tampilan menyesuaikan desktop dan mobile.
- **Dark Mode**: Mendukung preferensi sistem atau toggle manual.
