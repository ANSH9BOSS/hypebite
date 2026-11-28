import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import type { HostingServiceConfig } from '../config/services';
import { ServiceCard } from './ServiceCard';

export interface ServiceCarouselProps {
  services: HostingServiceConfig[];
  activeIndex: number;
  progress: number;
  isAutoplayActive: boolean;
  reducedMotion: boolean;
  onSelectIndex: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onTogglePause: () => void;
}

const DESKTOP_SPRING = {
  type: 'spring' as const,
  stiffness: 265,
  damping: 29,
  mass: 0.9,
};

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  if (total % 2 === 0 && offset === -half) {
    offset = half;
  }
  return offset;
}

export function ServiceCarousel({
  services,
  activeIndex,
  progress,
  isAutoplayActive,
  reducedMotion,
  onSelectIndex,
  onNext,
  onPrev,
  onTogglePause,
}: ServiceCarouselProps) {
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const track = mobileTrackRef.current;
    const card = mobileCardRefs.current[activeIndex];
    if (!track || !card) return;

    const targetLeft =
      card.offsetLeft - track.clientWidth / 2 + card.clientWidth / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, reducedMotion]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault();
        onNext();
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault();
        onPrev();
        break;
      case 'Home':
        e.preventDefault();
        onSelectIndex(0);
        break;
      case 'End':
        e.preventDefault();
        onSelectIndex(services.length - 1);
        break;
      case ' ':
        if (e.target === e.currentTarget) {
          e.preventDefault();
          onTogglePause();
        }
        break;
    }
  };

  const handleDesktopPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleDesktopPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const dy = e.clientY - pointerStartRef.current.y;
    const dx = e.clientX - pointerStartRef.current.x;
    pointerStartRef.current = null;

    if (Math.abs(dy) > 36 && Math.abs(dy) > Math.abs(dx)) {
      if (dy < 0) onNext();
      else onPrev();
    }
  };

  const handleMobilePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMobilePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) onNext();
      else onPrev();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Hosting service selector"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="accent-focus-ring rounded-2xl"
    >
      <div
        onPointerDown={handleDesktopPointerDown}
        onPointerUp={handleDesktopPointerUp}
        className="relative hidden h-[412px] w-[268px] select-none lg:block xl:w-[292px]"
      >
        {services.map((service, index) => {
          const offset = getCircularOffset(index, activeIndex, services.length);
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = offset >= -1 && offset <= 2;

          let y = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 30;

          if (offset === -1) {
            y = -132;
            scale = 0.86;
            opacity = 0.56;
            zIndex = 20;
          } else if (offset === 0) {
            y = 0;
            scale = 1.04;
            opacity = 1;
            zIndex = 30;
          } else if (offset === 1) {
            y = 132;
            scale = 0.86;
            opacity = 0.56;
            zIndex = 20;
          } else if (offset === 2) {
            y = 240;
            scale = 0.74;
            opacity = 0.34;
            zIndex = 10;
          } else {
            y = offset < 0 ? -240 : 300;
            scale = 0.68;
            opacity = 0;
            zIndex = 5;
          }

          return (
            <motion.div
              key={service.id}
              className="absolute inset-x-0 top-[152px] origin-center will-change-transform"
              style={{
                zIndex,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              initial={false}
              animate={{
                y,
                scale,
                opacity,
              }}
              whileHover={
                !isActive && isVisible
                  ? { opacity: Math.min(0.92, opacity + 0.32), scale: scale + 0.03 }
                  : undefined
              }
              transition={
                reducedMotion
                  ? { duration: 0.16 }
                  : {
                      ...DESKTOP_SPRING,
                      opacity: { duration: 0.32, ease: 'easeOut' },
                    }
              }
              aria-hidden={!isVisible}
            >
              <div
                className={
                  absOffset === 0
                    ? 'shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)]'
                    : ''
                }
              >
                <ServiceCard
                  service={service}
                  index={index}
                  isActive={isActive}
                  progress={progress}
                  isAutoplayActive={isAutoplayActive}
                  variant="desktop"
                  onSelect={() => onSelectIndex(index)}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div
        ref={mobileTrackRef}
        onPointerDown={handleMobilePointerDown}
        onPointerUp={handleMobilePointerUp}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:hidden"
      >
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.div
              key={service.id}
              ref={(el) => {
                mobileCardRefs.current[index] = el;
              }}
              className="w-[196px] shrink-0 snap-center sm:w-[220px]"
              animate={{
                scale: isActive ? 1 : 0.94,
                opacity: isActive ? 1 : 0.64,
              }}
              transition={
                reducedMotion
                  ? { duration: 0.15 }
                  : { type: 'spring', stiffness: 300, damping: 28 }
              }
            >
              <ServiceCard
                service={service}
                index={index}
                isActive={isActive}
                progress={progress}
                isAutoplayActive={isAutoplayActive}
                variant="mobile"
                onSelect={() => onSelectIndex(index)}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
