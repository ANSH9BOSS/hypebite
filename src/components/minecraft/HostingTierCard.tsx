import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { BillingCycle } from '../../config/billing';
import {
  getMinecraftTierRateDisplay,
  type MinecraftTierConfig,
} from '../../config/minecraftHosting';
import {
  MC_EASE_PRIMARY,
  MC_SPRING_TIER_PILL,
  MC_TIMING,
} from '../../config/minecraftMotion';

export interface HostingTierCardProps {
  tierConfig: MinecraftTierConfig;
  billingCycle: BillingCycle;
  isActive: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}

export function HostingTierCard({
  tierConfig,
  billingCycle,
  isActive,
  reducedMotion,
  onSelect,
}: HostingTierCardProps) {
  const { theme } = tierConfig;
  const rateBadge = getMinecraftTierRateDisplay(tierConfig, billingCycle);

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={isActive}
      onClick={onSelect}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
      style={
        isActive
          ? {
              borderColor: theme.accentBorder,
              backgroundColor: theme.accentSurface,
              boxShadow: `0 16px 34px -22px ${theme.accentGlow}`,
            }
          : undefined
      }
      className={`mc-tier-focus group relative flex w-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors duration-300 ${
        isActive
          ? ''
          : 'border-white/[0.08] bg-[#12141c]/90 hover:border-white/[0.2] hover:bg-[#171a24]'
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="mc-active-tier-indicator"
          transition={
            reducedMotion ? { duration: 0.12 } : MC_SPRING_TIER_PILL
          }
          style={{ backgroundColor: theme.accentBright }}
          className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full"
          aria-hidden="true"
        />
      )}

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200"
            style={
              isActive
                ? {
                    backgroundColor: theme.accentBright,
                    borderColor: theme.accentBright,
                    color: '#070a0f',
                  }
                : {
                    borderColor: 'rgba(255, 255, 255, 0.22)',
                    backgroundColor: 'transparent',
                  }
            }
            aria-hidden="true"
          >
            {isActive && <Check className="h-3 w-3 stroke-[3.2]" />}
          </span>

          <span
            className="font-display whitespace-nowrap text-[16.5px] font-bold tracking-tight transition-colors duration-200"
            style={{ color: isActive ? theme.accentBright : '#f1f4f9' }}
          >
            {tierConfig.name}
          </span>
        </div>

        <span
          className="shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 font-mono text-xs font-semibold tabular-nums"
          style={
            isActive
              ? {
                  backgroundColor: 'rgba(0, 0, 0, 0.34)',
                  color: theme.accentSoft,
                }
              : {
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  color: '#c4cbd8',
                }
          }
        >
          {rateBadge}
        </span>
      </div>

      <p className="mt-2 pl-7 text-[13px] leading-snug text-[#9ca3b5]">
        {tierConfig.tierCardSummary}
      </p>
    </motion.button>
  );
}
