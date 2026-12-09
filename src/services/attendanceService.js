import mockAttendance from '../data/mockAttendance.json';

/**
 * Konfigurasi 4 tab/slide utama pada Billboard Absensi.
 * Nilai pageSize berfungsi sebagai fallback bila dimensi layar belum terukur;
 * saat berjalan di browser, kapasitas dihitung otomatis mengikuti ukuran layar landscape.
 */
export const SLIDE_CATEGORIES = [
  {
    key: 'hadir',
    number: 1,
    tabLabel: '1. Hadir',
    title: 'Daftar Peserta Hadir',
    pageSize: 9,
    layout: 'grid',
    statusBadgePrefix: '✓',
  },
  {
    key: 'izin',
    number: 2,
    tabLabel: '2. Izin',
    title: 'Daftar Peserta Izin',
    subtitle: 'Peserta dengan keterangan izin resmi hari ini',
    pageSize: 6,
    layout: 'list',
    statusBadgePrefix: 'IZIN',
  },
  {
    key: 'sakit',
    number: 3,
    tabLabel: '3. Sakit',
    title: 'Daftar Peserta Sakit',
    subtitle: 'Peserta yang sedang dalam masa pemulihan kesehatan',
    pageSize: 6,
    layout: 'list',
    statusBadgePrefix: 'SAKIT',
  },
  {
    key: 'belum',
    number: 4,
    tabLabel: '4. Belum',
    title: 'Belum Melakukan Absensi',
    subtitle: 'Peserta yang belum tercatat kehadirannya hingga saat ini',
    pageSize: 6,
    layout: 'list',
    statusBadgePrefix: 'BELUM CHECK-IN',
  },
];

/**
 * Mengambil data absensi peserta.
 * Saat integrasi backend siap, ganti implementasi fungsi ini dengan fetch API:
 *
 *   const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/attendance/today`);
 *   if (!response.ok) throw new Error('Gagal memuat data absensi');
 *   return response.json();
 */
export async function fetchAttendanceData() {
  return structuredClone(mockAttendance);
}
