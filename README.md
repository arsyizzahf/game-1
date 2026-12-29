# Jejak Cahaya Islam — Game Edukasi SKI SD/MI

Aplikasi web **Game Interaktif Sejarah Kebudayaan Islam (SKI)** untuk siswa SD/MI (Kurikulum Merdeka / Madrasah Kelas 3–6). Dirancang ringan tanpa proses build tambahan agar langsung berjalan di **GitHub Pages** maupun dibuka langsung di browser.

## Mode Permainan & Fitur Utama

1. **Garis Waktu Sejarah (3 Babak)**
   - Urutkan peristiwa penting sejarah Islam menggunakan *drag-and-drop* atau *klik-lalu-pasang* (ramah layar sentuh):
     - Babak 1: *Masa Kelahiran & Kenabian*
     - Babak 2: *Masa Madinah & Khulafaur Rasyidin*
     - Babak 3: *Jejak Islam di Nusantara (Wali Songo)*
   - Dilengkapi tombol **Petunjuk**, acak ulang, koreksi langsung, dan ringkasan fakta sejarah.

2. **Pasangkan Tokoh & Tempat (3 Set)**
   - Cocokkan nama sahabat, Khulafaur Rasyidin, Wali Songo, dan tempat bersejarah dengan ciri khas atau perannya.
   - Menampilkan jumlah percobaan, waktu, serta kotak *Tahukah Kamu?* setiap kali pasangan cocok.

3. **Kuis Cerdas SKI (20 Bank Soal)**
   - Pilih topik (*Semua Topik*, *Kisah Nabi Muhammad*, *Khulafaur Rasyidin*, *Wali Songo*) serta mode **Berwaktu (25 detik)** atau **Santai (Tanpa waktu)**.
   - Dilengkapi bantuan **50:50**, **Petunjuk**, pengali **Kombo**, serta pembahasan instan di setiap soal.

4. **Peta Petualangan Sejarah (2 Peta Interaktif)**
   - Klik penanda berkilau pada **Peta Jejak Hijrah & Dakwah Nabi** dan **Peta Dakwah Wali Songo** untuk membaca kisah singkat dan hikmah teladannya.

5. **XP, Level, 6 Lencana & Sertifikat Cetak**
   - Progres, nama pemain, skor terbaik, dan lencana tersimpan otomatis di `localStorage`.
   - Efek suara sintesis ringan (*Web Audio API*) yang bisa dinyalakan/dimatikan.
   - Fitur **Rapor & Sertifikat** yang dapat dicetak atau disimpan sebagai PDF.

## Cara Menjalankan di GitHub Pages

1. Pastikan file `index.html`, `style.css`, `app.js`, dan `.nojekyll` berada di branch `main`.
2. Buka **Settings → Pages** di repositori GitHub, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
3. Situs akan aktif pada tautan GitHub Pages repositori Anda.
