import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  calculateCyclePrice,
  getBillingCycleOption,
  type BillingCycle,
} from '../../config/billing';
import type { DiscordBotHostingPlan } from '../../config/discordBotHosting';
import { buildBillingUrl } from '../../config/billing';
import { MC_EASE_PRIMARY, MC_TIMING } from '../../config/minecraftMotion';
import { useLiveCatalog } from '../../lib/liveCatalog';
import { AnimatedPrice } from '../minecraft/AnimatedPrice';
import { BorderBeamPanel } from '../ui/border-beam-panel';

export interface DiscordBotOrderSummaryProps {
  confirmedPlan: DiscordBotHostingPlan | null;
  confirmPulseKey: number;
  billingCycle: BillingCycle;
  reducedMotion: boolean;
}

export function DiscordBotOrderSummary({
  confirmedPlan,
  confirmPulseKey,
  billingCycle,
  reducedMotion,
}: DiscordBotOrderSummaryProps) {
  const { getDiscordBotPlanPrice } = useLiveCatalog();
  const cycleOption = getBillingCycleOption(billingCycle);
  const totalPrice = confirmedPlan
    ? getDiscordBotPlanPrice(
        confirmedPlan.id,
        billingCycle,
        calculateCyclePrice(confirmedPlan.monthlyPrice, billingCycle)
      )
    : null;
  const billingHref = confirmedPlan
    ? buildBillingUrl(`/discord-bots?plan=${encodeURIComponent(confirmedPlan.id.startsWith('bot-') ? confirmedPlan.id : `bot-${confirmedPlan.id}`)}&cycle=${billingCycle}&checkout=1`)
    : buildBillingUrl('/discord-bots');
  return (
    <aside aria-label="Order summary" className="lg:sticky lg:top-24">
      <BorderBeamPanel
        beams={2}
        colors={[confirmedPlan?.theme.accentBright ?? '#818cf8', '#38bdf8']}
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
            'linear-gradient(90deg, transparent 0%, var(--bot-accent-bright) 50%, transparent 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-75"
        style={{
          background:
            'radial-gradient(80% 100% at 50% 0%, var(--bot-ambient-primary) 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-[20px] font-bold tracking-tight text-white">
            Order Summary
          </h2>
          {confirmedPlan && (
            <motion.span
              key={`confirmed-badge-${confirmPulseKey}`}
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: MC_EASE_PRIMARY }}
              className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold"
              style={{
                borderColor: 'var(--bot-accent-border)',
                backgroundColor: 'var(--bot-accent-surface)',
                color: 'var(--bot-accent-soft)',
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
            <dd className="font-medium text-[#eef1f7]">Discord Bot Hosting</dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">Selected Plan</dt>
            <dd className="text-right font-semibold">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={confirmedPlan ? confirmedPlan.id : 'none'}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.22, ease: MC_EASE_PRIMARY }}
                  style={
                    confirmedPlan
                      ? { color: 'var(--bot-accent-bright)' }
                      : undefined
                  }
                  className={
                    confirmedPlan
                      ? 'inline-block'
                      : 'inline-block font-normal text-[#7f8699]'
                  }
                >
                  {confirmedPlan ? confirmedPlan.name : 'Not selected'}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">Billing Cycle</dt>
            <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
              {cycleOption.label}
            </dd>
          </div>

          <div className="border-t border-white/[0.07] pt-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">RAM</dt>
              <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
                {confirmedPlan ? confirmedPlan.ramDisplay : '—'}
              </dd>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">CPU</dt>
              <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
                {confirmedPlan ? confirmedPlan.cpuDisplay : '—'}
              </dd>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">Storage</dt>
              <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
                {confirmedPlan ? confirmedPlan.storageDisplay : '—'}
              </dd>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">
                Ports / DBs / Backups
              </dt>
              <dd className="font-mono text-[13px] font-medium tabular-nums text-[#dce2ee]">
                {confirmedPlan
                  ? `${confirmedPlan.additionalPorts} / ${confirmedPlan.databaseSpace} / ${confirmedPlan.backupLimit}`
                  : '—'}
              </dd>
            </div>
          </div>
        </dl>

        <div className="my-6 border-t border-white/[0.08]" />

        {confirmedPlan && totalPrice !== null ? (
          <motion.div
            key={`total-highlight-${confirmPulseKey}-${billingCycle}`}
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
                Billed {cycleOption.label.toLowerCase()}
              </p>
            </div>

            <div className="flex items-baseline gap-1">
              <AnimatedPrice
                value={totalPrice}
                reducedMotion={reducedMotion}
                className="font-display text-[28px] font-extrabold leading-none tracking-tight text-[color:var(--bot-accent-bright)]"
              />
              <span className="text-xs text-[#8d94a6]">
                {cycleOption.shortUnit}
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
          {confirmedPlan ? (
            <motion.a
              href={billingHref}
              whileHover={reducedMotion ? undefined : { y: -1.5, scale: 1.01 }}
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
              className="bot-focus group flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-b-[3px] px-5 py-3 text-[15px] font-bold shadow-[0_14px_30px_-14px_var(--bot-accent-glow)] transition-opacity hover:opacity-95"
            >
              <span>Continue to Billing</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>
          ) : (
            <button
              type="button"
              disabled
              className="flex min-h-[48px] w-full cursor-not-allowed items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#6e7588]"
            >
              Select a plan to continue
            </button>
          )}
        </div>
      </div>
      </BorderBeamPanel>
    </aside>
  );
}
