import { useEffect, useState } from 'react';
import { Clock, MemoryStick, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { BillingCycle } from '../../config/billing';
import {
  HYPEBITE_MAIL_EMAIL,
  HYPEBITE_SUPPORT_EMAIL,
} from '../../config/contact';
import {
  MINECRAFT_TESTING_CPUS,
  MINECRAFT_TESTING_MAX_HOURS,
  MINECRAFT_TESTING_MAX_RAM_GB,
  MINECRAFT_TESTING_MIN_HOURS,
  MINECRAFT_TESTING_MIN_RAM_GB,
  MINECRAFT_TIERS,
  PLANETARY_PLANS,
  clampTestingHours,
  clampTestingRamGb,
  type MinecraftTestingCpuId,
  type MinecraftTierId,
  type PlanetaryPlanId,
} from '../../config/minecraftHosting';
import {
  MC_EASE_PRIMARY,
  useDesktopPointerCapable,
  useTabVisible,
} from '../../config/minecraftMotion';
import { BillingCycleSelector } from '../BillingCycleSelector';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { AnimatedBreadcrumb } from './AnimatedBreadcrumb';
import { HostingTierSelector } from './HostingTierSelector';
import { MinecraftHostingIntro } from './MinecraftHostingIntro';
import { MinecraftWarpPlanSelector } from './MinecraftWarpPlanSelector';
import { OrderSummary } from './OrderSummary';
import { TestingCpuSelector } from './TestingCpuSelector';
import { TierThemeProvider } from './TierThemeProvider';

const TESTING_HOUR_PRESETS = [1, 3, 6, 12, 24] as const;
const TESTING_CUSTOM_RAM_PRESETS = [1, 3, 5, 16, 48, 64] as const;

export interface MinecraftHostingPageProps {
  tierId: MinecraftTierId;
  currentPath: string;
  activeCarouselIndex: number;
  onActiveCarouselIndexChange: (index: number) => void;
  confirmedPlanId: PlanetaryPlanId | null;
  onConfirmPlan: (planId: PlanetaryPlanId) => void;
  confirmPulseKey: number;
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  testingHours: number;
  onTestingHoursChange: (hours: number) => void;
  testingCpuId: MinecraftTestingCpuId;
  onTestingCpuChange: (cpuId: MinecraftTestingCpuId) => void;
  testingCustomRamGb: number | null;
  onTestingCustomRamChange: (ramGb: number | null) => void;
  onSelectTier: (tierId: MinecraftTierId) => void;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

export function MinecraftHostingPage({
  tierId,
  currentPath,
  activeCarouselIndex,
  onActiveCarouselIndexChange,
  confirmedPlanId,
  onConfirmPlan,
  confirmPulseKey,
  billingCycle,
  onBillingCycleChange,
  testingHours,
  onTestingHoursChange,
  testingCpuId,
  onTestingCpuChange,
  testingCustomRamGb,
  onTestingCustomRamChange,
  onSelectTier,
  onNavigate,
}: MinecraftHostingPageProps) {
  const { isReducedMotion } = useHostingHeroContext();
  const desktopPointer = useDesktopPointerCapable();
  const tabVisible = useTabVisible();
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const tier = MINECRAFT_TIERS[tierId];
  const safeHours = clampTestingHours(testingHours);
  const testingCpu = MINECRAFT_TESTING_CPUS[testingCpuId];
  const totalPlans = PLANETARY_PLANS.length;
  const safeIndex = ((activeCarouselIndex % totalPlans) + totalPlans) % totalPlans;
  const activePresetRamGb = PLANETARY_PLANS[safeIndex]?.ramInGb ?? 2;
  const displayedCustomRamGb =
    testingCustomRamGb !== null
      ? clampTestingRamGb(testingCustomRamGb)
      : activePresetRamGb;

  const confirmedPlan =
    PLANETARY_PLANS.find((plan) => plan.id === confirmedPlanId) ?? null;

  useEffect(() => {
    if (!supportModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSupportModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [supportModalOpen]);

  const scrollToConfigurator = () => {
    const el = document.getElementById('mc-configurator');
    if (el) {
      el.scrollIntoView({
        behavior: isReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <TierThemeProvider
      tierId={tierId}
      billingCycle={billingCycle}
      testingHours={safeHours}
      testingCpuId={testingCpuId}
      testingCustomRamGb={testingCustomRamGb}
      reducedMotion={isReducedMotion}
      desktopPointer={desktopPointer}
      tabVisible={tabVisible}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden"
        style={{
          background:
            'radial-gradient(64% 55% at 24% 8%, var(--mc-ambient-primary) 0%, var(--mc-ambient-secondary) 46%, transparent 100%)',
        }}
      />

      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onOpenActionModal={scrollToConfigurator}
      />

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-6 sm:px-8 lg:px-12 lg:pb-28 lg:pt-8">
        <AnimatedBreadcrumb onNavigate={onNavigate} />

        <MinecraftHostingIntro onExplorePlans={scrollToConfigurator} />

        <section
          id="mc-configurator"
          aria-label="Minecraft server configuration"
          className="scroll-mt-24"
        >
          {tier.billingMode === 'cycle' ? (
            <>
              <HostingTierSelector onSelectTier={onSelectTier} />

              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#11131b]/90 px-4 py-3.5 sm:px-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e95a8]">
                    Billing Period
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#dce2ee]">
                    Switch between Weekly, Monthly, and Yearly billing.
                  </p>
                </div>
                <BillingCycleSelector
                  value={billingCycle}
                  onChange={onBillingCycleChange}
                  reducedMotion={isReducedMotion}
                  themeVariant="minecraft"
                  layoutId="mc-billing-cycle-pill"
                />
              </div>
            </>
          ) : (
            <>
              <TestingCpuSelector onSelectCpu={onTestingCpuChange} />

              <div className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div
                  className="rounded-2xl border bg-[#11131b]/90 p-4 sm:p-5"
                  style={{ borderColor: testingCpu.theme.accentBorder }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: testingCpu.theme.accentBorder,
                          backgroundColor: testingCpu.theme.accentSurface,
                          color: testingCpu.theme.accentBright,
                        }}
                      >
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e95a8]">
                          Hourly Duration (1–24 hrs)
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {testingCpu.name} ({testingCpu.rateDisplay}) ·{' '}
                          <span
                            className="font-mono"
                            style={{ color: testingCpu.theme.accentBright }}
                          >
                            {safeHours} hour{safeHours === 1 ? '' : 's'}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onTestingHoursChange(safeHours - 1)}
                        disabled={safeHours <= MINECRAFT_TESTING_MIN_HOURS}
                        aria-label="Decrease testing hours"
                        className="mc-tier-focus inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-[68px] text-center font-mono text-sm font-bold tabular-nums text-white">
                        {safeHours} hr{safeHours === 1 ? '' : 's'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onTestingHoursChange(safeHours + 1)}
                        disabled={safeHours >= MINECRAFT_TESTING_MAX_HOURS}
                        aria-label="Increase testing hours"
                        className="mc-tier-focus inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-3">
                    <div>
                      <label htmlFor="mc-testing-hours-slider" className="sr-only">
                        Testing plan duration in hours (1 to 24)
                      </label>
                      <input
                        id="mc-testing-hours-slider"
                        type="range"
                        min={MINECRAFT_TESTING_MIN_HOURS}
                        max={MINECRAFT_TESTING_MAX_HOURS}
                        step={1}
                        value={safeHours}
                        onChange={(e) =>
                          onTestingHoursChange(Number(e.target.value))
                        }
                        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10"
                        style={{ accentColor: testingCpu.theme.accentBright }}
                      />
                      <div className="mt-1 flex justify-between font-mono text-[11px] text-[#7f8699]">
                        <span>1 hr</span>
                        <span>6 hrs</span>
                        <span>12 hrs</span>
                        <span>18 hrs</span>
                        <span>24 hrs</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {TESTING_HOUR_PRESETS.map((preset) => {
                        const isSelected = safeHours === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => onTestingHoursChange(preset)}
                            aria-pressed={isSelected}
                            style={
                              isSelected
                                ? {
                                    borderColor: testingCpu.theme.accentBorder,
                                    backgroundColor:
                                      testingCpu.theme.accentSurface,
                                    color: testingCpu.theme.accentSoft,
                                  }
                                : undefined
                            }
                            className={`mc-tier-focus cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                              isSelected
                                ? ''
                                : 'border-white/[0.08] bg-[#171a24] text-[#adb5c6] hover:border-white/[0.2] hover:text-white'
                            }`}
                          >
                            {preset}h
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div
                  className="rounded-2xl border bg-[#11131b]/90 p-4 sm:p-5"
                  style={{
                    borderColor:
                      testingCustomRamGb !== null
                        ? testingCpu.theme.accentBorder
                        : 'rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: testingCpu.theme.accentBorder,
                          backgroundColor: testingCpu.theme.accentSurface,
                          color: testingCpu.theme.accentBright,
                        }}
                      >
                        <MemoryStick className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e95a8]">
                          Custom RAM (1–128 GB)
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {testingCustomRamGb !== null ? (
                            <>
                              Custom RAM active:{' '}
                              <span
                                className="font-mono"
                                style={{ color: testingCpu.theme.accentBright }}
                              >
                                {displayedCustomRamGb} GB
                              </span>
                            </>
                          ) : (
                            'Pick any exact GB amount or use carousel below'
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onTestingCustomRamChange(displayedCustomRamGb - 1)
                        }
                        disabled={
                          displayedCustomRamGb <= MINECRAFT_TESTING_MIN_RAM_GB
                        }
                        aria-label="Decrease custom RAM in GB"
                        className="mc-tier-focus inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="relative flex items-center">
                        <label
                          htmlFor="mc-testing-custom-ram-input"
                          className="sr-only"
                        >
                          Custom RAM in GB
                        </label>
                        <input
                          id="mc-testing-custom-ram-input"
                          type="number"
                          min={MINECRAFT_TESTING_MIN_RAM_GB}
                          max={MINECRAFT_TESTING_MAX_RAM_GB}
                          step={1}
                          value={displayedCustomRamGb}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (Number.isFinite(val) && e.target.value !== '') {
                              onTestingCustomRamChange(val);
                            }
                          }}
                          className="mc-tier-focus h-10 w-[82px] rounded-lg border border-white/[0.12] bg-[#171a24] pl-2.5 pr-8 text-center font-mono text-sm font-bold tabular-nums text-white"
                        />
                        <span className="pointer-events-none absolute right-2.5 font-mono text-[11px] font-semibold text-[#8e95a8]">
                          GB
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onTestingCustomRamChange(displayedCustomRamGb + 1)
                        }
                        disabled={
                          displayedCustomRamGb >= MINECRAFT_TESTING_MAX_RAM_GB
                        }
                        aria-label="Increase custom RAM in GB"
                        className="mc-tier-focus inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#171a24] text-[#dce2ee] transition-colors hover:border-white/[0.24] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-3">
                    <div>
                      <label
                        htmlFor="mc-testing-custom-ram-slider"
                        className="sr-only"
                      >
                        Custom RAM slider in GB (1 to 128)
                      </label>
                      <input
                        id="mc-testing-custom-ram-slider"
                        type="range"
                        min={MINECRAFT_TESTING_MIN_RAM_GB}
                        max={MINECRAFT_TESTING_MAX_RAM_GB}
                        step={1}
                        value={displayedCustomRamGb}
                        onChange={(e) =>
                          onTestingCustomRamChange(Number(e.target.value))
                        }
                        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10"
                        style={{ accentColor: testingCpu.theme.accentBright }}
                      />
                      <div className="mt-1 flex justify-between font-mono text-[11px] text-[#7f8699]">
                        <span>1 GB</span>
                        <span>32 GB</span>
                        <span>64 GB</span>
                        <span>96 GB</span>
                        <span>128 GB</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {TESTING_CUSTOM_RAM_PRESETS.map((ramPreset) => {
                          const isSelected =
                            testingCustomRamGb === ramPreset;
                          return (
                            <button
                              key={ramPreset}
                              type="button"
                              onClick={() =>
                                onTestingCustomRamChange(ramPreset)
                              }
                              aria-pressed={isSelected}
                              style={
                                isSelected
                                  ? {
                                      borderColor: testingCpu.theme.accentBorder,
                                      backgroundColor:
                                        testingCpu.theme.accentSurface,
                                      color: testingCpu.theme.accentSoft,
                                    }
                                  : undefined
                              }
                              className={`mc-tier-focus cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                                isSelected
                                  ? ''
                                  : 'border-white/[0.08] bg-[#171a24] text-[#adb5c6] hover:border-white/[0.2] hover:text-white'
                              }`}
                            >
                              {ramPreset} GB
                            </button>
                          );
                        })}
                      </div>

                      {testingCustomRamGb !== null && (
                        <button
                          type="button"
                          onClick={() => onTestingCustomRamChange(null)}
                          className="mc-tier-focus inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-[#cfd6e4] transition-colors hover:border-white/[0.24] hover:text-white"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Use Carousel Preset</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_316px] xl:grid-cols-[minmax(0,1fr)_344px]">
            <MinecraftWarpPlanSelector
              activeIndex={activeCarouselIndex}
              onActiveIndexChange={onActiveCarouselIndexChange}
              confirmedPlanId={confirmedPlanId}
              onConfirmPlan={onConfirmPlan}
              confirmPulseKey={confirmPulseKey}
            />

            <OrderSummary
              confirmedPlan={confirmedPlan}
              confirmPulseKey={confirmPulseKey}
            />
          </div>
        </section>
      </main>

      <Footer
        reducedMotion={isReducedMotion}
        onSelectService={(serviceId) => onNavigate('/', { serviceId })}
        onContactSupport={() => setSupportModalOpen(true)}
        onNavigateSection={(hash) => onNavigate('/', { hash })}
        onNavigate={onNavigate}
      />

      <AnimatePresence>
        {supportModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mc-support-modal-title"
            onClick={() => setSupportModalOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4"
          >
            <motion.div
              initial={
                isReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                isReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.98 }
              }
              transition={{ duration: 0.2, ease: MC_EASE_PRIMARY }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-white/12 bg-[#12141c] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSupportModalOpen(false)}
                aria-label="Close support dialog"
                className="mc-tier-focus absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#cfd5e3] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p
                className="text-xs font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--mc-accent-bright)' }}
              >
                Hypebite Support
              </p>
              <h3
                id="mc-support-modal-title"
                className="font-display mt-1.5 text-2xl font-bold text-white"
              >
                24/7 Hypebite Support
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a4abb9]">
                Need help picking the right Minecraft hosting tier or RAM
                allocation for your server? Our support team is ready to assist.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${HYPEBITE_SUPPORT_EMAIL}`}
                  className="mc-tier-focus inline-flex items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#dce2ee] transition-colors hover:border-white/25 hover:text-white"
                >
                  {HYPEBITE_SUPPORT_EMAIL}
                </a>
                <a
                  href={`mailto:${HYPEBITE_MAIL_EMAIL}`}
                  className="mc-tier-focus inline-flex items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#dce2ee] transition-colors hover:border-white/25 hover:text-white"
                >
                  {HYPEBITE_MAIL_EMAIL}
                </a>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSupportModalOpen(false)}
                  className="mc-tier-focus min-h-[42px] cursor-pointer rounded-lg border border-white/14 px-4 py-2 text-sm font-medium text-[#d6dbe7] transition-colors hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TierThemeProvider>
  );
}
