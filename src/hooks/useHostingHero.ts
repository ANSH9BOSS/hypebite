import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AUTOPLAY_DURATION_MS,
  HOSTING_SERVICES,
  type HostingServiceConfig,
} from '../config/services';

export type HeroTransitionPhase = 'idle' | 'color' | 'background';

export interface HostingHeroState {
  services: HostingServiceConfig[];
  activeIndex: number;
  activeService: HostingServiceConfig;
  backgroundService: HostingServiceConfig;
  contentService: HostingServiceConfig;
  transitionPhase: HeroTransitionPhase;
  transitionNonce: number;
  direction: 1 | -1;
  progress: number;
  isManuallyPaused: boolean;
  isHoverPaused: boolean;
  isFocusPaused: boolean;
  isTabHidden: boolean;
  isReducedMotion: boolean;
  isAutoplayActive: boolean;
  selectIndex: (index: number, explicitDirection?: 1 | -1) => void;
  selectById: (id: string) => void;
  next: () => void;
  prev: () => void;
  toggleManualPause: () => void;
  setHoverPaused: (paused: boolean) => void;
  setFocusPaused: (paused: boolean) => void;
  setExternalPaused: (paused: boolean) => void;
}

export const HERO_COLOR_PHASE_MS = 720;
export const HERO_BACKGROUND_PHASE_MS = 720;
export const HERO_REDUCED_COLOR_PHASE_MS = 120;
export const HERO_REDUCED_BACKGROUND_PHASE_MS = 180;
const RAPID_SWITCH_GUARD_MS = 120;

const preloadCache = new Map<string, Promise<void>>();

export function preloadAndDecodeImage(src: string): Promise<void> {
  if (!src || typeof window === 'undefined') {
    return Promise.resolve();
  }
  const existing = preloadCache.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    const done = () => resolve();

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    }
  });

  preloadCache.set(src, promise);
  return promise;
}

function wrapIndex(index: number, total: number): number {
  return ((index % total) + total) % total;
}

function shortestDirection(from: number, to: number, total: number): 1 | -1 {
  const forward = (to - from + total) % total;
  const backward = (from - to + total) % total;
  return forward <= backward ? 1 : -1;
}

export function useHostingHero(
  services: HostingServiceConfig[] = HOSTING_SERVICES
): HostingHeroState {
  const total = services.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [backgroundIndex, setBackgroundIndex] = useState(0);
  const [contentIndex, setContentIndex] = useState(0);
  const [transitionPhase, setTransitionPhase] =
    useState<HeroTransitionPhase>('idle');
  const [transitionNonce, setTransitionNonce] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isExternalPaused, setIsExternalPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const lastTransitionAtRef = useRef(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const reducedMotionRef = useRef(isReducedMotion);
  reducedMotionRef.current = isReducedMotion;

  const sequenceTokenRef = useRef(0);
  const colorTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const clearTransitionTimers = useCallback(() => {
    if (colorTimerRef.current !== null) {
      window.clearTimeout(colorTimerRef.current);
      colorTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTransitionTimers, [clearTransitionTimers]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
      if (document.hidden) {
        lastFrameRef.current = null;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (total === 0) return;
    for (const service of services) {
      void preloadAndDecodeImage(service.artwork.background);
      if (service.artwork.thumbnail !== service.artwork.background) {
        void preloadAndDecodeImage(service.artwork.thumbnail);
      }
    }
  }, [services, total]);

  const commitTransition = useCallback(
    (targetIndex: number, explicitDirection?: 1 | -1, bypassGuard = false) => {
      if (total <= 1) return;
      const now = performance.now();
      if (!bypassGuard && now - lastTransitionAtRef.current < RAPID_SWITCH_GUARD_MS) {
        return;
      }

      const wrapped = wrapIndex(targetIndex, total);
      const current = activeIndexRef.current;
      if (wrapped === current) return;

      const targetService = services[wrapped];
      if (!targetService) return;

      clearTransitionTimers();
      const token = ++sequenceTokenRef.current;

      lastTransitionAtRef.current = now;
      elapsedRef.current = 0;
      lastFrameRef.current = null;
      setProgress(0);
      setDirection(explicitDirection ?? shortestDirection(current, wrapped, total));

      setActiveIndex(wrapped);
      setTransitionNonce((n) => n + 1);
      setTransitionPhase('color');

      const reduced = reducedMotionRef.current;
      const colorDelayMs = reduced
        ? HERO_REDUCED_COLOR_PHASE_MS
        : HERO_COLOR_PHASE_MS;
      const bgSettleMs = reduced
        ? HERO_REDUCED_BACKGROUND_PHASE_MS
        : HERO_BACKGROUND_PHASE_MS;

      const imageReadyPromise = preloadAndDecodeImage(
        targetService.artwork.background
      );

      colorTimerRef.current = window.setTimeout(() => {
        colorTimerRef.current = null;
        void imageReadyPromise.then(() => {
          if (sequenceTokenRef.current !== token) return;

          setBackgroundIndex(wrapped);
          setContentIndex(wrapped);
          setTransitionPhase('background');

          settleTimerRef.current = window.setTimeout(() => {
            settleTimerRef.current = null;
            if (sequenceTokenRef.current !== token) return;
            setTransitionPhase('idle');
          }, bgSettleMs);
        });
      }, colorDelayMs);
    },
    [total, services, clearTransitionTimers]
  );

  const selectIndex = useCallback(
    (index: number, explicitDirection?: 1 | -1) => {
      commitTransition(index, explicitDirection, false);
    },
    [commitTransition]
  );

  const selectById = useCallback(
    (id: string) => {
      const idx = services.findIndex((s) => s.id === id);
      if (idx !== -1) {
        commitTransition(idx, undefined, false);
      }
    },
    [commitTransition, services]
  );

  const next = useCallback(() => {
    commitTransition(activeIndexRef.current + 1, 1, false);
  }, [commitTransition]);

  const prev = useCallback(() => {
    commitTransition(activeIndexRef.current - 1, -1, false);
  }, [commitTransition]);

  const toggleManualPause = useCallback(() => {
    setIsManuallyPaused((prevPaused) => !prevPaused);
  }, []);

  const isAutoplayActive =
    total > 1 &&
    transitionPhase === 'idle' &&
    !isManuallyPaused &&
    !isHoverPaused &&
    !isFocusPaused &&
    !isExternalPaused &&
    !isTabHidden &&
    !isReducedMotion;

  useEffect(() => {
    if (!isAutoplayActive) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }

      const delta = Math.min(now - lastFrameRef.current, 100);
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= AUTOPLAY_DURATION_MS) {
        commitTransition(activeIndexRef.current + 1, 1, true);
        return;
      }

      setProgress(elapsedRef.current / AUTOPLAY_DURATION_MS);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isAutoplayActive, activeIndex, commitTransition]);

  const fallback = services[0];

  return {
    services,
    activeIndex,
    activeService: services[activeIndex] ?? fallback,
    backgroundService: services[backgroundIndex] ?? fallback,
    contentService: services[contentIndex] ?? fallback,
    transitionPhase,
    transitionNonce,
    direction,
    progress,
    isManuallyPaused,
    isHoverPaused,
    isFocusPaused,
    isTabHidden,
    isReducedMotion,
    isAutoplayActive,
    selectIndex,
    selectById,
    next,
    prev,
    toggleManualPause,
    setHoverPaused: setIsHoverPaused,
    setFocusPaused: setIsFocusPaused,
    setExternalPaused: setIsExternalPaused,
  };
}
