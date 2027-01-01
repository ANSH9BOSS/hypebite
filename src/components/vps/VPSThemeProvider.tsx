import { createContext, useContext, useMemo, type CSSProperties, type ReactNode } from 'react';
import type { VpsCategoryConfig } from '../../config/vpsHosting';

export interface VPSThemeContextValue {
  category: VpsCategoryConfig;
  reducedMotion: boolean;
  desktopPointer: boolean;
  tabVisible: boolean;
  onRequestDiscordConfigNotice: (contextLabel: string) => void;
}

const VPSThemeContext = createContext<VPSThemeContextValue | null>(null);

export interface VPSThemeProviderProps {
  category: VpsCategoryConfig;
  reducedMotion: boolean;
  desktopPointer: boolean;
  tabVisible: boolean;
  onRequestDiscordConfigNotice: (contextLabel: string) => void;
  children: ReactNode;
}

export function VPSThemeProvider({
  category,
  reducedMotion,
  desktopPointer,
  tabVisible,
  onRequestDiscordConfigNotice,
  children,
}: VPSThemeProviderProps) {
  const themeStyle = useMemo<CSSProperties>(
    () =>
      ({
        '--vps-accent': category.theme.accent,
        '--vps-accent-bright': category.theme.accentBright,
        '--vps-accent-soft': category.theme.accentSoft,
        '--vps-accent-deep': category.theme.accentDeep,
        '--vps-accent-contrast': category.theme.accentContrast,
        '--vps-accent-border': category.theme.accentBorder,
        '--vps-accent-surface': category.theme.accentSurface,
        '--vps-accent-glow': category.theme.accentGlow,
        '--vps-ambient-primary': category.theme.ambientPrimary,
        '--vps-ambient-secondary': category.theme.ambientSecondary,
        '--vps-circuit-primary': category.theme.circuitPrimary,
        '--vps-circuit-secondary': category.theme.circuitSecondary,
      }) as CSSProperties,
    [category]
  );

  const value = useMemo<VPSThemeContextValue>(
    () => ({
      category,
      reducedMotion,
      desktopPointer,
      tabVisible,
      onRequestDiscordConfigNotice,
    }),
    [
      category,
      reducedMotion,
      desktopPointer,
      tabVisible,
      onRequestDiscordConfigNotice,
    ]
  );

  return (
    <VPSThemeContext.Provider value={value}>
      <div
        style={themeStyle}
        data-vps-category={category.id}
        className="vps-theme-root relative min-h-screen overflow-x-clip bg-[#0b0c0f] text-[#f4f6f9]"
      >
        {children}
      </div>
    </VPSThemeContext.Provider>
  );
}

export function useVPSTheme(): VPSThemeContextValue {
  const ctx = useContext(VPSThemeContext);
  if (!ctx) {
    throw new Error('useVPSTheme must be used inside VPSThemeProvider');
  }
  return ctx;
}
