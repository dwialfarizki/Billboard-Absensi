import stasRgLogo from '../assets/stas-rg-logo.png';

/**
 * Header Billboard Absensi:
 * Logo STAS-RG, judul + badge LIVE DISPLAY, serta jam & tanggal WIB real-time.
 */
export function BillboardHeader({ title, subtitle, timeString, dateString }) {
  return (
    <header className="h-[118px] w-full bg-white border-b-[1.5px] border-[#D1FAE5] px-9 flex items-center justify-between shrink-0">
      <div className="flex items-center min-w-0">
        <img
          src={stasRgLogo}
          alt="Logo STAS-RG"
          className="h-[38px] w-auto object-contain shrink-0 select-none"
        />

        <div className="h-[54px] w-[1.5px] bg-[#D1FAE5] mx-5 shrink-0" />

        <div className="min-w-0">
          <div className="flex items-center gap-3.5">
            <h1 className="text-[25px] font-bold tracking-[0.02em] text-[#0F172A] leading-none">
              {title}
            </h1>

            <span className="inline-flex items-center gap-2 h-[28px] px-3.5 rounded-full bg-[#ECFDF5] border-[1.2px] border-[#A7F3D0] shrink-0">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
              </span>
              <span className="text-[13px] font-bold tracking-[0.04em] text-[#047857] leading-none">
                LIVE DISPLAY
              </span>
            </span>
          </div>

          <p className="text-[16px] font-medium text-[#475569] mt-2 leading-none">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="min-w-[284px] h-[74px] rounded-[16px] bg-[#ECFDF5] border-[1.2px] border-[#D1FAE5] px-5 flex flex-col items-end justify-center shrink-0">
        <div
          className="text-[26px] font-bold text-[#065F46] leading-tight tabular-nums tracking-tight"
          data-testid="wib-clock"
        >
          {timeString}
        </div>
        <div
          className="text-[15px] font-semibold text-[#047857] leading-tight mt-0.5 capitalize"
          data-testid="wib-date"
        >
          {dateString}
        </div>
      </div>
    </header>
  );
}
