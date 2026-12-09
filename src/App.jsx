import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  SLIDE_CATEGORIES,
  fetchAttendanceData,
} from './services/attendanceService.js';
import {
  buildActiveSlideSteps,
  computeGridCapacity,
  formatNextSlideLabel,
  formatWibDateTime,
  getAdjacentStep,
  groupAttendanceByStatus,
} from './utils/slideEngine.js';
import { CountdownBar } from './components/CountdownBar.jsx';
import { BillboardHeader } from './components/BillboardHeader.jsx';
import { TabControlBar } from './components/TabControlBar.jsx';
import { SlideHeaderBanner } from './components/SlideHeaderBanner.jsx';
import { AttendanceIndexBanner } from './components/AttendanceIndexBanner.jsx';
import { HadirSlide } from './components/HadirSlide.jsx';
import { StatusListSlide } from './components/StatusListSlide.jsx';
import { BillboardFooter } from './components/BillboardFooter.jsx';

function readViewportMetrics() {
  const viewportWidth = window.innerWidth || 1920;
  const viewportHeight = window.innerHeight || 1080;
  const computed = Number.parseFloat(
    window.getComputedStyle(document.documentElement).fontSize
  );
  const fluidFallback = Math.min(
    30,
    Math.max(12, Math.min(viewportWidth * 0.0085, viewportHeight * 0.015))
  );
  const rootFontSize =
    Number.isFinite(computed) && computed >= 10 ? computed : fluidFallback;

  return { viewportWidth, viewportHeight, rootFontSize };
}

