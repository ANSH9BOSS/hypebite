import { memo, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react';
import { HOSTING_SERVICES, type HostingServiceConfig } from '../config/services';
import {
  preloadAndDecodeImage,
  type HeroTransitionPhase,
} from '../hooks/useHostingHero';

export interface HeroBackgroundProps {
  backgroundService: HostingServiceConfig;
  colorService: HostingServiceConfig;
  transitionNonce: number;
  transitionPhase: HeroTransitionPhase;
  reducedMotion: boolean;
}

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WAVE_EASE: [number, number, number, number] = [0.33, 0.05, 0.25, 1];
const WAVE_EXPAND_DURATION = 0.68;
const WAVE_EXPAND_DELAY = 0.04;

let heroPreloadStarted = false;

export const HeroBackground = memo(function HeroBackground({
  backgroundService,
  colorService,
  transitionNonce,
  reducedMotion,
}: HeroBackgroundProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const waveLayerRef = useRef<HTMLDivElement | null>(null);
  const waveProgress = useMotionValue(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (heroPreloadStarted || typeof window === 'undefined') return;
    heroPreloadStarted = true;
    for (const item of HOSTING_SERVICES) {
      void preloadAndDecodeImage(item.artwork.background);
    }
  }, []);

  useEffect(() => {
    const waveEl = waveLayerRef.current;
    const rootEl = containerRef.current;
    if (!waveEl || !rootEl) return;

    if (transitionNonce === 0 || reducedMotion) {
      waveEl.style.opacity = '0';
      return;
    }

    const rect = rootEl.getBoundingClientRect();
    const ox = rect.width * (isMobileViewport ? 0.5 : 0.78);
    const oy = rect.height * (isMobileViewport ? 0.78 : 0.48);
    const maxRadius =
      Math.hypot(
        Math.max(ox, rect.width - ox),
        Math.max(oy, rect.height - oy)
      ) + 96;

    waveEl.style.setProperty('--hb-wx', `${ox.toFixed(1)}px`);
    waveEl.style.setProperty('--hb-wy', `${oy.toFixed(1)}px`);
    waveProgress.stop();
    waveProgress.set(0);

    const applyFrame = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const radius = clamped * maxRadius;
      const bandWidth = Math.max(110, maxRadius * 0.24);
      const innerR = Math.max(0, radius - bandWidth);
      const envelope =
        clamped < 0.14
          ? clamped / 0.14
          : clamped > 0.72
            ? Math.max(0, (1 - clamped) / 0.28)
            : 1;

      waveEl.style.setProperty('--hb-r0', `${innerR.toFixed(1)}px`);
      waveEl.style.setProperty('--hb-r1', `${radius.toFixed(1)}px`);
      waveEl.style.opacity = (envelope * 0.86).toFixed(3);
    };

    applyFrame(0);

    const controls = animate(waveProgress, 1, {
      duration: WAVE_EXPAND_DURATION,
      delay: WAVE_EXPAND_DELAY,
      ease: WAVE_EASE,
      onUpdate: applyFrame,
      onComplete: () => {
        waveEl.style.opacity = '0';
      },
    });

    return () => {
      controls.stop();
      waveEl.style.opacity = '0';
    };
  }, [transitionNonce, reducedMotion, isMobileViewport, waveProgress]);

  const hasError = Boolean(failedImages[backgroundService.id]);
  const isImageReady = Boolean(loadedImages[backgroundService.id]);
  const objectPosition = isMobileViewport
    ? backgroundService.artwork.mobilePosition
    : backgroundService.artwork.desktopPosition;

  return (
    <motion.div
      ref={containerRef}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.12 : 0.65, ease: REVEAL_EASE }}
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b0c0f]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ background: colorService.gradients.fallbackBackdrop }}
      />

      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={backgroundService.id}
          className="absolute inset-0 will-change-transform"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0.18 : 0.72,
            ease: REVEAL_EASE,
          }}
        >
          {!hasError ? (
            <motion.img
              ref={(el) => {
                if (
                  el?.complete &&
                  el.naturalWidth > 0 &&
                  !loadedImages[backgroundService.id]
                ) {
                  setLoadedImages((prev) => ({
                    ...prev,
                    [backgroundService.id]: true,
                  }));
                }
              }}
              src={backgroundService.artwork.background}
              alt={backgroundService.artwork.alt}
              referrerPolicy="no-referrer"
              decoding="async"
              fetchPriority="high"
              onLoad={() =>
                setLoadedImages((prev) =>
                  prev[backgroundService.id]
                    ? prev
                    : { ...prev, [backgroundService.id]: true }
                )
              }
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [backgroundService.id]: true,
                }))
              }
              className={`h-full w-full select-none object-cover transition-opacity duration-500 ease-out will-change-transform ${
                isImageReady ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ objectPosition }}
              initial={reducedMotion ? { scale: 1 } : { scale: 1.055 }}
              animate={{ scale: 1.0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 11, ease: REVEAL_EASE }
              }
            />
          ) : (
            <div
              className="h-full w-full"
              style={{ background: backgroundService.gradients.fallbackBackdrop }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ background: backgroundService.gradients.leftScrim }}
      />

      <div
        className="absolute inset-x-0 top-0 h-36"
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 12, 15, 0.82) 0%, rgba(11, 12, 15, 0.36) 55%, rgba(11, 12, 15, 0) 100%)',
        }}
      />

      <div
        ref={waveLayerRef}
        className="absolute inset-0 will-change-[opacity]"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle at var(--hb-wx, 78%) var(--hb-wy, 48%), var(--ambient-secondary) 0%, var(--ambient-primary) var(--hb-r0, 0px), var(--accent-border) calc((var(--hb-r0, 0px) + var(--hb-r1, 0px)) * 0.52), transparent var(--hb-r1, 0px))',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 60% at 72% 44%, var(--ambient-primary) 0%, var(--ambient-secondary) 48%, transparent 100%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 95% at 50% 45%, transparent 45%, rgba(11, 12, 15, 0.62) 100%)',
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-44 sm:h-52"
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 12, 15, 0) 0%, rgba(11, 12, 15, 0.62) 48%, rgba(11, 12, 15, 0.96) 84%, #0b0c0f 100%)',
        }}
      />
    </motion.div>
  );
});
