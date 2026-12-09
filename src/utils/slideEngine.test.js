import { describe, expect, it } from 'vitest';
import mockAttendance from '../data/mockAttendance.json';
import { SLIDE_CATEGORIES } from '../services/attendanceService.js';
import {
  buildActiveSlideSteps,
  computeGridCapacity,
  formatNextSlideLabel,
  formatWibDateTime,
  getAdjacentStep,
  groupAttendanceByStatus,
  paginateItems,
} from './slideEngine.js';

describe('mockAttendance.json integrity', () => {
  it('memiliki struktur metadata dan peserta yang valid', () => {
    expect(mockAttendance.meta).toBeDefined();
    expect(mockAttendance.meta.organization).toBe('STAS-RG');
    expect(Array.isArray(mockAttendance.participants)).toBe(true);
    expect(mockAttendance.participants.length).toBeGreaterThan(0);

    const allowedStatuses = new Set(['hadir', 'izin', 'sakit', 'belum']);
    const allowedPrograms = new Set(['Magang', 'Riset']);

    for (const p of mockAttendance.participants) {
      expect(p.id).toBeTruthy();
      expect(p.code).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.division).toBeTruthy();
      expect(allowedPrograms.has(p.program)).toBe(true);
      expect(allowedStatuses.has(p.status)).toBe(true);
    }
  });
});

describe('computeGridCapacity (Full Responsive Landscape)', () => {
  it('menyesuaikan kolom & baris untuk HD 1280x720', () => {
    const grid = computeGridCapacity({
      viewportWidth: 1280,
      viewportHeight: 720,
      rootFontSize: 12,
      layout: 'grid',
    });
    const list = computeGridCapacity({
      viewportWidth: 1280,
      viewportHeight: 720,
      rootFontSize: 12,
      layout: 'list',
    });
    expect(grid).toEqual({ cols: 3, rows: 3, pageSize: 9 });
    expect(list).toEqual({ cols: 2, rows: 3, pageSize: 6 });
  });

  it('menyesuaikan kolom & baris untuk Full HD 1920x1080', () => {
    const grid = computeGridCapacity({
      viewportWidth: 1920,
      viewportHeight: 1080,
      rootFontSize: 16.2,
      layout: 'grid',
    });
    const list = computeGridCapacity({
      viewportWidth: 1920,
      viewportHeight: 1080,
      rootFontSize: 16.2,
      layout: 'list',
    });
    expect(grid).toEqual({ cols: 4, rows: 3, pageSize: 12 });
    expect(list).toEqual({ cols: 2, rows: 4, pageSize: 8 });
  });

  it('memanfaatkan lebar ultrawide 2560x1080 dan 4K 3840x2160 secara proporsional', () => {
    const ultraList = computeGridCapacity({
      viewportWidth: 2560,
      viewportHeight: 1080,
      rootFontSize: 16.2,
      layout: 'list',
    });
    const uhdGrid = computeGridCapacity({
      viewportWidth: 3840,
      viewportHeight: 2160,
      rootFontSize: 30,
      layout: 'grid',
    });
    expect(ultraList.cols).toBe(3);
    expect(uhdGrid).toEqual({ cols: 4, rows: 4, pageSize: 16 });
  });
});

describe('groupAttendanceByStatus', () => {
  it('mengelompokkan status dan menghitung persentase kehadiran dengan tepat', () => {
    const { grouped, counts } = groupAttendanceByStatus(
      mockAttendance.participants
    );

    expect(counts.total).toBe(mockAttendance.participants.length);
    expect(
      counts.hadir + counts.izin + counts.sakit + counts.belum
    ).toBe(counts.total);
    expect(grouped.hadir.length).toBe(counts.hadir);
    expect(counts.hadirMagang + counts.hadirRiset).toBe(counts.hadir);
    expect(counts.attendancePercentage).toBe(
      Math.round((counts.hadir / counts.total) * 100)
    );
  });

  it('menangani daftar peserta kosong tanpa NaN', () => {
    const { counts } = groupAttendanceByStatus([]);
    expect(counts).toEqual({
      hadir: 0,
      izin: 0,
      sakit: 0,
      belum: 0,
      total: 0,
      hadirMagang: 0,
      hadirRiset: 0,
      attendancePercentage: 0,
    });
  });
});

