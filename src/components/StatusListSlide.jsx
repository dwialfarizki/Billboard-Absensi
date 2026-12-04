/**
 * Slide 2. Izin, 3. Sakit, dan 4. Belum:
 * Daftar kartu 1 kolom lengkap dengan kode, nama, divisi, tag Magang/Riset,
 * keterangan, dan badge status.
 */
export function StatusListSlide({ items, statusBadgePrefix, emptyMessage }) {
  if (!items || items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full bg-white border-[1.5px] border-[#A7F3D0] rounded-[18px] px-8 py-14 text-center">
          <p className="text-[22px] font-bold text-[#065F46]">{emptyMessage}</p>
          <p className="text-[16px] font-medium text-[#64748B] mt-2">
            Kategori dengan 0 peserta akan dilewati otomatis saat mode Auto-Slide aktif.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[22px] flex-1 min-h-0">
      {items.map((person) => {
        const isMagang = person.program === 'Magang';
        const statusText = person.time
          ? `${statusBadgePrefix} • ${person.time}`
          : statusBadgePrefix;

        return (
          <article
            key={person.id}
            className="h-[188px] w-full bg-white border-[1.5px] border-[#A7F3D0] rounded-[18px] px-7 py-6 flex flex-col justify-between shrink-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-5 min-w-0">
                <div className="w-[72px] h-[72px] rounded-[16px] bg-[#ECFDF5] border-[1.2px] border-[#A7F3D0] flex items-center justify-center text-[20px] font-bold text-[#065F46] shrink-0 tabular-nums">
                  {person.code}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[24px] font-bold text-[#0F172A] leading-tight truncate">
                    {person.name}
                  </h3>
                  <p className="text-[17px] font-medium text-[#475569] mt-1 truncate">
                    {person.division}
                  </p>
                </div>
              </div>

              <span
                className={`h-[32px] px-4 rounded-full border-[1.2px] text-[15px] font-bold inline-flex items-center justify-center shrink-0 ${
                  isMagang
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-white border-[#A7F3D0] text-[#065F46]'
                }`}
              >
                {person.program}
              </span>
            </div>

            <div>
              <div className="border-t border-[#E2E8F0] mb-4" />
              <div className="flex items-center justify-between gap-4">
                <p className="text-[18px] font-medium text-[#334155] truncate">
                  {person.note || 'Tidak ada keterangan tambahan'}
                </p>
                <span className="min-w-[200px] h-[38px] px-4 rounded-[10px] bg-[#D1FAE5] border-[1.2px] border-[#A7F3D0] text-[15px] font-bold text-[#065F46] inline-flex items-center justify-center shrink-0 tabular-nums">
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
