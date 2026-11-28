import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FOOTER_BRAND,
  getActiveFooterNavGroups,
  getActiveSocialLinks,
  type FooterNavLink,
  type FooterSocialPlatform,
} from '../config/footer';
import { useTheme } from '../context/ThemeContext';
import HalftoneWordmarkFooter from './ui/halftone-wordmark-footer';

export interface FooterProps {
  reducedMotion: boolean;
  onSelectService: (serviceId: string) => void;
  onContactSupport: () => void;
  onNavigateSection?: (hash: string) => void;
  onNavigate?: (path: string) => void;
}

const FADE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function SocialIcon({ platform }: { platform: FooterSocialPlatform }) {
  switch (platform) {
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
          <path d="M20.32 4.37a19.8 19.8 0 0 0-4.9-1.52.07.07 0 0 0-.08.04c-.21.37-.44.86-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.89 1.52.07.07 0 0 0-.03.03C.53 9.04-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.08.08 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.08.08 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.89.08.08 0 0 0-.04.11c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.87 5.87 0 0 0-2.12 1.38A5.87 5.87 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.39 2.12a5.87 5.87 0 0 0 2.12 1.39c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.87 5.87 0 0 0 2.12-1.39 5.87 5.87 0 0 0 1.39-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.87 5.87 0 0 0-1.39-2.12A5.87 5.87 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84ZM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4Zm7.85-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
  }
}

export function Footer({
  reducedMotion,
  onSelectService,
  onContactSupport,
  onNavigateSection,
  onNavigate,
}: FooterProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const navGroups = getActiveFooterNavGroups();
  const socialLinks = getActiveSocialLinks();
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleNavClick = (link: FooterNavLink) => {
    if (link.kind === 'service' && link.serviceId) {
      onSelectService(link.serviceId);
      return;
    }

    if (link.kind === 'route' && link.href) {
      if (onNavigate) {
        onNavigate(link.href);
      } else {
        window.history.pushState({}, '', link.href);
        window.dispatchEvent(new PopStateEvent('popstate'));
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (link.kind === 'support') {
      onContactSupport();
      return;
    }

    if (link.kind === 'section' && link.href?.startsWith('#')) {
      const target = document.getElementById(link.href.slice(1));
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      } else if (onNavigateSection) {
        onNavigateSection(link.href);
      }
    }
  };

  return (
    <HalftoneWordmarkFooter
      wordmark="hypebite"
      height="620px"
      dotGap={6}
      radius={80}
      crop={0.22}
      grain={0.45}
      interactive={!reducedMotion}
      fontFamily='"Bricolage Grotesque", "Plus Jakarta Sans", system-ui, sans-serif'
      monoFamily='"JetBrains Mono", ui-monospace, monospace'
      palette={
        isLight
          ? { background: '#f5f6f8', ink: '#14171f', warm: '#059669' }
          : { background: '#090a0d', ink: '#e8ecf2', warm: '#34d399' }
      }
      className="z-20 border-t border-[var(--border-color)]"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: reducedMotion ? 0.15 : 0.45,
          ease: FADE_EASE,
        }}
        className="mx-auto max-w-7xl px-5 pb-40 pt-16 sm:px-8 sm:pb-48 lg:px-12 lg:pb-56 lg:pt-20"
      >
        <div className="mb-10 lg:mb-12">
          <button
            type="button"
            onClick={handleScrollToTop}
            className="accent-focus-ring group inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-md py-1.5 pr-2 text-[14.5px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
          >
            <ArrowUp
              className={`h-4 w-4 text-[var(--text-muted)] transition-all duration-200 group-hover:text-[var(--text-primary)] ${
                reducedMotion ? '' : 'group-hover:-translate-y-0.5'
              }`}
              aria-hidden="true"
            />
            <span>Go to top</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-x-16">
          <div className="max-w-sm">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToTop();
              }}
              className="accent-focus-ring inline-flex items-center gap-3.5 rounded-md py-1"
              aria-label="Hypebite home"
            >
              <img
                src={FOOTER_BRAND.logoSrc}
                alt={FOOTER_BRAND.logoAlt}
                width={44}
                height={43}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto shrink-0 select-none object-contain"
              />
              <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {FOOTER_BRAND.name}
              </span>
            </a>

            {socialLinks.length > 0 && (
              <div
                aria-label="Hypebite social channels"
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`accent-focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--text-secondary)] transition-all duration-200 hover:text-[var(--text-primary)] ${
                      reducedMotion ? '' : 'hover:-translate-y-0.5'
                    }`}
                  >
                    <SocialIcon platform={social.id} />
                  </a>
                ))}
              </div>
            )}

            <p className="mt-5 text-[14.5px] leading-[1.68] text-[var(--text-secondary)]">
              {FOOTER_BRAND.description}
            </p>
          </div>

          {navGroups.length > 0 && (
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-1 gap-x-10 gap-y-11 min-[420px]:grid-cols-2 md:grid-cols-3"
            >
              {navGroups.map((group) => (
                <div key={group.id}>
                  <h2 className="font-display text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
                    {group.heading}
                  </h2>

                  <ul className="mt-4 space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.id}>
                        {link.kind === 'external' && link.href ? (
                          <a
                            href={link.href}
                            target={
                              link.href.startsWith('mailto:')
                                ? undefined
                                : '_blank'
                            }
                            rel={
                              link.href.startsWith('mailto:')
                                ? undefined
                                : 'noopener noreferrer'
                            }
                            className="accent-focus-ring inline-flex min-h-[32px] items-center rounded text-[15px] font-normal text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                          >
                            {link.label}
                          </a>
                        ) : link.kind === 'route' && link.href ? (
                          <a
                            href={link.href}
                            onClick={(e) => {
                              if (
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey
                              ) {
                                return;
                              }
                              e.preventDefault();
                              handleNavClick(link);
                            }}
                            className="accent-focus-ring inline-flex min-h-[32px] items-center rounded text-[15px] font-normal text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                          >
                            {link.label}
                          </a>
                        ) : link.kind === 'section' && link.href ? (
                          <a
                            href={link.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavClick(link);
                            }}
                            className="accent-focus-ring inline-flex min-h-[32px] items-center rounded text-[15px] font-normal text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleNavClick(link)}
                            className="accent-focus-ring inline-flex min-h-[32px] cursor-pointer items-center rounded text-left text-[15px] font-normal text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
                          >
                            {link.label}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-color)] pt-7 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center lg:mt-16">
          <p>&copy; {currentYear} Hypebite. All rights reserved.</p>
          <p className="text-[var(--text-secondary)]">
            {FOOTER_BRAND.closingStatement}
          </p>
        </div>
      </motion.div>
    </HalftoneWordmarkFooter>
  );
}
