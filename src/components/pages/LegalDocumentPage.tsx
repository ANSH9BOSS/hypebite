import {
  ChevronRight,
  ExternalLink,
  FileText,
  Lock,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HYPEBITE_BILLING_URL } from '../../config/contact';
import {
  LEGAL_DOCUMENTS,
  PRIVACY_POLICY_DOC,
  REFUND_POLICY_DOC,
  TERMS_OF_SERVICE_DOC,
  type LegalDocId,
  type LegalDocumentConfig,
} from '../../config/legal';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';

export interface LegalPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DOC_ICONS: Record<LegalDocId, typeof FileText> = {
  terms: FileText,
  privacy: Lock,
  refund: RotateCcw,
};

function LegalDocumentView({
  doc,
  currentPath,
  onNavigate,
}: LegalPageProps & { doc: LegalDocumentConfig }) {
  const { isDark } = useTheme();
  const { isReducedMotion } = useHostingHeroContext();
  const DocIcon = DOC_ICONS[doc.id];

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
            <ChevronRight
              className="h-3.5 w-3.5 opacity-60"
              aria-hidden="true"
            />
            <span className="text-[var(--text-primary)]">
              {doc.breadcrumbLabel}
            </span>
          </nav>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.14 : 0.42,
                ease: REVEAL_EASE,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
            >
              <DocIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{doc.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.16 : 0.5,
                delay: isReducedMotion ? 0 : 0.05,
                ease: REVEAL_EASE,
              }}
              className="font-display mt-4 text-[clamp(2.1rem,4.4vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
            >
              {doc.title}
            </motion.h1>

            <motion.p
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.16 : 0.48,
                delay: isReducedMotion ? 0 : 0.1,
                ease: REVEAL_EASE,
              }}
              className="mt-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
            >
              {doc.summary}
            </motion.p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {LEGAL_DOCUMENTS.map((item) => {
              const Icon = DOC_ICONS[item.id];
              const isCurrent = item.id === doc.id;
              return (
                <a
                  key={item.id}
                  href={item.route}
                  onClick={(e) => {
                    if (
                      e.metaKey ||
                      e.ctrlKey ||
                      e.shiftKey ||
                      e.altKey ||
                      e.button === 1
                    ) {
                      return;
                    }
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`accent-focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-[var(--text-primary)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.breadcrumbLabel}</span>
                </a>
              );
            })}
          </div>

          <motion.div
            initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: isReducedMotion ? 0.16 : 0.48,
              delay: isReducedMotion ? 0 : 0.14,
              ease: REVEAL_EASE,
            }}
            className="mt-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6"
          >
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {doc.notice}
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
            <aside
              aria-label="Policy sections"
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 lg:sticky lg:top-24"
            >
              <p className="px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                On This Page
              </p>
              <nav className="mt-2.5 flex flex-col gap-1">
                {doc.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(section.id)?.scrollIntoView({
                        behavior: isReducedMotion ? 'auto' : 'smooth',
                        block: 'start',
                      });
                    }}
                    className="accent-focus-ring rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="space-y-5">
              {doc.sections.map((section, idx) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  initial={
                    isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: isReducedMotion ? 0.14 : 0.42,
                    delay: isReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                    ease: REVEAL_EASE,
                  }}
                  className="scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]"
                  >
                    {section.title}
                  </h2>

                  <div className="mt-3 space-y-3 text-sm leading-[1.7] text-[var(--text-secondary)] sm:text-[15px]">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 border-t border-[var(--border-color)] pt-4">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.section>
              ))}

              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Questions About This Policy?
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Reach out to the Hypebite team or manage active invoices in
                    the billing portal.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="/contact"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                        return;
                      }
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="accent-focus-ring inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Contact Us</span>
                  </a>

                  <a
                    href={HYPEBITE_BILLING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-focus-ring inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-active)]"
                  >
                    <span>Billing Portal</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </div>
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

export function TermsOfServicePage(props: LegalPageProps) {
  return <LegalDocumentView doc={TERMS_OF_SERVICE_DOC} {...props} />;
}

export function PrivacyPolicyPage(props: LegalPageProps) {
  return <LegalDocumentView doc={PRIVACY_POLICY_DOC} {...props} />;
}

export function RefundPolicyPage(props: LegalPageProps) {
  return <LegalDocumentView doc={REFUND_POLICY_DOC} {...props} />;
}
