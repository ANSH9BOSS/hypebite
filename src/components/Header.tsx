import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  Activity,
  ChevronDown,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Lock,
  Mail,
  Menu,
  RotateCcw,
  ShieldCheck,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HYPEBITE_BILLING_URL,
  HYPEBITE_PANEL_URL,
  HYPEBITE_STATUS_URL,
} from '../config/contact';
import {
  DISCORD_BOT_PLANS,
  preloadDiscordBotNavBanners,
} from '../config/discordBotPlans';
import {
  MINECRAFT_PLANS,
  preloadMinecraftPlanNavBanners,
} from '../config/minecraftPlans';
import { VPS_PLANS, preloadVpsNavBanners } from '../config/vpsPlans';
import { useHostingHeroContext } from './DynamicThemeProvider';
import { ThemeSwitcher } from './ThemeSwitcher';

export interface HeaderProps {
  currentPath?: string;
  onNavigate?: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
  onOpenActionModal: () => void;
}

type MegaMenuCategory = 'minecraft' | 'discord-bot' | 'vps' | 'more';

export interface MoreNavItem {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

const MORE_NAV_ITEMS: MoreNavItem[] = [
  {
    id: 'control-panel',
    label: 'Control Panel',
    description: 'Manage your hosting services.',
    href: HYPEBITE_PANEL_URL,
    icon: LayoutDashboard,
    external: true,
  },
  {
    id: 'billing',
    label: 'Billing',
    description: 'Manage payments and services.',
    href: HYPEBITE_BILLING_URL,
    icon: Wallet,
    external: true,
  },
  {
    id: 'status-page',
    label: 'Status Page',
    description: 'Check live service and network status.',
    href: HYPEBITE_STATUS_URL,
    icon: Activity,
    external: true,
  },
  {
    id: 'ddos-protection',
    label: 'DDoS Protection',
    description: 'Explore network-level attack mitigation.',
    href: '/ddos-protection',
    icon: ShieldCheck,
    external: false,
  },
  {
    id: 'teams',
    label: 'Teams',
    description: 'Meet the people behind Hypebite.',
    href: '/teams',
    icon: Users,
    external: false,
  },
  {
    id: 'contact',
    label: 'Contact',
    description: 'Connect with our team.',
    href: '/contact',
    icon: Mail,
    external: false,
  },
  {
    id: 'terms-of-service',
    label: 'Terms of Service',
    description: 'Service rules, acceptable use, and terms.',
    href: '/terms-of-service',
    icon: FileText,
    external: false,
  },
  {
    id: 'privacy-policy',
    label: 'Privacy Policy',
    description: 'How Hypebite collects and handles data.',
    href: '/privacy-policy',
    icon: Lock,
    external: false,
  },
  {
    id: 'refund-policy',
    label: 'Refund Policy',
    description: 'Eligibility and refund review guidelines.',
    href: '/refund-policy',
    icon: RotateCcw,
    external: false,
  },
];

const DROPDOWN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_SOLID_THRESHOLD_PX = 12;

interface MegaMenuBannerCardProps {
  id: string;
  name: string;
  ariaLabel: string;
  navBannerSrc: string;
  fallbackBannerSrc: string;
  bannerWidth: number;
  bannerHeight: number;
  restBorder: string;
  hoverBorder: string;
  hoverGlow: string;
  overlayLabel?: string;
  overlayWidthClass?: string;
  overlayDesktopTextClass?: string;
  hoverTextHex?: string;
  externalHref?: string | null;
  internalHref?: string | null;
  index: number;
  reducedMotion: boolean;
  sizeClass: string;
  variant: 'desktop' | 'mobile';
  itemRef?: (el: HTMLElement | null) => void;
  onActivate: (e: ReactMouseEvent<HTMLElement>) => void;
  onKeyDown?: (e: ReactKeyboardEvent<HTMLElement>) => void;
}

function MegaMenuBannerCard({
  name,
  ariaLabel,
  navBannerSrc,
  fallbackBannerSrc,
  bannerWidth,
  bannerHeight,
  restBorder,
  hoverBorder,
  hoverGlow,
  overlayLabel,
  overlayWidthClass = 'w-[56%]',
  overlayDesktopTextClass = 'text-[clamp(1.1rem,1.45vw,1.42rem)]',
  hoverTextHex,
  externalHref,
  internalHref,
  index,
  reducedMotion,
  sizeClass,
  variant,
  itemRef,
  onActivate,
  onKeyDown,
}: MegaMenuBannerCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [src, setSrc] = useState(navBannerSrc);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setSrc(navBannerSrc);
  }, [navBannerSrc]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const activeBorder = isHovered ? hoverBorder : restBorder;
  const activeShadow = isHovered
    ? hoverGlow
    : '0 10px 24px -14px rgba(0, 0, 0, 0.85)';

