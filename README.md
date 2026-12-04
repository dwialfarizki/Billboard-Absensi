# Billboard Absensi — STAS-RG

Aplikasi frontend digital signage **Billboard Absensi — Monitoring Mahasiswa Magang & Riset** yang dirancang khusus untuk layar vertikal **1080×1920 (9:16)** menggunakan **Vite + React + Tailwind CSS**.

## Fitur Utama

- **Kanvas Vertikal 1080×1920 (9:16) Responsif**: Otomatis menyesuaikan skala agar tampil presisi penuh pada monitor portrait 1080×1920 maupun pratinjau layar desktop tanpa scroll/terpotong.
- **Countdown Progress Bar (0% → 100%)**: Indikator hitung mundur tipis di paling atas layar yang tersinkronisasi dengan timer auto-slide dan berhenti saat dijeda.
- **Header & Jam WIB Real-Time**: Menampilkan logo STAS-RG, judul `BILLBOARD ABSENSI`, badge `LIVE DISPLAY`, serta jam dan tanggal real-time dalam zona waktu `Asia/Jakarta` (WIB).
- **4 Tab/Slide Utama + Kontrol Pemutaran**:
  - `1. Hadir` — Banner indeks kehadiran hari ini + grid 2 kolom kartu peserta (kode, nama, divisi, tag `Magang`/`Riset`, lokasi, dan jam check-in).
  - `2. Izin`, `3. Sakit`, `4. Belum` — Daftar kartu 1 kolom dengan kode, nama, divisi, tag, keterangan, dan badge status.
  - Dilengkapi kontrol **Jeda / Putar**, navigasi manual (`‹` / `›` serta pintasan keyboard `Spasi` dan `Panah Kiri/Kanan`), dan pengatur durasi **Auto • 6d / 10d**.
- **Auto-Slide Cerdas**:
  - Berpindah otomatis setiap **6 detik** (dapat diubah ke **10 detik**) dengan transisi halus.
  - **Pagination Otomatis** ketika jumlah peserta melebihi kapasitas layar (`10` kartu/halaman pada `Hadir`, `6` kartu/halaman pada `Izin`/`Sakit`/`Belum`).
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
