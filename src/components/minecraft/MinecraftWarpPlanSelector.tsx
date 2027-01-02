import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MemoryStick,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getBillingCycleOption } from '../../config/billing';
import {
  PLANETARY_PLANS,
  buildWarpCardsForTier,
  calculateMinecraftPlanPrice,
  clampTestingHours,
  type PlanetaryPlanId,
} from '../../config/minecraftHosting';
import { MC_EASE_PRIMARY, MC_TIMING } from '../../config/minecraftMotion';
import { useLiveCatalog } from '../../lib/liveCatalog';
import { WarpCarousel } from '../ui/warp-carousel';
import { AnimatedPrice } from './AnimatedPrice';
import { useTierTheme } from './TierThemeProvider';

export interface MinecraftWarpPlanSelectorProps {
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  confirmedPlanId: PlanetaryPlanId | null;
  onConfirmPlan: (planId: PlanetaryPlanId) => void;
  confirmPulseKey: number;
}

export function MinecraftWarpPlanSelector({
  activeIndex,
  onActiveIndexChange,
  confirmedPlanId,
  onConfirmPlan,
  confirmPulseKey,
}: MinecraftWarpPlanSelectorProps) {
  const {
    tier,
    billingCycle,
    testingHours,
    testingCpu,
    testingCustomRamGb,
    reducedMotion,
  } = useTierTheme();
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { getMinecraftPlanPrice, getHourlyRatePerGb } = useLiveCatalog();
  const isHourly = tier.billingMode === 'hourly';
  const safeHours = clampTestingHours(testingHours);
  const cycleOption = getBillingCycleOption(billingCycle);
  const totalPlans = PLANETARY_PLANS.length;
  const safeIndex = ((activeIndex % totalPlans) + totalPlans) % totalPlans;
  const activePlan = PLANETARY_PLANS[safeIndex];
  const baseActivePrice = calculateMinecraftPlanPrice(
    activePlan.ramInGb,
    tier,
    billingCycle,
    safeHours,
    testingCpu.id
  );
  const activePrice = isHourly
    ? Math.round(activePlan.ramInGb * getHourlyRatePerGb(testingCpu.id, testingCpu.pricePerGbPerHour) * safeHours * 100) / 100
    : getMinecraftPlanPrice(tier.id, activePlan.id, activePlan.ramInGb, billingCycle, baseActivePrice);
  const isActiveConfirmed = confirmedPlanId === activePlan.id;

  const warpCards = useMemo(
    () =>
      buildWarpCardsForTier(
        tier,
        confirmedPlanId,
        billingCycle,
        safeHours,
        testingCpu.id
      ).map((card, i) => {
        const plan = PLANETARY_PLANS[i];
        if (!plan) return card;
        const baseP = calculateMinecraftPlanPrice(plan.ramInGb, tier, billingCycle, safeHours, testingCpu.id);
        const liveP = isHourly
          ? Math.round(plan.ramInGb * getHourlyRatePerGb(testingCpu.id, testingCpu.pricePerGbPerHour) * safeHours * 100) / 100
          : getMinecraftPlanPrice(tier.id, plan.id, plan.ramInGb, billingCycle, baseP);
        return liveP !== baseP ? { ...card, priceLabel: `₹${liveP}` } : card;
      }),
    [tier, confirmedPlanId, billingCycle, safeHours, testingCpu.id, testingCpu.pricePerGbPerHour, isHourly, getMinecraftPlanPrice, getHourlyRatePerGb]
  );

  const handlePrev = () => {
    onActiveIndexChange((safeIndex - 1 + totalPlans) % totalPlans);
  };

  const handleNext = () => {
    onActiveIndexChange((safeIndex + 1) % totalPlans);
  };

  const progressPercent = ((safeIndex + 1) / totalPlans) * 100;

  return (
    <div id="mc-plan-selector" className="scroll-mt-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display flex items-center gap-3 text-[19px] font-bold tracking-tight text-white sm:text-[21px]">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13.5px] font-bold ring-1"
            style={{
              backgroundColor: 'var(--mc-accent-surface)',
              color: 'var(--mc-accent-bright)',
              borderColor: 'var(--mc-accent-border)',
            }}
          >
            2.
          </span>
          <span>Select Your Plan</span>
        </h2>

        <div className="flex items-center gap-2 text-xs text-[#8e95a8]">
          <span>Drag, swipe, or use arrow keys</span>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <span className="font-mono tabular-nums text-[#cfd6e4]">
            {String(safeIndex + 1).padStart(2, '0')} /{' '}
            {String(totalPlans).padStart(2, '0')}
          </span>
        </div>
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reducedMotion ? 0.14 : 0.5, ease: MC_EASE_PRIMARY }}
        className="relative -mx-2 sm:mx-0"
      >
        <div className="relative h-[350px] w-full sm:h-[430px] lg:h-[470px]">
          <WarpCarousel
            cards={warpCards}
            index={safeIndex}
            onIndexChange={onActiveIndexChange}
            autoplay={false}
            entranceAnimation={!reducedMotion}
            step={1}
            background="#0b0c0f"
            warp={isMobileViewport ? 0.62 : 1}
            ariaLabel={`${tier.name} 3D plan selector. Previewing ${activePlan.name}, ${activePlan.ramLabel} RAM`}
            className="mc-tier-focus h-full w-full rounded-2xl"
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
              aria-label="Previous hosting plan"
              whileHover={reducedMotion ? undefined : { scale: 1.06, x: -1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
              className="mc-tier-focus inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white"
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
                    {String(totalPlans).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>

                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`name-${activePlan.id}`}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.2, ease: MC_EASE_PRIMARY }}
                    className="font-display text-base font-bold text-white"
                  >
                    {activePlan.name}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="mt-0.5 flex items-center justify-center gap-2 text-sm sm:justify-start">
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#b8c0d0]">
                  <MemoryStick
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--mc-accent-bright)' }}
                    aria-hidden="true"
                  />
                  <span>{activePlan.ramLabel} RAM</span>
                </span>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <span className="inline-flex items-baseline gap-1">
                  <AnimatedPrice
                    value={activePrice}
                    reducedMotion={reducedMotion}
                    className="font-display text-sm font-bold text-[color:var(--mc-accent-bright)]"
                  />
                  <span className="text-[11px] font-medium text-[#8e95a8]">
                    {tier.billingMode === 'hourly'
                      ? `(${safeHours} hr${safeHours === 1 ? '' : 's'})`
                      : cycleOption.shortUnit}
                  </span>
                </span>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next hosting plan"
              whileHover={reducedMotion ? undefined : { scale: 1.06, x: 1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
              className="mc-tier-focus inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          </div>

          <div className="relative sm:shrink-0">
            {isActiveConfirmed && !reducedMotion && (
              <motion.span
                key={`pulse-${confirmPulseKey}`}
                aria-hidden="true"
                initial={{ opacity: 0.7, scale: 0.96 }}
                animate={{ opacity: 0, scale: 1.12 }}
                transition={{ duration: 0.55, ease: MC_EASE_PRIMARY }}
                style={{ borderColor: 'var(--mc-accent-bright)' }}
                className="pointer-events-none absolute -inset-1 rounded-xl border-2"
              />
            )}

            <motion.button
              type="button"
              onClick={() => onConfirmPlan(activePlan.id)}
              aria-pressed={isActiveConfirmed}
              whileHover={reducedMotion ? undefined : { y: -1.5, scale: 1.015 }}
              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
              style={
                isActiveConfirmed
                  ? {
                      borderColor: 'var(--mc-accent-border)',
                      backgroundColor: 'var(--mc-accent-surface)',
                      color: 'var(--mc-accent-soft)',
                    }
                  : {
                      backgroundColor: 'var(--mc-accent)',
                      borderBottomColor: 'var(--mc-accent-deep)',
                      color: 'var(--mc-accent-contrast)',
                    }
              }
              className={`mc-tier-focus flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all sm:w-auto ${
                isActiveConfirmed
                  ? 'border'
                  : 'border-b-[3px] shadow-[0_14px_28px_-14px_var(--mc-accent-glow)] hover:opacity-95'
              }`}
            >
              {isActiveConfirmed ? (
                <>
                  <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                  <span>Selected: {activePlan.name}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Select This Plan</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        <div
          className="mt-4"
          role="group"
          aria-label="Plan carousel progress"
        >
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: 'var(--mc-accent-bright)' }}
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
              Quick RAM Jump
            </span>
            {tier.billingMode === 'hourly' && testingCustomRamGb !== null ? (
              <span className="text-[11.5px] font-medium text-[#9ea5b7]">
                Custom active:{' '}
                <strong
                  style={{ color: 'var(--mc-accent-soft)' }}
                  className="font-semibold"
                >
                  {testingCustomRamGb} GB
                </strong>
              </span>
            ) : (
              confirmedPlanId && (
                <span className="text-[11.5px] font-medium text-[#9ea5b7]">
                  Confirmed:{' '}
                  <strong
                    style={{ color: 'var(--mc-accent-soft)' }}
                    className="font-semibold"
                  >
                    {
                      PLANETARY_PLANS.find((p) => p.id === confirmedPlanId)
                        ?.name
                    }{' '}
                    (
                    {
                      PLANETARY_PLANS.find((p) => p.id === confirmedPlanId)
                        ?.ramLabel
                    }
                    )
                  </strong>
                </span>
              )
            )}
          </div>

          <div
            role="tablist"
            aria-label="Select RAM capacity to preview"
            className="grid grid-cols-3 gap-1.5 min-[420px]:grid-cols-4 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-6"
          >
            {PLANETARY_PLANS.map((plan, idx) => {
              const isPreviewing = idx === safeIndex;
              const isConfirmed = confirmedPlanId === plan.id;
              const planPrice = calculateMinecraftPlanPrice(
                plan.ramInGb,
                tier,
                billingCycle,
                safeHours,
                testingCpu.id
              );

              return (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={isPreviewing}
                  aria-label={`${plan.name}, ${plan.ramLabel} RAM, ₹${planPrice}`}
                  onClick={() => onActiveIndexChange(idx)}
                  style={
                    isPreviewing
                      ? {
                          borderColor: 'var(--mc-accent-border)',
                          backgroundColor: 'var(--mc-accent-surface)',
                          color: 'var(--mc-accent-soft)',
                        }
                      : undefined
                  }
                  className={`mc-tier-focus relative flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 font-mono text-xs font-semibold tabular-nums transition-all duration-150 ${
                    isPreviewing
                      ? ''
                      : 'border-white/[0.07] bg-[#161923] text-[#adb5c6] hover:border-white/[0.18] hover:text-white'
                  }`}
                >
                  <span>{plan.ramLabel}</span>
                  {isConfirmed && (
                    <span
                      aria-label="Confirmed plan"
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--mc-accent-bright)' }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