  const sharedMotionProps = {
    'aria-label': ariaLabel,
    onClick: onActivate,
    onKeyDown,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocus: () => setIsHovered(true),
    onBlur: () => setIsHovered(false),
    initial: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: variant === 'desktop' ? 8 : 6 },
    animate: { opacity: 1, y: 0 },
    exit: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: variant === 'desktop' ? -4 : -2 },
    transition: {
      duration: reducedMotion ? 0.12 : 0.24,
      delay: reducedMotion ? 0 : index * 0.06,
      ease: DROPDOWN_EASE,
    },
    style: {
      borderColor: activeBorder,
      boxShadow: activeShadow,
    },
    className: `accent-focus-ring group relative block cursor-pointer overflow-hidden rounded-[12px] border bg-[#12151f] text-left transition-[transform,border-color,box-shadow] duration-250 ease-out will-change-transform ${sizeClass} ${
      reducedMotion ? '' : 'hover:-translate-y-1 focus-visible:-translate-y-1'
    }`,
  };

  const innerContent = (
    <>
      <img
        ref={imgRef}
        src={src}
        alt={overlayLabel ? '' : name}
        aria-hidden={overlayLabel ? true : undefined}
        width={bannerWidth}
        height={bannerHeight}
        loading="eager"
        decoding="async"
        draggable={false}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          if (src !== fallbackBannerSrc) {
            setSrc(fallbackBannerSrc);
          }
        }}
        className={`block aspect-[3/1] w-full select-none object-cover transition-[transform,opacity,filter] duration-300 ease-out will-change-transform ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${
          reducedMotion
            ? ''
            : 'group-hover:scale-[1.04] group-hover:brightness-[1.08] group-focus-visible:scale-[1.04] group-focus-visible:brightness-[1.08]'
        }`}
      />

      {overlayLabel && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(8, 12, 20, 0.92) 0%, rgba(8, 12, 20, 0.72) 48%, rgba(8, 12, 20, 0.14) 100%)',
            }}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 pr-2 sm:pl-5 ${overlayWidthClass}`}
          >
            <span
              className={`font-display font-extrabold leading-[1.1] tracking-tight transition-colors duration-250 ${
                variant === 'desktop'
                  ? overlayDesktopTextClass
                  : 'text-[1.25rem] sm:text-[1.4rem]'
              }`}
              style={{
                color: isHovered && hoverTextHex ? hoverTextHex : '#ffffff',
                textShadow:
                  '0 2px 14px rgba(0, 0, 0, 0.92), 0 1px 3px rgba(0, 0, 0, 0.95)',
              }}
            >
              {overlayLabel}
            </span>
          </span>
        </>
      )}
    </>
  );

  if (externalHref) {
    return (
      <motion.a
        ref={itemRef as (el: HTMLAnchorElement | null) => void}
        href={externalHref}
        target="_blank"
        rel="noopener noreferrer"
        {...sharedMotionProps}
      >
        {innerContent}
      </motion.a>
    );
  }

  if (internalHref) {
    return (
      <motion.a
        ref={itemRef as (el: HTMLAnchorElement | null) => void}
        href={internalHref}
        {...sharedMotionProps}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={itemRef as (el: HTMLButtonElement | null) => void}
      type="button"
      {...sharedMotionProps}
    >
      {innerContent}
    </motion.button>
  );
}

export function Header({
  currentPath = '/',
  onNavigate,
  onOpenActionModal,
}: HeaderProps) {
  const { services, activeService, selectById, isReducedMotion } =
    useHostingHeroContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState<MegaMenuCategory | null>(
    null
  );
  const [openMobileCategory, setOpenMobileCategory] =
    useState<MegaMenuCategory | null>('minecraft');
  const [isScrolled, setIsScrolled] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.scrollY > SCROLL_SOLID_THRESHOLD_PX
      : false
  );

  const headerRef = useRef<HTMLElement | null>(null);
  const triggerRefs = useRef<
    Record<MegaMenuCategory, HTMLButtonElement | null>
  >({
    minecraft: null,
    'discord-bot': null,
    vps: null,
    more: null,
  });
  const desktopCardRefs = useRef<Array<HTMLElement | null>>([]);
  const closeTimerRef = useRef<number | null>(null);
  const openedByHoverRef = useRef<{ category: MegaMenuCategory; at: number } | null>(
    null
  );

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDesktopMenu = useCallback(
    (category: MegaMenuCategory, viaHover = false) => {
      clearCloseTimer();
      if (viaHover) {
        openedByHoverRef.current = { category, at: performance.now() };
      }
      setOpenMegaMenu(category);
    },
    [clearCloseTimer]
  );

  const scheduleDesktopClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
      openedByHoverRef.current = null;
    }, 140);
  }, [clearCloseTimer]);

  const closeDesktopMenuImmediately = useCallback(() => {
    clearCloseTimer();
    setOpenMegaMenu(null);
    openedByHoverRef.current = null;
  }, [clearCloseTimer]);

  useEffect(() => {
    preloadMinecraftPlanNavBanners();
    preloadDiscordBotNavBanners();
    preloadVpsNavBanners();
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!openMegaMenu) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node | null)
      ) {
        closeDesktopMenuImmediately();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const lastCategory = openMegaMenu;
        closeDesktopMenuImmediately();
        triggerRefs.current[lastCategory]?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, {
      passive: true,
    });
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openMegaMenu, closeDesktopMenuImmediately]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncScroll = () => {
      const nextScrolled = window.scrollY > SCROLL_SOLID_THRESHOLD_PX;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncScroll);
  }, [currentPath]);

  useEffect(() => {
    closeDesktopMenuImmediately();
    setMobileMenuOpen(false);
  }, [currentPath, closeDesktopMenuImmediately]);

  const isHomePage = currentPath === '/';
  const isMoreRoute =
    currentPath === '/ddos-protection' ||
    currentPath === '/teams' ||
    currentPath === '/contact' ||
    currentPath === '/terms-of-service' ||
    currentPath === '/privacy-policy' ||
    currentPath === '/refund-policy';
  const isSolidSurface =
    !isHomePage || isScrolled || Boolean(openMegaMenu) || mobileMenuOpen;
  const overDarkHero = isHomePage && !isSolidSurface;

  const handleSelectService = (id: string) => {
    closeDesktopMenuImmediately();
    setMobileMenuOpen(false);
    if (!isHomePage && onNavigate) {
      onNavigate('/', { serviceId: id });
      return;
    }
    selectById(id);
  };

  const handlePlanBannerSelect = (
    e: ReactMouseEvent<HTMLElement>,
    serviceId: MegaMenuCategory,
    readyRoute?: string | null
  ) => {
    if (readyRoute && onNavigate) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) {
        return;
      }
      e.preventDefault();
      closeDesktopMenuImmediately();
      setMobileMenuOpen(false);
      onNavigate(readyRoute);
      return;
    }
    e.preventDefault();
    handleSelectService(serviceId);
  };

  const handleTriggerClick = (category: MegaMenuCategory) => {
    clearCloseTimer();
    if (category === 'more') {
      openedByHoverRef.current = null;
      setOpenMegaMenu((prev) => (prev === 'more' ? null : 'more'));
      return;
    }

    const justOpenedByHover =
      openedByHoverRef.current &&
      openedByHoverRef.current.category === category &&
      performance.now() - openedByHoverRef.current.at < 350;

    if (justOpenedByHover) {
      openedByHoverRef.current = null;
      if (!isHomePage && onNavigate) {
        onNavigate('/', { serviceId: category });
      } else {
        selectById(category);
      }
      return;
    }

    setOpenMegaMenu((prev) => (prev === category ? null : category));
  };

  const handleTriggerKeyDown = (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    category: MegaMenuCategory
  ) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      openDesktopMenu(category, false);
      window.requestAnimationFrame(() => {
        desktopCardRefs.current[0]?.focus();
      });
    } else if (e.key === 'Escape' && openMegaMenu === category) {
      e.preventDefault();
      closeDesktopMenuImmediately();
    }
  };

  const handleCardKeyDown = (
    e: ReactKeyboardEvent<HTMLElement>,
    idx: number,
    total: number,
    category: MegaMenuCategory
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      desktopCardRefs.current[(idx + 1) % total]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      desktopCardRefs.current[(idx - 1 + total) % total]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      desktopCardRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      desktopCardRefs.current[total - 1]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeDesktopMenuImmediately();
      triggerRefs.current[category]?.focus();
    }
  };

  const isMegaMenuService = (id: string): id is MegaMenuCategory =>
    id === 'minecraft' || id === 'discord-bot' || id === 'vps';

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out ${
          isSolidSurface
            ? 'border-[var(--border-color)] bg-[var(--nav-solid-bg)] shadow-[var(--shadow-nav)] backdrop-blur-md'
            : 'border-transparent bg-transparent shadow-none'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            closeDesktopMenuImmediately();
            setMobileMenuOpen(false);
            if (!isHomePage && onNavigate) {
              onNavigate('/', { serviceId: services[0]?.id ?? 'minecraft' });
              return;
            }
            selectById(services[0]?.id ?? 'minecraft');
            window.scrollTo({
              top: 0,
              behavior: isReducedMotion ? 'auto' : 'smooth',
            });
          }}
          className="accent-focus-ring group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md py-1"
          aria-label="Hypebite home"
        >
          <img
            src="/assets/optimized/hypebite-logo.webp"
            alt="Hypebite logo"
            width={36}
            height={35}
            decoding="async"
            fetchPriority="high"
            className="h-9 w-auto shrink-0 select-none object-contain"
          />
          <span
            className={`font-display text-xl font-bold tracking-tight transition-colors duration-200 ${
              overDarkHero ? 'text-[#ffffff]' : 'text-[var(--text-primary)]'
            }`}
          >
            Hypebite
          </span>
        </a>

        <nav
          aria-label="Hosting services"
          className="hidden items-center gap-7 md:flex"
        >
          {services.map((service) => {
            const isActive = isMoreRoute
              ? false
              : currentPath.startsWith('/minecraft')
                ? service.id === 'minecraft'
                : currentPath.startsWith('/discord-bots') ||
                    currentPath.startsWith('/hosting/discord-bots')
                  ? service.id === 'discord-bot'
                  : currentPath.startsWith('/vps') ||
                      currentPath.startsWith('/hosting/vps')
                    ? service.id === 'vps'
                    : service.id === activeService.id;

            const activeTextClass = overDarkHero
              ? 'text-[#ffffff]'
              : 'text-[var(--text-primary)]';
            const idleTextClass = overDarkHero
              ? 'text-white/75 hover:text-[#ffffff]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]';
            const underlineClass = overDarkHero
              ? 'bg-[#ffffff]'
              : 'bg-[var(--text-primary)]';

            if (isMegaMenuService(service.id)) {
              const category: MegaMenuCategory = service.id;
              const isOpen = openMegaMenu === category;

              return (
                <div
                  key={service.id}
                  className="relative flex h-20 items-center"
                  onMouseEnter={() => openDesktopMenu(category, true)}
                  onMouseLeave={scheduleDesktopClose}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[category] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls="hosting-mega-menu"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleTriggerClick(category)}
                    onKeyDown={(e) => handleTriggerKeyDown(e, category)}
                    className={`accent-focus-ring relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
                      isActive || isOpen ? activeTextClass : idleTextClass
                    }`}
                  >
                    <span>{service.navLabel}</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        duration: isReducedMotion ? 0.1 : 0.22,
                        ease: DROPDOWN_EASE,
                      }}
                      className="inline-flex items-center"
                    >
                      <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                    </motion.span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-underline"
                        className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${underlineClass}`}
                        transition={
                          isReducedMotion
                            ? { duration: 0.1 }
                            : { type: 'spring', stiffness: 360, damping: 32 }
                        }
                      />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <button
                key={service.id}
                type="button"
                onMouseEnter={closeDesktopMenuImmediately}
                onClick={() => handleSelectService(service.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`accent-focus-ring relative shrink-0 cursor-pointer whitespace-nowrap py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
                  isActive ? activeTextClass : idleTextClass
                }`}
              >
                {service.navLabel}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${underlineClass}`}
                    transition={
                      isReducedMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 360, damping: 32 }
                    }
                  />
                )}
              </button>
            );
          })}

          <div
            className="relative flex h-20 items-center"
            onMouseEnter={() => openDesktopMenu('more', true)}
            onMouseLeave={scheduleDesktopClose}
          >
            <button
              ref={(el) => {
                triggerRefs.current.more = el;
              }}
              type="button"
              aria-expanded={openMegaMenu === 'more'}
              aria-haspopup="true"
              aria-controls="hosting-mega-menu"
              aria-current={isMoreRoute ? 'true' : undefined}
              onClick={() => handleTriggerClick('more')}
              onKeyDown={(e) => handleTriggerKeyDown(e, 'more')}
              className={`accent-focus-ring relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
                openMegaMenu === 'more' || isMoreRoute
                  ? overDarkHero
                    ? 'text-[#ffffff]'
                    : 'text-[var(--text-primary)]'
                  : overDarkHero
                    ? 'text-white/75 hover:text-[#ffffff]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>More</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: openMegaMenu === 'more' ? 180 : 0 }}
                transition={{
                  duration: isReducedMotion ? 0.1 : 0.22,
                  ease: DROPDOWN_EASE,
                }}
                className="inline-flex items-center"
              >
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </motion.span>
              {isMoreRoute && (
                <motion.span
                  layoutId="header-active-underline"
                  className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${
                    overDarkHero ? 'bg-[#ffffff]' : 'bg-[var(--text-primary)]'
                  }`}
                  transition={
                    isReducedMotion
                      ? { duration: 0.1 }
                      : { type: 'spring', stiffness: 360, damping: 32 }
                  }
                />
              )}
            </button>
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeSwitcher
            overDarkHero={overDarkHero}
            reducedMotion={isReducedMotion}
          />

          <button
            type="button"
            onClick={() => {
              closeDesktopMenuImmediately();
              onOpenActionModal();
            }}
            className={`accent-focus-ring hidden cursor-pointer whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 md:inline-flex md:items-center ${
              overDarkHero
                ? 'border-white/20 bg-white/[0.08] text-[#ffffff] hover:border-white/35 hover:bg-white/[0.15]'
                : 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90'
            }`}
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`accent-focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors md:hidden ${
              overDarkHero
                ? 'border-white/18 bg-white/[0.08] text-[#ffffff] hover:bg-white/15'
                : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
            }`}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMegaMenu && (
          <motion.div
            id="hosting-mega-menu"
            role="region"
            aria-label={
              openMegaMenu === 'minecraft'
                ? 'Minecraft Hosting plans'
                : openMegaMenu === 'discord-bot'
                  ? 'Discord Bot Hosting plans'
                  : openMegaMenu === 'vps'
                    ? 'VPS Hosting options'
                    : 'More options'
            }
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleDesktopClose}
            initial={
              isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: isReducedMotion ? 0.12 : 0.24,
              ease: DROPDOWN_EASE,
            }}
            className="absolute inset-x-0 top-full z-50 hidden w-full border-y border-[var(--border-color)] bg-[var(--dropdown-bg)] shadow-[var(--shadow-dropdown)] backdrop-blur-md md:block"
          >
            <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">
              <AnimatePresence mode="wait" initial={false}>
                {openMegaMenu === 'minecraft' ? (
                  <motion.div
                    key="mega-minecraft"
                    initial={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: isReducedMotion ? 0.1 : 0.18,
                      ease: DROPDOWN_EASE,
                    }}
                    className="mx-auto grid max-w-2xl grid-cols-2 gap-6 lg:max-w-none lg:grid-cols-4 lg:gap-6 xl:gap-7"
                  >
                    {MINECRAFT_PLANS.map((plan, idx) => (
                      <MegaMenuBannerCard
                        key={plan.id}
                        id={plan.id}
                        name={plan.name}
                        ariaLabel={plan.ariaLabel}
                        navBannerSrc={plan.navBannerSrc}
                        fallbackBannerSrc={plan.fallbackBannerSrc}
                        bannerWidth={plan.bannerWidth}
                        bannerHeight={plan.bannerHeight}
                        restBorder={plan.restBorder}
                        hoverBorder={plan.hoverBorder}
                        hoverGlow={plan.hoverGlow}
                        overlayLabel={plan.overlayLabel}
                        hoverTextHex={plan.hoverTextHex}
                        internalHref={plan.isRouteReady ? plan.futureRoute : null}
                        index={idx}
                        reducedMotion={isReducedMotion}
                        variant="desktop"
                        sizeClass="w-full"
                        itemRef={(el) => {
                          desktopCardRefs.current[idx] = el;
                        }}
                        onActivate={(e) =>
                          handlePlanBannerSelect(
                            e,
                            'minecraft',
                            plan.isRouteReady ? plan.futureRoute : null
                          )
                        }
                        onKeyDown={(e) =>
                          handleCardKeyDown(
                            e,
                            idx,
                            MINECRAFT_PLANS.length,
                            'minecraft'
                          )
                        }
                      />
                    ))}
                  </motion.div>
                ) : openMegaMenu === 'discord-bot' ? (
                  <motion.div
                    key="mega-discord-bot"
                    initial={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: isReducedMotion ? 0.1 : 0.18,
                      ease: DROPDOWN_EASE,
                    }}
                    className="mx-auto grid max-w-2xl grid-cols-2 gap-6 lg:max-w-none lg:grid-cols-4 lg:gap-6 xl:gap-7"
                  >
                    {DISCORD_BOT_PLANS.map((plan, idx) => (
                      <MegaMenuBannerCard
                        key={plan.id}
                        id={plan.id}
                        name={plan.name}
                        ariaLabel={plan.ariaLabel}
                        navBannerSrc={plan.navBannerSrc}
                        fallbackBannerSrc={plan.fallbackBannerSrc}
                        bannerWidth={plan.bannerWidth}
                        bannerHeight={plan.bannerHeight}
                        restBorder={plan.restBorder}
                        hoverBorder={plan.hoverBorder}
                        hoverGlow={plan.hoverGlow}
                        overlayLabel={plan.name}
                        hoverTextHex={plan.hoverTextHex}
                        internalHref={plan.isRouteReady ? plan.futureRoute : null}
                        index={idx}
                        reducedMotion={isReducedMotion}
                        variant="desktop"
                        sizeClass="w-full"
                        itemRef={(el) => {
                          desktopCardRefs.current[idx] = el;
                        }}
                        onActivate={(e) =>
                          handlePlanBannerSelect(
                            e,
                            'discord-bot',
                            plan.isRouteReady ? plan.futureRoute : null
                          )
                        }
                        onKeyDown={(e) =>
                          handleCardKeyDown(
                            e,
                            idx,
                            DISCORD_BOT_PLANS.length,
                            'discord-bot'
                          )
                        }
                      />
                    ))}
                  </motion.div>
                ) : openMegaMenu === 'vps' ? (
                  <motion.div
                    key="mega-vps"
                    initial={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: isReducedMotion ? 0.1 : 0.18,
                      ease: DROPDOWN_EASE,
                    }}
                    className="flex items-center justify-center gap-6"
                  >
                    {VPS_PLANS.map((plan, idx) => (
                      <MegaMenuBannerCard
                        key={plan.id}
                        id={plan.id}
                        name={plan.name}
                        ariaLabel={plan.ariaLabel}
                        navBannerSrc={plan.navBannerSrc}
                        fallbackBannerSrc={plan.fallbackBannerSrc}
                        bannerWidth={plan.bannerWidth}
                        bannerHeight={plan.bannerHeight}
                        restBorder={plan.restBorder}
                        hoverBorder={plan.hoverBorder}
                        hoverGlow={plan.hoverGlow}
                        overlayLabel={plan.name}
                        overlayWidthClass="w-[52%]"
                        overlayDesktopTextClass="text-[clamp(1rem,1.3vw,1.32rem)]"
                        hoverTextHex={plan.hoverTextHex}
                        internalHref={plan.route}
                        index={idx}
                        reducedMotion={isReducedMotion}
                        variant="desktop"
                        sizeClass="w-[clamp(216px,28vw,310px)] shrink-0"
                        itemRef={(el) => {
                          desktopCardRefs.current[idx] = el;
                        }}
                        onActivate={(e) =>
                          handlePlanBannerSelect(e, 'vps', plan.route)
                        }
                        onKeyDown={(e) =>
                          handleCardKeyDown(e, idx, VPS_PLANS.length, 'vps')
                        }
                      />
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="mega-more"
                    initial={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: isReducedMotion ? 0.1 : 0.18,
                      ease: DROPDOWN_EASE,
                    }}
                    className="w-full"
                  >
                    <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3.5 lg:grid-cols-3">
                      {MORE_NAV_ITEMS.map((item, idx) => {
                        const Icon = item.icon;
                        const isCurrentItem =
                          !item.external && currentPath === item.href;

                        return (
                          <motion.a
                            key={item.id}
                            ref={(el) => {
                              desktopCardRefs.current[idx] = el;
                            }}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={
                              item.external ? 'noopener noreferrer' : undefined
                            }
                            onClick={(e) => {
                              if (!item.external && onNavigate) {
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
                                closeDesktopMenuImmediately();
                                onNavigate(item.href);
                              } else {
                                closeDesktopMenuImmediately();
                              }
                            }}
                            onKeyDown={(e) =>
                              handleCardKeyDown(
                                e,
                                idx,
                                MORE_NAV_ITEMS.length,
                                'more'
                              )
                            }
                            initial={
                              isReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: isReducedMotion ? 0.1 : 0.2,
                              delay: isReducedMotion ? 0 : idx * 0.035,
                              ease: DROPDOWN_EASE,
                            }}
                            className={`accent-focus-ring group flex items-start gap-3.5 rounded-xl border p-4 transition-all duration-200 ${
                              isCurrentItem
                                ? 'border-[var(--text-primary)] bg-[var(--bg-elevated)]'
                                : 'border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--text-muted)] hover:bg-[var(--bg-elevated)]'
                            }`}
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)] transition-transform duration-200 group-hover:scale-105">
                              <Icon className="h-[18px] w-[18px] stroke-[1.9]" aria-hidden="true" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                                <span className="truncate">{item.label}</span>
                                {item.external && (
                                  <ExternalLink
                                    className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                              <span className="mt-1 block text-xs leading-relaxed text-[var(--text-secondary)]">
                                {item.description}
                              </span>
                            </span>
                          </motion.a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: DROPDOWN_EASE }}
            className="absolute inset-x-4 top-20 z-50 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-[var(--border-color)] bg-[var(--dropdown-bg)] p-4 shadow-[var(--shadow-dropdown)] md:hidden"
          >
            <nav
              aria-label="Mobile hosting services"
              className="flex flex-col gap-1"
            >
              {services.map((service, idx) => {
                const isActive = service.id === activeService.id;

                if (isMegaMenuService(service.id)) {
                  const category: MegaMenuCategory = service.id;
                  const isExpanded = openMobileCategory === category;

                  return (
                    <div key={service.id} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileCategory((prev) =>
                            prev === category ? null : category
                          )
                        }
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-${category}-plans`}
                        className={`accent-focus-ring flex min-h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[var(--surface-active)] text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span>{service.serviceName}</span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{
                            duration: isReducedMotion ? 0.1 : 0.2,
                            ease: DROPDOWN_EASE,
                          }}
                          className="inline-flex items-center text-[var(--text-secondary)]"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={`mobile-${category}-plans`}
                            initial={
                              isReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: -6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              isReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: -4 }
                            }
                            transition={{
                              duration: isReducedMotion ? 0.1 : 0.2,
                              ease: DROPDOWN_EASE,
                            }}
                            className="mb-2 mt-2.5 flex flex-col gap-3 px-1"
                          >
                            {category === 'minecraft'
                              ? MINECRAFT_PLANS.map((plan, planIdx) => (
                                  <MegaMenuBannerCard
                                    key={plan.id}
                                    id={plan.id}
                                    name={plan.name}
                                    ariaLabel={plan.ariaLabel}
                                    navBannerSrc={plan.navBannerSrc}
                                    fallbackBannerSrc={plan.fallbackBannerSrc}
                                    bannerWidth={plan.bannerWidth}
                                    bannerHeight={plan.bannerHeight}
                                    restBorder={plan.restBorder}
                                    hoverBorder={plan.hoverBorder}
                                    hoverGlow={plan.hoverGlow}
                                    overlayLabel={plan.overlayLabel}
                                    hoverTextHex={plan.hoverTextHex}
                                    internalHref={
                                      plan.isRouteReady
                                        ? plan.futureRoute
                                        : null
                                    }
                                    index={planIdx}
                                    reducedMotion={isReducedMotion}
                                    variant="mobile"
                                    sizeClass="w-full"
                                    onActivate={(e) =>
                                      handlePlanBannerSelect(
                                        e,
                                        'minecraft',
                                        plan.isRouteReady
                                          ? plan.futureRoute
                                          : null
                                      )
                                    }
                                  />
                                ))
                              : category === 'discord-bot'
                                ? DISCORD_BOT_PLANS.map((plan, planIdx) => (
                                    <MegaMenuBannerCard
                                      key={plan.id}
                                      id={plan.id}
                                      name={plan.name}
                                      ariaLabel={plan.ariaLabel}
                                      navBannerSrc={plan.navBannerSrc}
                                      fallbackBannerSrc={plan.fallbackBannerSrc}
                                      bannerWidth={plan.bannerWidth}
                                      bannerHeight={plan.bannerHeight}
                                      restBorder={plan.restBorder}
                                      hoverBorder={plan.hoverBorder}
                                      hoverGlow={plan.hoverGlow}
                                      overlayLabel={plan.name}
                                      hoverTextHex={plan.hoverTextHex}
                                      internalHref={
                                        plan.isRouteReady
                                          ? plan.futureRoute
                                          : null
                                      }
                                      index={planIdx}
                                      reducedMotion={isReducedMotion}
                                      variant="mobile"
                                      sizeClass="w-full"
                                      onActivate={(e) =>
                                        handlePlanBannerSelect(
                                          e,
                                          'discord-bot',
                                          plan.isRouteReady
                                            ? plan.futureRoute
                                            : null
                                        )
                                      }
                                    />
                                  ))
                                : VPS_PLANS.map((plan, planIdx) => (
                                    <MegaMenuBannerCard
                                      key={plan.id}
                                      id={plan.id}
                                      name={plan.name}
                                      ariaLabel={plan.ariaLabel}
                                      navBannerSrc={plan.navBannerSrc}
                                      fallbackBannerSrc={plan.fallbackBannerSrc}
                                      bannerWidth={plan.bannerWidth}
                                      bannerHeight={plan.bannerHeight}
                                      restBorder={plan.restBorder}
                                      hoverBorder={plan.hoverBorder}
                                      hoverGlow={plan.hoverGlow}
                                      overlayLabel={plan.name}
                                      overlayWidthClass="w-[52%]"
                                      hoverTextHex={plan.hoverTextHex}
                                      internalHref={plan.route}
                                      index={planIdx}
                                      reducedMotion={isReducedMotion}
                                      variant="mobile"
                                      sizeClass="w-full"
                                      onActivate={(e) =>
                                        handlePlanBannerSelect(
                                          e,
                                          'vps',
                                          plan.route
                                        )
                                      }
                                    />
                                  ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectService(service.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`accent-focus-ring flex min-h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{service.serviceName}</span>
                    <span
                      className="font-mono text-xs tabular-nums"
                      style={{
                        color: isActive ? 'var(--accent-secondary)' : '#94a3b8',
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}

              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMobileCategory((prev) =>
                      prev === 'more' ? null : 'more'
                    )
                  }
                  aria-expanded={openMobileCategory === 'more'}
                  aria-controls="mobile-more-items"
                  className={`accent-focus-ring flex min-h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    openMobileCategory === 'more' || isMoreRoute
                      ? 'bg-[var(--surface-active)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>More</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: openMobileCategory === 'more' ? 180 : 0 }}
                    transition={{
                      duration: isReducedMotion ? 0.1 : 0.2,
                      ease: DROPDOWN_EASE,
                    }}
                    className="inline-flex items-center text-[var(--text-secondary)]"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {openMobileCategory === 'more' && (
                    <motion.div
                      id="mobile-more-items"
                      initial={
                        isReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        isReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={{
                        duration: isReducedMotion ? 0.1 : 0.2,
                        ease: DROPDOWN_EASE,
                      }}
                      className="mb-2 mt-2 px-1 py-1"
                    >
                      <div className="flex flex-col gap-2">
                        {MORE_NAV_ITEMS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <a
                              key={item.id}
                              href={item.href}
                              target={item.external ? '_blank' : undefined}
                              rel={
                                item.external ? 'noopener noreferrer' : undefined
                              }
                              onClick={(e) => {
                                if (!item.external && onNavigate) {
                                  e.preventDefault();
                                  setMobileMenuOpen(false);
                                  onNavigate(item.href);
                                } else {
                                  setMobileMenuOpen(false);
                                }
                              }}
                              className="accent-focus-ring flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                            >
                              <Icon
                                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]"
                                aria-hidden="true"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                                  <span>{item.label}</span>
                                  {item.external && (
                                    <ExternalLink
                                      className="h-3 w-3 shrink-0 text-[var(--text-muted)]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                                <span className="mt-0.5 block text-xs text-[var(--text-secondary)]">
                                  {item.description}
                                </span>
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            <div className="mt-3 border-t border-[var(--border-color)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenActionModal();
                }}
                className="accent-focus-ring flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
      {!isHomePage && <div className="h-20 w-full shrink-0" aria-hidden="true" />}
    </>
  );
}
