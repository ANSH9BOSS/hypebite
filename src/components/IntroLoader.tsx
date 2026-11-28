import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface IntroLoaderProps {
  onComplete: () => void;
}

const LOADER_EASE = [0.22, 1, 0.36, 1] as const;

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'logo' | 'wordmark' | 'exit'>('logo');

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      const reducedExit = window.setTimeout(() => setPhase('exit'), 350);
      const reducedDone = window.setTimeout(onComplete, 650);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.clearTimeout(reducedExit);
        window.clearTimeout(reducedDone);
      };
    }

    const toWordmarkTimer = window.setTimeout(() => setPhase('wordmark'), 900);
    const toExitTimer = window.setTimeout(() => setPhase('exit'), 3150);
    const completeTimer = window.setTimeout(onComplete, 3650);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(toWordmarkTimer);
      window.clearTimeout(toExitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          key="hypebite-intro-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Hypebite"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.44, ease: LOADER_EASE }}
          className="fixed inset-0 z-[100] flex select-none items-center justify-center bg-[#060709]"
        >
          <div className="relative flex items-center justify-center px-6">
            <AnimatePresence mode="wait">
              {phase === 'logo' ? (
                <motion.div
                  key="intro-logo"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.86 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.94,
                          transition: { duration: 0.28, ease: LOADER_EASE },
                        }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.16 : 0.42,
                    ease: LOADER_EASE,
                  }}
                  className="flex items-center justify-center"
                >
                  <img
                    src="/assets/optimized/hypebite-logo.webp"
                    alt="Hypebite logo"
                    width={128}
                    height={124}
                    decoding="sync"
                    fetchPriority="high"
                    className="h-24 w-auto object-contain sm:h-28 md:h-32"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="intro-wordmark"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0.25, clipPath: 'inset(0 100% 0 0)' }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, clipPath: 'inset(0 0% 0 0)' }
                  }
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.18 : 1.35,
                    ease: LOADER_EASE,
                  }}
                  className="overflow-hidden"
                >
                  <span className="font-display block whitespace-nowrap text-4xl font-extrabold uppercase tracking-[0.26em] text-white sm:text-5xl md:text-6xl">
                    HYPEBITE
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
