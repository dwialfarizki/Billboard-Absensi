/**
 * Kartu judul di bagian atas konten setiap slide.
 * Menampilkan nomor tab, judul, badge jumlah peserta, subjudul, dan posisi halaman.
 */
export function SlideHeaderBanner({
  number,
  title,
  count,
  subtitle,
  stepIndex,
  totalSteps,
  pageNumber,
  totalPages,
  durationSeconds,
  isPaused,
}) {
  return (
    <section className="h-[104px] w-full bg-white border-[1.5px] border-[#A7F3D0] rounded-[18px] px-5 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-5 min-w-0">
        <div className="w-[60px] h-[60px] rounded-[14px] bg-[#047857] text-white text-[28px] font-bold flex items-center justify-center shrink-0 tabular-nums">
          {number}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-3.5">
            <h2 className="text-[26px] font-bold text-[#0F172A] leading-tight">
              {title}
            </h2>
            <span className="h-[30px] px-4 rounded-full bg-[#ECFDF5] border-[1.2px] border-[#A7F3D0] text-[15px] font-bold text-[#047857] inline-flex items-center justify-center tabular-nums shrink-0">
              {count} Orang
            </span>
          </div>
          <p className="text-[16px] font-medium text-[#475569] mt-1 truncate">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="text-right shrink-0 ml-4">
        <div className="flex items-center justify-end gap-2">
          {totalPages > 1 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#D1FAE5] text-[#065F46] text-[13px] font-bold tabular-nums">
              Hal. {pageNumber}/{totalPages}
            </span>
          )}
          <span className="text-[16px] font-bold text-[#047857] tabular-nums">
            {totalSteps > 0 ? `HALAMAN ${stepIndex} / ${totalSteps}` : 'KOSONG'}
          </span>
        </div>
        <div className="text-[14px] font-medium text-[#64748B] mt-1">
          {isPaused ? 'Auto-slide dijeda' : `Berganti tiap ${durationSeconds}d`}
        </div>
      </div>
    </section>
  );
}
