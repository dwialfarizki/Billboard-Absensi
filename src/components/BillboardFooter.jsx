/**
 * Footer digital signage:
 * Ringkasan jumlah (Hadir • Izin • Sakit • Belum) dan indikator slide berikutnya.
 */
export function BillboardFooter({ counts, nextLabel }) {
  return (
    <footer className="h-[84px] w-full bg-[#064E3B] px-9 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4 min-w-0">
        <span className="h-[40px] px-4 rounded-[10px] bg-[#047857] text-[#ECFDF5] text-[14px] font-bold tracking-[0.04em] inline-flex items-center justify-center shrink-0">
          RINGKASAN
        </span>
        <p className="text-[16px] font-bold text-[#ECFDF5] tabular-nums truncate">
          Hadir: {counts.hadir} • Izin: {counts.izin} • Sakit: {counts.sakit} • Belum:{' '}
          {counts.belum}
        </p>
      </div>

      <div className="text-[16px] font-semibold text-[#A7F3D0] shrink-0 ml-4">
        Berikutnya: {nextLabel}
      </div>
    </footer>
  );
}
