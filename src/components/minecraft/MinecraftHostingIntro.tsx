import { useRef, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { getMinecraftTierRateDisplay } from '../../config/minecraftHosting';
import {
  MC_EASE_PRIMARY,
  MC_SPRING_TILT,
  MC_TIMING,
} from '../../config/minecraftMotion';
import { useTierTheme } from './TierThemeProvider';

export interface MinecraftHostingIntroProps {
  onExplorePlans: () => void;
}

export function MinecraftHostingIntro({
  onExplorePlans,
}: MinecraftHostingIntroProps) {
  const { tier, billingCycle, testingCpu, reducedMotion, desktopPointer } =
    useTierTheme();
  const isHourly = tier.billingMode === 'hourly';
  const rateHighlight = isHourly
    ? `${testingCpu.name} · ${testingCpu.rateDisplay} · 1–24 hrs`
    : `Starting at ${getMinecraftTierRateDisplay(tier, billingCycle)}`;
  const artRef = useRef<HTMLDivElement | null>(null);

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
    <section
      aria-labelledby="mc-hosting-heading"
      className="mb-12 lg:mb-16"
    >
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
            style={{ background: 'var(--mc-ambient-primary)' }}
          />
          <motion.div
            style={
              reducedMotion || !desktopPointer
                ? undefined
                : { x: parallaxX, y: parallaxY }
            }
            className="overflow-hidden rounded-2xl border border-white/[0.11] bg-[#12151f] shadow-[0_24px_54px_-18px_rgba(0,0,0,0.9)] will-change-transform"
          >
            <img
              src={tier.coverImageSrc}
              alt={tier.coverImageAlt}
              width={540}
              height={720}
              decoding="async"
              fetchPriority="high"
              className="block aspect-[3/4] w-full select-none object-cover"
            />
          </motion.div>
        </motion.div>

        <div className="max-w-2xl">
          {isHourly && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-200">
              <span
                className="h-1.5 w-1.5 rounded-full bg-teal-300"
                aria-hidden="true"
              />
              <span>Dedicated Hourly Testing Sandbox</span>
            </div>
          )}

          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={`heading-${tier.id}`}
                id="mc-hosting-heading"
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
                {tier.heading}
              </motion.h1>
            </AnimatePresence>
          </div>

          <div className="mt-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`rate-${tier.id}-${testingCpu.id}-${billingCycle}`}
                initial={
                  reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: reducedMotion ? 0.12 : 0.28,
                  ease: MC_EASE_PRIMARY,
                }}
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold"
                style={{
                  borderColor: 'var(--mc-accent-border)',
                  backgroundColor: 'var(--mc-accent-surface)',
                  color: 'var(--mc-accent-soft)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--mc-accent-bright)' }}
                  aria-hidden="true"
                />
                <span>{rateHighlight}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`desc-${tier.id}`}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: reducedMotion ? 0.12 : 0.32,
                ease: MC_EASE_PRIMARY,
              }}
              className="mt-5 text-[15.5px] leading-[1.68] text-[#a4abb9] sm:text-[16.5px]"
            >
              {tier.description}
            </motion.p>
          </AnimatePresence>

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
              onClick={onExplorePlans}
              whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
              style={{
                backgroundColor: 'var(--mc-accent)',
                borderBottomColor: 'var(--mc-accent-deep)',
                color: 'var(--mc-accent-contrast)',
              }}
              className="mc-tier-focus inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border-b-[3px] px-6 py-3 text-[15px] font-bold shadow-[0_14px_30px_-14px_var(--mc-accent-glow)] transition-opacity hover:opacity-95"
            >
              <span>Explore Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
