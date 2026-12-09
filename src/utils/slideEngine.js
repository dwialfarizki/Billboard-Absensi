import { SLIDE_CATEGORIES } from '../services/attendanceService.js';

const JAKARTA_TIMEZONE = 'Asia/Jakarta';

/**
 * Mengelompokkan daftar peserta berdasarkan status serta menghitung ringkasan kehadiran.
 */
export function groupAttendanceByStatus(participants = []) {
  const grouped = {
    hadir: [],
    izin: [],
    sakit: [],
    belum: [],
  };

  for (const person of participants) {
    if (person && Object.hasOwn(grouped, person.status)) {
      grouped[person.status].push(person);
    }
  }

  const total =
    grouped.hadir.length +
    grouped.izin.length +
    grouped.sakit.length +
    grouped.belum.length;

  const hadirMagang = grouped.hadir.filter((p) => p.program === 'Magang').length;
  const hadirRiset = grouped.hadir.filter((p) => p.program === 'Riset').length;
  const attendancePercentage =
    total > 0 ? Math.round((grouped.hadir.length / total) * 100) : 0;

  return {
    grouped,
    counts: {
      hadir: grouped.hadir.length,
      izin: grouped.izin.length,
      sakit: grouped.sakit.length,
      belum: grouped.belum.length,
      total,
      hadirMagang,
      hadirRiset,
      attendancePercentage,
    },
  };
}

/**
 * Memecah daftar item menjadi potongan halaman sesuai kapasitas layar.
 */
export function paginateItems(items, pageSize) {
  if (!Array.isArray(items) || items.length === 0) {
    return [];
  }
  const safeSize = Math.max(1, pageSize);
  const pages = [];
  for (let i = 0; i < items.length; i += safeSize) {
    pages.push(items.slice(i, i + safeSize));
  }
  return pages;
}

/**
 * Menghitung jumlah kolom, baris, dan kapasitas kartu per halaman secara dinamis
 * agar tata letak landscape menyesuaikan semua ukuran & rasio layar tanpa overflow.
 */
export function computeGridCapacity({
  viewportWidth = 1920,
  viewportHeight = 1080,
  rootFontSize = 16,
  layout = 'grid',
} = {}) {
  const safeRem = Math.max(10, Number(rootFontSize) || 16);
  const vwRem = Math.max(40, (Number(viewportWidth) || 1920) / safeRem);
  const vhRem = Math.max(30, (Number(viewportHeight) || 1080) / safeRem);

  // Chrome tetap: CountdownBar (0.5) + Header (4.75) + TabBar (3.5) + Footer (3.25) = 12rem
  // Ruang vertikal main: padding atas/bawah (2rem) + gap (1rem) + banner atas
  const horizontalPaddingRem = 3.5;
  const usableWidthRem = Math.max(30, vwRem - horizontalPaddingRem);
  const topBannerRem = layout === 'grid' ? 7.25 : 5.25;
  const usableHeightRem = Math.max(16, vhRem - 12 - 2 - 1 - topBannerRem);
  const gapRem = 1.0;

  if (layout === 'grid') {
    const minCardWidthRem = 27.5;
    const minCardHeightRem = 10.75;
    const cols = Math.min(
      4,
      Math.max(2, Math.floor((usableWidthRem + gapRem) / (minCardWidthRem + gapRem)))
    );
    const rows = Math.min(
      4,
      Math.max(2, Math.floor((usableHeightRem + gapRem) / (minCardHeightRem + gapRem)))
    );
    return { cols, rows, pageSize: cols * rows };
  }

  const minCardWidthRem = 44;
  const minCardHeightRem = 9.75;
  const cols = Math.min(
    3,
    Math.max(1, Math.floor((usableWidthRem + gapRem) / (minCardWidthRem + gapRem)))
  );
  const rows = Math.min(
    4,
    Math.max(2, Math.floor((usableHeightRem + gapRem) / (minCardHeightRem + gapRem)))
  );
  return { cols, rows, pageSize: cols * rows };
}

/**
 * Menyusun urutan halaman aktif dengan:
 * - Melewati kategori yang jumlah pesertanya 0
 * - Memecah kategori yang jumlahnya melebihi kapasitas layar menjadi beberapa halaman
 */
export function buildActiveSlideSteps(
  grouped,
  counts,
  categories = SLIDE_CATEGORIES,
  capacityByLayout = null
) {
  const rawSteps = [];

  for (const category of categories) {
    const items = grouped[category.key] ?? [];
    if (items.length === 0) {
      continue;
    }

    const layoutCap = capacityByLayout?.[category.layout];
    const effectivePageSize = layoutCap?.pageSize ?? category.pageSize;
    const pages = paginateItems(items, effectivePageSize);
    const dynamicSubtitle =
      category.key === 'hadir'
        ? `${counts.hadirMagang} Mahasiswa Magang & ${counts.hadirRiset} Mahasiswa Riset telah hadir on-site`
        : category.subtitle;

    pages.forEach((pageItems, idx) => {
      const pageNumber = idx + 1;
      rawSteps.push({
        stepId: `${category.key}-${pageNumber}`,
        categoryKey: category.key,
        number: category.number,
        tabLabel: category.tabLabel,
        title: category.title,
        subtitle: dynamicSubtitle,
        layout: category.layout,
        cols: layoutCap?.cols ?? (category.layout === 'grid' ? 3 : 2),
        rows: layoutCap?.rows ?? 3,
        statusBadgePrefix: category.statusBadgePrefix,
        pageNumber,
        totalPages: pages.length,
        totalInCategory: items.length,
        items: pageItems,
      });
    });
  }

  return rawSteps.map((step, index) => ({
    ...step,
    stepIndex: index + 1,
    totalSteps: rawSteps.length,
  }));
}

/**
 * Mengambil langkah slide berikutnya (melingkar).
 */
export function getAdjacentStep(steps, currentStepId, direction = 1) {
  if (!steps.length) return null;
  const currentIndex = steps.findIndex((s) => s.stepId === currentStepId);
  if (currentIndex === -1) return steps[0];
  const nextIndex = (currentIndex + direction + steps.length) % steps.length;
  return steps[nextIndex];
}

/**
 * Memformat label indikator "Berikutnya:" pada footer.
 */
export function formatNextSlideLabel(nextStep) {
  if (!nextStep) return '-';
  if (nextStep.totalPages > 1) {
    return `${nextStep.tabLabel} (Hal. ${nextStep.pageNumber}/${nextStep.totalPages})`;
  }
  return nextStep.tabLabel;
}

/**
 * Memformat jam (HH:MM:SS WIB) dan tanggal Indonesia secara konsisten di zona waktu WIB.
 */
export function formatWibDateTime(date = new Date()) {
  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: JAKARTA_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const partMap = Object.fromEntries(timeParts.map((p) => [p.type, p.value]));
  const timeString = `${partMap.hour}:${partMap.minute}:${partMap.second} WIB`;

  const dateString = new Intl.DateTimeFormat('id-ID', {
    timeZone: JAKARTA_TIMEZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  return { timeString, dateString };
}
