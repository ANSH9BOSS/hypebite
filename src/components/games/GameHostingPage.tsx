import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  CloudUpload,
  Compass,
  Cpu,
  Crosshair,
  Database,
  Factory,
  Flame,
  Gamepad2,
  HardDrive,
  Leaf,
  MapPin,
  MemoryStick,
  Moon,
  Pickaxe,
  Plug,
  Rocket,
  Search,
  Shield,
  ShieldCheck,
  Skull,
  Sparkles,
  Swords,
  Wind,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HYPEBITE_DISCORD_INVITE_URL } from '../../config/community';
import { GAME_COVER_IMAGES } from '../../config/gameCovers';
import {
  GAME_CATEGORIES,
  GAME_SERVER_LOCATIONS,
  GAME_SHARED_PERKS,
  GAMES_CATALOG,
  getGameBySlug,
  getGameStartingPrice,
  type GameCatalogEntry,
  type GameCategory,
  type GameIconKey,
} from '../../config/games';
import { formatInrCurrency } from '../../config/minecraftHosting';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { DirectoryHeroSvg, GameCategorySceneSvg } from './GameSceneSvg';

export interface GameHostingPageProps {
  slug: string | null;
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const GAME_ICONS: Record<GameIconKey, LucideIcon> = {
  compass: Compass,
  flame: Flame,
  leaf: Leaf,
  pickaxe: Pickaxe,
  car: Car,
  skull: Skull,
  shield: Shield,
  swords: Swords,
  moon: Moon,
  wind: Wind,
  crosshair: Crosshair,
  factory: Factory,
  rocket: Rocket,
  sparkles: Sparkles,
};

function GameIcon({
  icon,
  className,
}: {
  icon: GameIconKey;
  className?: string;
}) {
  const Icon = GAME_ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
}

export function GameHostingPage({
  slug,
  currentPath,
  onNavigate,
}: GameHostingPageProps) {
  const { isReducedMotion } = useHostingHeroContext();
  const { isLight } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GameCategory>(
    'All'
  );
  const [sortBy, setSortBy] = useState<
    'popular' | 'price-asc' | 'price-desc' | 'name-asc'
  >('popular');

  const activeGame: GameCatalogEntry | undefined = slug
    ? getGameBySlug(slug)
    : undefined;

  const directoryCards = useMemo(() => {
    const minecraftCard = {
      slug: 'minecraft',
      name: 'Minecraft',
      category: 'Sandbox' as GameCategory,
      icon: 'pickaxe' as GameIconKey,
      accentHex: '#22c55e',
      startPrice: 35,
      priceSuffix: '/GB',
      href: '/minecraft/budget',
      serviceId: 'minecraft',
      tagline: 'Budget, Standard, Premium & Hourly Testing Lab',
      coverSrc: GAME_COVER_IMAGES.minecraft,
      popularRank: 0,
    };

    const otherCards = GAMES_CATALOG.map((game, idx) => ({
      slug: game.slug,
      name: game.shortName,
      category: game.category,
      icon: game.icon,
      accentHex: game.accentHex,
      startPrice: getGameStartingPrice(game),
      priceSuffix: '',
      href: `/games/${game.slug}`,
      serviceId: undefined as string | undefined,
      tagline: game.tagline,
      coverSrc: GAME_COVER_IMAGES[game.slug],
      popularRank: idx + 1,
    }));

    return [minecraftCard, ...otherCards];
  }, []);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = directoryCards.filter((card) => {
      const matchesCat =
        selectedCategory === 'All' || card.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        card.name.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q) ||
        card.tagline.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.startPrice - b.startPrice;
        case 'price-desc':
          return b.startPrice - a.startPrice;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'popular':
        default:
          return a.popularRank - b.popularRank;
      }
    });
  }, [directoryCards, searchQuery, selectedCategory, sortBy]);

  const handleOrderPlan = () => {
    onNavigate('/contact');
  };

  const pageBg = isLight
    ? 'bg-white text-[#090909]'
    : 'bg-[#09090b] text-white';
  const cardBg = isLight
    ? 'border-[#e4e4e7] bg-[#fafafa]'
    : 'border-white/[0.08] bg-[#121216]';
  const elevatedBg = isLight
    ? 'border-[#e4e4e7] bg-white'
    : 'border-white/[0.1] bg-[#18181d]';
  const mutedText = isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]';
  const subtleText = isLight ? 'text-[#71717a]' : 'text-[#71717a]';

  const handleSelectService = (serviceId: string) => {
    if (serviceId === 'minecraft') {
      onNavigate('/minecraft/budget', { serviceId: 'minecraft' });
    } else if (serviceId === 'discord-bot') {
      onNavigate('/discord-bots', { serviceId: 'discord-bot' });
    } else if (serviceId === 'vps') {
      onNavigate('/vps', { serviceId: 'vps' });
    } else {
      onNavigate('/games');
    }
  };

  return (
    <div className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${pageBg}`}>
      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onOpenActionModal={() => {
          if (activeGame) {
            document.getElementById('game-plans')?.scrollIntoView({
              behavior: isReducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          } else {
            onNavigate('/games');
          }
        }}
      />

      <main className="relative mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-24">
        <AnimatePresence mode="wait">
          {!slug || !activeGame ? (
            <motion.div
              key="games-directory"
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: isReducedMotion ? 0.12 : 0.34, ease: REVEAL_EASE }}
            >
              {/* Animated SVG Constellation Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-12 flex justify-center overflow-hidden opacity-85"
              >
                <DirectoryHeroSvg
                  reducedMotion={isReducedMotion}
                  isLight={isLight}
                  className="h-[290px] w-[920px] max-w-none shrink-0"
                />
              </div>

              {/* Directory Hero */}
              <div className="relative mx-auto max-w-2xl text-center">
                <motion.p
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: REVEAL_EASE }}
                  className={`text-[13px] font-semibold uppercase tracking-[0.14em] ${mutedText}`}
                >
                  Hypebite Hosting · Power Meets Performance
                </motion.p>
                <motion.h1
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.05, ease: REVEAL_EASE }}
                  className="mt-3 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.06] tracking-tight"
                >
                  Game Server Hosting
                </motion.h1>
                <motion.p
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.09, ease: REVEAL_EASE }}
                  className={`mt-4 text-[16px] leading-[1.65] ${mutedText}`}
                >
                  Low-latency NVMe game servers hosted in{' '}
                  <strong className={isLight ? 'text-[#090909]' : 'text-white'}>
                    Delhi • Mumbai • Noida
                  </strong>{' '}
                  with DDoS protection, 5x cloud backups, and 24/7 support.
                </motion.p>
              </div>

              {/* Sort, Search & Category Filter */}
              <div className="relative mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter games by category"
                  className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar"
                >
                  {GAME_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedCategory(category)}
                        className={`relative h-9 shrink-0 cursor-pointer rounded-full px-3.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors ${
                          isActive
                            ? isLight
                              ? 'text-white'
                              : 'text-[#090909]'
                            : isLight
                              ? 'text-[#52525b] hover:text-[#090909]'
                              : 'text-[#a1a1aa] hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="games-dir-filter-pill"
                            transition={
                              isReducedMotion
                                ? { duration: 0.1 }
                                : { type: 'spring', stiffness: 420, damping: 32 }
                            }
                            className={`absolute inset-0 z-0 rounded-full ${
                              isLight ? 'bg-[#090909]' : 'bg-white'
                            }`}
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <label className="sr-only" htmlFor="games-dir-sort">
                    Sort games
                  </label>
                  <select
                    id="games-dir-sort"
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as
                          | 'popular'
                          | 'price-asc'
                          | 'price-desc'
                          | 'name-asc'
                      )
                    }
                    className={`accent-focus-ring h-11 cursor-pointer rounded-xl border px-3.5 text-[13.5px] font-medium outline-none transition-colors ${
                      isLight
                        ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] focus:border-[#090909]'
                        : 'border-white/[0.1] bg-[#141418] text-white focus:border-white/50'
                    }`}
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                  </select>

                  <div className="relative w-full sm:w-[230px]">
                    <Search
                      className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${subtleText}`}
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search games..."
                      aria-label="Search game servers"
                      className={`accent-focus-ring h-11 w-full rounded-xl border pl-10 pr-9 text-[13.5px] outline-none transition-colors ${
                        isLight
                          ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] placeholder:text-[#71717a] focus:border-[#090909]'
                          : 'border-white/[0.1] bg-[#141418] text-white placeholder:text-[#71717a] focus:border-white/50'
                      }`}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 transition-colors hover:text-[var(--text-primary)] ${mutedText}`}
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* 5-Column Visual Game Cards Grid */}
              <motion.div
                layout
                className="relative mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
              >
                <AnimatePresence mode="popLayout">
                  {filteredGames.map((game, index) => (
                    <motion.article
                      key={game.slug}
                      layout
                      initial={
                        isReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 14, scale: 0.97 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        isReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.95 }
                      }
                      transition={{
                        duration: isReducedMotion ? 0.1 : 0.28,
                        delay: isReducedMotion ? 0 : Math.min(index * 0.02, 0.2),
                        ease: REVEAL_EASE,
                      }}
                      whileHover={isReducedMotion ? undefined : { y: -4 }}
                      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors duration-200 ${cardBg} ${
                        isLight
                          ? 'hover:border-[#090909]/30 hover:bg-white shadow-sm'
                          : 'hover:border-white/[0.22] hover:bg-[#17171e]'
                      }`}
                    >
                      <a
                        href={game.href}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                            return;
                          }
                          e.preventDefault();
                          onNavigate(
                            game.href,
                            game.serviceId
                              ? { serviceId: game.serviceId }
                              : undefined
                          );
                        }}
                        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0c0c11]"
                      >
                        {game.coverSrc ? (
                          <>
                            <img
                              src={game.coverSrc}
                              alt={`${game.name} server hosting`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/50 to-transparent"
                            />
                          </>
                        ) : (
                          <div
                            className="relative flex h-full w-full items-center justify-center overflow-hidden"
                            style={{
                              background: `radial-gradient(85% 95% at 50% 25%, ${game.accentHex}44 0%, #101017 72%)`,
                            }}
                          >
                            <div
                              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-black/30 text-white shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
                              style={{
                                boxShadow: `0 8px 30px ${game.accentHex}33`,
                              }}
                            >
                              <GameIcon icon={game.icon} className="h-7 w-7" />
                            </div>
                            <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/85">
                              {game.category}
                            </span>
                          </div>
                        )}
                      </a>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h2 className="font-display text-[17px] font-extrabold tracking-tight">
                            {game.name}
                          </h2>
                          <p
                            className={`mt-0.5 text-[12.5px] font-medium tabular-nums ${mutedText}`}
                          >
                            Starts at {formatInrCurrency(game.startPrice)}
                            {game.priceSuffix}
                          </p>
                        </div>

                        <a
                          href={game.href}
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
                            onNavigate(
                              game.href,
                              game.serviceId
                                ? { serviceId: game.serviceId }
                                : undefined
                            );
                          }}
                          className="accent-focus-ring mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#d9f96e] text-[13.5px] font-bold text-[#0b0d06] transition-all duration-200 hover:bg-[#e5ff8a] active:scale-[0.98]"
                        >
                          Start Now
                        </a>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredGames.length === 0 && (
                <div
                  className={`mt-8 rounded-2xl border p-12 text-center ${cardBg}`}
                >
                  <p className={`text-[15px] ${mutedText}`}>
                    No games match “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className={`mt-4 inline-flex items-center rounded-xl px-4 py-2 text-[13.5px] font-semibold ${
                      isLight
                        ? 'bg-[#090909] text-white'
                        : 'bg-white text-[#090909]'
                    }`}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`game-detail-${activeGame.slug}`}
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
              transition={{ duration: isReducedMotion ? 0.12 : 0.36, ease: REVEAL_EASE }}
            >
              {/* Individual Game Pricing View */}
              <div className="mb-6">
                <a
                  href="/games"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/games');
                  }}
                  className={`group inline-flex items-center gap-2 text-[13.5px] font-medium transition-colors ${mutedText} ${
                    isLight ? 'hover:text-[#090909]' : 'hover:text-white'
                  }`}
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  All Game Servers
                </a>
              </div>

              {/* Hero with bespoke animated SVG scene */}
              <div className="relative mx-auto max-w-3xl text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none mx-auto mb-3 flex h-[116px] w-[180px] items-center justify-center"
                >
                  <GameCategorySceneSvg
                    category={activeGame.category}
                    reducedMotion={isReducedMotion}
                    isLight={isLight}
                    accentHex={activeGame.accentHex}
                    className="h-full w-full"
                  />
                </div>

                <p className={`text-[12.5px] font-semibold uppercase tracking-[0.14em] ${mutedText}`}>
                  Hypebite Hosting · {activeGame.category}
                </p>
                <h1 className="mt-2 font-display text-[clamp(2.2rem,4.6vw,3.4rem)] font-extrabold leading-[1.06] tracking-tight">
                  {activeGame.name} Server Hosting
                </h1>
                <p className={`mx-auto mt-4 max-w-2xl text-[16px] leading-[1.65] ${mutedText}`}>
                  {activeGame.description}
                </p>

                <div
                  className={`mt-6 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13.5px] font-medium ${mutedText}`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {GAME_SERVER_LOCATIONS.join(' • ')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    DDoS Protected
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>24/7 Support</span>
                </div>
              </div>

              {/* Pricing Cards Grid */}
              <section
                id="game-plans"
                aria-label={`${activeGame.name} server plans`}
                className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {activeGame.plans.map((plan, index) => {
                  const isPopular = Boolean(plan.popular);
                  return (
                    <motion.article
                      key={plan.id}
                      initial={
                        isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.97 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      whileHover={isReducedMotion ? undefined : { y: -6 }}
                      transition={{
                        duration: isReducedMotion ? 0.12 : 0.36,
                        delay: isReducedMotion ? 0 : index * 0.045,
                        ease: REVEAL_EASE,
                      }}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors duration-200 ${
                        isPopular
                          ? isLight
                            ? 'border-[#090909] bg-[#f4f4f5] shadow-[0_20px_44px_-24px_rgba(9,9,9,0.22)]'
                            : `${activeGame.accentBorderClass} ${activeGame.accentSoftClass} shadow-[0_22px_50px_-24px_rgba(0,0,0,0.7)]`
                          : cardBg
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                        style={{ backgroundColor: isLight ? '#090909' : activeGame.accentHex }}
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="font-display text-[19px] font-extrabold uppercase tracking-wide">
                            {plan.name}
                          </h2>
                          {isPopular && (
                            <span
                              className={`text-[11.5px] font-bold uppercase tracking-[0.06em] ${
                                isLight ? 'text-[#090909]' : activeGame.accentTextClass
                              }`}
                            >
                              Popular
                            </span>
                          )}
                        </div>

                        <div className="mt-4 flex items-baseline gap-1 font-mono tabular-nums">
                          <span className="text-[32px] font-extrabold leading-none">
                            {formatInrCurrency(plan.priceMonthly)}
                          </span>
                          <span className={`text-[13px] ${mutedText}`}>
                            /month
                          </span>
                        </div>

                        <ul
                          className={`mt-6 flex flex-col gap-3 border-t pt-5 text-[14px] tabular-nums ${
                            isLight ? 'border-[#e4e4e7]' : 'border-white/[0.08]'
                          }`}
                        >
                          <li className="flex items-center gap-2.5">
                            <MemoryStick
                              className={`h-4 w-4 shrink-0 ${mutedText}`}
                              aria-hidden="true"
                            />
                            <span>
                              <strong>{plan.ramGb} GB</strong> RAM
                            </span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <Cpu
                              className={`h-4 w-4 shrink-0 ${mutedText}`}
                              aria-hidden="true"
                            />
                            <span>
                              <strong>{plan.cpuPercent.toLocaleString('en-IN')}%</strong> CPU
                            </span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <HardDrive
                              className={`h-4 w-4 shrink-0 ${mutedText}`}
                              aria-hidden="true"
                            />
                            <span>
                              <strong>{plan.nvmeGb} GB</strong> NVMe SSD
                            </span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <CloudUpload
                              className={`h-4 w-4 shrink-0 ${mutedText}`}
                              aria-hidden="true"
                            />
                            <span>{plan.backups}x Cloud Backups</span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <Plug
                              className={`h-4 w-4 shrink-0 ${mutedText}`}
                              aria-hidden="true"
                            />
                            <span>{plan.ports}x Additional Ports</span>
                          </li>
                          {plan.databases && (
                            <li className="flex items-center gap-2.5">
                              <Database
                                className={`h-4 w-4 shrink-0 ${mutedText}`}
                                aria-hidden="true"
                              />
                              <span>{plan.databases}x Databases</span>
                            </li>
                          )}
                        </ul>
                      </div>

                      {HYPEBITE_DISCORD_INVITE_URL ? (
                        <a
                          href={HYPEBITE_DISCORD_INVITE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-[13.5px] font-bold transition-all duration-150 ${
                            isPopular
                              ? isLight
                                ? 'bg-[#090909] text-white hover:bg-[#27272a]'
                                : 'bg-white text-[#090909] hover:bg-zinc-200'
                              : isLight
                                ? 'border border-[#d4d4d8] bg-white text-[#090909] hover:bg-[#e4e4e7]'
                                : 'border border-white/[0.14] bg-white/[0.06] text-white hover:bg-white/[0.12]'
                          }`}
                        >
                          Order via Support Ticket
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={handleOrderPlan}
                          className={`mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-[13.5px] font-bold transition-all duration-150 ${
                            isPopular
                              ? isLight
                                ? 'bg-[#090909] text-white hover:bg-[#27272a]'
                                : 'bg-white text-[#090909] hover:bg-zinc-200'
                              : isLight
                                ? 'border border-[#d4d4d8] bg-white text-[#090909] hover:bg-[#e4e4e7]'
                                : 'border border-white/[0.14] bg-white/[0.06] text-white hover:bg-white/[0.12]'
                          }`}
                        >
                          Order Now
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </button>
                      )}
                    </motion.article>
                  );
                })}
              </section>

              {/* All Plans Include */}
              <motion.section
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: REVEAL_EASE }}
                className={`mt-14 rounded-2xl border p-6 sm:p-8 ${elevatedBg}`}
              >
                <h2 className="font-display text-[20px] font-bold tracking-tight">
                  All {activeGame.name} Plans Include
                </h2>
                <p className={`mt-1.5 text-[14px] ${mutedText}`}>
                  Hosted in Delhi, Mumbai, and Noida — order by creating a support
                  ticket or reaching out via our Contact page.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {GAME_SHARED_PERKS.map((perk, idx) => (
                    <motion.div
                      key={perk}
                      initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.28,
                        delay: isReducedMotion ? 0 : idx * 0.04,
                        ease: REVEAL_EASE,
                      }}
                      className="flex items-center gap-2.5 text-[14px] font-medium"
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          isLight ? 'text-[#090909]' : 'text-emerald-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Switch to Another Game */}
              <section className="mt-14">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h2 className="font-display text-[19px] font-bold tracking-tight">
                    Browse Other Games
                  </h2>
                  <a
                    href="/games"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/games');
                    }}
                    className={`text-[13.5px] font-semibold ${mutedText} ${
                      isLight ? 'hover:text-[#090909]' : 'hover:text-white'
                    }`}
                  >
                    View all →
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {GAMES_CATALOG.filter((g) => g.slug !== activeGame.slug).map(
                    (game) => (
                      <motion.a
                        key={game.slug}
                        href={`/games/${game.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/games/${game.slug}`);
                        }}
                        whileHover={isReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                        whileTap={isReducedMotion ? undefined : { scale: 0.98 }}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                          isLight
                            ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] hover:border-[#090909]'
                            : 'border-white/[0.1] bg-[#141418] text-zinc-200 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <GameIcon icon={game.icon} className="h-3.5 w-3.5" />
                        {game.shortName}
                      </motion.a>
                    )
                  )}
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        reducedMotion={isReducedMotion}
        onSelectService={handleSelectService}
        onContactSupport={() => onNavigate('/contact')}
        onNavigateSection={(hash) => onNavigate(`/${hash}`)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
