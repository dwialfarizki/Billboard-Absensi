import { Check } from 'lucide-react';

/**
 * Banner Indeks Kehadiran Hari Ini untuk slide 1. Hadir (versi Landscape).
 */
export function AttendanceIndexBanner({ counts }) {
  return (
    <section className="h-[7.25rem] w-full bg-[#047857] rounded-[1rem] px-[1.4rem] py-[0.95rem] flex flex-col justify-between text-white min-w-0">
      <div className="flex items-center justify-between gap-[1rem] min-w-0">
        <div className="flex items-center gap-[0.95rem] min-w-0">
          <div className="w-[3.1rem] h-[3.1rem] rounded-[0.8rem] bg-[#10B981]/30 flex items-center justify-center shrink-0">
            <Check className="w-[1.65rem] h-[1.65rem] text-white" strokeWidth={3.2} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-[0.6rem] min-w-0">
              <span className="text-[0.8rem] font-bold tracking-[0.05em] text-[#A7F3D0] truncate">
                INDEKS KEHADIRAN HARI INI
              </span>
              <span className="h-[1.45rem] px-[0.7rem] rounded-full bg-white text-[#047857] text-[0.72rem] font-bold inline-flex items-center tabular-nums shrink-0">
                {counts.hadirMagang} MAGANG • {counts.hadirRiset} RISET
              </span>
            </div>
            <p className="text-[1.15rem] font-bold text-white mt-[0.22rem] leading-snug truncate">
              {counts.hadir} dari {counts.total} peserta tercatat hadir on-site hari ini.
            </p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-[2.25rem] font-bold text-white leading-none tabular-nums">
            {counts.attendancePercentage}%
          </div>
          <div className="text-[0.82rem] font-semibold text-[#D1FAE5] mt-[0.2rem] tabular-nums">
            {counts.hadir} / {counts.total} Peserta Hadir
          </div>
        </div>
      </div>

      <div className="w-full h-[0.65rem] rounded-full bg-[#064E3B] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#34D399] transition-all duration-700"
          style={{ width: `${counts.attendancePercentage}%` }}
        />
      </div>
    </section>
  );
}
