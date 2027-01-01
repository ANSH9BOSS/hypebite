import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Mail,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HYPEBITE_BILLING_URL } from '../../config/contact';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface AbusePageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const ABUSE_EMAIL = 'abuse@hypebite.host';

const ABUSE_CATEGORIES = [
  'DDoS / Network Flooding / Port Scanning',
  'Phishing / Credential Harvesting',
  'Malware / Botnet / Unauthorized Crypto-Mining',
  'Copyright / DMCA Infringement',
  'Spam / Fraud / Impersonation',
  'Illegal or Harmful Content',
  'Other Acceptable Use Violation',
] as const;

const EVIDENCE_ITEMS = [
  'Offending IP address, hostname, domain, or server URL involved.',
  'Exact timestamps (with timezone, preferably UTC or IST) when the activity occurred.',
  'Relevant logs, packet captures, screenshots, or email headers demonstrating the violation.',
  'Your contact email so our team can request clarification or confirm resolution.',
] as const;

export function AbusePage({ currentPath, onNavigate }: AbusePageProps) {
  const { isDark } = useTheme();
  const { isReducedMotion } = useHostingHeroContext();
  const [category, setCategory] = useState<string>(ABUSE_CATEGORIES[0]);
  const [target, setTarget] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [timestamp, setTimestamp] = useState('');
  const [details, setDetails] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ABUSE_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `[Abuse Report] ${category}`;
    const body = [
      `Category: ${category}`,
      `Offending IP / Domain / URL: ${target.trim() || 'Not provided'}`,
      `Incident Timestamp: ${timestamp.trim() || 'Not provided'}`,
      `Reporter Email: ${reporterEmail.trim() || 'Not provided'}`,
      '',
      'Details & Evidence:',
      details.trim() || 'No additional details provided.',
    ].join('\n');

    setDraftReady(true);
    window.location.href = `mailto:${ABUSE_EMAIL}?subject=${encodeURIComponent(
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
            <span className="text-[var(--text-primary)]">Report Abuse</span>
          </nav>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0.12 : 0.3, ease: REVEAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
            >
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>TRUST &amp; SAFETY</span>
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
              Report Abuse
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
              Help keep Hypebite’s network safe. Report policy violations,
              network attacks, malware, copyright infringement, or suspicious
              activity originating from our infrastructure.
            </motion.p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Prepare an Abuse Report
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Submitting builds a pre-filled email addressed to{' '}
                <span className="font-mono text-xs text-[var(--text-primary)]">
                  {ABUSE_EMAIL}
                </span>{' '}
                in your default mail app so you can attach logs or screenshots.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="abuse-category"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Violation Category
                  </label>
                  <select
                    id="abuse-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                  >
                    {ABUSE_CATEGORIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="abuse-target"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Offending IP, Domain, or URL
                  </label>
                  <input
                    id="abuse-target"
                    type="text"
                    required
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    placeholder="e.g., 203.0.113.10 or play.example.com"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="abuse-email"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="abuse-email"
                      type="email"
                      required
                      value={reporterEmail}
                      onChange={(e) => setReporterEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="abuse-timestamp"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Timestamp (with timezone)
                    </label>
                    <input
                      id="abuse-timestamp"
                      type="text"
                      value={timestamp}
                      onChange={(e) => setTimestamp(e.target.value)}
                      placeholder="e.g., 2026-12-24 14:00 IST"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="abuse-details"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Description &amp; Evidence
                  </label>
                  <textarea
                    id="abuse-details"
                    rows={5}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Paste log snippets, headers, affected URLs, or a clear summary of the issue..."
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
                  <span>Open Email Draft</span>
                </button>
                {draftReady && (
                  <span className="text-xs text-[var(--text-secondary)]">
                    Draft opened—attach any screenshots before sending.
                  </span>
                )}
              </div>
            </form>

            <div className="space-y-5">
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Direct Abuse Desk</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Prefer emailing directly? Send logs or DMCA notices to:
                </p>
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-3 py-2.5">
                  <a
                    href={`mailto:${ABUSE_EMAIL}`}
                    className="accent-focus-ring truncate rounded font-mono text-xs font-medium text-[var(--text-primary)] underline decoration-[var(--border-color)] underline-offset-4 hover:decoration-[var(--text-primary)]"
                  >
                    {ABUSE_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy ${ABUSE_EMAIL}`}
                    className="accent-focus-ring inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-active)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>Include for Faster Review</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {EVIDENCE_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)] opacity-80"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  Every substantiated report is reviewed against our{' '}
                  <a
                    href="/terms-of-service"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      onNavigate('/terms-of-service');
                    }}
                    className="font-semibold text-[var(--text-primary)] underline underline-offset-4"
                  >
                    Terms of Service
                  </a>
                  . Severe threats such as active attacks or malware are
                  prioritized immediately.
                </p>
                <a
                  href={HYPEBITE_BILLING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-focus-ring mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] underline decoration-[var(--border-color)] underline-offset-4 hover:decoration-[var(--text-primary)]"
                >
                  <span>Open Billing Portal</span>
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              </div>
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
