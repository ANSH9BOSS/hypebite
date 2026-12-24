import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Info,
  LifeBuoy,
  Mail,
  MapPin,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LEADERSHIP_TEAM } from '../../config/contact';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface AboutPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PILLARS = [
  {
    id: 'hardware',
    icon: Cpu,
    title: 'Modern NVMe Hardware',
    description:
      'High-frequency Intel, AMD, and AMD Ryzen compute paired with fast NVMe storage across game servers, Discord bots, and VPS plans.',
  },
  {
    id: 'indian-network',
    icon: MapPin,
    title: 'Low-Latency Indian Regions',
    description:
      'Infrastructure positioned across Delhi, Mumbai, and Noida so players and communities across India stay connected with minimal ping.',
  },
  {
    id: 'ddos',
    icon: ShieldCheck,
    title: 'Always-On Protection',
    description:
      'Network-level DDoS filtering built to absorb volumetric floods and keep servers, bots, and web apps reachable around the clock.',
  },
  {
    id: 'support',
    icon: LifeBuoy,
    title: 'Transparent Support',
    description:
      'Straightforward pricing, honest uptime terms under our Service Level Agreement, and real human support via tickets and email.',
  },
] as const;

const REGIONS = [
  { city: 'Delhi NCR', role: 'North India Low-Latency Hub' },
  { city: 'Mumbai', role: 'West India & International Peering' },
  { city: 'Noida', role: 'High-Availability Compute Nodes' },
] as const;

export function AboutPage({ currentPath, onNavigate }: AboutPageProps) {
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

      <main className="relative pb-24 pt-10 sm:pb-32 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80"
          style={{
            background: isDark
              ? 'radial-gradient(50% 60% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 100%)'
              : 'radial-gradient(50% 60% at 50% 0%, rgba(9,9,9,0.04) 0%, transparent 100%)',
          }}
        />

        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]"
          >
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate('/');
              }}
              className="accent-focus-ring rounded transition-colors hover:text-[var(--text-primary)]"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <span className="text-[var(--text-primary)]">About Us</span>
          </nav>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0.12 : 0.3, ease: REVEAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ABOUT HYPEBITE</span>
            </motion.div>

            <motion.h1
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.14 : 0.36,
                delay: isReducedMotion ? 0 : 0.03,
                ease: REVEAL_EASE,
              }}
              className="font-display mt-4 text-[clamp(2.1rem,4.4vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
            >
              Premium Performance, Built for Builders &amp; Gamers
            </motion.h1>

            <motion.p
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.14 : 0.34,
                delay: isReducedMotion ? 0 : 0.06,
                ease: REVEAL_EASE,
              }}
              className="mt-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
            >
              Hypebite powers Minecraft communities, multiplayer game servers,
              Discord bots, and cloud VPS workloads across India—focused on
              honest pricing, fast hardware, and dependable day-to-day support.
            </motion.p>
          </div>

          <section className="mt-12 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our Mission</span>
            </div>
            <p className="mt-3 text-sm leading-[1.75] text-[var(--text-secondary)] sm:text-[15.5px]">
              Running a game server, community bot, or production project
              should not mean overpaying for oversold hardware or waiting days
              for a straight answer. Hypebite was built to give creators,
              developers, and gaming communities clean control panels, flexible
              monthly and hourly plans, clear policies, and low-latency Indian
              infrastructure without hidden complexity.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              What Defines Hypebite
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.id}
                    className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Indian Infrastructure Footprint
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Serving low-latency routes across three strategic locations:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {REGIONS.map((region) => (
                <div
                  key={region.city}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                    <MapPin className="h-4 w-4 opacity-80" aria-hidden="true" />
                    <span>{region.city}</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {region.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display flex items-center gap-2 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                  <span>Leadership</span>
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Led by{' '}
                  {LEADERSHIP_TEAM.map((m) => `${m.name} (${m.role})`).join(', ')}.
                </p>
              </div>
              <a
                href="/teams"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/teams');
                }}
                className="accent-focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-active)]"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Ready to Launch or Have Questions?
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Explore our hosting plans, review our SLA, or get in touch with
                the team directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="accent-focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
              <a
                href="/sla"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/sla');
                }}
                className="accent-focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-active)]"
              >
                <span>View SLA</span>
              </a>
            </div>
          </div>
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
