import { useEffect, useState, type CSSProperties } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { BillingCycle } from '../../config/billing';
import {
  HYPEBITE_MAIL_EMAIL,
  HYPEBITE_SUPPORT_EMAIL,
} from '../../config/contact';
import { DISCORD_BOT_HOSTING_PLANS } from '../../config/discordBotHosting';
import type { DiscordBotPlanId } from '../../config/discordBotPlans';
import {
  MC_EASE_PRIMARY,
  useDesktopPointerCapable,
} from '../../config/minecraftMotion';
import { BillingCycleSelector } from '../BillingCycleSelector';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { DiscordBotHero } from './DiscordBotHero';
import { DiscordBotOrderSummary } from './DiscordBotOrderSummary';
import { DiscordBotPlanCarousel } from './DiscordBotPlanCarousel';

export interface DiscordBotHostingPageProps {
  currentPath: string;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  confirmedPlanId: DiscordBotPlanId | null;
  onConfirmPlan: (planId: DiscordBotPlanId) => void;
  confirmPulseKey: number;
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

export function DiscordBotHostingPage({
  currentPath,
  activeIndex,
  onActiveIndexChange,
  confirmedPlanId,
  onConfirmPlan,
  confirmPulseKey,
  billingCycle,
  onBillingCycleChange,
  onNavigate,
}: DiscordBotHostingPageProps) {
  const { isReducedMotion } = useHostingHeroContext();
  const desktopPointer = useDesktopPointerCapable();
  const [supportModalOpen, setSupportModalOpen] = useState(false);

  const safeIndex =
    ((activeIndex % DISCORD_BOT_HOSTING_PLANS.length) +
      DISCORD_BOT_HOSTING_PLANS.length) %
    DISCORD_BOT_HOSTING_PLANS.length;
  const activePlan = DISCORD_BOT_HOSTING_PLANS[safeIndex];
  const confirmedPlan =
    DISCORD_BOT_HOSTING_PLANS.find((p) => p.id === confirmedPlanId) ?? null;

  useEffect(() => {
    if (!supportModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSupportModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [supportModalOpen]);

  const scrollToConfigurator = () => {
    const el = document.getElementById('discord-configurator');
    if (el) {
      el.scrollIntoView({
        behavior: isReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const themeStyle = {
    '--bot-accent': activePlan.theme.accent,
    '--bot-accent-bright': activePlan.theme.accentBright,
    '--bot-accent-soft': activePlan.theme.accentSoft,
    '--bot-accent-deep': activePlan.theme.accentDeep,
    '--bot-accent-border': activePlan.theme.accentBorder,
    '--bot-accent-surface': activePlan.theme.accentSurface,
    '--bot-accent-glow': activePlan.theme.accentGlow,
    '--bot-ambient-primary': activePlan.theme.ambientPrimary,
    '--bot-ambient-secondary': activePlan.theme.ambientSecondary,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="bot-theme-root relative min-h-screen overflow-x-clip bg-[#0b0c0f] text-[#f4f6f9]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden"
        style={{
          background:
            'radial-gradient(64% 55% at 24% 8%, var(--bot-ambient-primary) 0%, var(--bot-ambient-secondary) 46%, transparent 100%)',
        }}
      />

      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onOpenActionModal={scrollToConfigurator}
      />

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-6 sm:px-8 lg:px-12 lg:pb-28 lg:pt-8">
        <DiscordBotHero
          activePlan={activePlan}
          billingCycle={billingCycle}
          reducedMotion={isReducedMotion}
          desktopPointer={desktopPointer}
          onExplorePlans={scrollToConfigurator}
          onNavigate={onNavigate}
        />

        <section
          id="discord-configurator"
          aria-label="Discord Bot Hosting plan configuration"
          className="scroll-mt-24"
        >
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#11131b]/90 px-4 py-3.5 sm:px-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e95a8]">
                Billing Period
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#dce2ee]">
                Switch between Weekly, Monthly, and Yearly billing.
              </p>
            </div>
            <BillingCycleSelector
              value={billingCycle}
              onChange={onBillingCycleChange}
              reducedMotion={isReducedMotion}
              themeVariant="discord"
              layoutId="discord-billing-cycle-pill"
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_316px] xl:grid-cols-[minmax(0,1fr)_344px]">
            <DiscordBotPlanCarousel
              activeIndex={safeIndex}
              onActiveIndexChange={onActiveIndexChange}
              confirmedPlanId={confirmedPlanId}
              onConfirmPlan={onConfirmPlan}
              confirmPulseKey={confirmPulseKey}
              billingCycle={billingCycle}
              reducedMotion={isReducedMotion}
            />

            <DiscordBotOrderSummary
              confirmedPlan={confirmedPlan}
              confirmPulseKey={confirmPulseKey}
              billingCycle={billingCycle}
              reducedMotion={isReducedMotion}
            />
          </div>
        </section>
      </main>

      <Footer
        reducedMotion={isReducedMotion}
        onSelectService={(serviceId) => {
          if (serviceId === 'discord-bot') {
            window.scrollTo({
              top: 0,
              behavior: isReducedMotion ? 'auto' : 'smooth',
            });
            return;
          }
          if (serviceId === 'vps') {
            onNavigate('/vps');
            return;
          }
          onNavigate('/', { serviceId });
        }}
        onContactSupport={() => setSupportModalOpen(true)}
        onNavigateSection={(hash) => onNavigate('/', { hash })}
        onNavigate={onNavigate}
      />

      <AnimatePresence>
        {supportModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bot-support-modal-title"
            onClick={() => setSupportModalOpen(false)}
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
                onClick={() => setSupportModalOpen(false)}
                aria-label="Close support dialog"
                className="bot-focus absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#cfd5e3] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p
                className="text-xs font-semibold uppercase tracking-[0.12em]"
                style={{ color: 'var(--bot-accent-bright)' }}
              >
                Hypebite Support
              </p>
              <h3
                id="bot-support-modal-title"
                className="font-display mt-1.5 text-2xl font-bold text-white"
              >
                24/7 Hypebite Support
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a4abb9]">
                Need help picking the right Discord Bot Hosting plan for your project? Our team is ready to assist.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${HYPEBITE_SUPPORT_EMAIL}`}
                  className="bot-focus inline-flex items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#dce2ee] transition-colors hover:border-white/25 hover:text-white"
                >
                  {HYPEBITE_SUPPORT_EMAIL}
                </a>
                <a
                  href={`mailto:${HYPEBITE_MAIL_EMAIL}`}
                  className="bot-focus inline-flex items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#dce2ee] transition-colors hover:border-white/25 hover:text-white"
                >
                  {HYPEBITE_MAIL_EMAIL}
                </a>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSupportModalOpen(false)}
                  className="bot-focus min-h-[42px] cursor-pointer rounded-lg border border-white/14 px-4 py-2 text-sm font-medium text-[#d6dbe7] transition-colors hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
