import { Check, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import {
  MINECRAFT_TESTING_CPU_LIST,
  type MinecraftTestingCpuId,
} from '../../config/minecraftHosting';
import {
  MC_EASE_PRIMARY,
  MC_SPRING_TIER_PILL,
  MC_TIMING,
} from '../../config/minecraftMotion';
import { useTierTheme } from './TierThemeProvider';

export interface TestingCpuSelectorProps {
  onSelectCpu: (cpuId: MinecraftTestingCpuId) => void;
}

export function TestingCpuSelector({ onSelectCpu }: TestingCpuSelectorProps) {
  const { testingCpu, reducedMotion } = useTierTheme();

  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display flex items-center gap-3 text-[19px] font-bold tracking-tight text-white sm:text-[21px]">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13.5px] font-bold ring-1"
            style={{
              backgroundColor: 'var(--mc-accent-surface)',
              color: 'var(--mc-accent-bright)',
              borderColor: 'var(--mc-accent-border)',
            }}
          >
            1.
          </span>
          <span>Choose Testing Tier</span>
        </h2>
        <span className="text-xs font-medium text-[#8d94a6]">
          Hourly pricing · Budget ₹1, Standard ₹2, Premium ₹3 per GB/hr
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Testing server tiers"
        className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3"
      >
        {MINECRAFT_TESTING_CPU_LIST.map((cpu) => {
          const isActive = cpu.id === testingCpu.id;
          const { theme } = cpu;

          return (
            <motion.button
              key={cpu.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelectCpu(cpu.id)}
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
              className={`mc-tier-focus group relative flex w-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors duration-300 ${
                isActive
                  ? ''
                  : 'border-white/[0.08] bg-[#12141c]/90 hover:border-white/[0.2] hover:bg-[#171a24]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mc-active-testing-cpu-indicator"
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
                    {cpu.name}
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
                  {cpu.rateDisplay}
                </span>
              </div>

              <div className="mt-2 flex items-center gap-1.5 pl-7 text-[11.5px] font-medium text-[#b5bdd0]">
                <Cpu className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                <span>{cpu.badgeLabel}</span>
              </div>

              <p className="mt-1.5 pl-7 text-[13px] leading-snug text-[#9ca3b5]">
                {cpu.summary}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
