// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App.jsx';
import * as attendanceService from './services/attendanceService.js';

describe('Billboard Absensi App', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('merender header, logo STAS-RG, jam WIB, 4 tab, indeks kehadiran, dan paginasi Hadir Hal 1/2', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Daftar Peserta Hadir')).toBeTruthy();
    });

    const canvas = screen.getByTestId('billboard-canvas');
    expect(canvas.style.width).toBe('1080px');
    expect(canvas.style.height).toBe('1920px');

    expect(screen.getByAltText('Logo STAS-RG')).toBeTruthy();
    expect(screen.getByText('BILLBOARD ABSENSI')).toBeTruthy();
    expect(screen.getByText('LIVE DISPLAY')).toBeTruthy();
    expect(screen.getByText('Monitoring Mahasiswa Magang & Riset')).toBeTruthy();
    expect(screen.getByTestId('wib-clock').textContent).toMatch(/^\d{2}:\d{2}:\d{2} WIB$/);

    // 4 Tab utama
    expect(screen.getByRole('button', { name: /1\. Hadir/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /2\. Izin/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /3\. Sakit/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /4\. Belum/i })).toBeTruthy();

    // Banner indeks kehadiran (14 dari 22 = 64%)
    expect(screen.getByText('INDEKS KEHADIRAN HARI INI')).toBeTruthy();
    expect(screen.getByText('64%')).toBeTruthy();
    expect(screen.getByText('14 / 22 Peserta Hadir')).toBeTruthy();
    expect(screen.getByText('10 MAGANG • 4 RISET')).toBeTruthy();

    // Paginasi Hadir Hal. 1/2 (10 kartu) -> berikutnya Hal. 2/2
    expect(screen.getByText('Hal. 1/2')).toBeTruthy();
    expect(screen.getByText('HALAMAN 1 / 5')).toBeTruthy();
    expect(screen.getByText('Berikutnya: 1. Hadir (Hal. 2/2)')).toBeTruthy();
    expect(screen.getByText('MG-01')).toBeTruthy();
    expect(screen.queryByText('MG-12')).toBeNull();

    // Ringkasan footer
    expect(
      screen.getByText('Hadir: 14 • Izin: 3 • Sakit: 2 • Belum: 3')
    ).toBeTruthy();
  });

  it('mendukung kontrol manual (‹ / ›), jeda/putar, dan pengatur durasi (6d / 10d)', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Daftar Peserta Hadir')).toBeTruthy();
    });

    const nextBtn = screen.getByRole('button', { name: 'Slide berikutnya' });
    const prevBtn = screen.getByRole('button', { name: 'Slide sebelumnya' });

    // Langkah ke Hadir Hal. 2/2
    fireEvent.click(nextBtn);
    expect(screen.getByText('Hal. 2/2')).toBeTruthy();
    expect(screen.getByText('MG-12')).toBeTruthy();
    expect(screen.getByText('Berikutnya: 2. Izin')).toBeTruthy();

    // Langkah ke 2. Izin
    fireEvent.click(nextBtn);
    expect(screen.getByText('Daftar Peserta Izin')).toBeTruthy();
    expect(screen.getByText('Izin bimbingan tugas akhir di kampus')).toBeTruthy();
    expect(screen.getByText('IZIN • 07:30 WIB')).toBeTruthy();
    expect(screen.getByText('Berikutnya: 3. Sakit')).toBeTruthy();

    // Langkah ke 3. Sakit
    fireEvent.click(nextBtn);
    expect(screen.getByText('Daftar Peserta Sakit')).toBeTruthy();
    expect(screen.getByText('Demam • Surat keterangan dokter terlampir')).toBeTruthy();
    expect(screen.getByText('SAKIT • 07:10 WIB')).toBeTruthy();
    expect(screen.getByText('Berikutnya: 4. Belum')).toBeTruthy();

    // Langkah ke 4. Belum
    fireEvent.click(nextBtn);
    expect(screen.getByText('Belum Melakukan Absensi')).toBeTruthy();
    expect(screen.getAllByText('BELUM CHECK-IN').length).toBe(3);
    expect(screen.getByText('Berikutnya: 1. Hadir (Hal. 1/2)')).toBeTruthy();

    // Langkah mundur kembali ke 3. Sakit
    fireEvent.click(prevBtn);
    expect(screen.getByText('Daftar Peserta Sakit')).toBeTruthy();

    // Toggle durasi 6d -> 10d
    expect(screen.getByText('Berganti tiap 6d')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: '10d' }));
    expect(screen.getByText('Berganti tiap 10d')).toBeTruthy();

    // Toggle jeda/putar
    fireEvent.click(screen.getByRole('button', { name: 'Jeda auto-slide' }));
    expect(screen.getByText('Auto-slide dijeda')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Putar auto-slide' }));
    expect(screen.getByText('Berganti tiap 10d')).toBeTruthy();
  });

  it('otomatis melewati slide yang jumlah pesertanya 0 saat navigasi dan auto-slide', async () => {
    vi.spyOn(attendanceService, 'fetchAttendanceData').mockResolvedValue({
      meta: {
        title: 'BILLBOARD ABSENSI',
        subtitle: 'Monitoring Mahasiswa Magang & Riset',
      },
      participants: [
        {
          id: 'mg-1',
          code: 'MG-01',
          name: 'Peserta Hadir',
          division: 'Dev',
          program: 'Magang',
          status: 'hadir',
          location: 'On-site • Lab IT',
          time: '08:00 WIB',
          note: '',
        },
        {
          id: 'mg-2',
          code: 'MG-02',
          name: 'Peserta Belum',
          division: 'IoT',
          program: 'Riset',
          status: 'belum',
          location: '-',
          time: '',
          note: 'Belum melakukan check-in hari ini',
        },
      ],
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Daftar Peserta Hadir')).toBeTruthy();
    });

    // Izin & Sakit bernilai 0 -> langsung menuju 4. Belum
    expect(screen.getByText('HALAMAN 1 / 2')).toBeTruthy();
    expect(screen.getByText('Berikutnya: 4. Belum')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Slide berikutnya' }));
    expect(screen.getByText('Belum Melakukan Absensi')).toBeTruthy();
    expect(screen.getByText('HALAMAN 2 / 2')).toBeTruthy();
    expect(screen.getByText('Berikutnya: 1. Hadir')).toBeTruthy();
  });

  it('bergeser otomatis ke slide berikutnya setelah 6 detik berjalan', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: false });
    vi.spyOn(attendanceService, 'fetchAttendanceData').mockResolvedValue({
      meta: {
        title: 'BILLBOARD ABSENSI',
        subtitle: 'Monitoring Mahasiswa Magang & Riset',
      },
      participants: [
        {
          id: 'mg-1',
          code: 'MG-01',
          name: 'Peserta Hadir',
          division: 'Dev',
          program: 'Magang',
          status: 'hadir',
          location: 'On-site • Lab IT',
          time: '08:00 WIB',
          note: '',
        },
        {
          id: 'mg-2',
          code: 'MG-02',
          name: 'Peserta Izin',
          division: 'UI/UX',
          program: 'Magang',
          status: 'izin',
          location: '-',
          time: '07:45 WIB',
          note: 'Izin bimbingan',
        },
      ],
    });

    render(<App />);

    await act(async () => {
      await Promise.resolve();
    });

    expect(screen.getByText('Daftar Peserta Hadir')).toBeTruthy();

    // Majukan timer secara bertahap (200ms per langkah karena delta clamp 250ms) hingga 6.2 detik
    await act(async () => {
      for (let i = 0; i < 32; i += 1) {
        vi.advanceTimersByTime(200);
      }
    });

    expect(screen.getByText('Daftar Peserta Izin')).toBeTruthy();
  });
});
