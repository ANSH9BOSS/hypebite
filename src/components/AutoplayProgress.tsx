import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { HostingServiceConfig } from '../config/services';

export interface AutoplayProgressProps {
  services: HostingServiceConfig[];
  activeIndex: number;
  progress: number;
  isManuallyPaused: boolean;
  isAutoplayActive: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
  onSelectIndex: (index: number) => void;
}

export function AutoplayProgress({
  services,
  activeIndex,
  progress,
  isManuallyPaused,
  isAutoplayActive,
  onPrev,
  onNext,
  onTogglePause,
  onSelectIndex,
}: AutoplayProgressProps) {
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(services.length).padStart(2, '0');

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"
      aria-label="Service showcase playback controls"
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums text-slate-300">
          <span className="font-medium text-white">{formattedIndex}</span>
          <span className="text-slate-500" aria-hidden="true">
            /
          </span>
          <span className="text-slate-400">{formattedTotal}</span>
        </div>

        <div
          className="flex max-w-xs flex-1 items-center gap-2"
          role="tablist"
          aria-label="Select hosting service"
        >
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;
            const scaleX = isActive ? Math.max(0.02, Math.min(1, progress)) : 0;

            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${service.serviceName}`}
                onClick={() => onSelectIndex(idx)}
                className="accent-focus-ring group relative flex h-10 flex-1 cursor-pointer items-center"
              >
                <span className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/18 transition-colors group-hover:bg-white/30">
                  {isActive && (
                    <span
                      className="block h-full w-full origin-left rounded-full will-change-transform"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        transform: `scaleX(${isAutoplayActive || progress > 0 ? scaleX : 1})`,
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <span className="hidden text-xs font-medium text-slate-400 sm:inline">
          {isManuallyPaused
            ? 'Paused'
            : isAutoplayActive
              ? 'Auto-rotating'
              : 'Paused on focus'}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous hosting service"
          className="accent-focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/14 bg-white/[0.04] text-slate-200 transition-all duration-150 hover:border-white/28 hover:bg-white/10 hover:text-white active:scale-95"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isManuallyPaused ? 'Resume autoplay' : 'Pause autoplay'}
          aria-pressed={isManuallyPaused}
          className="accent-focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/14 bg-white/[0.04] text-slate-200 transition-all duration-150 hover:border-white/28 hover:bg-white/10 hover:text-white active:scale-95"
        >
          {isManuallyPaused ? (
            <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next hosting service"
          className="accent-focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/14 bg-white/[0.04] text-slate-200 transition-all duration-150 hover:border-white/28 hover:bg-white/10 hover:text-white active:scale-95"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
