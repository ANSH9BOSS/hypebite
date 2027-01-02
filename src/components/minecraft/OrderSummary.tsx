import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildBillingUrl, getBillingCycleOption } from '../../config/billing';
import {
  calculateMinecraftPlanPrice,
  clampTestingHours,
  getMinecraftTierRateDisplay,
  type PlanetaryPlanConfig,
} from '../../config/minecraftHosting';
import { MC_EASE_PRIMARY } from '../../config/minecraftMotion';
import { trackBeginCheckout } from '../../lib/analytics';
import { useLiveCatalog } from '../../lib/liveCatalog';
import { BorderBeamPanel } from '../ui/border-beam-panel';
import { AnimatedPrice } from './AnimatedPrice';
import { BillingRedirectButton } from './BillingRedirectButton';
import { useTierTheme } from './TierThemeProvider';

export interface OrderSummaryProps {
  confirmedPlan: PlanetaryPlanConfig | null;
  confirmPulseKey: number;
}

export function OrderSummary({
  confirmedPlan,
  confirmPulseKey,
}: OrderSummaryProps) {
  const {
    tier,
    billingCycle,
    testingHours,
    testingCpu,
    testingCustomRamGb,
    reducedMotion,
  } = useTierTheme();
  const safeHours = clampTestingHours(testingHours);
  const cycleOption = getBillingCycleOption(billingCycle);
  const isHourly = tier.billingMode === 'hourly';
  const isCustomRam = isHourly && testingCustomRamGb !== null;
  const effectiveRamGb = isCustomRam
    ? testingCustomRamGb
    : (confirmedPlan?.ramInGb ?? null);
  const hasSelection = effectiveRamGb !== null;
  const selectedPlanLabel = isCustomRam
    ? 'Custom RAM'
    : (confirmedPlan?.name ?? 'Not selected');
  const selectedRamLabel =
    effectiveRamGb !== null ? `${effectiveRamGb} GB` : null;
  const rateDisplay = getMinecraftTierRateDisplay(
    tier,
    billingCycle,
    testingCpu.id
  );

  const { getMinecraftPlanPrice, getHourlyRatePerGb } = useLiveCatalog();
  const baseTotalPrice =
    effectiveRamGb !== null
      ? calculateMinecraftPlanPrice(
          effectiveRamGb,
          tier,
          billingCycle,
          safeHours,
          testingCpu.id
        )
      : null;
  const totalPrice =
    effectiveRamGb !== null && baseTotalPrice !== null
      ? isHourly
        ? Math.round(effectiveRamGb * getHourlyRatePerGb(testingCpu.id, testingCpu.pricePerGbPerHour) * safeHours * 100) / 100
        : getMinecraftPlanPrice(
            tier.id,
            confirmedPlan?.id ?? null,
            effectiveRamGb,
            billingCycle,
            baseTotalPrice
          )
      : null;
  const checkoutTargetUrl = (() => {
    if (!hasSelection || effectiveRamGb === null) return buildBillingUrl(`/minecraft/${tier.id}`);
    const params = new URLSearchParams();
    if (isHourly) {
      params.set('tier', testingCpu.id);
      params.set('ram', String(effectiveRamGb));
      params.set('hours', String(safeHours));
      if (confirmedPlan && !isCustomRam) params.set('plan', confirmedPlan.id);
      return buildBillingUrl(`/minecraft/testing?${params.toString()}`);
    }
    if (confirmedPlan) params.set('plan', confirmedPlan.id);
    params.set('ram', String(effectiveRamGb));
    params.set('cycle', billingCycle);
    params.set('checkout', '1');
    return buildBillingUrl(`/minecraft/${tier.id}?${params.toString()}`);
  })();

  return (
    <aside aria-label="Order summary" className="lg:sticky lg:top-24">
      <BorderBeamPanel
        beams={2}
        colors={[
          isHourly ? testingCpu.theme.accentBright : tier.theme.accentBright,
          '#38bdf8',
        ]}
        thickness={2}
        radius={16}
        glow
        reducedMotion={reducedMotion}
        className="border-white/[0.09] bg-[#11131b] p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.92)]"
      >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, var(--mc-accent-bright) 50%, transparent 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-75"
        style={{
          background:
            'radial-gradient(80% 100% at 50% 0%, var(--mc-ambient-primary) 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-[20px] font-bold tracking-tight text-white">
            Order Summary
          </h2>
          {hasSelection && (
            <motion.span
              key={`confirmed-badge-${confirmPulseKey}`}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: MC_EASE_PRIMARY }}
              className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold"
              style={{
                borderColor: 'var(--mc-accent-border)',
                backgroundColor: 'var(--mc-accent-surface)',
                color: 'var(--mc-accent-soft)',
              }}
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>Ready</span>
            </motion.span>
          )}
        </div>

        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">Hosting Service</dt>
            <dd className="font-medium text-[#eef1f7]">Minecraft Hosting</dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">
              {isHourly ? 'Testing Tier' : 'Hosting Tier'}
            </dt>
            <dd className="text-right font-semibold">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`${tier.id}-${testingCpu.id}`}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: MC_EASE_PRIMARY }}
                  style={{
                    color: isHourly
                      ? testingCpu.theme.accentBright
                      : 'var(--mc-accent-bright)',
                  }}
                  className="inline-block"
                >
                  {isHourly ? testingCpu.name : tier.name}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">
              {isHourly ? 'Hourly Rate' : 'Price per GB'}
            </dt>
            <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={`rate-${tier.id}-${billingCycle}-${testingCpu.id}`}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: MC_EASE_PRIMARY }}
                  className="inline-block"
                >
                  {rateDisplay}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">
              {isHourly ? 'Test Duration' : 'Billing Cycle'}
            </dt>
            <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
              {isHourly
                ? `${safeHours} hour${safeHours === 1 ? '' : 's'}`
                : cycleOption.label}
            </dd>
          </div>

          <div className="border-t border-white/[0.07] pt-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">Selected Plan</dt>
              <dd className="text-right font-semibold text-white">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={
                      isCustomRam
                        ? `custom-${testingCustomRamGb}`
                        : confirmedPlan
                          ? confirmedPlan.id
                          : 'none'
                    }
                    initial={
                      reducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }
                    }
                    transition={{ duration: 0.22, ease: MC_EASE_PRIMARY }}
                    className={
                      hasSelection
                        ? 'inline-block text-white'
                        : 'inline-block font-normal text-[#7f8699]'
                    }
                  >
                    {selectedPlanLabel}
                  </motion.span>
                </AnimatePresence>
              </dd>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">RAM Capacity</dt>
              <dd className="text-right font-semibold text-white">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={selectedRamLabel ?? 'none-ram'}
                    initial={
                      reducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }
                    }
                    transition={{ duration: 0.22, ease: MC_EASE_PRIMARY }}
                    className={
                      hasSelection
                        ? 'inline-block font-mono text-[13.5px] tabular-nums text-[#eef2f8]'
                        : 'inline-block font-normal text-[#7f8699]'
                    }
                  >
                    {selectedRamLabel ? `${selectedRamLabel} RAM` : '—'}
                  </motion.span>
                </AnimatePresence>
              </dd>
            </div>
          </div>
        </dl>

        <div className="my-6 border-t border-white/[0.08]" />

        {hasSelection && selectedRamLabel && totalPrice !== null ? (
          <motion.div
            key={`total-highlight-${confirmPulseKey}-${tier.id}-${billingCycle}-${safeHours}-${testingCpu.id}-${selectedRamLabel}`}
            initial={
              reducedMotion
                ? undefined
                : { backgroundColor: 'rgba(255,255,255,0.06)' }
            }
            animate={{ backgroundColor: 'rgba(255,255,255,0)' }}
            transition={{ duration: 0.65, ease: MC_EASE_PRIMARY }}
            className="-mx-2 flex items-end justify-between gap-3 rounded-lg px-2 py-1.5"
          >
            <div>
              <p className="font-display text-base font-bold text-white">
                Total Price
              </p>
              <p className="text-[11.5px] font-medium text-[#8d94a6]">
                {isHourly
                  ? `${selectedRamLabel} × ${rateDisplay} × ${safeHours} hr${safeHours === 1 ? '' : 's'}`
                  : `${selectedRamLabel} × ${rateDisplay}`}
              </p>
            </div>

            <div className="flex items-baseline gap-1">
              <AnimatedPrice
                value={totalPrice}
                reducedMotion={reducedMotion}
                className="font-display text-[28px] font-extrabold leading-none tracking-tight text-[color:var(--mc-accent-bright)]"
              />
              <span className="text-xs text-[#8d94a6]">
                {isHourly ? `${safeHours}h` : cycleOption.shortUnit}
              </span>
            </div>
          </motion.div>
        ) : (
          <div className="rounded-xl border border-dashed border-white/[0.1] bg-white/[0.02] px-4 py-3.5 text-center">
            <p className="text-[13.5px] font-medium text-[#a4abb9]">
              Select a plan to get started.
            </p>
          </div>
        )}

        <div className="mt-5">
          <BillingRedirectButton
            disabled={!hasSelection}
            href={checkoutTargetUrl}
            onCheckoutClick={() => {
              if (totalPrice === null || effectiveRamGb === null) return;
              trackBeginCheckout(
                {
                  item_id: isCustomRam
                    ? `mc-${tier.id}-custom-${effectiveRamGb}gb`
                    : (confirmedPlan?.id ?? `mc-${tier.id}-${effectiveRamGb}gb`),
                  item_name: `Minecraft ${tier.name} - ${selectedPlanLabel}`,
                  item_category: 'Minecraft Hosting',
                  item_variant: `${effectiveRamGb} GB RAM`,
                  price: totalPrice,
                },
                isHourly ? 'hourly' : billingCycle,
                {
                  ram_gb: effectiveRamGb,
                  ...(isHourly ? { selected_duration: `${safeHours}h` } : {}),
                }
              );
            }}
          />
        </div>
      </div>
      </BorderBeamPanel>
    </aside>
  );
}
