import { Check } from 'lucide-react';

/**
 * Slide 1. Hadir:
 * - Banner Indeks Kehadiran Hari Ini (persentase + bar progres + rincian Magang & Riset)
 * - Grid 2 kolom kartu peserta (kode, nama, divisi, tag Magang/Riset, lokasi, jam check-in)
 */
export function HadirSlide({ items, counts }) {
  return (
    <div className="flex flex-col gap-6 flex-1 min-h-0">
      {/* Banner Indeks Kehadiran */}
      <section className="h-[148px] w-full bg-[#047857] rounded-[20px] px-6 py-5 flex flex-col justify-between text-white shrink-0">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <div className="w-[60px] h-[60px] rounded-[14px] bg-[#10B981]/30 flex items-center justify-center shrink-0">
              <Check className="w-8 h-8 text-white" strokeWidth={3.2} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="text-[15px] font-bold tracking-[0.05em] text-[#A7F3D0]">
                  INDEKS KEHADIRAN HARI INI
                </span>
                <span className="h-[28px] px-3.5 rounded-full bg-white text-[#047857] text-[13px] font-bold inline-flex items-center tabular-nums shrink-0">
                  {counts.hadirMagang} MAGANG • {counts.hadirRiset} RISET
                </span>
              </div>
              <p className="text-[22px] font-bold text-white mt-1.5 leading-snug truncate">
                {counts.hadir} dari {counts.total} peserta tercatat hadir on-site hari ini.
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-[44px] font-bold text-white leading-none tabular-nums">
              {counts.attendancePercentage}%
            </div>
            <div className="text-[16px] font-semibold text-[#D1FAE5] mt-1 tabular-nums">
              {counts.hadir} / {counts.total} Peserta Hadir
            </div>
          </div>
        </div>

        <div className="w-full h-[14px] rounded-full bg-[#064E3B] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#34D399] transition-all duration-700"
            style={{ width: `${counts.attendancePercentage}%` }}
          />
        </div>
      </section>

      {/* Grid 2 Kolom Kartu Peserta Hadir */}
      {items.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full bg-white border-[1.5px] border-[#A7F3D0] rounded-[18px] px-8 py-14 text-center">
            <p className="text-[22px] font-bold text-[#065F46]">
              Belum ada peserta yang tercatat hadir on-site hari ini
            </p>
            <p className="text-[16px] font-medium text-[#64748B] mt-2">
              Kategori dengan 0 peserta akan dilewati otomatis saat mode Auto-Slide aktif.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 content-start">
          {items.map((person) => {
          const isMagang = person.program === 'Magang';
          return (
            <article
              key={person.id}
              className="h-[228px] bg-white border-[1.5px] border-[#A7F3D0] rounded-[18px] p-6 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-[64px] h-[64px] rounded-[14px] bg-[#ECFDF5] border-[1.2px] border-[#A7F3D0] flex items-center justify-center text-[18px] font-bold text-[#065F46] shrink-0 tabular-nums">
                    {person.code}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[21px] font-bold text-[#0F172A] leading-tight truncate">
                      {person.name}
                    </h3>
                    <p className="text-[16px] font-medium text-[#475569] mt-1 truncate">
                      {person.division}
                    </p>
                  </div>
                </div>

                <span
                  className={`h-[30px] px-3.5 rounded-full border-[1.2px] text-[14px] font-bold inline-flex items-center justify-center shrink-0 ${
                    isMagang
                      ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
                      : 'bg-white border-[#10B981] text-[#065F46]'
                  }`}
                >
                  {person.program}
                </span>
              </div>

              <div>
                <div className="border-t border-[#E2E8F0] mb-4" />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[16px] font-semibold text-[#334155] truncate">
                    {person.location || 'On-site'}
                  </span>
                  <span className="h-[38px] px-4 rounded-[10px] bg-[#059669] text-white text-[15px] font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                    ✓ {person.time || 'Hadir'}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
        </div>
      )}
    </div>
  );
}
