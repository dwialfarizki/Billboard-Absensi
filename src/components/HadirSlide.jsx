/**
 * Grid multi-kolom responsif untuk Slide 1. Hadir di layar landscape:
 * Menampilkan kode, nama, divisi, tag Magang/Riset, lokasi, dan jam check-in.
 */
export function HadirSlide({ items, cols = 3, rows = 3 }) {
  if (!items || items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-0">
        <div className="w-full bg-white border border-[#A7F3D0] rounded-[1rem] px-[2rem] py-[3rem] text-center">
          <p className="text-[1.25rem] font-bold text-[#065F46]">
            Belum ada peserta yang tercatat hadir on-site hari ini
          </p>
          <p className="text-[0.92rem] font-medium text-[#64748B] mt-[0.4rem]">
            Kategori dengan 0 peserta akan dilewati otomatis saat mode Auto-Slide aktif.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="hadir-grid"
      className="grid gap-[1rem] flex-1 min-h-0"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      }}
    >
      {items.map((person) => {
        const isMagang = person.program === 'Magang';
        return (
          <article
            key={person.id}
            className="h-full max-h-[13.5rem] bg-white border border-[#A7F3D0] rounded-[1rem] p-[1.1rem] flex flex-col justify-between min-h-0 overflow-hidden"
          >
            <div className="flex items-start justify-between gap-[0.65rem] min-w-0">
              <div className="flex items-center gap-[0.8rem] min-w-0">
                <div className="w-[3.4rem] h-[3.4rem] rounded-[0.75rem] bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[0.95rem] font-bold text-[#065F46] shrink-0 tabular-nums">
                  {person.code}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[1.1rem] font-bold text-[#0F172A] leading-tight truncate">
                    {person.name}
                  </h3>
                  <p className="text-[0.88rem] font-medium text-[#475569] mt-[0.2rem] truncate">
                    {person.division}
                  </p>
                </div>
              </div>

              <span
                className={`h-[1.6rem] px-[0.65rem] rounded-full border text-[0.76rem] font-bold inline-flex items-center justify-center shrink-0 ${
                  isMagang
                    ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-white border-[#10B981] text-[#065F46]'
                }`}
              >
                {person.program}
              </span>
            </div>

            <div>
              <div className="border-t border-[#E2E8F0] mb-[0.75rem]" />
              <div className="flex items-center justify-between gap-[0.55rem]">
                <span className="text-[0.88rem] font-semibold text-[#334155] truncate">
                  {person.location || 'On-site'}
                </span>
                <span className="h-[2rem] px-[0.75rem] rounded-[0.55rem] bg-[#059669] text-white text-[0.82rem] font-bold inline-flex items-center justify-center shrink-0 tabular-nums whitespace-nowrap">
                  ✓ {person.time || 'Hadir'}
                </span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