export default function App() {
  const [payload, setPayload] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [durationSeconds, setDurationSeconds] = useState(6);
  const [isPaused, setIsPaused] = useState(false);
  const [activeStepId, setActiveStepId] = useState(null);
  const [manualEmptyCategory, setManualEmptyCategory] = useState(null);
  const [progress, setProgress] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const [viewport, setViewport] = useState(() => readViewportMetrics());

  const elapsedMsRef = useRef(0);
  const lastTickRef = useRef(null);

  // Memuat data awal (siap diganti fetch API berkala di masa depan)
  useEffect(() => {
    let mounted = true;
    fetchAttendanceData()
      .then((data) => {
        if (mounted) {
          setPayload(data);
          setLoadError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setLoadError(err?.message || 'Gagal memuat data absensi');
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Pantau perubahan ukuran layar agar kolom, baris, dan pagination selalu presisi
  useEffect(() => {
    const handleResize = () => {
      setViewport(readViewportMetrics());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Jam WIB real-time setiap detik
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { grouped, counts } = useMemo(
    () => groupAttendanceByStatus(payload?.participants ?? []),
    [payload]
  );

  const capacityByLayout = useMemo(
    () => ({
      grid: computeGridCapacity({ ...viewport, layout: 'grid' }),
      list: computeGridCapacity({ ...viewport, layout: 'list' }),
    }),
    [viewport]
  );

  const activeSteps = useMemo(
    () =>
      buildActiveSlideSteps(
        grouped,
        counts,
        SLIDE_CATEGORIES,
        capacityByLayout
      ),
    [grouped, counts, capacityByLayout]
  );

  // Sinkronkan activeStepId saat data atau kapasitas layar berubah
  useEffect(() => {
    if (activeSteps.length === 0) {
      setActiveStepId(null);
      return;
    }
    const stillValid = activeSteps.some((s) => s.stepId === activeStepId);
    if (!stillValid) {
      const currentCategory = activeStepId?.split('-')[0];
      const sameCategoryFallback = activeSteps.find(
        (s) => s.categoryKey === currentCategory
      );
      setActiveStepId((sameCategoryFallback ?? activeSteps[0]).stepId);
      elapsedMsRef.current = 0;
      setProgress(0);
    }
  }, [activeSteps, activeStepId]);

  const currentActiveStep = useMemo(() => {
    if (!activeSteps.length) return null;
    return (
      activeSteps.find((s) => s.stepId === activeStepId) ?? activeSteps[0]
    );
  }, [activeSteps, activeStepId]);

  const displayedView = useMemo(() => {
    if (manualEmptyCategory) {
      const cat = SLIDE_CATEGORIES.find((c) => c.key === manualEmptyCategory);
      if (cat && (counts[cat.key] ?? 0) === 0) {
        const cap = capacityByLayout[cat.layout];
        return {
          isEmptyView: true,
          stepId: `${cat.key}-empty`,
          categoryKey: cat.key,
          number: cat.number,
          title: cat.title,
          subtitle:
            cat.key === 'hadir'
              ? '0 Mahasiswa Magang & 0 Mahasiswa Riset tercatat hadir'
              : cat.subtitle,
          layout: cat.layout,
          cols: cap.cols,
          rows: cap.rows,
          statusBadgePrefix: cat.statusBadgePrefix,
          pageNumber: 1,
          totalPages: 1,
          totalInCategory: 0,
          stepIndex: 0,
          totalSteps: activeSteps.length,
          items: [],
        };
      }
    }
    return currentActiveStep
      ? { ...currentActiveStep, isEmptyView: false }
      : null;
  }, [
    manualEmptyCategory,
    counts,
    currentActiveStep,
    activeSteps.length,
    capacityByLayout,
  ]);

  const nextStep = useMemo(() => {
    if (!activeSteps.length) return null;
    if (displayedView?.isEmptyView) {
      return activeSteps[0];
    }
    return getAdjacentStep(activeSteps, currentActiveStep?.stepId, 1);
  }, [activeSteps, currentActiveStep, displayedView]);

  const resetTimer = useCallback(() => {
    elapsedMsRef.current = 0;
    lastTickRef.current = performance.now();
    setProgress(0);
  }, []);

  const goToNext = useCallback(() => {
    if (!activeSteps.length) return;
    setManualEmptyCategory(null);
    if (displayedView?.isEmptyView) {
      setActiveStepId(activeSteps[0].stepId);
    } else {
      const next = getAdjacentStep(activeSteps, currentActiveStep?.stepId, 1);
      if (next) setActiveStepId(next.stepId);
    }
    resetTimer();
  }, [activeSteps, currentActiveStep, displayedView, resetTimer]);

  const goToPrev = useCallback(() => {
    if (!activeSteps.length) return;
    setManualEmptyCategory(null);
    if (displayedView?.isEmptyView) {
      setActiveStepId(activeSteps[activeSteps.length - 1].stepId);
    } else {
      const prev = getAdjacentStep(activeSteps, currentActiveStep?.stepId, -1);
      if (prev) setActiveStepId(prev.stepId);
    }
    resetTimer();
  }, [activeSteps, currentActiveStep, displayedView, resetTimer]);

  const handleSelectCategory = useCallback(
    (categoryKey) => {
      const firstStep = activeSteps.find((s) => s.categoryKey === categoryKey);
      if (firstStep) {
        setManualEmptyCategory(null);
        setActiveStepId(firstStep.stepId);
      } else {
        setManualEmptyCategory(categoryKey);
      }
      resetTimer();
    },
    [activeSteps, resetTimer]
  );

  const handleTogglePause = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev;
      lastTickRef.current = performance.now();
      return next;
    });
  }, []);

  const handleChangeDuration = useCallback(
    (newSeconds) => {
      if (newSeconds === durationSeconds) return;
      const ratio = elapsedMsRef.current / (durationSeconds * 1000);
      elapsedMsRef.current = ratio * (newSeconds * 1000);
      lastTickRef.current = performance.now();
      setDurationSeconds(newSeconds);
    },
    [durationSeconds]
  );

  // Countdown & auto-slide loop 60fps
  useEffect(() => {
    if (isPaused || activeSteps.length === 0) {
      lastTickRef.current = null;
      return undefined;
    }

    const durationMs = durationSeconds * 1000;
    lastTickRef.current = performance.now();
    let frameId;

    const tick = (nowTs) => {
      const rawDelta = nowTs - (lastTickRef.current ?? nowTs);
      const delta = Math.min(Math.max(rawDelta, 0), 250);
      lastTickRef.current = nowTs;
      elapsedMsRef.current += delta;

      if (elapsedMsRef.current >= durationMs) {
        elapsedMsRef.current = 0;
        setProgress(0);
        setManualEmptyCategory(null);
        setActiveStepId((prevId) => {
          if (displayedView?.isEmptyView) {
            return activeSteps[0]?.stepId ?? null;
          }
          const next = getAdjacentStep(activeSteps, prevId, 1);
          return next?.stepId ?? null;
        });
      } else {
        setProgress((elapsedMsRef.current / durationMs) * 100);
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPaused, durationSeconds, activeSteps, displayedView?.isEmptyView]);

  // Pintasan keyboard untuk operator digital signage (Spasi, Panah Kiri/Kanan)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'BUTTON') return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePause();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePause, goToNext, goToPrev]);

  const { timeString, dateString } = useMemo(
    () => formatWibDateTime(now),
    [now]
  );

  const metaTitle = payload?.meta?.title ?? 'BILLBOARD ABSENSI';
  const metaSubtitle =
    payload?.meta?.subtitle ?? 'Monitoring Mahasiswa Magang & Riset';
  const nextLabel =
    activeSteps.length > 0
      ? formatNextSlideLabel(nextStep)
      : 'Tidak ada slide aktif';

  return (
    <div
      data-testid="billboard-canvas"
      className="w-screen h-screen bg-[#F4F9F6] flex flex-col overflow-hidden text-slate-900"
    >
      <CountdownBar progress={progress} />

      <BillboardHeader
        title={metaTitle}
        subtitle={metaSubtitle}
        timeString={timeString}
        dateString={dateString}
      />

      <TabControlBar
        categories={SLIDE_CATEGORIES}
        counts={counts}
        activeCategoryKey={displayedView?.categoryKey ?? 'hadir'}
        onSelectCategory={handleSelectCategory}
        onPrev={goToPrev}
        onNext={goToNext}
        isPaused={isPaused}
        onTogglePause={handleTogglePause}
        durationSeconds={durationSeconds}
        onChangeDuration={handleChangeDuration}
        hasAnyActiveSlide={activeSteps.length > 0}
      />

      <main className="flex-1 px-[1.75rem] py-[1rem] flex flex-col gap-[1rem] overflow-hidden min-h-0">
        {displayedView ? (
          <div
            key={displayedView.stepId}
            className="flex flex-col gap-[1rem] flex-1 min-h-0 animate-slide-enter"
          >
            {displayedView.categoryKey === 'hadir' ? (
              <>
                <div className="grid grid-cols-12 gap-[1rem] shrink-0">
                  <div className="col-span-5 min-w-0">
                    <SlideHeaderBanner
                      compact
                      number={displayedView.number}
                      title={displayedView.title}
                      count={displayedView.totalInCategory}
                      subtitle={displayedView.subtitle}
                      stepIndex={displayedView.stepIndex}
                      totalSteps={displayedView.totalSteps}
                      pageNumber={displayedView.pageNumber}
                      totalPages={displayedView.totalPages}
                      durationSeconds={durationSeconds}
                      isPaused={isPaused}
                    />
                  </div>
                  <div className="col-span-7 min-w-0">
                    <AttendanceIndexBanner counts={counts} />
                  </div>
                </div>

                <HadirSlide
                  items={displayedView.items}
                  cols={displayedView.cols}
                  rows={displayedView.rows}
                />
              </>
            ) : (
              <>
                <SlideHeaderBanner
                  number={displayedView.number}
                  title={displayedView.title}
                  count={displayedView.totalInCategory}
                  subtitle={displayedView.subtitle}
                  stepIndex={displayedView.stepIndex}
                  totalSteps={displayedView.totalSteps}
                  pageNumber={displayedView.pageNumber}
                  totalPages={displayedView.totalPages}
                  durationSeconds={durationSeconds}
                  isPaused={isPaused}
                />

                <StatusListSlide
                  items={displayedView.items}
                  cols={displayedView.cols}
                  rows={displayedView.rows}
                  statusBadgePrefix={displayedView.statusBadgePrefix}
                  emptyMessage={`Tidak ada peserta pada kategori ${displayedView.title}`}
                />
              </>
            )}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-white border border-[#A7F3D0] rounded-[1rem] px-[2.5rem] py-[3rem] text-center">
              <p className="text-[1.35rem] font-bold text-[#065F46]">
                {loadError || 'Memuat data absensi...'}
              </p>
            </div>
          </div>
        )}
      </main>

      <BillboardFooter counts={counts} nextLabel={nextLabel} />
    </div>
  );
}
