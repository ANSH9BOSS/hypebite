import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { VPS_CATEGORIES } from '../../config/vpsHosting';
import {
  MC_EASE_PRIMARY,
  MC_SPRING_TIER_PILL,
  MC_TIMING,
} from '../../config/minecraftMotion';
import { useVPSTheme } from './VPSThemeProvider';

export interface VPSCategorySelectorProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function VPSCategorySelector({
  activeIndex,
  onSelectIndex,
}: VPSCategorySelectorProps) {
  const { reducedMotion } = useVPSTheme();

  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display flex items-center gap-3 text-[19px] font-bold tracking-tight text-white sm:text-[21px]">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13.5px] font-bold ring-1"
            style={{
              backgroundColor: 'var(--vps-accent-surface)',
              color: 'var(--vps-accent-bright)',
              borderColor: 'var(--vps-accent-border)',
            }}
          >
            1.
          </span>
          <span>Choose Your VPS Category</span>
        </h2>
        <span className="text-xs font-medium text-[#8d94a6]">
          Compare Intel, AMD and AMD Ryzen platforms
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="VPS hosting categories"
        className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3"
      >
        {VPS_CATEGORIES.map((item, idx) => {
          const isActive = idx === activeIndex;
          const { theme } = item;

          return (
            <motion.button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelectIndex(idx)}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.99 }}
              transition={{
                duration: MC_TIMING.buttonHover,
                ease: MC_EASE_PRIMARY,
              }}
              style={
                isActive
                  ? {
                      borderColor: theme.accentBorder,
                      backgroundColor: theme.accentSurface,
                      boxShadow: `0 16px 34px -22px ${theme.accentGlow}`,
                    }
                  : undefined
              }
              className={`vps-focus group relative flex w-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors duration-300 ${
                isActive
                  ? ''
                  : 'border-white/[0.08] bg-[#12141c]/90 hover:border-white/[0.2] hover:bg-[#171a24]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="vps-active-category-indicator"
                  transition={
                    reducedMotion ? { duration: 0.12 } : MC_SPRING_TIER_PILL
                  }
                  style={{ backgroundColor: theme.accentBright }}
                  className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full"
                  aria-hidden="true"
                />
              )}

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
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
                    className="font-display text-[16.5px] font-bold tracking-tight transition-colors duration-200"
                    style={{ color: isActive ? theme.accentBright : '#f1f4f9' }}
                  >
                    {item.name}
                  </span>
                </div>

                <span
                  className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold tabular-nums"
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
                  {item.startingPriceLabel.replace('Starting from ', 'From ')}
                </span>
              </div>

              <p className="mt-2 pl-7 text-[13px] leading-snug text-[#9ca3b5]">
                {item.startingPriceLabel} · Contact us on Discord
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
