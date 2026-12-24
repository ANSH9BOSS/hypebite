import { useState, type FormEvent } from 'react';
import {
  Briefcase,
  Check,
  ChevronRight,
  Cpu,
  Handshake,
  LifeBuoy,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HYPEBITE_MAIL_EMAIL } from '../../config/contact';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface CareersPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const OPEN_ROLES = [
  {
    id: 'support-specialist',
    icon: LifeBuoy,
    title: 'Technical Support Specialist',
    type: 'Remote • Part-Time / Flexible',
    summary:
      'Help Minecraft, game server, and Discord bot customers troubleshoot plugins, modpacks, crashes, and panel settings.',
    skills: [
      'Strong knowledge of Paper / Fabric / Forge / server logs',
      'Clear, patient written communication in English (Hindi a plus)',
      'Comfortable with SFTP, databases, and Pterodactyl-style panels',
    ],
  },
  {
    id: 'sysadmin',
    icon: Cpu,
    title: 'Linux Systems Administrator',
    type: 'Remote • Experience Preferred',
    summary:
      'Maintain KVM virtualization nodes, Docker containers, monitoring stacks, backups, and DDoS mitigation rules across India.',
    skills: [
      'Hands-on Linux administration, networking, and firewalling',
      'Familiarity with virtualization, containers, and NVMe storage tuning',
      'Incident debugging and performance optimization mindset',
    ],
  },
  {
    id: 'community-mod',
    icon: ShieldCheck,
    title: 'Community Moderator',
    type: 'Remote • Community Role',
    summary:
      'Keep Hypebite’s Discord and community spaces welcoming, answer basic questions, and escalate technical issues smoothly.',
    skills: [
      'Active Discord moderation experience',
      'Calm, fair handling of disputes and spam reports',
      'Consistent weekly availability',
    ],
  },
  {
    id: 'partnerships',
    icon: Handshake,
    title: 'Creator & Partnerships Lead',
    type: 'Remote • Flexible',
    summary:
      'Connect with Indian gaming creators, SMP communities, and developers to build long-term Hypebite partnerships.',
    skills: [
      'Understanding of Minecraft, Rust, FiveM, and Discord ecosystems',
      'Strong outreach and relationship-building skills',
      'Self-starter comfortable tracking collaborations',
    ],
  },
] as const;

export function CareersPage({ currentPath, onNavigate }: CareersPageProps) {
  const { isDark } = useTheme();
  const { isReducedMotion } = useHostingHeroContext();
  const [selectedRole, setSelectedRole] = useState<string>(OPEN_ROLES[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discord, setDiscord] = useState('');
  const [availability, setAvailability] = useState('');
  const [experience, setExperience] = useState('');
  const [draftReady, setDraftReady] = useState(false);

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `[Staff Application] ${selectedRole} — ${name.trim() || 'Applicant'}`;
    const body = [
      `Role: ${selectedRole}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Discord / Handle: ${discord.trim() || 'Not provided'}`,
      `Weekly Availability / Timezone: ${availability.trim() || 'Not provided'}`,
      '',
      'Experience & Why Hypebite:',
      experience.trim(),
    ].join('\n');

    setDraftReady(true);
    window.location.href = `mailto:${HYPEBITE_MAIL_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const inputClass =
    'accent-focus-ring mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--text-primary)] focus:outline-none';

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
            <span className="text-[var(--text-primary)]">Join Our Team</span>
          </nav>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0.12 : 0.3, ease: REVEAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CAREERS &amp; STAFF</span>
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
              Join the Hypebite Team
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
              We’re always looking for reliable support specialists, Linux
              tinkerers, moderators, and community builders who care about great
              hosting.
            </motion.p>
          </div>

          <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {OPEN_ROLES.map((role) => {
              const Icon = role.icon;
              const active = selectedRole === role.title;
              return (
                <article
                  key={role.id}
                  className={`flex flex-col rounded-2xl border p-6 transition-colors ${
                    active
                      ? 'border-[var(--text-primary)] bg-[var(--bg-elevated)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-card)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]">
                      {role.type}
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {role.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {role.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[var(--border-color)] pt-4">
                    {role.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)] opacity-80"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole(role.title);
                      document.getElementById('staff-application-form')?.scrollIntoView({
                        behavior: isReducedMotion ? 'auto' : 'smooth',
                        block: 'start',
                      });
                    }}
                    className={`accent-focus-ring mt-5 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                        : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--surface-active)]'
                    }`}
                  >
                    {active ? 'Selected for Application' : 'Apply for This Role'}
                  </button>
                </article>
              );
            })}
          </section>

          <form
            id="staff-application-form"
            onSubmit={handleSubmit}
            className="mt-10 scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Staff Application</span>
            </div>
            <h2 className="font-display mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Tell Us About Yourself
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Submitting opens a pre-filled application draft to{' '}
              <span className="font-mono text-xs text-[var(--text-primary)]">
                {HYPEBITE_MAIL_EMAIL}
              </span>{' '}
              so our leadership team can review it directly.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="app-role"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Role
                </label>
                <select
                  id="app-role"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className={inputClass}
                >
                  {OPEN_ROLES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="General Application">General Application</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="app-name"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Full Name
                </label>
                <input
                  id="app-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="app-email"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Email
                </label>
                <input
                  id="app-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="app-discord"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Discord Username
                </label>
                <input
                  id="app-discord"
                  type="text"
                  value={discord}
                  onChange={(e) => setDiscord(e.target.value)}
                  placeholder="e.g., username"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="app-availability"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Weekly Availability &amp; Timezone
                </label>
                <input
                  id="app-availability"
                  type="text"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  placeholder="e.g., 15–20 hrs/week, IST"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="app-experience"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Experience &amp; Why You’d Be a Great Fit
                </label>
                <textarea
                  id="app-experience"
                  rows={5}
                  required
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="Share servers/projects you’ve managed, past support or moderation roles, links, or anything relevant..."
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="accent-focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Application Draft</span>
              </button>
              {draftReady && (
                <span className="text-xs text-[var(--text-secondary)]">
                  Draft opened in your email app.
                </span>
              )}
            </div>
          </form>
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
