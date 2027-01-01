import {
  ArrowLeft,
  Bot,
  Compass,
  Cpu,
  Gamepad2,
  Home,
  Mail,
  Server,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface NotFoundPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const QUICK_DESTINATIONS = [
  {
    id: 'minecraft',
    label: 'Minecraft Hosting',
    description: 'Budget, Standard, Premium & Hourly Testing Lab.',
    href: '/minecraft/budget',
    icon: Server,
  },
  {
    id: 'games',
    label: 'All Game Servers',
    description: 'Hytale, Rust, Palworld, FiveM, ARK, Valheim & more.',
    href: '/games',
    icon: Gamepad2,
  },
  {
    id: 'discord-bots',
    label: 'Discord Bot Hosting',
    description: 'Always-on Node.js & Python bot containers.',
    href: '/discord-bots',
    icon: Bot,
  },
  {
    id: 'vps',
    label: 'VPS Hosting',
    description: 'Intel, AMD, and AMD Ryzen virtual private servers.',
    href: '/vps',
    icon: Cpu,
  },
] as const;

export function NotFoundPage({ currentPath, onNavigate }: NotFoundPageProps) {
  const { isDark } = useTheme();
  const { isReducedMotion } = useHostingHeroContext();

  const navigateToService = (serviceId: string) => {
    if (serviceId === 'minecraft') {
      onNavigate('/minecraft/budget', { hash: '#mc-configurator' });
      return;
    }
    if (serviceId === 'discord-bot') {
      onNavigate('/discord-bots', { hash: '#discord-configurator' });
      return;
    }
    if (serviceId === 'vps') {
      onNavigate('/vps', { hash: '#vps-configurator' });
      return;
    }
    onNavigate('/');
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onOpenActionModal={() =>
          onNavigate('/minecraft/budget', { hash: '#mc-configurator' })
        }
      />

      <main className="relative pb-24 pt-14 sm:pb-32 sm:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80"
          style={{
            background: isDark
              ? 'radial-gradient(50% 60% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 100%)'
              : 'radial-gradient(50% 60% at 50% 0%, rgba(9,9,9,0.04) 0%, transparent 100%)',
          }}
        />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0 : 0.25, ease: REVEAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Error 404</span>
            </motion.div>

            <motion.h1
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0 : 0.3,
                ease: REVEAL_EASE,
              }}
              className="font-display mt-5 text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-[var(--text-primary)]"
            >
              Page Not Found
            </motion.h1>

            <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
              We couldn’t find{' '}
              <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)] sm:text-sm">
                {currentPath}
              </span>
              . It may have moved, been removed, or had a typo in the URL.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="accent-focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </a>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="accent-focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Go Back</span>
              </button>

              <a
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="accent-focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Support</span>
              </a>
            </div>
          </div>

          <section
            aria-label="Popular hosting pages"
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {QUICK_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="accent-focus-ring group flex items-start gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--text-muted)] hover:bg-[var(--bg-elevated)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {item.label}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </section>
        </div>
      </main>

      <Footer
        reducedMotion={isReducedMotion}
        onSelectService={navigateToService}
        onContactSupport={() => onNavigate('/contact')}
        onNavigateSection={(hash) => onNavigate('/', { hash })}
        onNavigate={onNavigate}
      />
    </div>
  );
}
