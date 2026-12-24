import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  Compass,
  Crosshair,
  Factory,
  Flame,
  Gamepad2,
  Leaf,
  Moon,
  Pickaxe,
  Rocket,
  Search,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Wind,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import heroArkImg from '../assets/images/hero_ark_1798099424607.jpg';
import heroFivemImg from '../assets/images/hero_fivem_1798099426240.jpg';
import heroHytaleImg from '../assets/images/hero_hytale_1798099421175.jpg';
import heroPalworldImg from '../assets/images/hero_palworld_1798099424055.jpg';
import heroRustImg from '../assets/images/hero_rust_1798099424771.jpg';
import heroValheimImg from '../assets/images/hero_valheim_1798099427340.jpg';
import {
  GAME_CATEGORIES,
  GAME_SERVER_LOCATIONS,
  GAMES_CATALOG,
  getGameStartingPrice,
  type GameCategory,
  type GameIconKey,
} from '../config/games';
import { formatInrCurrency } from '../config/minecraftHosting';
import { useTheme } from '../context/ThemeContext';

export interface MoreGamesSectionProps {
  reducedMotion: boolean;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'name-asc';

interface DisplayGameCard {
  slug: string;
  name: string;
  category: GameCategory;
  icon: GameIconKey;
  accentHex: string;
  startPrice: number;
  priceSuffix: string;
  href: string;
  serviceId?: string;
  coverSrc?: string;
  popularRank: number;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ICONS: Record<GameIconKey, LucideIcon> = {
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

const COVER_IMAGES: Record<string, string> = {
  minecraft: '/assets/optimized/hero-minecraft.webp',
  hytale: heroHytaleImg,
  rust: heroRustImg,
  palworld: heroPalworldImg,
  fivem: heroFivemImg,
  ark: heroArkImg,
  valheim: heroValheimImg,
};

export function MoreGamesSection({
  reducedMotion,
  onNavigate,
}: MoreGamesSectionProps) {
  const { isLight } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GameCategory>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const allCards = useMemo<DisplayGameCard[]>(() => {
    const minecraftCard: DisplayGameCard = {
      slug: 'minecraft',
      name: 'Minecraft',
      category: 'Sandbox',
      icon: 'pickaxe',
      accentHex: '#22c55e',
      startPrice: 35,
      priceSuffix: '/GB',
      href: '/minecraft/budget',
      serviceId: 'minecraft',
      coverSrc: COVER_IMAGES.minecraft,
      popularRank: 0,
    };

    const otherCards: DisplayGameCard[] = GAMES_CATALOG.map((game, idx) => ({
      slug: game.slug,
      name: game.shortName,
      category: game.category,
      icon: game.icon,
      accentHex: game.accentHex,
      startPrice: getGameStartingPrice(game),
      priceSuffix: '',
      href: `/games/${game.slug}`,
      coverSrc: COVER_IMAGES[game.slug],
      popularRank: idx + 1,
    }));

    return [minecraftCard, ...otherCards];
  }, []);

  const visibleGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = allCards.filter((card) => {
      const matchesCategory =
        selectedCategory === 'All' || card.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        card.name.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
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
  }, [allCards, searchQuery, selectedCategory, sortBy]);

  const sectionBg = isLight
    ? 'bg-white border-[#e4e4e7] text-[#090909]'
    : 'bg-[#07070b] border-white/[0.06] text-white';

  const cardClass = isLight
    ? 'border-[#e4e4e7] bg-[#fafafa] hover:border-[#090909]/30 hover:bg-white shadow-sm'
    : 'border-white/[0.08] bg-[#131318] hover:border-white/[0.22] hover:bg-[#17171e]';

  const controlClass = isLight
    ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] placeholder:text-[#71717a] focus:border-[#090909]'
    : 'border-white/[0.1] bg-[#111116] text-white placeholder:text-zinc-500 focus:border-white/35';

  const mutedText = isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]';

  return (
    <section
      id="all-games"
      aria-labelledby="all-games-heading"
      className={`relative z-20 overflow-hidden border-t py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${sectionBg}`}
    >
      {/* Subtle dark-mode starfield glow */}
      {!isLight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 35% at 50% 0%, rgba(217,249,110,0.05) 0%, transparent 100%)',
          }}
        />
      )}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Row: Heading Left, Sort + Search Right (matching requested layout) */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${mutedText}`}
            >
              {GAME_SERVER_LOCATIONS.join(' • ')}
            </p>
            <h2
              id="all-games-heading"
              className="font-display mt-1.5 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08] tracking-tight"
            >
              All Games
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="home-games-sort">
              Sort games
            </label>
            <select
              id="home-games-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className={`accent-focus-ring h-11 cursor-pointer rounded-xl border px-3.5 text-[13.5px] font-medium outline-none transition-colors ${controlClass}`}
            >
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

            <div className="relative w-full sm:w-[240px]">
              <Search
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${mutedText}`}
                aria-hidden="true"
              />
              <label className="sr-only" htmlFor="home-games-search">
                Search games
              </label>
              <input
                id="home-games-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games..."
                className={`accent-focus-ring h-11 w-full rounded-xl border pl-10 pr-9 text-[13.5px] outline-none transition-colors ${controlClass}`}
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

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          {GAME_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative h-9 cursor-pointer rounded-full px-4 text-[13px] font-semibold whitespace-nowrap transition-colors ${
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
                    layoutId="home-all-games-filter-pill"
                    transition={
                      reducedMotion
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

        {/* 5-Column Visual Game Cards Grid */}
        {visibleGames.length === 0 ? (
          <div
            className={`mt-10 rounded-2xl border p-12 text-center ${
              isLight
                ? 'border-[#e4e4e7] bg-[#fafafa]'
                : 'border-white/[0.08] bg-[#131318]'
            }`}
          >
            <p className="font-display text-lg font-bold">No matching games found</p>
            <p className={`mt-1 text-sm ${mutedText}`}>
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 inline-flex h-10 cursor-pointer items-center rounded-full bg-[#d9f96e] px-5 text-xs font-bold text-[#0b0d06] transition-colors hover:bg-[#e5ff8a]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          >
            <AnimatePresence mode="popLayout">
              {visibleGames.map((game, index) => {
                const Icon = ICONS[game.icon];

                return (
                  <motion.article
                    key={game.slug}
                    layout
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.95 }
                    }
                    transition={{
                      duration: reducedMotion ? 0.1 : 0.28,
                      delay: reducedMotion ? 0 : Math.min(index * 0.02, 0.2),
                      ease: REVEAL_EASE,
                    }}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors duration-200 ${cardClass}`}
                  >
                    {/* Top Cover Artwork */}
                    <a
                      href={game.href}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                        e.preventDefault();
                        onNavigate(
                          game.href,
                          game.serviceId ? { serviceId: game.serviceId } : undefined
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
                            style={{ boxShadow: `0 8px 30px ${game.accentHex}33` }}
                          >
                            <Icon className="h-7 w-7" aria-hidden="true" />
                          </div>
                          <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/85">
                            {game.category}
                          </span>
                        </div>
                      )}
                    </a>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="font-display text-[17px] font-extrabold tracking-tight">
                          {game.name}
                        </h3>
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
                        className="accent-focus-ring mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#d9f96e] text-[13.5px] font-bold text-[#0b0d06] transition-all duration-200 hover:bg-[#e5ff8a] active:scale-[0.98]"
                      >
                        Start Now
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="mt-10 flex justify-center">
          <a
            href="/games"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('/games');
            }}
            className={`accent-focus-ring inline-flex h-11 items-center gap-2 rounded-full border px-6 text-[13.5px] font-bold transition-colors ${
              isLight
                ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] hover:border-[#090909]'
                : 'border-white/[0.12] bg-[#131318] text-white hover:border-white/30 hover:bg-[#1a1a22]'
            }`}
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>Explore Full Game Directory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
