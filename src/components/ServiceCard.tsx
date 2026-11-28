import { memo, useState } from 'react';
import { motion } from 'motion/react';
import type { HostingServiceConfig } from '../config/services';

export interface ServiceCardProps {
  service: HostingServiceConfig;
  index: number;
  isActive: boolean;
  progress: number;
  isAutoplayActive: boolean;
  variant: 'desktop' | 'mobile';
  onSelect: () => void;
}

export const ServiceCard = memo(function ServiceCard({
  service,
  index,
  isActive,
  progress,
  isAutoplayActive,
  variant,
  onSelect,
}: ServiceCardProps) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const formattedNum = String(index + 1).padStart(2, '0');
  const barScale = isActive
    ? isAutoplayActive || progress > 0
      ? Math.max(0.03, Math.min(1, progress))
      : 1
    : 0;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={`Select ${service.serviceName}`}
      aria-pressed={isActive}
      whileTap={{ scale: 0.985 }}
      className={`accent-focus-ring group relative block w-full cursor-pointer overflow-hidden rounded-xl border text-left transition-colors duration-300 ${
        variant === 'desktop' ? 'h-[126px]' : 'h-[104px]'
      }`}
      style={{
        borderColor: isActive
          ? service.accent.borderTint
          : 'rgba(255, 255, 255, 0.12)',
        background: service.gradients.fallbackBackdrop,
      }}
    >
      {!imgError && (
        <img
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && !imgLoaded) {
              setImgLoaded(true);
            }
          }}
          src={service.artwork.thumbnail}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`h-full w-full select-none object-cover transition-[transform,opacity] duration-500 ease-out will-change-transform ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          } ${
            isActive ? 'scale-[1.03]' : 'scale-100 group-hover:scale-[1.05]'
          }`}
          style={{ objectPosition: service.artwork.thumbnailPosition }}
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: isActive
            ? 'linear-gradient(180deg, rgba(11, 12, 15, 0.16) 0%, rgba(11, 12, 15, 0.44) 55%, rgba(11, 12, 15, 0.88) 100%)'
            : 'linear-gradient(180deg, rgba(11, 12, 15, 0.35) 0%, rgba(11, 12, 15, 0.62) 55%, rgba(11, 12, 15, 0.92) 100%)',
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isActive ? 1 : 0,
          background: `linear-gradient(135deg, ${service.accent.ambientPrimary} 0%, transparent 62%)`,
        }}
      />

      <div className="absolute inset-0 flex flex-col justify-between p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono text-[11px] font-medium tabular-nums tracking-wider transition-colors duration-300"
            style={{
              color: isActive
                ? service.accent.secondary
                : 'rgba(203, 213, 225, 0.72)',
            }}
          >
            {formattedNum}
          </span>
          {isActive && (
            <span className="text-[11px] font-medium text-slate-200/90">
              Active
            </span>
          )}
        </div>

        <div className="min-w-0">
          <p className="truncate font-display text-base font-bold tracking-tight text-white sm:text-lg">
            {service.shortLabel}
          </p>
          <p className="truncate text-xs text-slate-300/85">Hosting</p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
        <div
          className="h-full w-full origin-left will-change-transform"
          style={{
            backgroundColor: service.accent.primary,
            transform: `scaleX(${barScale})`,
            opacity: isActive ? 1 : 0,
            transition: isActive ? 'none' : 'opacity 250ms ease',
          }}
        />
      </div>
    </motion.button>
  );
});
