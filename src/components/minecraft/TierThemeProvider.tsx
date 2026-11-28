import {
  createContext,
  useContext,
  type CSSProperties,
  type ReactNode,
} from 'react';
import type { BillingCycle } from '../../config/billing';
import {
  MINECRAFT_TESTING_CPUS,
  MINECRAFT_TIERS,
  clampTestingHours,
  type MinecraftTestingCpuConfig,
  type MinecraftTestingCpuId,
  type MinecraftTierConfig,
  type MinecraftTierId,
} from '../../config/minecraftHosting';

interface TierThemeContextValue {
  tier: MinecraftTierConfig;
  billingCycle: BillingCycle;
  testingHours: number;
  testingCpu: MinecraftTestingCpuConfig;
  testingCustomRamGb: number | null;
  reducedMotion: boolean;
  desktopPointer: boolean;
  tabVisible: boolean;
}

const TierThemeContext = createContext<TierThemeContextValue | null>(null);

export interface TierThemeProviderProps {
  tierId: MinecraftTierId;
  billingCycle: BillingCycle;
  testingHours: number;
  testingCpuId: MinecraftTestingCpuId;
  testingCustomRamGb: number | null;
  reducedMotion: boolean;
  desktopPointer: boolean;
  tabVisible: boolean;
  children: ReactNode;
}

export function TierThemeProvider({
  tierId,
  billingCycle,
  testingHours,
  testingCpuId,
  testingCustomRamGb,
  reducedMotion,
  desktopPointer,
  tabVisible,
  children,
}: TierThemeProviderProps) {
  const tier = MINECRAFT_TIERS[tierId];
  const testingCpu = MINECRAFT_TESTING_CPUS[testingCpuId];
  const { theme } = tier;
  const safeHours = clampTestingHours(testingHours);

  const styleVars = {
    '--mc-accent': theme.accent,
    '--mc-accent-bright': theme.accentBright,
    '--mc-accent-soft': theme.accentSoft,
    '--mc-accent-deep': theme.accentDeep,
    '--mc-accent-contrast': theme.accentContrast,
    '--mc-accent-border': theme.accentBorder,
    '--mc-accent-surface': theme.accentSurface,
    '--mc-accent-glow': theme.accentGlow,
    '--mc-ambient-primary': theme.ambientPrimary,
    '--mc-ambient-secondary': theme.ambientSecondary,
  } as CSSProperties;

  return (
    <TierThemeContext.Provider
      value={{
        tier,
        billingCycle,
        testingHours: safeHours,
        testingCpu,
        testingCustomRamGb,
        reducedMotion,
        desktopPointer,
        tabVisible,
      }}
    >
      <div
        id="top"
        style={styleVars}
        className="mc-tier-theme-root relative min-h-screen bg-[#0b0c0f] text-[#f4f6f9]"
      >
        {children}
      </div>
    </TierThemeContext.Provider>
  );
}

export function useTierTheme(): TierThemeContextValue {
  const ctx = useContext(TierThemeContext);
  if (!ctx) {
    throw new Error('useTierTheme must be used inside TierThemeProvider');
  }
  return ctx;
}
