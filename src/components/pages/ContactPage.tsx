import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  Check,
  ChevronRight,
  Copy,
  Crown,
  ExternalLink,
  Handshake,
  LifeBuoy,
  Mail,
  MessageSquare,
  ShieldAlert,
  UserCheck,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { HYPEBITE_DISCORD_INVITE_URL } from '../../config/community';
import {
  CONTACT_MAILBOXES,
  isMailboxActive,
  type ContactDepartmentIcon,
  type ContactMailboxConfig,
} from '../../config/contact';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { pushEvent } from '../../lib/analytics';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface ContactPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DEPT_ICON_MAP: Record<ContactDepartmentIcon, LucideIcon> = {
  mail: Mail,
  'life-buoy': LifeBuoy,
  wallet: Wallet,
  'shield-alert': ShieldAlert,
  handshake: Handshake,
  crown: Crown,
  'user-check': UserCheck,
};

function ContactDepartmentCard({
  entry,
  index,
  isDark,
  reducedMotion,
}: {
  entry: ContactMailboxConfig;
  index: number;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const Icon = DEPT_ICON_MAP[entry.icon];
  const cardRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  const active = isMailboxActive(entry);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const rawX = useMotionValue(160);
  const rawY = useMotionValue(80);
  const mouseX = useSpring(rawX, { stiffness: 300, damping: 28 });
  const mouseY = useSpring(rawY, { stiffness: 300, damping: 28 });

  const spotlightColor = isDark
    ? 'rgba(255, 255, 255, 0.08)'
    : 'rgba(9, 9, 9, 0.05)';
  const spotlight = useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, ${spotlightColor} 0%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const handleCopy = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(entry.address);
      pushEvent('copy_clicked', {
        action_label: `contact_${entry.id}`,
        page_path: '/contact',
      });
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
    }
  };

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0.16 : 0.46,
        delay: reducedMotion ? 0 : 0.08 + index * 0.055,
        ease: REVEAL_EASE,
      }}
      className="hb-animated-border rounded-2xl p-[1px]"
      style={{
        backgroundImage: isDark
          ? 'linear-gradient(130deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04), rgba(255,255,255,0.16))'
          : 'linear-gradient(130deg, rgba(9,9,9,0.18), rgba(9,9,9,0.05), rgba(9,9,9,0.16))',
      }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[var(--bg-card)] p-6 transition-transform duration-300 ease-out ${
          reducedMotion ? '' : 'hover:-translate-y-1'
        }`}
      >
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}

        <div className="relative z-10">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-5 w-5 stroke-[1.9]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-4 text-lg font-bold tracking-tight text-[var(--text-primary)]">
            {entry.department}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {entry.description}
          </p>
        </div>

        <div className="relative z-10 mt-5 border-t border-[var(--border-color)] pt-4">
          {active ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${entry.address}`}
                className="accent-focus-ring truncate rounded font-mono text-xs font-medium text-[var(--text-primary)] underline decoration-[var(--border-color)] underline-offset-4 transition-colors hover:decoration-[var(--text-primary)]"
              >
                {entry.address}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy ${entry.address}`}
                className="accent-focus-ring inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <span>Mailbox pending confirmation</span>
            </div>
          )}
        </div>
      </article>
    </motion.div>
  );
}

export function ContactPage({ currentPath, onNavigate }: ContactPageProps) {
  const { isDark } = useTheme();
  const { isReducedMotion } = useHostingHeroContext();
  const [discordNoticeOpen, setDiscordNoticeOpen] = useState(false);

  const discordWrapRef = useRef<HTMLDivElement | null>(null);
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothMagX = useSpring(magX, { stiffness: 320, damping: 20, mass: 0.45 });
  const smoothMagY = useSpring(magY, { stiffness: 320, damping: 20, mass: 0.45 });

  const handleMagneticMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isReducedMotion || !discordWrapRef.current) return;
    const rect = discordWrapRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    magX.set(Math.max(-9, Math.min(9, dx)));
    magY.set(Math.max(-7, Math.min(7, dy)));
  };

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

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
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
            <span className="text-[var(--text-primary)]">Contact</span>
          </nav>

          <div className="mx-auto mt-10 max-w-2xl text-center">
            <motion.h1
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0.16 : 0.5, ease: REVEAL_EASE }}
              className="font-display text-[clamp(2.1rem,4.4vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
            >
              Get in Touch
            </motion.h1>

            <motion.p
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.16 : 0.48,
                delay: isReducedMotion ? 0 : 0.08,
                ease: REVEAL_EASE,
              }}
              className="mt-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
            >
              Reach the right Hypebite department for enquiries, technical
              assistance, billing, or partnerships.
            </motion.p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_MAILBOXES.map((entry, idx) => (
              <ContactDepartmentCard
                key={entry.id}
                entry={entry}
                index={idx}
                isDark={isDark}
                reducedMotion={isReducedMotion}
              />
            ))}
          </div>

          <motion.div
            initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: isReducedMotion ? 0.16 : 0.5, ease: REVEAL_EASE }}
            className="mt-14 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-10 text-center sm:px-10 sm:py-12"
          >
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Connect with the Hypebite Community
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
              Join our official Discord server to chat with the community and
              stay informed about Hypebite announcements.
            </p>

            <div className="mt-7 flex justify-center">
              <motion.div
                ref={discordWrapRef}
                onMouseMove={handleMagneticMove}
                onMouseLeave={() => {
                  magX.set(0);
                  magY.set(0);
                }}
                style={
                  isReducedMotion
                    ? undefined
                    : { x: smoothMagX, y: smoothMagY }
                }
              >
                {HYPEBITE_DISCORD_INVITE_URL ? (
                  <a
                    href={HYPEBITE_DISCORD_INVITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-focus-ring inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap rounded-xl bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Join Our Discord</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDiscordNoticeOpen(true)}
                    className="accent-focus-ring inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-xl bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Join Our Discord</span>
                  </button>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      <AnimatePresence>
        {discordNoticeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4"
            onClick={() => setDiscordNoticeOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="discord-notice-title"
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.2, ease: REVEAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="discord-notice-title"
                  className="font-display text-lg font-bold text-[var(--text-primary)]"
                >
                  Discord Invite Link Pending
                </h3>
                <button
                  type="button"
                  onClick={() => setDiscordNoticeOpen(false)}
                  aria-label="Close notice"
                  className="accent-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                The official Hypebite Discord invite URL has not been configured
                in this environment yet. Once set via{' '}
                <code className="font-mono text-xs text-[var(--text-primary)]">
                  VITE_HYPEBITE_DISCORD_URL
                </code>
                , this button will open Hypebite&apos;s Discord server directly.
              </p>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDiscordNoticeOpen(false)}
                  className="accent-focus-ring cursor-pointer rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
