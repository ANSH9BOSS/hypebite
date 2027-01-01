import { motion } from 'motion/react';
import {
  BILLING_CYCLE_OPTIONS,
  type BillingCycle,
} from '../config/billing';
import { MC_EASE_PRIMARY, MC_SPRING_TIER_PILL } from '../config/minecraftMotion';

export interface BillingCycleSelectorProps {
  value: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
  reducedMotion: boolean;
  themeVariant: 'minecraft' | 'discord';
  layoutId?: string;
}

export function BillingCycleSelector({
  value,
  onChange,
  reducedMotion,
  themeVariant,
  layoutId = 'billing-cycle-pill',
}: BillingCycleSelectorProps) {
  const prefix = themeVariant === 'minecraft' ? '--mc' : '--bot';
  const focusClass = themeVariant === 'minecraft' ? 'mc-tier-focus' : 'bot-focus';

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#11131b]/90 px-4 py-3">
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.11em] text-[#8e95a8]">
          Billing Cycle
        </span>
        <span className="mt-0.5 block text-xs text-[#a4abb9]">
          Switch between Weekly, Monthly, and Yearly billing
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Billing cycle"
        className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0b0c0f]/90 p-1"
      >
        {BILLING_CYCLE_OPTIONS.map((option) => {
          const isActive = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange(option.id)}
              className={`${focusClass} relative min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive ? '' : 'text-[#9ca3b5] hover:text-white'
              }`}
              style={
                isActive
                  ? { color: `var(${prefix}-accent-soft)` }
                  : undefined
              }
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={
                    reducedMotion
                      ? { duration: 0.12, ease: MC_EASE_PRIMARY }
                      : MC_SPRING_TIER_PILL
                  }
                  style={{
                    borderColor: `var(${prefix}-accent-border)`,
                    backgroundColor: `var(${prefix}-accent-surface)`,
                  }}
                  className="pointer-events-none absolute inset-0 rounded-md border"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
