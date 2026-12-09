/**
 * Slide 2. Izin, 3. Sakit, dan 4. Belum (Landscape Full Responsive):
 * Daftar kartu responsif (1-3 kolom mengikuti lebar layar) lengkap dengan kode,
 * nama, divisi, tag Magang/Riset, keterangan, dan badge status.
 */
export function StatusListSlide({
  items,
  statusBadgePrefix,
  emptyMessage,
  cols = 2,
  rows = 3,
}) {
  if (!items || items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-0">
        <div className="w-full bg-white border border-[#A7F3D0] rounded-[1rem] px-[2rem] py-[3rem] text-center">
          <p className="text-[1.25rem] font-bold text-[#065F46]">{emptyMessage}</p>
          <p className="text-[0.92rem] font-medium text-[#64748B] mt-[0.4rem]">
            Kategori dengan 0 peserta akan dilewati otomatis saat mode Auto-Slide aktif.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="status-grid"
      className="grid gap-[1rem] flex-1 min-h-0"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      }}
    >
      {items.map((person) => {
        const isMagang = person.program === 'Magang';
        const statusText = person.time
          ? `${statusBadgePrefix} • ${person.time}`
          : statusBadgePrefix;

        return (
          <article
            key={person.id}
            className="h-full max-h-[12.5rem] w-full bg-white border border-[#A7F3D0] rounded-[1rem] px-[1.35rem] py-[1.05rem] flex flex-col justify-between min-h-0 overflow-hidden"
          >
            <div className="flex items-start justify-between gap-[0.8rem] min-w-0">
              <div className="flex items-center gap-[0.95rem] min-w-0">
                <div className="w-[3.6rem] h-[3.6rem] rounded-[0.85rem] bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[1rem] font-bold text-[#065F46] shrink-0 tabular-nums">
                  {person.code}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[1.2rem] font-bold text-[#0F172A] leading-tight truncate">
                    {person.name}
                  </h3>
                  <p className="text-[0.92rem] font-medium text-[#475569] mt-[0.2rem] truncate">
                    {person.division}
                  </p>
                </div>
              </div>

              <span
                className={`h-[1.7rem] px-[0.8rem] rounded-full border text-[0.8rem] font-bold inline-flex items-center justify-center shrink-0 ${
                  isMagang
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-white border-[#A7F3D0] text-[#065F46]'
                }`}
              >
                {person.program}
              </span>
            </div>

            <div>
              <div className="border-t border-[#E2E8F0] mb-[0.75rem]" />
              <div className="flex items-center justify-between gap-[0.85rem]">
                <p className="text-[0.95rem] font-medium text-[#334155] truncate">
                  {person.note || 'Tidak ada keterangan tambahan'}
                </p>
                <span className="min-w-[10.5rem] h-[2.1rem] px-[0.85rem] rounded-[0.55rem] bg-[#D1FAE5] border border-[#A7F3D0] text-[0.82rem] font-bold text-[#065F46] inline-flex items-center justify-center shrink-0 tabular-nums whitespace-nowrap">
                  {statusText}
                </span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
