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
      className="h-[72px] w-full bg-[#ECFDF5] border-b-[1.5px] border-[#D1FAE5] px-9 flex items-center justify-between shrink-0"
    >
      {/* 4 Tab Utama */}
      <div className="flex items-center gap-2.5">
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
              className={`h-[42px] px-3.5 rounded-[10px] border-[1.2px] flex items-center gap-2.5 text-[14px] font-bold transition-all cursor-pointer select-none ${
                isActive
                  ? 'bg-[#047857] border-[#047857] text-white shadow-sm'
                  : isEmpty
                    ? 'bg-white/65 border-[#D1FAE5] text-[#64748B] hover:bg-white'
                    : 'bg-white border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/45'
              }`}
            >
              <span>{cat.tabLabel}</span>
              <span
                className={`min-w-[24px] h-[24px] px-1.5 rounded-full text-[12px] font-bold inline-flex items-center justify-center tabular-nums ${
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
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasAnyActiveSlide}
          aria-label="Slide sebelumnya"
          title="Slide sebelumnya (Panah Kiri)"
          className="w-[40px] h-[40px] rounded-[10px] bg-white border-[1.2px] border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/50 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        </button>

        <button
          type="button"
          onClick={onTogglePause}
          disabled={!hasAnyActiveSlide}
          aria-label={isPaused ? 'Putar auto-slide' : 'Jeda auto-slide'}
          title={isPaused ? 'Putar (Spasi)' : 'Jeda (Spasi)'}
          className={`h-[40px] px-3.5 rounded-[10px] border-[1.2px] text-[13.5px] font-bold inline-flex items-center gap-1.5 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer select-none ${
            isPaused
              ? 'bg-[#047857] border-[#047857] text-white hover:bg-[#065F46]'
              : 'bg-white border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/50'
          }`}
        >
          {isPaused ? (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Putar</span>
            </>
          ) : (
            <>
              <Pause className="w-4 h-4 fill-current" />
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
          className="w-[40px] h-[40px] rounded-[10px] bg-white border-[1.2px] border-[#A7F3D0] text-[#064E3B] hover:bg-[#D1FAE5]/50 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
        </button>

        <div
          className="h-[40px] rounded-[10px] bg-white border-[1.2px] border-[#A7F3D0] px-1.5 flex items-center gap-1 ml-1 select-none"
          role="group"
          aria-label="Pengatur durasi auto-slide"
        >
          <span className="px-2 text-[13px] font-bold text-[#065F46]">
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
                className={`h-[28px] px-2.5 rounded-[7px] text-[13px] font-bold tabular-nums transition-all cursor-pointer ${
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
