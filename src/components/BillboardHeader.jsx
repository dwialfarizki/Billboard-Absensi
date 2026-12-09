import stasRgLogo from '../assets/stas-rg-logo.png';

/**
 * Header Billboard Absensi (Landscape Full Responsive):
 * Logo STAS-RG, judul + badge LIVE DISPLAY, serta jam & tanggal WIB real-time.
 */
export function BillboardHeader({ title, subtitle, timeString, dateString }) {
  return (
    <header className="h-[4.75rem] w-full bg-white border-b border-[#D1FAE5] px-[1.75rem] flex items-center justify-between gap-[1.25rem] shrink-0">
      <div className="flex items-center min-w-0">
        <img
          src={stasRgLogo}
          alt="Logo STAS-RG"
          className="h-[2.05rem] w-auto object-contain shrink-0 select-none"
        />

        <div className="h-[2.6rem] w-[1.5px] bg-[#D1FAE5] mx-[1.15rem] shrink-0" />

        <div className="min-w-0">
          <div className="flex items-center gap-[0.75rem]">
            <h1 className="text-[1.45rem] font-bold tracking-[0.02em] text-[#0F172A] leading-none truncate">
              {title}
            </h1>

            <span className="inline-flex items-center gap-[0.45rem] h-[1.65rem] px-[0.75rem] rounded-full bg-[#ECFDF5] border border-[#A7F3D0] shrink-0">
              <span className="relative flex h-[0.55rem] w-[0.55rem]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-[0.55rem] w-[0.55rem] bg-[#10B981]" />
              </span>
              <span className="text-[0.75rem] font-bold tracking-[0.04em] text-[#047857] leading-none">
                LIVE DISPLAY
              </span>
            </span>
          </div>

          <p className="text-[0.92rem] font-medium text-[#475569] mt-[0.35rem] leading-none truncate">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="min-w-[16rem] h-[3.6rem] rounded-[0.85rem] bg-[#ECFDF5] border border-[#D1FAE5] px-[1.1rem] flex flex-col items-end justify-center shrink-0">
        <div
          className="text-[1.4rem] font-bold text-[#065F46] leading-tight tabular-nums tracking-tight"
          data-testid="wib-clock"
        >
          {timeString}
        </div>
        <div
          className="text-[0.85rem] font-semibold text-[#047857] leading-tight mt-[0.1rem] capitalize"
          data-testid="wib-date"
        >
          {dateString}
        </div>
      </div>
    </header>
  );
}
