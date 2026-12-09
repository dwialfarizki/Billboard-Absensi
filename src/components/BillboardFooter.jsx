/**
 * Footer digital signage (Landscape Full Responsive):
 * Ringkasan jumlah (Hadir • Izin • Sakit • Belum) dan indikator slide berikutnya.
 */
export function BillboardFooter({ counts, nextLabel }) {
  return (
    <footer className="h-[3.25rem] w-full bg-[#064E3B] px-[1.75rem] flex items-center justify-between gap-[1rem] shrink-0">
      <div className="flex items-center gap-[0.85rem] min-w-0">
        <span className="h-[1.95rem] px-[0.85rem] rounded-[0.55rem] bg-[#047857] text-[#ECFDF5] text-[0.78rem] font-bold tracking-[0.04em] inline-flex items-center justify-center shrink-0">
          RINGKASAN
        </span>
        <p className="text-[0.92rem] font-bold text-[#ECFDF5] tabular-nums truncate">
          Hadir: {counts.hadir} • Izin: {counts.izin} • Sakit: {counts.sakit} • Belum:{' '}
          {counts.belum}
        </p>
      </div>

      <div className="text-[0.92rem] font-semibold text-[#A7F3D0] shrink-0">
        Berikutnya: {nextLabel}
      </div>
    </footer>
  );
}
