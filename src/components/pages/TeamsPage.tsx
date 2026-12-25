import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Check, ChevronRight, Copy, Mail } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  LEADERSHIP_TEAM,
  getActiveMailbox,
  type TeamMemberProfile,
} from '../../config/contact';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface TeamsPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function LeadershipCard({
  member,
  index,
  isDark,
  reducedMotion,
}: {
  member: TeamMemberProfile;
  index: number;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  const activeMailbox = getActiveMailbox(member.mailboxId);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const rawX = useMotionValue(180);
  const rawY = useMotionValue(100);
  const mouseX = useSpring(rawX, { stiffness: 300, damping: 28 });
  const mouseY = useSpring(rawY, { stiffness: 300, damping: 28 });

  const spotlightColor = isDark
    ? 'rgba(255, 255, 255, 0.085)'
    : 'rgba(9, 9, 9, 0.05)';
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor} 0%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const handleCopy = async () => {
    if (!activeMailbox) return;
    try {
      await navigator.clipboard.writeText(activeMailbox.address);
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
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reducedMotion ? 0.16 : 0.54,
        delay: reducedMotion ? 0 : 0.14 + index * 0.12,
        ease: REVEAL_EASE,
      }}
      className="hb-animated-border rounded-2xl p-[1px]"
      style={{
        backgroundImage: isDark
          ? 'linear-gradient(125deg, rgba(255,255,255,0.22), rgba(255,255,255,0.05), rgba(255,255,255,0.2))'
          : 'linear-gradient(125deg, rgba(9,9,9,0.22), rgba(9,9,9,0.06), rgba(9,9,9,0.2))',
      }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`group relative flex h-full flex-col items-center overflow-hidden rounded-[15px] bg-[var(--bg-card)] px-8 py-10 text-center transition-transform duration-300 ease-out sm:px-10 sm:py-12 ${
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

        <div className="relative z-10 h-28 w-28 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] shadow-md sm:h-32 sm:w-32">
          {member.avatarSrc ? (
            <img
              src={member.avatarSrc}
              alt={`${member.name} — ${member.role}`}
              width={128}
              height={128}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {member.initials}
            </div>
          )}
        </div>

        <h2 className="font-display relative z-10 mt-6 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
          {member.name}
        </h2>

        <span className="relative z-10 mt-2 inline-flex items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
          {member.role}
        </span>

        {activeMailbox && (
          <div className="relative z-10 mt-6 flex w-full flex-col items-center gap-2">
            <a
              href={`mailto:${activeMailbox.address}`}
              className="accent-focus-ring inline-flex min-h-[38px] max-w-full items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] sm:text-xs"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{activeMailbox.address}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${activeMailbox.address}`}
              className="accent-focus-ring inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        )}
      </article>
    </motion.div>
  );
}

export function TeamsPage({ currentPath, onNavigate }: TeamsPageProps) {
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
            <span className="text-[var(--text-primary)]">Teams</span>
          </nav>

          <div className="mx-auto mt-10 max-w-2xl text-center">
            <motion.h1
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0.16 : 0.5, ease: REVEAL_EASE }}
              className="font-display text-[clamp(2.1rem,4.4vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
            >
              Meet the Team Behind Hypebite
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
              Meet the people building and managing Hypebite.
            </motion.p>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {LEADERSHIP_TEAM.map((member, index) => (
              <LeadershipCard
                key={member.id}
                member={member}
                index={index}
                isDark={isDark}
                reducedMotion={isReducedMotion}
              />
            ))}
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
