# Rencana Portofolio Editorial Teknik Informatika (`plan.md`)

Portofolio ini dibuat sebagai **website statis murni tanpa database** dengan konsep **Editorial / Swiss Poster** (latar gelap matte `#141414`, aksen merah tegas `#EA2A24`, tipografi tebal condensed `Anton` + `Inter`), mengikuti referensi desain yang dipilih.

---

## 1. Konsep Visual & Desain

- **Palet Warna:**
  - Latar utama: `#141414` (Matte Charcoal)
  - Aksen utama: `#EA2A24` (Bold Red)
  - Teks utama: `#F3F3F1` (Off-White) & `#8F8F8C` (Muted Gray)
- **Tipografi:**
  - Judul raksasa & heading: `Anton` (condensed, uppercase, rapat)
  - Teks deskripsi & metadata bar: `Inter`
- **Elemen Khas per Slide:**
  - Garis tipis (*hairline*) atas dan bawah dengan bar metadata (`CREATIVE PORTFOLIO`, tanggal, tautan website, username, dan lokasi).
  - Potret *cutout* bertumpuk (*layered*) di depan tipografi `PORTFOLIO` dan di depan lingkaran merah solid.

---

## 2. Struktur 5 Slide Portofolio

1. **Slide 1 — Hero (`PORTFOLIO`)**
   - Latar foto monokrom efek *horizontal motion blur* (`assets/img/hero-blur-bg.jpg`).
   - Tulisan raksasa merah **`PORTFOLIO`** selebar layar di belakang potret (`assets/img/foto-1.png`).
   - Deskripsi singkat mahasiswa Teknik Informatika di kiri bawah.
2. **Slide 2 — About (`HELLO, I'M [NAMA]`)**
   - Kolom kiri: Judul besar 3 baris + bio singkat fokus Teknik Informatika + tombol aksi.
   - Kolom kanan: Lingkaran merah solid di belakang potret kedua (`assets/img/foto-2.png`).
3. **Slide 3 — Education (`MY EDUCATION`)**
   - Kolom kiri: Lingkaran merah solid di belakang potret pertama (`assets/img/foto-1.png`).
   - Kolom kanan: Judul besar `MY EDUCATION` + daftar riwayat pendidikan (S1 Teknik Informatika & SMA/SMK) lengkap dengan tahun dan ringkasan materi yang dipelajari.
4. **Slide 4 — Featured Project & Tech Stack (`MY PROJECT`)**
   - Menampilkan **1 proyek utama saja** (proyek lainnya dihapus):
     - **Judul:** `PERANCANGAN ANTARMUKA PENGGUNA (UI/UX) WEBSITE PENDAFTARAN MAGANG PADA DINAS KOMUNIKASI DAN INFORMATIKA, PROVINSI BANTEN`
     - **Isi Kartu Proyek:** Nomor urut merah `01`, ringkasan permasalahan & tujuan perancangan, cakupan pekerjaan UI/UX (*User Flow*, *Wireframe*, *Design System*, *High-Fidelity UI*, dan *Interactive Prototype*), daftar tools (`Figma`), serta tombol **`LIHAT DOKUMENTASI`**.
   - **Modal Dokumentasi Interaktif (saat tombol `LIHAT DOKUMENTASI` diklik):**
     - Membuka panel/modal dokumentasi statis (tanpa database) berisi 3 tab:
       1. **Ringkasan & User Flow:** Latar belakang, tujuan, serta alur pengguna (Pelamar Magang & Admin Diskominfo Banten).
       2. **Struktur Halaman & Design System:** Disesuaikan dengan galeri mockup (`01. Halaman Login`, `02. Dashboard Admin`, `03. Setting Profil`) serta standar warna hijau instansi, latar terang, tipografi, dan komponen UI.
       3. **Galeri Mockup UI:** Menampilkan 3 desain antarmuka asli proyek (`01. Halaman Login`, `02. Dashboard`, `03. Setting Profil`) dengan fitur klik untuk memperbesar (*lightbox*).
   - Dilengkapi strip `CORE TECH STACK & TOOLS` di bagian bawah.
5. **Slide 5 — Contact (`LET'S WORK TOGETHER`)**
   - Email langsung dengan tombol salin ke clipboard, tautan GitHub & LinkedIn, dan form kontak statis berbasis `mailto:` (tanpa database).

---

## 3. Cara Menyesuaikan Data Asli Kamu

1. Foto sudah terpasang menggunakan cutout transparan kamu di `assets/img/`:
   - `assets/img/foto-1.png` → dipakai di bagian **PORTFOLIO** dan **MY EDUCATION**
   - `assets/img/foto-2.png` → dipakai di bagian **HELLO, I'M**
2. Edit nama (`[NAMA DEPAN]`, `[NAMA BELAKANG]`), universitas (`[Nama Universitas]`), kota, email, dan daftar proyek di `index.html`.
