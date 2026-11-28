import { useRef, type MouseEvent } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  calculateCyclePrice,
  getBillingCycleOption,
  type BillingCycle,
} from '../../config/billing';
import type { DiscordBotHostingPlan } from '../../config/discordBotHosting';
import { formatInrCurrency } from '../../config/minecraftHosting';
import {
  MC_EASE_PRIMARY,
  MC_SPRING_TILT,
  MC_TIMING,
} from '../../config/minecraftMotion';

export interface DiscordBotHeroProps {
  activePlan: DiscordBotHostingPlan;
  billingCycle: BillingCycle;
  reducedMotion: boolean;
  desktopPointer: boolean;
  onExplorePlans: () => void;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

export function DiscordBotHero({
  activePlan,
  billingCycle,
  reducedMotion,
  desktopPointer,
  onExplorePlans,
  onNavigate,
}: DiscordBotHeroProps) {
  const startingCyclePrice = formatInrCurrency(
    calculateCyclePrice(30, billingCycle)
  );
  const { unitLabel } = getBillingCycleOption(billingCycle);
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
              className="bot-focus rounded transition-colors duration-200 hover:text-white"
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
            <span className="text-[#a8b0c0]">Discord Bot Hosting</span>
          </motion.li>

          <li aria-hidden="true" className="text-[#5e6577]">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>

          <li aria-current="page" className="relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activePlan.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: reducedMotion ? 0.1 : 0.24,
                  ease: MC_EASE_PRIMARY,
                }}
                className="inline-block font-medium text-[#eef2f8]"
              >
                {activePlan.name}
              </motion.span>
            </AnimatePresence>
          </li>
        </ol>
      </nav>

      <section
        aria-labelledby="discord-bot-heading"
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
              style={{ background: 'var(--bot-ambient-primary)' }}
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
                src="/assets/optimized/hero-discord-bots.webp"
                alt="Discord Bot Hosting illustration"
                width={540}
                height={720}
                decoding="async"
                fetchPriority="high"
                className="block aspect-[3/4] w-full select-none object-cover object-center"
              />
            </motion.div>
          </motion.div>

          <div className="max-w-2xl">
            <h1
              id="discord-bot-heading"
              className="font-display text-[clamp(2.05rem,4vw,3.3rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
            >
              Discord Bot Hosting
            </h1>

            <div className="mt-4">
              <div
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums"
                style={{
                  borderColor: 'var(--bot-accent-border)',
                  backgroundColor: 'var(--bot-accent-surface)',
                  color: 'var(--bot-accent-soft)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--bot-accent-bright)' }}
                  aria-hidden="true"
                />
                <span>Starting from {startingCyclePrice}{unitLabel}</span>
              </div>
            </div>

            <p className="mt-5 text-[15.5px] leading-[1.68] text-[#a4abb9] sm:text-[16.5px]">
              Bring your Discord bots online with reliable hosting built for developers. From your first bot to advanced community applications, choose the resources that fit your project.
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
                onClick={onExplorePlans}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{
                  duration: MC_TIMING.buttonHover,
                  ease: MC_EASE_PRIMARY,
                }}
                style={{
                  backgroundColor: 'var(--bot-accent)',
                  borderBottomColor: 'var(--bot-accent-deep)',
                  color: '#ffffff',
                }}
                className="bot-focus inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border-b-[3px] px-6 py-3 text-[15px] font-bold shadow-[0_14px_30px_-14px_var(--bot-accent-glow)] transition-opacity hover:opacity-95"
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
