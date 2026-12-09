import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

/**
 * Bar navigasi 4 tab utama (Hadir, Izin, Sakit, Belum) + kontrol jeda/putar,
 * navigasi manual (‹ / ›), dan pengatur durasi Auto • 6d / 10d.
 */
export function TabControlBar({
  categories,
  counts,
  activeCategoryKey,
  onSelectCategory,
  onPrev,
  onNext,
  isPaused,
  onTogglePause,
  durationSeconds,
  onChangeDuration,
  hasAnyActiveSlide,
}) {
  return (
    <nav
      aria-label="Navigasi kategori absensi dan kontrol pemutaran"
      className="h-[3.5rem] w-full bg-[#ECFDF5] border-b border-[#D1FAE5] px-[1.75rem] flex items-center justify-between gap-[1rem] shrink-0"
    >
      {/* 4 Tab Utama */}
      <div className="flex items-center gap-[0.55rem] min-w-0">
        {categories.map((cat) => {
          const count = counts[cat.key] ?? 0;
          const isActive = activeCategoryKey === cat.key;
          const isEmpty = count === 0;

          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              title={
                isEmpty
                  ? `${cat.tabLabel} (0 peserta — dilewati otomatis saat auto-slide)`
                  : `Tampilkan ${cat.tabLabel} (${count} peserta)`
              }
              className={`h-[2.3rem] px-[0.85rem] rounded-[0.6rem] border flex items-center gap-[0.55rem] text-[0.85rem] font-bold transition-all cursor-pointer select-none whitespace-nowrap ${
                isActive
                  ? 'bg-[#047857] border-[#047857] text-white shadow-sm'
                  : isEmpty
                    ? 'bg-white/65 border-[#D1FAE5] text-[#64748B] hover:bg-white'
                    : 'bg-white border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/45'
              }`}
            >
              <span>{cat.tabLabel}</span>
              <span
                className={`min-w-[1.45rem] h-[1.35rem] px-[0.35rem] rounded-full text-[0.75rem] font-bold inline-flex items-center justify-center tabular-nums ${
                  isActive
                    ? 'bg-[#059669] text-white'
                    : isEmpty
                      ? 'bg-[#E2E8F0] text-[#64748B]'
                      : 'bg-[#D1FAE5] text-[#065F46]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Kontrol Pemutaran & Pengatur Durasi */}
      <div className="flex items-center gap-[0.45rem] shrink-0">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasAnyActiveSlide}
          aria-label="Slide sebelumnya"
          title="Slide sebelumnya (Panah Kiri)"
          className="w-[2.3rem] h-[2.3rem] rounded-[0.6rem] bg-white border border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/50 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-[1.15rem] h-[1.15rem]" strokeWidth={2.5} />
        </button>

        <button
          type="button"
          onClick={onTogglePause}
          disabled={!hasAnyActiveSlide}
          aria-label={isPaused ? 'Putar auto-slide' : 'Jeda auto-slide'}
          title={isPaused ? 'Putar (Spasi)' : 'Jeda (Spasi)'}
          className={`h-[2.3rem] px-[0.8rem] rounded-[0.6rem] border text-[0.82rem] font-bold inline-flex items-center gap-[0.35rem] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer select-none ${
            isPaused
              ? 'bg-[#047857] border-[#047857] text-white hover:bg-[#065F46]'
              : 'bg-white border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/50'
          }`}
        >
          {isPaused ? (
            <>
              <Play className="w-[0.9rem] h-[0.9rem] fill-current" />
              <span>Putar</span>
            </>
          ) : (
            <>
              <Pause className="w-[0.9rem] h-[0.9rem] fill-current" />
              <span>Jeda</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!hasAnyActiveSlide}
          aria-label="Slide berikutnya"
          title="Slide berikutnya (Panah Kanan)"
          className="w-[2.3rem] h-[2.3rem] rounded-[0.6rem] bg-white border border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/50 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-[1.15rem] h-[1.15rem]" strokeWidth={2.5} />
        </button>

        <div
          className="h-[2.3rem] rounded-[0.6rem] bg-white border border-[#A7F3D0] px-[0.3rem] flex items-center gap-[0.25rem] ml-[0.2rem] select-none"
          role="group"
          aria-label="Pengatur durasi auto-slide"
        >
          <span className="px-[0.45rem] text-[0.8rem] font-bold text-[#065F46]">
            Auto •
          </span>
          {[6, 10].map((sec) => {
            const selected = durationSeconds === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => onChangeDuration(sec)}
                aria-pressed={selected}
                className={`h-[1.65rem] px-[0.6rem] rounded-[0.42rem] text-[0.8rem] font-bold tabular-nums transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#047857] text-white shadow-xs'
                    : 'bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]'
                }`}
              >
                {sec}d
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
