import { createContext, useContext, useMemo, type CSSProperties, type ReactNode } from 'react';
import { HOSTING_SERVICES, type HostingServiceConfig } from '../config/services';
import { useHostingHero, type HostingHeroState } from '../hooks/useHostingHero';

const HostingHeroContext = createContext<HostingHeroState | null>(null);

export interface DynamicThemeProviderProps {
  services?: HostingServiceConfig[];
  children: ReactNode;
}

export function DynamicThemeProvider({
  services = HOSTING_SERVICES,
  children,
}: DynamicThemeProviderProps) {
  const heroState = useHostingHero(services);
  const { activeService } = heroState;

  const themeStyle = useMemo<CSSProperties>(
    () =>
      ({
        '--accent-primary': activeService.accent.primary,
        '--accent-secondary': activeService.accent.secondary,
        '--accent-deep': activeService.accent.deep,
        '--accent-contrast': activeService.accent.contrastText,
        '--ambient-primary': activeService.accent.ambientPrimary,
        '--ambient-secondary': activeService.accent.ambientSecondary,
        '--accent-border': activeService.accent.borderTint,
        '--accent-surface': activeService.accent.surfaceTint,
      }) as CSSProperties,
    [activeService]
  );

  return (
    <HostingHeroContext.Provider value={heroState}>
      <div
        className="dynamic-theme-root min-h-screen bg-[#0b0c0f] text-slate-100"
        style={themeStyle}
        data-active-service={activeService.id}
      >
        {children}
      </div>
    </HostingHeroContext.Provider>
  );
}

export function useHostingHeroContext(): HostingHeroState {
  const ctx = useContext(HostingHeroContext);
  if (!ctx) {
    throw new Error('useHostingHeroContext must be used within DynamicThemeProvider');
  }
  return ctx;
}
