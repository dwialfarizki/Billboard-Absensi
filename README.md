# Billboard Absensi — STAS-RG

Aplikasi frontend digital signage **Billboard Absensi — Monitoring Mahasiswa Magang & Riset** dengan tata letak **Full Responsive Landscape** yang otomatis menyesuaikan berbagai ukuran dan rasio layar (HD, Full HD, QHD, 4K, 16:10, hingga Ultrawide) menggunakan **Vite + React + Tailwind CSS**.

## Fitur Utama

- **Full Responsive Landscape**: Mengisi penuh 100% seluruh area layar tanpa ruang kosong di tepi maupun scrollbar, dengan skala tipografi dan jumlah kolom/baris yang beradaptasi otomatis terhadap ukuran layar.
- **Countdown Progress Bar (0% → 100%)**: Indikator hitung mundur tipis di paling atas layar yang tersinkronisasi dengan timer auto-slide dan berhenti presisi saat dijeda.
- **Header & Jam WIB Real-Time**: Menampilkan logo STAS-RG, judul `BILLBOARD ABSENSI`, badge `LIVE DISPLAY`, serta jam dan tanggal real-time dalam zona waktu `Asia/Jakarta` (WIB).
- **4 Tab/Slide Utama + Kontrol Pemutaran**:
  - `1. Hadir` — Header slide dan banner **Indeks Kehadiran Hari Ini** berdampingan + grid multi-kolom responsif kartu peserta (kode, nama, divisi, tag `Magang`/`Riset`, lokasi, dan jam check-in).
  - `2. Izin`, `3. Sakit`, `4. Belum` — Grid kartu responsif (1–3 kolom menyesuaikan lebar layar) lengkap dengan kode, nama, divisi, tag, keterangan, dan badge status.
  - Dilengkapi kontrol **Jeda / Putar**, navigasi manual (`‹` / `›` serta pintasan keyboard `Spasi` dan `Panah Kiri/Kanan`), dan pengatur durasi **Auto • 6d / 10d**.
- **Auto-Slide & Pagination Dinamis**:
  - Berpindah otomatis setiap **6 detik** (dapat diubah ke **10 detik**) dengan transisi halus.
  - **Pagination Otomatis Dinamis**: Kapasitas kartu per halaman dihitung langsung dari dimensi layar aktif (mis. 9 kartu/halaman di HD 720p, 12 kartu/halaman di FHD 1080p, 16 kartu/halaman di 4K).
  - **Skip Slide Kosong Otomatis** untuk kategori yang jumlah pesertanya `0`.
- **Footer Ringkasan**: Menampilkan ringkasan `Hadir • Izin • Sakit • Belum` dan indikator `Berikutnya:`.

## Struktur Data Dummy & Integrasi API

Seluruh data contoh disimpan terpisah dalam format JSON di `src/data/mockAttendance.json` dan dipanggil melalui `fetchAttendanceData()` pada `src/services/attendanceService.js`, sehingga siap diganti langsung dengan pemanggilan `fetch()` ke API backend.

## Menjalankan Proyek

```bash
npm install
npm run dev      # Mode pengembangan
npm test         # Menjalankan unit & component test (Vitest)
npm run build    # Build produksi ke folder dist/
```