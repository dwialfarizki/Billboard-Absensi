/**
 * Kartu judul di bagian atas konten setiap slide.
 * Mendukung mode `compact` (berdampingan dengan banner indeks kehadiran di slide Hadir)
 * dan mode penuh (untuk slide Izin, Sakit, Belum).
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
  compact = false,
}) {
  if (compact) {
    return (
      <section className="h-[7.25rem] w-full bg-white border border-[#A7F3D0] rounded-[1rem] px-[1.25rem] py-[0.95rem] flex flex-col justify-between min-w-0">
        <div className="flex items-center justify-between gap-[0.75rem] min-w-0">
          <div className="flex items-center gap-[0.85rem] min-w-0">
            <div className="w-[3rem] h-[3rem] rounded-[0.75rem] bg-[#047857] text-white text-[1.45rem] font-bold flex items-center justify-center shrink-0 tabular-nums">
              {number}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-[0.55rem] min-w-0">
                <h2 className="text-[1.3rem] font-bold text-[#0F172A] leading-tight truncate">
                  {title}
                </h2>
                <span className="h-[1.6rem] px-[0.7rem] rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[0.82rem] font-bold text-[#047857] inline-flex items-center justify-center tabular-nums shrink-0">
                  {count} Orang
                </span>
              </div>
              <p className="text-[0.86rem] font-medium text-[#475569] mt-[0.2rem] truncate">
                {subtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-[0.5rem] pt-[0.45rem] border-t border-[#E2E8F0]">
          <div className="flex items-center gap-[0.45rem]">
            <span className="text-[0.84rem] font-bold text-[#047857] tabular-nums">
              {totalSteps > 0 ? `HALAMAN ${stepIndex} / ${totalSteps}` : 'KOSONG'}
            </span>
            {totalPages > 1 && (
              <span className="px-[0.55rem] py-[0.1rem] rounded-full bg-[#D1FAE5] text-[#065F46] text-[0.75rem] font-bold tabular-nums">
                Hal. {pageNumber}/{totalPages}
              </span>
            )}
          </div>
          <span className="text-[0.8rem] font-medium text-[#64748B]">
            {isPaused ? 'Auto-slide dijeda' : `Berganti tiap ${durationSeconds}d`}
          </span>
        </div>
      </section>
    );
  }

  return (
    <section className="h-[5.25rem] w-full bg-white border border-[#A7F3D0] rounded-[1rem] px-[1.35rem] flex items-center justify-between gap-[1rem] shrink-0">
      <div className="flex items-center gap-[1rem] min-w-0">
        <div className="w-[3.2rem] h-[3.2rem] rounded-[0.8rem] bg-[#047857] text-white text-[1.5rem] font-bold flex items-center justify-center shrink-0 tabular-nums">
          {number}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-[0.7rem]">
            <h2 className="text-[1.4rem] font-bold text-[#0F172A] leading-tight truncate">
              {title}
            </h2>
            <span className="h-[1.65rem] px-[0.75rem] rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[0.85rem] font-bold text-[#047857] inline-flex items-center justify-center tabular-nums shrink-0">
              {count} Orang
            </span>
          </div>
          <p className="text-[0.9rem] font-medium text-[#475569] mt-[0.2rem] truncate">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="flex items-center justify-end gap-[0.5rem]">
          {totalPages > 1 && (
            <span className="px-[0.6rem] py-[0.12rem] rounded-full bg-[#D1FAE5] text-[#065F46] text-[0.78rem] font-bold tabular-nums">
              Hal. {pageNumber}/{totalPages}
            </span>
          )}
          <span className="text-[0.92rem] font-bold text-[#047857] tabular-nums">
            {totalSteps > 0 ? `HALAMAN ${stepIndex} / ${totalSteps}` : 'KOSONG'}
          </span>
        </div>
        <div className="text-[0.82rem] font-medium text-[#64748B] mt-[0.2rem]">
          {isPaused ? 'Auto-slide dijeda' : `Berganti tiap ${durationSeconds}d`}
        </div>
      </div>
    </section>
  );
}
