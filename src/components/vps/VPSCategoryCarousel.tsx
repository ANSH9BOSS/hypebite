import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Cpu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VPS_CATEGORIES, buildVpsWarpCards } from '../../config/vpsHosting';
import { MC_EASE_PRIMARY, MC_TIMING } from '../../config/minecraftMotion';
import { AnimatedPrice } from '../minecraft/AnimatedPrice';
import { WarpCarousel } from '../ui/warp-carousel';
import { DiscordActionButton } from './DiscordCTA';
import { useVPSTheme } from './VPSThemeProvider';

export interface VPSCategoryCarouselProps {
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
}

export function VPSCategoryCarousel({
  activeIndex,
  onActiveIndexChange,
}: VPSCategoryCarouselProps) {
  const { category, reducedMotion } = useVPSTheme();
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const total = VPS_CATEGORIES.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const cards = useMemo(() => buildVpsWarpCards(), []);

  const handlePrev = () => {
    onActiveIndexChange((safeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onActiveIndexChange((safeIndex + 1) % total);
  };

  const progressPercent = ((safeIndex + 1) / total) * 100;

  return (
    <div id="vps-category-selector" className="scroll-mt-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display flex items-center gap-3 text-[19px] font-bold tracking-tight text-white sm:text-[21px]">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13.5px] font-bold ring-1"
            style={{
              backgroundColor: 'var(--vps-accent-surface)',
              color: 'var(--vps-accent-bright)',
              borderColor: 'var(--vps-accent-border)',
            }}
          >
            2.
          </span>
          <span>Select Your Platform</span>
        </h2>

        <div className="flex items-center gap-2 text-xs text-[#8e95a8]">
          <span>Drag, swipe, or use arrow keys</span>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <span className="font-mono tabular-nums text-[#cfd6e4]">
            {String(safeIndex + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: reducedMotion ? 0.14 : 0.5,
          ease: MC_EASE_PRIMARY,
        }}
        className="relative -mx-2 sm:mx-0"
      >
        <div className="relative h-[350px] w-full sm:h-[430px] lg:h-[470px]">
          <WarpCarousel
            cards={cards}
            index={safeIndex}
            onIndexChange={onActiveIndexChange}
            autoplay={false}
            entranceAnimation={!reducedMotion}
            step={1}
            background="#0b0c0f"
            warp={isMobileViewport ? 0.62 : 1}
            ariaLabel={`VPS Hosting 3D category selector. Previewing ${category.name}, ${category.startingPriceLabel}`}
            className="vps-focus h-full w-full rounded-2xl"
            style={{
              minHeight: isMobileViewport ? 340 : 420,
              aspectRatio: 'auto',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0b0c0f] to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0b0c0f] to-transparent sm:w-14"
          />
        </div>
      </motion.div>

      <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#11131b]/95 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-4">
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label="Previous VPS category"
              whileHover={reducedMotion ? undefined : { scale: 1.06, x: -1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              transition={{
                duration: MC_TIMING.buttonHover,
                ease: MC_EASE_PRIMARY,
              }}
              className="vps-focus inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </motion.button>

            <div className="min-w-0 flex-1 text-center sm:min-w-[210px] sm:flex-none sm:text-left">
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`counter-${safeIndex}`}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.18, ease: MC_EASE_PRIMARY }}
                    className="font-mono text-xs font-semibold tabular-nums text-[#8e95a8]"
                  >
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>

                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`name-${category.id}`}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.2, ease: MC_EASE_PRIMARY }}
                    className="font-display text-base font-bold text-white"
                  >
                    {category.name}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="mt-0.5 flex items-center justify-center gap-2 text-sm sm:justify-start">
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#b8c0d0]">
                  <Cpu
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--vps-accent-bright)' }}
                    aria-hidden="true"
                  />
                  <span>Starting from</span>
                </span>
                <AnimatedPrice
                  value={category.startingPrice}
                  reducedMotion={reducedMotion}
                  className="font-display text-sm font-bold text-[color:var(--vps-accent-bright)]"
                />
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next VPS category"
              whileHover={reducedMotion ? undefined : { scale: 1.06, x: 1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              transition={{
                duration: MC_TIMING.buttonHover,
                ease: MC_EASE_PRIMARY,
              }}
              className="vps-focus inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          </div>

          <div className="sm:shrink-0">
            <DiscordActionButton
              label="Enquire on Discord"
              contextLabel={category.name}
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div
          className="mt-4"
          role="group"
          aria-label="VPS category carousel progress"
        >
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: 'var(--vps-accent-bright)' }}
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{
                duration: reducedMotion ? 0.1 : 0.34,
                ease: MC_EASE_PRIMARY,
              }}
            />
          </div>
        </div>

        <div className="mt-4 border-t border-white/[0.07] pt-4">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#8e95a8]">
              Quick Platform Jump
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Select VPS platform to preview"
            className="grid grid-cols-1 gap-1.5 sm:grid-cols-3"
          >
            {VPS_CATEGORIES.map((item, idx) => {
              const isPreviewing = idx === safeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isPreviewing}
                  onClick={() => onActiveIndexChange(idx)}
                  style={
                    isPreviewing
                      ? {
                          borderColor: 'var(--vps-accent-border)',
                          backgroundColor: 'var(--vps-accent-surface)',
                          color: 'var(--vps-accent-soft)',
                        }
                      : undefined
                  }
                  className={`vps-focus relative flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-all duration-150 ${
                    isPreviewing
                      ? ''
                      : 'border-white/[0.07] bg-[#161923] text-[#adb5c6] hover:border-white/[0.18] hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-[11px] opacity-75">
                    ₹{item.startingPrice.toLocaleString('en-IN')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
