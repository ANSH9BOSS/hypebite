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
  ArrowRight,
  Bot,
  Briefcase,
  ChevronDown,
  Cpu,
  ExternalLink,
  FileText,
  Gamepad2,
  Gauge,
  Home,
  Info,
  LayoutDashboard,
  Lock,
  Mail,
  Menu,
  Monitor,
  MoreHorizontal,
  Receipt,
  RotateCcw,
  Server,
  ShieldAlert,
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
import { DISCORD_BOT_PLANS } from '../config/discordBotPlans';
import { GAMES_CATALOG } from '../config/games';
import { MINECRAFT_PLANS } from '../config/minecraftPlans';
import { VPS_PLANS } from '../config/vpsPlans';
import { useTheme } from '../context/ThemeContext';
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

type DropdownId = 'minecraft' | 'games' | 'discord-bot' | 'vps' | 'more' | 'panels';

interface DropdownOption {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
  serviceId?: string;
  active?: boolean;
}

const DROPDOWN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_THRESHOLD_PX = 16;

export function Header({
  currentPath = '/',
  onNavigate,
  onOpenActionModal,
}: HeaderProps) {
  const { isReducedMotion, selectById } = useHostingHeroContext();
  const { isDark } = useTheme();

  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] =
    useState<DropdownId | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const triggerRefs = useRef<Partial<Record<DropdownId, HTMLButtonElement | null>>>({});

  const normalizedPath = currentPath.replace(/\/+$/, '') || '/';
  const isHomePage = normalizedPath === '/';
  const isMinecraftRoute = normalizedPath.startsWith('/minecraft');
  const isGamesRoute =
    normalizedPath === '/games' || normalizedPath.startsWith('/games/');
  const isDiscordRoute =
    normalizedPath.startsWith('/discord-bots') ||
    normalizedPath.startsWith('/hosting/discord-bots');
  const isVpsRoute =
    normalizedPath.startsWith('/vps') ||
    normalizedPath.startsWith('/hosting/vps');
  const isMoreRoute =
    normalizedPath === '/about' ||
    normalizedPath === '/about-us' ||
    normalizedPath === '/ddos-protection' ||
    normalizedPath === '/teams' ||
    normalizedPath === '/careers' ||
    normalizedPath === '/staff-application' ||
    normalizedPath === '/join-our-team' ||
    normalizedPath === '/contact' ||
    normalizedPath === '/abuse' ||
    normalizedPath === '/report-abuse' ||
    normalizedPath === '/terms' ||
    normalizedPath === '/terms-of-service' ||
    normalizedPath === '/privacy' ||
    normalizedPath === '/privacy-policy' ||
    normalizedPath === '/sla' ||
    normalizedPath === '/service-level-agreement' ||
    normalizedPath === '/billing' ||
    normalizedPath === '/billing-policy' ||
    normalizedPath === '/refunds' ||
    normalizedPath === '/refund-policy';

  const useDarkSurface = isDark;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAllMenus = useCallback(() => {
    clearCloseTimer();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setExpandedMobileGroup(null);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  }, [clearCloseTimer]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setExpandedMobileGroup(null);
  }, [currentPath]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const previous = openDropdown;
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        if (previous) {
          triggerRefs.current[previous]?.focus();
        }
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [openDropdown]);

  const navigateInternal = useCallback(
    (
      e: ReactMouseEvent<HTMLElement>,
      href: string,
      serviceId?: string
    ) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      closeAllMenus();
      if (serviceId) {
        selectById(serviceId);
      }
      if (onNavigate) {
        onNavigate(href, serviceId ? { serviceId } : undefined);
      } else if (typeof window !== 'undefined') {
        window.location.assign(href);
      }
    },
    [closeAllMenus, onNavigate, selectById]
  );

  const dropdownItems: Record<DropdownId, DropdownOption[]> = {
    minecraft: MINECRAFT_PLANS.map((plan) => ({
      id: `mc-${plan.id}`,
      label: plan.name,
      href: plan.futureRoute,
      icon: Server,
      serviceId: 'minecraft',
      active: normalizedPath === plan.futureRoute,
    })),
    games: [
      {
        id: 'games-all',
        label: 'All Game Servers',
        href: '/games',
        icon: Gamepad2,
        active: normalizedPath === '/games',
      },
      ...GAMES_CATALOG.map((game) => ({
        id: `game-${game.slug}`,
        label: game.shortName,
        href: `/games/${game.slug}`,
        icon: Gamepad2,
        active: normalizedPath === `/games/${game.slug}`,
      })),
    ],
    'discord-bot': DISCORD_BOT_PLANS.map((plan) => ({
      id: `bot-${plan.id}`,
      label: `${plan.name} Plan`,
      href: plan.futureRoute,
      icon: Bot,
      serviceId: 'discord-bot',
    })),
    vps: VPS_PLANS.map((plan) => ({
      id: `vps-${plan.id}`,
      label: plan.name,
      href: plan.route,
      icon: Cpu,
      serviceId: 'vps',
    })),
    more: [
      {
        id: 'about',
        label: 'About Us',
        href: '/about',
        icon: Info,
        active: normalizedPath === '/about' || normalizedPath === '/about-us',
      },
      {
        id: 'ddos-protection',
        label: 'DDoS Protection',
        href: '/ddos-protection',
        icon: ShieldCheck,
        active: normalizedPath === '/ddos-protection',
      },
      {
        id: 'teams',
        label: 'Teams',
        href: '/teams',
        icon: Users,
        active: normalizedPath === '/teams',
      },
      {
        id: 'careers',
        label: 'Join Our Team',
        href: '/careers',
        icon: Briefcase,
        active:
          normalizedPath === '/careers' ||
          normalizedPath === '/staff-application' ||
          normalizedPath === '/join-our-team',
      },
      {
        id: 'contact',
        label: 'Contact',
        href: '/contact',
        icon: Mail,
        active: normalizedPath === '/contact',
      },
      {
        id: 'abuse',
        label: 'Report Abuse',
        href: '/abuse',
        icon: ShieldAlert,
        active:
          normalizedPath === '/abuse' || normalizedPath === '/report-abuse',
      },
      {
        id: 'terms-of-service',
        label: 'Terms of Service',
        href: '/terms-of-service',
        icon: FileText,
        active:
          normalizedPath === '/terms' || normalizedPath === '/terms-of-service',
      },
      {
        id: 'privacy-policy',
        label: 'Privacy Policy',
        href: '/privacy-policy',
        icon: Lock,
        active:
          normalizedPath === '/privacy' || normalizedPath === '/privacy-policy',
      },
      {
        id: 'sla',
        label: 'SLA',
        href: '/sla',
        icon: Gauge,
        active:
          normalizedPath === '/sla' ||
          normalizedPath === '/service-level-agreement',
      },
      {
        id: 'billing-policy',
        label: 'Billing Policy',
        href: '/billing-policy',
        icon: Receipt,
        active:
          normalizedPath === '/billing' || normalizedPath === '/billing-policy',
      },
      {
        id: 'refund-policy',
        label: 'Refund Policy',
        href: '/refund-policy',
        icon: RotateCcw,
        active:
          normalizedPath === '/refunds' || normalizedPath === '/refund-policy',
      },
    ],
    panels: [
      {
        id: 'control-panel',
        label: 'Control Panel',
        href: HYPEBITE_PANEL_URL,
        icon: LayoutDashboard,
        external: true,
      },
      {
        id: 'billing-panel',
        label: 'Billing Area',
        href: HYPEBITE_BILLING_URL,
        icon: Wallet,
        external: true,
      },
      {
        id: 'status-page',
        label: 'Status Page',
        href: HYPEBITE_STATUS_URL,
        icon: Activity,
        external: true,
      },
    ],
  };

  const navDropdownTriggers: Array<{
    id: DropdownId;
    label: string;
    icon: LucideIcon;
    isActive: boolean;
  }> = [
    {
      id: 'minecraft',
      label: 'Minecraft',
      icon: Server,
      isActive: isMinecraftRoute,
    },
    {
      id: 'games',
      label: 'Games',
      icon: Gamepad2,
      isActive: isGamesRoute,
    },
    {
      id: 'discord-bot',
      label: 'Discord Bot',
      icon: Bot,
      isActive: isDiscordRoute,
    },
    {
      id: 'vps',
      label: 'VPS',
      icon: Monitor,
      isActive: isVpsRoute,
    },
    {
      id: 'more',
      label: 'More',
      icon: MoreHorizontal,
      isActive: isMoreRoute,
    },
    {
      id: 'panels',
      label: 'Panels',
      icon: LayoutDashboard,
      isActive: false,
    },
  ];

  const handleTriggerKeyDown = (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    id: DropdownId
  ) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        clearCloseTimer();
        setOpenDropdown(id);
      }
    } else if (e.key === 'Escape' && openDropdown === id) {
      e.preventDefault();
      setOpenDropdown(null);
    }
  };

  const shellSurfaceClass = useDarkSurface
    ? isScrolled
      ? 'border-white/[0.18] bg-[#0d0e11]/94 text-white shadow-[0_20px_50px_-18px_rgba(0,0,0,0.94)]'
      : 'border-white/[0.15] bg-[#101114]/86 text-white shadow-[0_18px_46px_-20px_rgba(0,0,0,0.88)]'
    : 'border-[#e4e4e7] bg-white/92 text-[#090909] shadow-[0_16px_40px_-20px_rgba(9,9,9,0.22)]';

  const dividerClass = useDarkSurface ? 'bg-white/[0.14]' : 'bg-[#090909]/[0.12]';

  const activePillClass = useDarkSurface
    ? 'bg-white text-[#090909] shadow-[0_6px_18px_-6px_rgba(255,255,255,0.45)]'
    : 'bg-[#090909] text-white shadow-[0_6px_18px_-6px_rgba(9,9,9,0.35)]';

  const idleItemClass = useDarkSurface
    ? 'text-white/82 hover:bg-white/[0.08] hover:text-white'
    : 'text-[#3f3f46] hover:bg-[#090909]/[0.06] hover:text-[#090909]';

  const dropdownPanelClass = useDarkSurface
    ? 'border-white/[0.12] bg-[#121316]/96 text-white shadow-[0_24px_54px_-16px_rgba(0,0,0,0.92)]'
    : 'border-[#e4e4e7] bg-white/98 text-[#090909] shadow-[0_20px_46px_-18px_rgba(9,9,9,0.22)]';

  const dropdownItemClass = useDarkSurface
    ? 'text-white/86 hover:bg-white/[0.08] hover:text-white'
    : 'text-[#27272a] hover:bg-[#f4f4f5] hover:text-[#090909]';

  const primaryCtaClass = useDarkSurface
    ? 'bg-white text-[#090909] hover:bg-white/90'
    : 'bg-[#090909] text-white hover:bg-[#27272a]';

  const secondaryCtaClass = useDarkSurface
    ? 'border-white/[0.18] bg-transparent text-white hover:border-white/[0.34] hover:bg-white/[0.08]'
    : 'border-[#d4d4d8] bg-transparent text-[#090909] hover:border-[#a1a1aa] hover:bg-[#f4f4f5]';

  const brandMutedClass = useDarkSurface ? 'text-white/62' : 'text-[#52525b]';
  const idleIconClass = useDarkSurface ? 'text-white/70' : 'text-[#52525b]';

  return (
    <>
      <header
        ref={headerRef}
        className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5"
      >
        <div
          className={`pointer-events-auto mx-auto flex h-[54px] w-full max-w-full items-center justify-between gap-2 rounded-full border px-2.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow,color] duration-300 ease-out sm:h-[58px] sm:gap-2.5 sm:px-3 lg:w-fit ${shellSurfaceClass}`}
        >
          <a
            href="/"
            onClick={(e) => {
              navigateInternal(e, '/', 'minecraft');
              if (isHomePage) {
                window.scrollTo({
                  top: 0,
                  behavior: isReducedMotion ? 'auto' : 'smooth',
                });
              }
            }}
            className="accent-focus-ring flex shrink-0 items-center gap-2 rounded-full py-1 pl-0.5 pr-1.5 whitespace-nowrap"
            aria-label="Hypebite home"
          >
            <img
              src="/assets/optimized/hypebite-logo.webp"
              alt="Hypebite logo"
              width={32}
              height={31}
              decoding="async"
              fetchPriority="high"
              className="h-7 w-auto shrink-0 select-none object-contain sm:h-8"
            />
            <span className="font-display text-[14px] font-extrabold tracking-[0.06em] uppercase sm:text-[15px]">
              <span>HYPE</span>
              <span className={brandMutedClass}>BITE</span>
            </span>
          </a>

          <span
            aria-hidden="true"
            className={`hidden h-5 w-px shrink-0 lg:block ${dividerClass}`}
          />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            <a
              href="/"
              onClick={(e) => {
                navigateInternal(e, '/', 'minecraft');
                if (isHomePage) {
                  window.scrollTo({
                    top: 0,
                    behavior: isReducedMotion ? 'auto' : 'smooth',
                  });
                }
              }}
              aria-current={isHomePage ? 'page' : undefined}
              className={`accent-focus-ring relative inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 text-[12.5px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-200 xl:gap-1.5 xl:px-2.5 xl:text-[13px] ${
                isHomePage ? '' : idleItemClass
              }`}
            >
              {isHomePage && (
                <motion.span
                  layoutId="hypebite-pill-active"
                  className={`absolute inset-0 z-0 rounded-full ${activePillClass}`}
                  transition={
                    isReducedMotion
                      ? { duration: 0.1 }
                      : { type: 'spring', stiffness: 400, damping: 32 }
                  }
                />
              )}
              <Home
                className={`relative z-10 h-[15px] w-[15px] shrink-0 ${
                  isHomePage
                    ? useDarkSurface
                      ? 'text-[#090909]'
                      : 'text-white'
                    : idleIconClass
                }`}
                aria-hidden="true"
              />
              <span
                className={`relative z-10 ${
                  isHomePage
                    ? useDarkSurface
                      ? 'text-[#090909]'
                      : 'text-white'
                    : ''
                }`}
              >
                Home
              </span>
            </a>

            {navDropdownTriggers.map((trigger) => {
              const Icon = trigger.icon;
              const isOpen = openDropdown === trigger.id;
              const isHighlighted = trigger.isActive;
              const items = dropdownItems[trigger.id];

              return (
                <div
                  key={trigger.id}
                  className="relative"
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setOpenDropdown(trigger.id);
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[trigger.id] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => {
                      clearCloseTimer();
                      setOpenDropdown((prev) =>
                        prev === trigger.id ? null : trigger.id
                      );
                    }}
                    onKeyDown={(e) => handleTriggerKeyDown(e, trigger.id)}
                    className={`accent-focus-ring relative inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 text-[12.5px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-200 xl:gap-1.5 xl:px-2.5 xl:text-[13px] ${
                      isHighlighted
                        ? ''
                        : isOpen
                          ? useDarkSurface
                            ? 'bg-white/[0.1] text-white'
                            : 'bg-[#090909]/[0.07] text-[#090909]'
                          : idleItemClass
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="hypebite-pill-active"
                        className={`absolute inset-0 z-0 rounded-full ${activePillClass}`}
                        transition={
                          isReducedMotion
                            ? { duration: 0.1 }
                            : { type: 'spring', stiffness: 400, damping: 32 }
                        }
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-[15px] w-[15px] shrink-0 ${
                        isHighlighted
                          ? useDarkSurface
                            ? 'text-[#090909]'
                            : 'text-white'
                          : idleIconClass
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`relative z-10 ${
                        isHighlighted
                          ? useDarkSurface
                            ? 'text-[#090909]'
                            : 'text-white'
                          : ''
                      }`}
                    >
                      {trigger.label}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        duration: isReducedMotion ? 0.1 : 0.2,
                        ease: DROPDOWN_EASE,
                      }}
                      className="relative z-10 inline-flex items-center"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isHighlighted
                            ? useDarkSurface
                              ? 'text-[#090909]/75'
                              : 'text-white/75'
                            : 'opacity-65'
                        }`}
                      />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        aria-label={`${trigger.label} menu`}
                        initial={
                          isReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 8, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          isReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.97 }
                        }
                        transition={{
                          duration: isReducedMotion ? 0.1 : 0.18,
                          ease: DROPDOWN_EASE,
                        }}
                        className={`absolute left-0 top-full z-50 mt-3 rounded-2xl border p-1.5 backdrop-blur-xl ${
                          trigger.id === 'games'
                            ? 'grid min-w-[380px] max-h-[420px] grid-cols-2 gap-0.5 overflow-y-auto'
                            : 'min-w-[218px]'
                        } ${dropdownPanelClass}`}
                      >
                        {items.map((item) => {
                          const ItemIcon = item.icon;
                          if (item.external) {
                            return (
                              <a
                                key={item.id}
                                role="menuitem"
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeAllMenus}
                                className={`accent-focus-ring group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 ${dropdownItemClass}`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <ItemIcon
                                    className={`h-[16px] w-[16px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${idleIconClass}`}
                                    aria-hidden="true"
                                  />
                                  <span>{item.label}</span>
                                </span>
                                <ExternalLink
                                  className="h-3.5 w-3.5 shrink-0 opacity-45 transition-opacity group-hover:opacity-85"
                                  aria-hidden="true"
                                />
                              </a>
                            );
                          }

                          return (
                            <a
                              key={item.id}
                              role="menuitem"
                              href={item.href}
                              onClick={(e) =>
                                navigateInternal(e, item.href, item.serviceId)
                              }
                              className={`accent-focus-ring group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 ${
                                item.active
                                  ? useDarkSurface
                                    ? 'bg-white/[0.11] text-white'
                                    : 'bg-[#f4f4f5] text-[#090909]'
                                  : dropdownItemClass
                              }`}
                            >
                              <ItemIcon
                                className={`h-[16px] w-[16px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                                  item.active
                                    ? useDarkSurface
                                      ? 'text-white'
                                      : 'text-[#090909]'
                                    : idleIconClass
                                }`}
                                aria-hidden="true"
                              />
                              <span>{item.label}</span>
                            </a>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className={`hidden h-5 w-px shrink-0 lg:block ${dividerClass}`}
          />

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={HYPEBITE_BILLING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAllMenus}
              className={`accent-focus-ring hidden h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-bold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex xl:text-[13px] ${primaryCtaClass}`}
            >
              <span>Client Area</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                onOpenActionModal();
              }}
              className={`accent-focus-ring hidden h-9 shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-[12.5px] font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] xl:inline-flex xl:text-[13px] ${secondaryCtaClass}`}
            >
              Get Started
            </button>

            <ThemeSwitcher
              overDarkHero={useDarkSurface}
              reducedMotion={isReducedMotion}
              shape="circle"
            />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`accent-focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
                useDarkSurface
                  ? 'border-white/[0.16] bg-white/[0.06] text-white hover:bg-white/[0.12]'
                  : 'border-[#d4d4d8] bg-[#f4f4f5] text-[#090909] hover:bg-[#e4e4e7]'
              }`}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={
                isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }
              }
              transition={{
                duration: isReducedMotion ? 0.1 : 0.2,
                ease: DROPDOWN_EASE,
              }}
              className={`pointer-events-auto mx-auto mt-2.5 max-h-[calc(100vh-6rem)] w-full max-w-[460px] overflow-y-auto rounded-2xl border p-3 backdrop-blur-xl lg:hidden ${dropdownPanelClass}`}
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                <a
                  href="/"
                  onClick={(e) => {
                    navigateInternal(e, '/', 'minecraft');
                    if (isHomePage) {
                      window.scrollTo({
                        top: 0,
                        behavior: isReducedMotion ? 'auto' : 'smooth',
                      });
                    }
                  }}
                  className={`accent-focus-ring flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-[14px] font-semibold transition-colors ${
                    isHomePage
                      ? useDarkSurface
                        ? 'bg-white text-[#090909]'
                        : 'bg-[#090909] text-white'
                      : dropdownItemClass
                  }`}
                >
                  <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Home</span>
                </a>

                {navDropdownTriggers.map((trigger) => {
                  const Icon = trigger.icon;
                  const isExpanded = expandedMobileGroup === trigger.id;
                  const items = dropdownItems[trigger.id];

                  return (
                    <div key={trigger.id} className="flex flex-col">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedMobileGroup((prev) =>
                            prev === trigger.id ? null : trigger.id
                          )
                        }
                        className={`accent-focus-ring flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 text-[14px] font-semibold transition-colors ${
                          trigger.isActive
                            ? useDarkSurface
                              ? 'bg-white/[0.1] text-white'
                              : 'bg-[#f4f4f5] text-[#090909]'
                            : dropdownItemClass
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${idleIconClass}`}
                            aria-hidden="true"
                          />
                          <span>{trigger.label}</span>
                        </span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{
                            duration: isReducedMotion ? 0.1 : 0.18,
                            ease: DROPDOWN_EASE,
                          }}
                        >
                          <ChevronDown className="h-4 w-4 opacity-70" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: isReducedMotion ? 0.08 : 0.2,
                              ease: DROPDOWN_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <div
                              className={`ml-4 mt-1 flex flex-col gap-0.5 border-l pl-2.5 pb-1 ${
                                useDarkSurface
                                  ? 'border-white/[0.12]'
                                  : 'border-[#e4e4e7]'
                              }`}
                            >
                              {items.map((item) => {
                                const ItemIcon = item.icon;
                                if (item.external) {
                                  return (
                                    <a
                                      key={item.id}
                                      href={item.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={closeAllMenus}
                                      className={`accent-focus-ring flex min-h-10 items-center justify-between gap-2.5 rounded-xl px-3 text-[13.5px] font-medium transition-colors ${dropdownItemClass}`}
                                    >
                                      <span className="flex items-center gap-2.5">
                                        <ItemIcon
                                          className={`h-4 w-4 shrink-0 ${idleIconClass}`}
                                          aria-hidden="true"
                                        />
                                        <span>{item.label}</span>
                                      </span>
                                      <ExternalLink
                                        className="h-3.5 w-3.5 shrink-0 opacity-50"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  );
                                }

                                return (
                                  <a
                                    key={item.id}
                                    href={item.href}
                                    onClick={(e) =>
                                      navigateInternal(
                                        e,
                                        item.href,
                                        item.serviceId
                                      )
                                    }
                                    className={`accent-focus-ring flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-[13.5px] font-medium transition-colors ${
                                      item.active
                                        ? useDarkSurface
                                          ? 'bg-white/[0.1] text-white'
                                          : 'bg-[#f4f4f5] text-[#090909]'
                                        : dropdownItemClass
                                    }`}
                                  >
                                    <ItemIcon
                                      className={`h-4 w-4 shrink-0 ${idleIconClass}`}
                                      aria-hidden="true"
                                    />
                                    <span>{item.label}</span>
                                  </a>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              <div
                className={`mt-3 flex flex-col gap-2 border-t pt-3 ${
                  useDarkSurface ? 'border-white/[0.1]' : 'border-[#e4e4e7]'
                }`}
              >
                <a
                  href={HYPEBITE_BILLING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeAllMenus}
                  className={`accent-focus-ring flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-opacity hover:opacity-90 ${primaryCtaClass}`}
                >
                  <span>Client Area</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    closeAllMenus();
                    onOpenActionModal();
                  }}
                  className={`accent-focus-ring flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full border px-4 text-sm font-semibold transition-colors ${secondaryCtaClass}`}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {!isHomePage && (
        <div className="h-[80px] w-full shrink-0" aria-hidden="true" />
      )}
    </>
  );
}
