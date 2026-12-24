import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VPS_CATEGORIES } from '../../config/vpsHosting';
import {
  MC_EASE_PRIMARY,
  useDesktopPointerCapable,
  useTabVisible,
} from '../../config/minecraftMotion';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { VPSCategoryCarousel } from './VPSCategoryCarousel';
import { VPSCategorySelector } from './VPSCategorySelector';
import { VPSEnquiryPanel } from './VPSEnquiryPanel';
import { VPSHero } from './VPSHero';
import { VPSThemeProvider } from './VPSThemeProvider';

export interface VPSHostingPageProps {
  currentPath: string;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

export function VPSHostingPage({
  currentPath,
  activeIndex,
  onActiveIndexChange,
  onNavigate,
}: VPSHostingPageProps) {
  const { isReducedMotion } = useHostingHeroContext();
  const desktopPointer = useDesktopPointerCapable();
  const tabVisible = useTabVisible();
  const [discordNoticeContext, setDiscordNoticeContext] = useState<string | null>(
    null
  );

  const safeIndex =
    ((activeIndex % VPS_CATEGORIES.length) + VPS_CATEGORIES.length) %
    VPS_CATEGORIES.length;
  const activeCategory = VPS_CATEGORIES[safeIndex];

  useEffect(() => {
    if (!discordNoticeContext) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDiscordNoticeContext(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [discordNoticeContext]);

  const scrollToConfigurator = () => {
    const el = document.getElementById('vps-configurator');
    if (el) {
      el.scrollIntoView({
        behavior: isReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <VPSThemeProvider
      category={activeCategory}
      reducedMotion={isReducedMotion}
      desktopPointer={desktopPointer}
      tabVisible={tabVisible}
      onRequestDiscordConfigNotice={(label) => setDiscordNoticeContext(label)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden"
        style={{
          background:
            'radial-gradient(64% 55% at 24% 8%, var(--vps-ambient-primary) 0%, var(--vps-ambient-secondary) 46%, transparent 100%)',
        }}
      />

      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onOpenActionModal={scrollToConfigurator}
      />

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-6 sm:px-8 lg:px-12 lg:pb-28 lg:pt-8">
        <VPSHero
          onExploreVps={scrollToConfigurator}
          onNavigate={onNavigate}
        />

        <section
          id="vps-configurator"
          aria-label="VPS hosting configuration"
          className="scroll-mt-24"
        >
          <VPSCategorySelector
            activeIndex={safeIndex}
            onSelectIndex={onActiveIndexChange}
          />

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_316px] xl:grid-cols-[minmax(0,1fr)_344px]">
            <VPSCategoryCarousel
              activeIndex={safeIndex}
              onActiveIndexChange={onActiveIndexChange}
            />
            <VPSEnquiryPanel />
          </div>
        </section>
      </main>

      <Footer
        reducedMotion={isReducedMotion}
        onSelectService={(serviceId) => {
          if (serviceId === 'vps') {
            window.scrollTo({
              top: 0,
              behavior: isReducedMotion ? 'auto' : 'smooth',
            });
            return;
          }
          if (serviceId === 'discord-bot') {
            onNavigate('/discord-bots');
            return;
          }
          onNavigate('/', { serviceId });
        }}
        onContactSupport={() => setDiscordNoticeContext('Hypebite Support')}
        onNavigateSection={(hash) => onNavigate('/', { hash })}
        onNavigate={onNavigate}
      />

      <AnimatePresence>
        {discordNoticeContext && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vps-discord-notice-title"
            onClick={() => setDiscordNoticeContext(null)}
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
                onClick={() => setDiscordNoticeContext(null)}
                aria-label="Close Discord enquiry notice"
                className="vps-focus absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#cfd5e3] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p
                className="text-xs font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--vps-accent-bright)' }}
              >
                Discord Enquiry · {discordNoticeContext}
              </p>
              <h3
                id="vps-discord-notice-title"
                className="font-display mt-1.5 text-2xl font-bold text-white"
              >
                Official Discord Invite Pending
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a4abb9]">
                All VPS Hosting enquiries are handled via Hypebite’s official Discord server. Set{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">
                  VITE_HYPEBITE_DISCORD_URL
                </code>{' '}
                to enable live Discord redirects.
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDiscordNoticeContext(null)}
                  className="vps-focus min-h-[42px] cursor-pointer rounded-lg border border-white/14 px-4 py-2 text-sm font-medium text-[#d6dbe7] transition-colors hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </VPSThemeProvider>
  );
}
