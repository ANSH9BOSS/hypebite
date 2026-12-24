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
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HYPEBITE_DISCORD_INVITE_URL } from '../../config/community';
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

  const activeGame: GameCatalogEntry | undefined = slug
    ? getGameBySlug(slug)
    : undefined;

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GAMES_CATALOG.filter((game) => {
      const matchesCat =
        selectedCategory === 'All' || game.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        game.name.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.tagline.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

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

              {/* Search & Category Filter */}
              <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-xs">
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
                    className={`h-10 w-full rounded-xl border pl-10 pr-4 text-[14px] outline-none transition-colors ${
                      isLight
                        ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] placeholder:text-[#71717a] focus:border-[#090909]'
                        : 'border-white/[0.1] bg-[#141418] text-white placeholder:text-[#71717a] focus:border-white/50'
                    }`}
                  />
                </div>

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
              </div>

              {/* Featured Minecraft Banner */}
              {(selectedCategory === 'All' || selectedCategory === 'Sandbox') &&
                (!searchQuery.trim() ||
                  'minecraft'.includes(searchQuery.trim().toLowerCase())) && (
                  <motion.a
                    href="/minecraft/budget"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/minecraft/budget', { serviceId: 'minecraft' });
                    }}
                    whileHover={isReducedMotion ? undefined : { y: -3 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className={`group relative mt-8 flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-6 transition-colors duration-200 sm:flex-row sm:items-center ${
                      isLight
                        ? 'border-[#d4d4d8] bg-[#f4f4f5] hover:border-[#090909]'
                        : 'border-emerald-400/30 bg-emerald-500/[0.06] hover:border-emerald-400/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        animate={
                          isReducedMotion ? undefined : { y: [0, -3, 0] }
                        }
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                          isLight
                            ? 'bg-[#090909] text-white'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        <Gamepad2 className="h-6 w-6" aria-hidden="true" />
                      </motion.div>
                      <div>
                        <h2 className="font-display text-[20px] font-bold tracking-tight">
                          Minecraft Server Hosting
                        </h2>
                        <p className={`mt-1 text-[14px] ${mutedText}`}>
                          Budget (₹35/GB) · Standard (₹60/GB) · Premium (₹70/GB) ·
                          Hourly Testing Lab
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold">
                      Explore Plans
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </motion.a>
                )}

              {/* Animated Game Grid */}
              <motion.div
                layout
                className="relative mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredGames.map((game, index) => {
                    const startPrice = getGameStartingPrice(game);
                    return (
                      <motion.a
                        key={game.slug}
                        layout
                        href={`/games/${game.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/games/${game.slug}`);
                        }}
                        initial={
                          isReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 20, scale: 0.96 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          isReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.94 }
                        }
                        transition={{
                          duration: isReducedMotion ? 0.12 : 0.34,
                          delay: isReducedMotion ? 0 : Math.min(index * 0.03, 0.28),
                          ease: REVEAL_EASE,
                        }}
                        whileHover={isReducedMotion ? undefined : { y: -6 }}
                        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors duration-200 ${cardBg} ${
                          isLight
                            ? 'hover:border-[#090909] hover:shadow-[0_18px_36px_-22px_rgba(9,9,9,0.2)]'
                            : 'hover:border-white/25 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.85)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                          style={{ backgroundColor: isLight ? '#090909' : game.accentHex }}
                        />

                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-110 ${
                                isLight
                                  ? 'border-[#e4e4e7] bg-white text-[#090909]'
                                  : `${game.accentSoftClass} ${game.accentBorderClass} ${game.accentTextClass}`
                              }`}
                            >
                              <GameIcon icon={game.icon} className="h-5 w-5" />
                            </div>
                            <span className={`text-[12px] font-medium ${subtleText}`}>
                              {game.category}
                            </span>
                          </div>

                          <h2 className="mt-4 font-display text-[20px] font-bold tracking-tight">
                            {game.name}
                          </h2>
                          <p className={`mt-1.5 line-clamp-2 text-[14px] leading-[1.6] ${mutedText}`}>
                            {game.description}
                          </p>
                        </div>

                        <div
                          className={`mt-6 flex items-center justify-between border-t pt-4 ${
                            isLight ? 'border-[#e4e4e7]' : 'border-white/[0.08]'
                          }`}
                        >
                          <div className="tabular-nums">
                            <span className={`block text-[11.5px] ${subtleText}`}>
                              Starting at
                            </span>
                            <span className="font-mono text-[17px] font-bold">
                              {formatInrCurrency(startPrice)}
                              <span className={`text-[12px] font-normal ${mutedText}`}>
                                /mo
                              </span>
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold">
                            {game.plans.length} Plans
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </motion.a>
                    );
                  })}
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
