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

export interface FooterProps {
  reducedMotion: boolean;
  onSelectService: (serviceId: string) => void;
  onContactSupport: () => void;
  onNavigateSection?: (hash: string) => void;
  onNavigate?: (path: string) => void;
}

const FADE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STAR_DOTS: Array<{ left: string; top: string; size: number; opacity: number }> = [
  { left: '4%', top: '18%', size: 2, opacity: 0.45 },
  { left: '9%', top: '62%', size: 3, opacity: 0.32 },
  { left: '14%', top: '34%', size: 1.5, opacity: 0.5 },
  { left: '21%', top: '80%', size: 2, opacity: 0.28 },
  { left: '27%', top: '22%', size: 2, opacity: 0.4 },
  { left: '34%', top: '52%', size: 2.5, opacity: 0.38 },
  { left: '41%', top: '14%', size: 1.5, opacity: 0.5 },
  { left: '48%', top: '68%', size: 2, opacity: 0.34 },
  { left: '55%', top: '28%', size: 2, opacity: 0.45 },
  { left: '62%', top: '76%', size: 2.5, opacity: 0.3 },
  { left: '68%', top: '16%', size: 1.5, opacity: 0.48 },
  { left: '74%', top: '44%', size: 2, opacity: 0.4 },
  { left: '81%', top: '66%', size: 3, opacity: 0.28 },
  { left: '87%', top: '24%', size: 2, opacity: 0.45 },
  { left: '93%', top: '56%', size: 1.5, opacity: 0.42 },
  { left: '96%', top: '82%', size: 2.5, opacity: 0.3 },
  { left: '18%', top: '10%', size: 1.5, opacity: 0.36 },
  { left: '44%', top: '40%', size: 3, opacity: 0.24 },
  { left: '78%', top: '84%', size: 1.5, opacity: 0.36 },
  { left: '60%', top: '50%', size: 2, opacity: 0.3 },
];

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
  const { isLight } = useTheme();
  const navGroups = getActiveFooterNavGroups();
  const primaryGroups = navGroups.filter((g) => g.row === 'primary');
  const secondaryGroups = navGroups.filter((g) => g.row === 'secondary');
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
      } else if (onNavigate) {
        onNavigate(`/${link.href}`);
      }
    }
  };

  const renderLinkItem = (link: FooterNavLink) => {
    const linkClass = `accent-focus-ring inline-flex min-h-[28px] items-center rounded text-[14px] font-normal transition-colors duration-150 ${
      isLight
        ? 'text-[#52525b] hover:text-[#090909]'
        : 'text-[#a1a1aa] hover:text-white'
    }`;

    if (link.kind === 'external' && link.href) {
      return (
        <a
          href={link.href}
          target={link.href.startsWith('mailto:') ? undefined : '_blank'}
          rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className={linkClass}
        >
          {link.label}
        </a>
      );
    }

    if (link.kind === 'route' && link.href) {
      return (
        <a
          href={link.href}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            handleNavClick(link);
          }}
          className={linkClass}
        >
          {link.label}
        </a>
      );
    }

    if (link.kind === 'section' && link.href) {
      return (
        <a
          href={link.href.startsWith('#') ? `/${link.href}` : link.href}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            handleNavClick(link);
          }}
          className={linkClass}
        >
          {link.label}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => handleNavClick(link)}
        className={`${linkClass} cursor-pointer text-left`}
      >
        {link.label}
      </button>
    );
  };

  return (
    <footer
      className={`relative z-20 overflow-hidden border-t transition-colors duration-300 ${
        isLight
          ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909]'
          : 'border-white/[0.08] bg-[#07070c] text-white'
      }`}
    >
      {/* Animated subtle top horizon SVG line */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 4"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] w-full"
      >
        <motion.line
          x1="0"
          y1="2"
          x2="1200"
          y2="2"
          stroke={isLight ? 'rgba(9,9,9,0.22)' : 'rgba(255,255,255,0.45)'}
          strokeWidth="2"
          strokeDasharray="180 1020"
          animate={reducedMotion ? undefined : { strokeDashoffset: [1200, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Subtle twinkling starfield ambiance in Dark Mode */}
      {!isLight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 50% at 50% 0%, rgba(120, 119, 198, 0.1) 0%, transparent 100%)',
            }}
          />
          {STAR_DOTS.map((star, idx) => (
            <span
              key={idx}
              className="hb-star-twinkle absolute rounded-full bg-white"
              style={
                {
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  '--twinkle-dur': `${3.2 + (idx % 5) * 0.85}s`,
                  '--twinkle-delay': `${(idx % 7) * 0.45}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: reducedMotion ? 0.15 : 0.42,
          ease: FADE_EASE,
        }}
        className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pb-12 lg:pt-20"
      >
        <nav aria-label="Footer navigation">
          {/* Primary 4-column row matching screenshot */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-11 md:grid-cols-4 lg:gap-x-12">
            {primaryGroups.map((group) => (
              <div key={group.id}>
                <h2
                  className={`font-display text-[14.5px] font-bold tracking-tight ${
                    isLight ? 'text-[#090909]' : 'text-white'
                  }`}
                >
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.id}>{renderLinkItem(link)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Secondary 2-column row aligned under columns 1 & 2 */}
          {secondaryGroups.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-11 md:grid-cols-4 lg:gap-x-12">
              {secondaryGroups.map((group) => (
                <div key={group.id}>
                  <h2
                    className={`font-display text-[14.5px] font-bold tracking-tight ${
                      isLight ? 'text-[#090909]' : 'text-white'
                    }`}
                  >
                    {group.heading}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.id}>{renderLinkItem(link)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </nav>

        {/* Bottom brand / metadata / back-to-top bar */}
        <div
          className={`mt-16 flex flex-col gap-5 border-t pt-7 sm:flex-row sm:items-center sm:justify-between ${
            isLight ? 'border-[#e4e4e7]' : 'border-white/[0.08]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToTop();
              }}
              className="accent-focus-ring inline-flex items-center gap-2.5 rounded-md"
              aria-label="Hypebite home"
            >
              <img
                src={FOOTER_BRAND.logoSrc}
                alt={FOOTER_BRAND.logoAlt}
                width={26}
                height={25}
                loading="lazy"
                decoding="async"
                className="h-6 w-auto shrink-0 select-none object-contain"
              />
              <span className="font-display text-[15px] font-extrabold tracking-tight">
                {FOOTER_BRAND.name}
              </span>
            </a>

            <span
              className={`text-[13px] ${
                isLight ? 'text-[#71717a]' : 'text-[#71717a]'
              }`}
            >
              &copy; {currentYear} Hypebite. All rights reserved.
            </span>

            <span
              className={`hidden text-[13px] sm:inline ${
                isLight ? 'text-[#71717a]' : 'text-[#71717a]'
              }`}
            >
              {FOOTER_BRAND.locations}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.length > 0 && (
              <div
                aria-label="Hypebite social channels"
                className="flex items-center gap-1.5"
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`accent-focus-ring inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                      isLight
                        ? 'text-[#52525b] hover:text-[#090909]'
                        : 'text-[#a1a1aa] hover:text-white'
                    }`}
                  >
                    <SocialIcon platform={social.id} />
                  </a>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('hypebite:open-consent'))}
              className={`accent-focus-ring rounded-lg px-2 py-1.5 text-[12px] font-medium transition-colors ${
                isLight
                  ? 'text-[#52525b] hover:bg-[#e4e4e7]/60 hover:text-[#090909]'
                  : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              Cookie Settings
            </button>

            <button
              type="button"
              onClick={handleScrollToTop}
              className={`accent-focus-ring group inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                isLight
                  ? 'text-[#52525b] hover:bg-[#e4e4e7]/60 hover:text-[#090909]'
                  : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <ArrowUp
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  reducedMotion ? '' : 'group-hover:-translate-y-0.5'
                }`}
                aria-hidden="true"
              />
              <span>Top</span>
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
