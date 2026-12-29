# Jejak Sunan Gunung Jati — Game Edukasi SKI SD/MI

Aplikasi web **Game Interaktif Sejarah Kebudayaan Islam (SKI)** khusus materi **Sunan Gunung Jati (Syarif Hidayatullah)** untuk siswa SD/MI. Dirancang ringan tanpa proses build tambahan agar langsung berjalan di **GitHub Pages** maupun dibuka langsung di browser.

## Mode Permainan & Fitur Utama

1. **Garis Waktu Sunan Gunung Jati (3 Babak / 15 Peristiwa)**
   - Susun urutan kisah menggunakan *drag-and-drop* atau *klik-lalu-pasang* (ramah layar sentuh):
     - Babak 1: *Masa Muda & Menuntut Ilmu*
     - Babak 2: *Dakwah & Kesultanan Cirebon*
     - Babak 3: *Warisan & Teladan Abadi*
   - Dilengkapi tombol **Petunjuk**, acak ulang, koreksi langsung, dan ringkasan sejarah.

2. **Pasangkan Tokoh, Karya & Teladan (3 Set / 18 Pasangan)**
   - Cocokkan keluarga & tokoh sezaman (Syarif Abdullah, Nyai Rara Santang, Pangeran Walangsungsang, Maulana Hasanuddin, Sunan Ampel), karya/tempat/wasiat (*Ingsun titip tajug lan fakir miskin*, Masjid Agung Sang Cipta Rasa, Keraton Pakungwati, Jayakarta, Fatahillah), dan nilai keteladanan.

3. **Kuis Cerdas Sunan Gunung Jati (20 Bank Soal)**
   - Pilih topik (*Semua Topik*, *Biografi & Keluarga*, *Dakwah & Kepemimpinan*, *Teladan & Warisan*) serta mode **Berwaktu (25 detik)** atau **Santai (Tanpa waktu)**.
   - Dilengkapi bantuan **50:50**, **Petunjuk**, pengali **Kombo**, serta pembahasan instan di setiap soal.

4. **Peta Perjalanan & Dakwah (2 Peta / 10 Lokasi)**
   - **Perjalanan Menuntut Ilmu**: Mesir, Makkah, Jalur Laut Nusantara, Ampel Denta (Surabaya), hingga Cirebon.
   - **Dakwah di Jawa Barat**: Banten, Jayakarta (Sunda Kelapa), Keraton Pakungwati, Masjid Agung Sang Cipta Rasa, dan Astana Gunung Jati.

5. **XP, Level, 6 Lencana & Sertifikat Cetak**
   - Progres, nama pemain, skor terbaik, dan lencana tersimpan otomatis di `localStorage`.
   - Efek suara sintesis ringan (*Web Audio API*) yang bisa dinyalakan/dimatikan.
   - Fitur **Rapor & Sertifikat** yang dapat dicetak atau disimpan sebagai PDF.

## Cara Menjalankan di GitHub Pages

1. Pastikan file `index.html`, `style.css`, `app.js`, dan `.nojekyll` berada di branch `main`.
2. Buka **Settings → Pages** di repositori GitHub, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
3. Akses situs melalui tautan GitHub Pages repositori Anda.
