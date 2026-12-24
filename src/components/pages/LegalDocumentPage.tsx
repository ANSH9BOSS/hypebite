import {
  Activity,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Cookie,
  CreditCard,
  ExternalLink,
  FileText,
  Gauge,
  Lock,
  Mail,
  MessageSquare,
  Receipt,
  RotateCcw,
  ShieldCheck,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HYPEBITE_BILLING_URL, HYPEBITE_STATUS_URL } from '../../config/contact';
import {
  BILLING_POLICY_DOC,
  LEGAL_DOCUMENTS,
  PRIVACY_POLICY_DOC,
  REFUND_POLICY_DOC,
  SLA_DOC,
  TERMS_OF_SERVICE_DOC,
  type LegalCardIconId,
  type LegalDocId,
  type LegalDocumentConfig,
  type LegalHighlightCard,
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
  sla: Gauge,
  billing: Receipt,
  refund: RotateCcw,
};

const CARD_ICONS: Record<LegalCardIconId, typeof User> = {
  user: User,
  'credit-card': CreditCard,
  activity: Activity,
  cookie: Cookie,
  clock: Clock,
  message: MessageSquare,
  mail: Mail,
  shield: ShieldCheck,
};

function HighlightCardsGrid({
  cards,
  columns = 2,
}: {
  cards: LegalHighlightCard[];
  columns?: 2 | 3;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 ${
        columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
      }`}
    >
      {cards.map((card) => {
        const Icon = CARD_ICONS[card.icon];
        return (
          <div
            key={card.id}
            className="flex flex-col rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              {card.badge && (
                <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                  {card.badge}
                </span>
              )}
            </div>
            <h3 className="font-display mt-3.5 text-base font-bold tracking-tight text-[var(--text-primary)]">
              {card.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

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
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.12 : 0.3,
                ease: REVEAL_EASE,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
            >
              <DocIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{doc.eyebrow}</span>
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
              {doc.title}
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
              {doc.summary}
            </motion.p>

            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.12 : 0.3,
                delay: isReducedMotion ? 0 : 0.08,
                ease: REVEAL_EASE,
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{doc.effectiveLabel}</span>
            </motion.div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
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
            initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: isReducedMotion ? 0.14 : 0.34,
              delay: isReducedMotion ? 0 : 0.08,
              ease: REVEAL_EASE,
            }}
            className="mt-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6"
          >
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {doc.notice}
            </p>
          </motion.div>

          {doc.introCards && doc.introCards.length > 0 && (
            <section className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7">
              {doc.introCardsTitle && (
                <h2 className="font-display mb-4 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {doc.introCardsTitle}
                </h2>
              )}
              <HighlightCardsGrid cards={doc.introCards} columns={2} />
            </section>
          )}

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
                    className="accent-focus-ring flex items-baseline gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                  >
                    {section.number && (
                      <span className="font-mono text-[10px] opacity-60">
                        {section.number}
                      </span>
                    )}
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </aside>

            <div className="space-y-5">
              {doc.sections.map((section) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  initial={
                    isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: isReducedMotion ? 0.12 : 0.32,
                    ease: REVEAL_EASE,
                  }}
                  className="scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3">
                    {section.number && (
                      <span className="font-mono mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[11px] font-bold text-[var(--text-muted)]">
                        {section.number}
                      </span>
                    )}
                    <h2
                      id={`${section.id}-heading`}
                      className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]"
                    >
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-3 space-y-3 text-sm leading-[1.7] text-[var(--text-secondary)] sm:text-[15px]">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.cards && section.cards.length > 0 && (
                    <div className="mt-5">
                      <HighlightCardsGrid cards={section.cards} columns={3} />
                    </div>
                  )}

                  {section.table && (
                    <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--border-color)]">
                      <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border-color)] bg-[var(--bg-elevated)]">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-semibold text-[var(--text-primary)]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-color)]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors hover:bg-[var(--surface-hover)]"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 ${
                                    cIdx === 0
                                      ? 'font-medium text-[var(--text-primary)]'
                                      : 'text-[var(--text-secondary)]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 border-t border-[var(--border-color)] pt-4">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          {section.bulletStyle === 'check' ? (
                            <Check
                              aria-hidden="true"
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--text-primary)] opacity-80"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]"
                            />
                          )}
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div className="mt-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {section.callout}
                    </div>
                  )}
                </motion.section>
              ))}

              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Questions About This Policy?
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Reach out to the Hypebite team, review live status updates,
                    or manage active invoices in the billing portal.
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

                  {doc.id === 'sla' ? (
                    <a
                      href={HYPEBITE_STATUS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="accent-focus-ring inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-active)]"
                    >
                      <span>Status Page</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <a
                      href={HYPEBITE_BILLING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="accent-focus-ring inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-active)]"
                    >
                      <span>Billing Portal</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  )}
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

export function SlaPage(props: LegalPageProps) {
  return <LegalDocumentView doc={SLA_DOC} {...props} />;
}

export function BillingPolicyPage(props: LegalPageProps) {
  return <LegalDocumentView doc={BILLING_POLICY_DOC} {...props} />;
}

export function RefundPolicyPage(props: LegalPageProps) {
  return <LegalDocumentView doc={REFUND_POLICY_DOC} {...props} />;
}