describe('paginateItems & buildActiveSlideSteps', () => {
  it('memecah daftar peserta menjadi halaman sesuai kapasitas layar', () => {
    const pages = paginateItems([1, 2, 3, 4, 5], 2);
    expect(pages).toEqual([[1, 2], [3, 4], [5]]);
    expect(paginateItems([], 10)).toEqual([]);
  });

  it('otomatis memaginasi kategori Hadir mengikuti kapasitas dinamis landscape', () => {
    const { grouped, counts } = groupAttendanceByStatus(
      mockAttendance.participants
    );
    const fhdCapacity = {
      grid: { cols: 4, rows: 3, pageSize: 12 },
      list: { cols: 2, rows: 4, pageSize: 8 },
    };
    const steps = buildActiveSlideSteps(
      grouped,
      counts,
      SLIDE_CATEGORIES,
      fhdCapacity
    );

    const hadirSteps = steps.filter((s) => s.categoryKey === 'hadir');
    expect(hadirSteps.length).toBe(2);
    expect(hadirSteps[0].items.length).toBe(12);
    expect(hadirSteps[1].items.length).toBe(counts.hadir - 12);
    expect(hadirSteps[0].cols).toBe(4);
    expect(hadirSteps[0].rows).toBe(3);
    expect(steps[0].stepIndex).toBe(1);
    expect(steps[steps.length - 1].stepIndex).toBe(steps.length);
  });

  it('otomatis melewati slide yang jumlah pesertanya 0', () => {
    const sample = [
      { id: '1', code: 'MG-01', name: 'A', division: 'Dev', program: 'Magang', status: 'hadir' },
      { id: '2', code: 'RS-01', name: 'B', division: 'AI', program: 'Riset', status: 'belum' },
    ];
    const { grouped, counts } = groupAttendanceByStatus(sample);
    const steps = buildActiveSlideSteps(grouped, counts, SLIDE_CATEGORIES);

    expect(steps.map((s) => s.categoryKey)).toEqual(['hadir', 'belum']);
    expect(steps.every((s) => s.totalSteps === 2)).toBe(true);
  });

  it('otomatis memaginasi slide list jika melebihi kapasitas layar', () => {
    const sevenIzin = Array.from({ length: 7 }, (_, i) => ({
      id: `iz-${i}`,
      code: `MG-${i}`,
      name: `Peserta ${i}`,
      division: 'UI/UX',
      program: 'Magang',
      status: 'izin',
    }));
    const { grouped, counts } = groupAttendanceByStatus(sevenIzin);
    const steps = buildActiveSlideSteps(grouped, counts, SLIDE_CATEGORIES, {
      grid: { cols: 3, rows: 3, pageSize: 9 },
      list: { cols: 2, rows: 3, pageSize: 6 },
    });

    expect(steps.length).toBe(2);
    expect(steps[0].items.length).toBe(6);
    expect(steps[1].items.length).toBe(1);
    expect(formatNextSlideLabel(steps[1])).toBe('2. Izin (Hal. 2/2)');
  });
});

describe('getAdjacentStep & formatWibDateTime', () => {
  it('berputar melingkar untuk navigasi maju dan mundur', () => {
    const steps = [
      { stepId: 'hadir-1', tabLabel: '1. Hadir', totalPages: 2, pageNumber: 1 },
      { stepId: 'hadir-2', tabLabel: '1. Hadir', totalPages: 2, pageNumber: 2 },
      { stepId: 'izin-1', tabLabel: '2. Izin', totalPages: 1, pageNumber: 1 },
    ];

    expect(getAdjacentStep(steps, 'izin-1', 1).stepId).toBe('hadir-1');
    expect(getAdjacentStep(steps, 'hadir-1', -1).stepId).toBe('izin-1');
    expect(formatNextSlideLabel(steps[1])).toBe('1. Hadir (Hal. 2/2)');
    expect(formatNextSlideLabel(steps[2])).toBe('2. Izin');
  });

  it('memformat jam HH:MM:SS WIB dengan tanda titik dua dan tanggal Indonesia', () => {
    const sampleDate = new Date('2026-11-19T07:35:08Z'); // 14:35:08 WIB
    const { timeString, dateString } = formatWibDateTime(sampleDate);
    expect(timeString).toBe('14:35:08 WIB');
    expect(dateString.toLowerCase()).toContain('november');
    expect(dateString).toContain('2026');
  });
});
