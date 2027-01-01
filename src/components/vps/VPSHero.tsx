import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { VPS_HERO_COPY } from '../../config/vpsHosting';
import {
  MC_EASE_PRIMARY,
  MC_SPRING_TILT,
  MC_TIMING,
} from '../../config/minecraftMotion';
import { useVPSTheme } from './VPSThemeProvider';

export interface VPSHeroProps {
  onExploreVps: () => void;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

export function VPSHero({ onExploreVps, onNavigate }: VPSHeroProps) {
  const { category, reducedMotion, desktopPointer } = useVPSTheme();
  const artRef = useRef<HTMLDivElement | null>(null);
  const [imgSrc, setImgSrc] = useState(category.artworkSrc);

  useEffect(() => {
    setImgSrc(category.artworkSrc);
  }, [category.artworkSrc]);

  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxX = useSpring(rawParallaxX, MC_SPRING_TILT);
  const parallaxY = useSpring(rawParallaxY, MC_SPRING_TILT);

  const handleArtMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !desktopPointer || !artRef.current) return;
    const rect = artRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawParallaxX.set(nx * 10);
    rawParallaxY.set(ny * 10);
  };

  const handleArtMouseLeave = () => {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-[#8d94a6]">
          <motion.li
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reducedMotion ? 0.12 : 0.34,
              ease: MC_EASE_PRIMARY,
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="vps-focus rounded transition-colors duration-200 hover:text-white"
            >
              Home
            </a>
          </motion.li>

          <li aria-hidden="true" className="text-[#5e6577]">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>

          <motion.li
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reducedMotion ? 0.12 : 0.34,
              delay: reducedMotion ? 0 : 0.06,
              ease: MC_EASE_PRIMARY,
            }}
          >
            <span className="text-[#a8b0c0]">VPS Hosting</span>
          </motion.li>

          <li aria-hidden="true" className="text-[#5e6577]">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>

          <li aria-current="page" className="relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={category.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: reducedMotion ? 0.1 : 0.24,
                  ease: MC_EASE_PRIMARY,
                }}
                className="inline-block font-medium text-[#eef2f8]"
              >
                {category.name}
              </motion.span>
            </AnimatePresence>
          </li>
        </ol>
      </nav>

      <section aria-labelledby="vps-hero-heading" className="mb-12 lg:mb-16">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-10 lg:gap-12">
          <motion.div
            ref={artRef}
            onMouseMove={handleArtMouseMove}
            onMouseLeave={handleArtMouseLeave}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0.14 : MC_TIMING.pageEntrance,
              ease: MC_EASE_PRIMARY,
            }}
            className="relative w-[176px] shrink-0 sm:w-[202px] lg:w-[220px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl opacity-70 blur-2xl"
              style={{ background: 'var(--vps-ambient-primary)' }}
            />
            <motion.div
              style={
                reducedMotion || !desktopPointer
                  ? undefined
                  : { x: parallaxX, y: parallaxY }
              }
              className="overflow-hidden rounded-2xl border border-white/[0.11] bg-[#12151f] shadow-[0_24px_54px_-18px_rgba(0,0,0,0.9)] will-change-transform"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={category.id}
                  src={imgSrc}
                  alt={category.artworkAlt}
                  width={540}
                  height={720}
                  decoding="async"
                  fetchPriority="high"
                  onError={() => {
                    if (imgSrc !== category.artworkFallbackSrc) {
                      setImgSrc(category.artworkFallbackSrc);
                    }
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0.12 : 0.28,
                    ease: MC_EASE_PRIMARY,
                  }}
                  className="block aspect-[3/4] w-full select-none object-cover object-[76%_50%]"
                />
              </AnimatePresence>
            </motion.div>
          </motion.div>

          <div className="max-w-2xl">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.h1
                  key={`heading-${category.id}`}
                  id="vps-hero-heading"
                  initial={
                    reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
                  transition={{
                    duration: reducedMotion ? 0.14 : 0.36,
                    ease: MC_EASE_PRIMARY,
                  }}
                  className="font-display text-[clamp(2.05rem,4vw,3.3rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
                >
                  {category.name} Hosting
                </motion.h1>
              </AnimatePresence>
            </div>

            <div className="mt-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`rate-${category.id}`}
                  initial={
                    reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: reducedMotion ? 0.12 : 0.28,
                    ease: MC_EASE_PRIMARY,
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums"
                  style={{
                    borderColor: 'var(--vps-accent-border)',
                    backgroundColor: 'var(--vps-accent-surface)',
                    color: 'var(--vps-accent-soft)',
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--vps-accent-bright)' }}
                    aria-hidden="true"
                  />
                  <span>{category.startingPriceLabel}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-[15.5px] leading-[1.68] text-[#a4abb9] sm:text-[16.5px]">
              {VPS_HERO_COPY.description}
            </p>

            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0.12 : 0.42,
                delay: reducedMotion ? 0 : 0.12,
                ease: MC_EASE_PRIMARY,
              }}
              className="mt-7"
            >
              <motion.button
                type="button"
                onClick={onExploreVps}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{
                  duration: MC_TIMING.buttonHover,
                  ease: MC_EASE_PRIMARY,
                }}
                style={{
                  backgroundColor: 'var(--vps-accent)',
                  borderBottomColor: 'var(--vps-accent-deep)',
                  color: '#ffffff',
                }}
                className="vps-focus inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border-b-[3px] px-6 py-3 text-[15px] font-bold shadow-[0_14px_30px_-14px_var(--vps-accent-glow)] transition-opacity hover:opacity-95"
              >
                <span>Explore Plans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
