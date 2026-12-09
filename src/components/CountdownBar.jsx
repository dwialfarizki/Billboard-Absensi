/**
 * Progress bar tipis di paling atas layar (0% -> 100%)
 * sebagai indikator hitung mundur pergantian slide/halaman.
 */
export function CountdownBar({ progress }) {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div
      className="h-[0.5rem] w-full bg-[#D1FAE5] shrink-0 overflow-hidden"
      role="progressbar"
      aria-label="Hitung mundur pergantian slide"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
    >
      <div
        className="h-full bg-[#059669] transition-[width] duration-75 ease-linear"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
