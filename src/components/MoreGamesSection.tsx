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
  Shield,
  Skull,
  Sparkles,
  Swords,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
import { DirectoryHeroSvg } from './games/GameSceneSvg';

export interface MoreGamesSectionProps {
  reducedMotion: boolean;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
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

export function MoreGamesSection({
  reducedMotion,
  onNavigate,
}: MoreGamesSectionProps) {
  const { isLight } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GameCategory>(
    'All'
  );

  const visibleGames = useMemo(() => {
    if (selectedCategory === 'All') return GAMES_CATALOG;
    return GAMES_CATALOG.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  // Duplicate list for seamless CSS marquee loop
  const marqueeItems = useMemo(
    () => [
      { slug: 'minecraft', name: 'Minecraft Hosting', href: '/minecraft/budget', serviceId: 'minecraft', icon: 'pickaxe' as GameIconKey },
      ...GAMES_CATALOG.map((g) => ({
        slug: g.slug,
        name: `${g.shortName} Hosting`,
        href: `/games/${g.slug}`,
        serviceId: undefined,
        icon: g.icon,
      })),
    ],
    []
  );

  const sectionBg = isLight
    ? 'bg-white border-[#e4e4e7] text-[#090909]'
    : 'bg-[#09090b] border-white/[0.06] text-white';

  const cardClass = isLight
    ? 'border-[#e4e4e7] bg-[#fafafa] hover:border-[#090909] hover:bg-white'
    : 'border-white/[0.08] bg-[#121216] hover:border-white/25 hover:bg-[#17171d]';

  const mutedText = isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]';
  const subtleText = isLight ? 'text-[#71717a]' : 'text-[#71717a]';

  return (
    <section
      id="more-games"
      aria-labelledby="more-games-heading"
      className={`relative z-20 overflow-hidden border-t py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${sectionBg}`}
    >
      {/* Animated constellation SVG backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden opacity-75"
      >
        <DirectoryHeroSvg
          reducedMotion={reducedMotion}
          isLight={isLight}
          className="h-[260px] w-[900px] max-w-none shrink-0"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.35, ease: REVEAL_EASE }}
            className={`text-[12.5px] font-semibold uppercase tracking-[0.14em] ${mutedText}`}
          >
            {GAME_SERVER_LOCATIONS.join(' • ')}
          </motion.p>

          <motion.h2
            id="more-games-heading"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.04, ease: REVEAL_EASE }}
            className="mt-2.5 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight"
          >
            More Games We Host
          </motion.h2>

          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.42, delay: 0.08, ease: REVEAL_EASE }}
            className={`mt-3 text-[15.5px] leading-[1.6] sm:text-[16.5px] ${mutedText}`}
          >
            Launch low-latency NVMe servers for 16+ popular titles with DDoS
            protection, 5x cloud backups, and 24/7 support.
          </motion.p>
        </div>

        {/* Continuous marquee strip of all hosted game names */}
        <div
          className="hb-marquee-group relative mt-10 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className={reducedMotion ? 'flex flex-wrap justify-center gap-2.5' : 'hb-marquee-track gap-3'}>
            {(reducedMotion ? marqueeItems : [...marqueeItems, ...marqueeItems]).map(
              (item, idx) => {
                const Icon = ICONS[item.icon];
                return (
                  <a
                    key={`${item.slug}-${idx}`}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(
                        item.href,
                        item.serviceId ? { serviceId: item.serviceId } : undefined
                      );
                    }}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                      isLight
                        ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] hover:border-[#090909] hover:bg-white'
                        : 'border-white/[0.1] bg-[#141418] text-zinc-200 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    <span>{item.name}</span>
                  </a>
                );
              }
            )}
          </div>
        </div>

        {/* Interactive Category Tabs with animated layoutId indicator */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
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
                    layoutId="home-games-filter-pill"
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

        {/* Animated Game Cards Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleGames.map((game, index) => {
              const Icon = ICONS[game.icon];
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
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 18, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.94 }
                  }
                  transition={{
                    duration: reducedMotion ? 0.12 : 0.3,
                    delay: reducedMotion ? 0 : Math.min(index * 0.025, 0.25),
                    ease: REVEAL_EASE,
                  }}
                  whileHover={reducedMotion ? undefined : { y: -5 }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-colors duration-200 ${cardClass}`}
                >
                  {/* Top accent bar draw on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ backgroundColor: isLight ? '#090909' : game.accentHex }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-110 ${
                          isLight
                            ? 'border-[#e4e4e7] bg-white text-[#090909]'
                            : `${game.accentSoftClass} ${game.accentBorderClass} ${game.accentTextClass}`
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className={`text-[11px] font-medium ${subtleText}`}>
                        {game.category}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-[15.5px] font-bold tracking-tight">
                      {game.shortName}
                    </h3>
                    <p className={`mt-0.5 text-[11.5px] ${subtleText}`}>
                      Server Hosting
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between tabular-nums">
                    <span className="font-mono text-[13.5px] font-bold">
                      {formatInrCurrency(startPrice)}
                      <span className={`text-[11px] font-normal ${mutedText}`}>
                        /mo
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 ${mutedText}`}
                      aria-hidden="true"
                    />
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <motion.a
            href="/games"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/games');
            }}
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-bold transition-colors ${
              isLight
                ? 'bg-[#090909] text-white hover:bg-[#27272a]'
                : 'bg-white text-[#090909] hover:bg-zinc-200'
            }`}
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>Explore All Game Servers</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
