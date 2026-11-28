import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Cpu,
  ExternalLink,
  Filter,
  Globe,
  Layers,
  Mail,
  Radar,
  Server,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { HYPEBITE_STATUS_URL } from '../../config/contact';
import {
  DDOS_FAQ_ITEMS,
  DDOS_HERO_COPY,
  DDOS_STATS,
  DDOS_WORKFLOW_STEPS,
  FLOATING_GLOBE_CARDS,
  type DdosIconKey,
  type DdosStatConfig,
  type FloatingGlobeCardConfig,
} from '../../config/ddosProtection';
import { HOSTING_SERVICES } from '../../config/services';
import { useTheme } from '../../context/ThemeContext';
import { useHostingHeroContext } from '../DynamicThemeProvider';
import { Footer } from '../Footer';
import { Header } from '../Header';
import { ServiceCatalogIcon } from '../ServiceCatalogIcon';
import { GlobalNetworkGlobe } from '../ddos/GlobalNetworkGlobe';
import { ProtectionBentoGrid } from '../ddos/ProtectionBentoGrid';
import { TrafficMitigationDemo } from '../ddos/TrafficMitigationDemo';

export interface DdosProtectionPageProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ICON_MAP: Record<DdosIconKey, LucideIcon> = {
  activity: Activity,
  shield: Shield,
  server: Server,
  radar: Radar,
  filter: Filter,
  layers: Layers,
  cpu: Cpu,
  globe: Globe,
};

function MagneticButtonWrap({
  children,
  reducedMotion,
}: {
  children: ReactNode;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20, mass: 0.45 });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    rawX.set(Math.max(-9, Math.min(9, dx)));
    rawY.set(Math.max(-7, Math.min(7, dy)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reducedMotion ? undefined : { x, y }}
      className="inline-flex"
    >
      {children}
    </motion.div>
  );
}

function AnimatedStatValue({
  stat,
  reducedMotion,
}: {
  stat: DdosStatConfig;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayNum, setDisplayNum] = useState<number>(
    stat.confirmed && typeof stat.numericValue === 'number'
      ? reducedMotion
        ? stat.numericValue
        : 0
      : 0
  );

  useEffect(() => {
    if (!stat.confirmed || typeof stat.numericValue !== 'number' || !isInView) {
      return;
    }
    if (reducedMotion) {
      setDisplayNum(stat.numericValue);
      return;
    }
    const controls = animate(0, stat.numericValue, {
      duration: 1.35,
      ease: REVEAL_EASE,
      onUpdate: (latest) => setDisplayNum(latest),
    });
    return () => controls.stop();
  }, [stat.confirmed, stat.numericValue, isInView, reducedMotion]);

  if (stat.confirmed && typeof stat.numericValue === 'number') {
    const decimals = stat.decimals ?? 0;
    const formatted =
      decimals > 0
        ? displayNum.toFixed(decimals)
        : Math.round(displayNum).toLocaleString('en-US');
    return (
      <span ref={ref} className="tabular-nums">
        {stat.prefix ?? ''}
        {formatted}
        {stat.suffix ?? ''}
      </span>
    );
  }

  return <span ref={ref}>{stat.descriptiveValue}</span>;
}

const SLOT_POSITION_CLASS: Record<FloatingGlobeCardConfig['slot'], string> = {
  'top-left': 'lg:left-[8%] lg:top-[36%]',
  'bottom-left': 'lg:left-[34%] lg:top-[64%]',
  'top-right': 'lg:right-[20%] lg:top-[18%]',
  'bottom-right': 'lg:right-[8%] lg:top-[56%]',
};

const SLOT_PARALLAX_FACTOR: Record<FloatingGlobeCardConfig['slot'], number> = {
  'top-left': 14,
  'bottom-left': 18,
  'top-right': -16,
  'bottom-right': -12,
};

function FloatingGlobeCard({
  card,
  index,
  reducedMotion,
  pointerX,
  pointerY,
}: {
  card: FloatingGlobeCardConfig;
  index: number;
  reducedMotion: boolean;
  pointerX: ReturnType<typeof useSpring>;
  pointerY: ReturnType<typeof useSpring>;
}) {
  const Icon = ICON_MAP[card.icon];
  const factor = SLOT_PARALLAX_FACTOR[card.slot];
  const shiftX = useTransform(pointerX, (vx) => vx * factor);
  const shiftY = useTransform(
    pointerY,
    (vy) => vy * (Math.abs(factor) * 0.65)
  );

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reducedMotion ? 0.16 : 0.56,
        delay: reducedMotion ? 0 : 0.25 + index * 0.1,
        ease: REVEAL_EASE,
      }}
      className={`lg:absolute lg:z-20 lg:w-[228px] xl:w-[244px] ${SLOT_POSITION_CLASS[card.slot]}`}
      style={
        reducedMotion
          ? undefined
          : {
              x: shiftX,
              y: shiftY,
            }
      }
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, index % 2 === 0 ? -6 : 6, 0],
              }
        }
        transition={{
          duration: 4.6 + index * 0.55,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3.5 text-left shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-[var(--text-muted)]"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
            <Icon className="h-3.5 w-3.5 stroke-[2.1]" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold tracking-tight text-[var(--text-secondary)]">
            {card.label}
          </span>
        </div>

        <p className="font-display mt-2.5 text-[18px] font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-[19px]">
          {card.confirmed && card.confirmedMetric
            ? card.confirmedMetric
            : card.descriptiveHeadline}
        </p>
        <p className="mt-1 text-[12px] leading-snug text-[var(--text-muted)]">
          {card.descriptiveDetail}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function DdosProtectionPage({
  currentPath,
  onNavigate,
}: DdosProtectionPageProps) {
  const { isDark } = useTheme();
  const { isReducedMotion } = useHostingHeroContext();
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    DDOS_FAQ_ITEMS[0]?.id ?? null
  );

  const pointerOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, { stiffness: 120, damping: 24 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 120, damping: 24 });

  const handleHeroPointerMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (isReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerOffsetRef.current.x = nx;
    pointerOffsetRef.current.y = ny;
    rawPointerX.set(nx);
    rawPointerY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    pointerOffsetRef.current.x = 0;
    pointerOffsetRef.current.y = 0;
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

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

      <main>
        <section
          aria-labelledby="ddos-hero-heading"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
          className="relative overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-main)] pt-12 sm:pt-16 lg:pt-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage: isDark
                ? 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)'
                : 'radial-gradient(rgba(9,9,9,0.075) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
            style={{
              background: isDark
                ? 'radial-gradient(58% 60% at 50% 18%, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.02) 48%, transparent 100%)'
                : 'radial-gradient(58% 60% at 50% 18%, rgba(9, 9, 9, 0.055) 0%, rgba(9, 9, 9, 0.015) 48%, transparent 100%)',
            }}
          />

          <div className="relative z-20 mx-auto max-w-4xl px-5 text-center sm:px-8">
            <motion.p
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isReducedMotion ? 0.14 : 0.45, ease: REVEAL_EASE }}
              className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] sm:text-[13px]"
            >
              {DDOS_HERO_COPY.eyebrow}
            </motion.p>

            <motion.h1
              id="ddos-hero-heading"
              initial={
                isReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: isReducedMotion ? 0.16 : 0.58,
                delay: isReducedMotion ? 0 : 0.07,
                ease: REVEAL_EASE,
              }}
              className="font-display mt-3.5 text-[clamp(2.4rem,5.4vw,4.35rem)] font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
            >
              {DDOS_HERO_COPY.heading}
            </motion.h1>

            <motion.p
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.16 : 0.52,
                delay: isReducedMotion ? 0 : 0.14,
                ease: REVEAL_EASE,
              }}
              className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.65] text-[var(--text-secondary)] sm:text-[17px]"
            >
              {DDOS_HERO_COPY.description}
            </motion.p>
          </div>

          <div className="relative mx-auto mt-6 max-w-7xl px-4 sm:mt-8 sm:px-8 lg:mt-4">
            <div className="relative h-[320px] w-full sm:h-[400px] lg:h-[470px] xl:h-[510px]">
              <div className="absolute inset-0 z-10">
                <GlobalNetworkGlobe
                  isDark={isDark}
                  reducedMotion={isReducedMotion}
                  pointerOffsetRef={pointerOffsetRef}
                />
              </div>

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 hidden h-full w-full lg:block"
              >
                {FLOATING_GLOBE_CARDS.map((card, idx) => {
                  const [x1, y1] = card.cardAnchor;
                  const [x2, y2] = card.globeAnchor;
                  const mx = (x1 + x2) / 2;
                  const my = Math.min(y1, y2) - 6;
                  return (
                    <g key={card.id}>
                      <motion.path
                        d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                        fill="none"
                        stroke={
                          isDark
                            ? 'rgba(255, 255, 255, 0.32)'
                            : 'rgba(9, 9, 9, 0.28)'
                        }
                        strokeWidth="0.22"
                        strokeDasharray="1.1 1.1"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                          pathLength: 1,
                          opacity: 1,
                          strokeDashoffset: isReducedMotion ? 0 : [0, -8.8],
                        }}
                        transition={{
                          pathLength: {
                            duration: 0.9,
                            delay: 0.3 + idx * 0.1,
                            ease: REVEAL_EASE,
                          },
                          opacity: { duration: 0.4, delay: 0.3 + idx * 0.1 },
                          strokeDashoffset: {
                            duration: 5.5,
                            repeat: Infinity,
                            ease: 'linear',
                          },
                        }}
                      />
                      <circle
                        cx={x2}
                        cy={y2}
                        r="0.55"
                        fill={isDark ? '#ffffff' : '#090909'}
                        fillOpacity="0.82"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="hidden lg:block">
                {FLOATING_GLOBE_CARDS.map((card, idx) => (
                  <FloatingGlobeCard
                    key={card.id}
                    card={card}
                    index={idx}
                    reducedMotion={isReducedMotion}
                    pointerX={smoothPointerX}
                    pointerY={smoothPointerY}
                  />
                ))}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-24 sm:h-28"
                style={{
                  background: isDark
                    ? 'linear-gradient(180deg, rgba(9,9,9,0) 0%, rgba(9,9,9,0.72) 65%, #090909 100%)'
                    : 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.74) 65%, #ffffff 100%)',
                }}
              />
            </div>

            <div className="relative z-20 -mt-4 grid grid-cols-1 gap-3.5 pb-6 sm:grid-cols-2 lg:hidden">
              {FLOATING_GLOBE_CARDS.map((card, idx) => (
                <FloatingGlobeCard
                  key={card.id}
                  card={card}
                  index={idx}
                  reducedMotion={isReducedMotion}
                  pointerX={smoothPointerX}
                  pointerY={smoothPointerY}
                />
              ))}
            </div>

            <p className="relative z-20 pb-5 text-center text-[11.5px] text-[var(--text-muted)]">
              {DDOS_HERO_COPY.globeCaption}
            </p>
          </div>
        </section>

        <section
          aria-label="Protection overview metrics"
          className="relative bg-[var(--bg-main)] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: isReducedMotion ? 0.16 : 0.55,
                ease: REVEAL_EASE,
              }}
              className="grid grid-cols-1 divide-y divide-[var(--border-color)] overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] sm:grid-cols-2 sm:divide-y-0 md:grid-cols-4 md:divide-x"
            >
              {DDOS_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`flex flex-col items-center justify-center px-6 py-8 text-center sm:py-9 ${
                    idx === 2 || idx === 3
                      ? 'sm:border-t sm:border-[var(--border-color)] md:border-t-0'
                      : ''
                  } ${
                    idx === 1 || idx === 3
                      ? 'sm:border-l sm:border-[var(--border-color)] md:border-l-0'
                      : ''
                  }`}
                >
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    {stat.label}
                  </span>
                  <div className="font-display mt-2.5 text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold leading-none tracking-tight text-[var(--text-primary)]">
                    <AnimatedStatValue
                      stat={stat}
                      reducedMotion={isReducedMotion}
                    />
                  </div>
                  <span className="mt-2 text-xs text-[var(--text-muted)]">
                    {stat.descriptiveNote}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <TrafficMitigationDemo
          isDark={isDark}
          reducedMotion={isReducedMotion}
        />

        <ProtectionBentoGrid isDark={isDark} reducedMotion={isReducedMotion} />

        <section
          aria-labelledby="how-ddos-works-heading"
          className="relative border-t border-[var(--border-color)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: isReducedMotion ? 0.16 : 0.48, ease: REVEAL_EASE }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--text-secondary)]">
                MITIGATION PIPELINE
              </p>
              <h2
                id="how-ddos-works-heading"
                className="font-display mt-2.5 text-[clamp(1.85rem,3.4vw,2.55rem)] font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
              >
                How DDoS Protection Works
              </h2>
            </motion.div>

            <div className="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DDOS_WORKFLOW_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={
                    isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: isReducedMotion ? 0.16 : 0.45,
                    delay: isReducedMotion ? 0 : idx * 0.08,
                    ease: REVEAL_EASE,
                  }}
                  className="relative flex flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
                >
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="protected-services-heading"
          className="relative border-t border-[var(--border-color)] bg-[var(--bg-main)] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: isReducedMotion ? 0.16 : 0.48, ease: REVEAL_EASE }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--text-secondary)]">
                PROTECTED HOSTING SERVICES
              </p>
              <h2
                id="protected-services-heading"
                className="font-display mt-2.5 text-[clamp(1.85rem,3.4vw,2.55rem)] font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
              >
                Explore Hypebite Hosting
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Choose the hosting environment built for your community, bot
                workload, or server infrastructure.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOSTING_SERVICES.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={
                    isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: isReducedMotion ? 0.16 : 0.48,
                    delay: isReducedMotion ? 0 : idx * 0.08,
                    ease: REVEAL_EASE,
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="shrink-0 scale-90">
                        <ServiceCatalogIcon icon={service.catalog.icon} />
                      </div>
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                        {service.serviceName}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.catalog.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateToService(service.id)}
                    className="accent-focus-ring mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
                  >
                    <span>{service.catalog.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="ddos-faq-heading"
          className="relative border-t border-[var(--border-color)] bg-[var(--bg-secondary)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: isReducedMotion ? 0.16 : 0.48, ease: REVEAL_EASE }}
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--text-secondary)]">
                QUESTIONS &amp; ANSWERS
              </p>
              <h2
                id="ddos-faq-heading"
                className="font-display mt-2.5 text-[clamp(1.85rem,3.4vw,2.45rem)] font-extrabold tracking-tight text-[var(--text-primary)]"
              >
                DDoS Protection FAQ
              </h2>
            </motion.div>

            <div className="mt-8 divide-y divide-[var(--border-color)] overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              {DDOS_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className="accent-focus-ring flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--surface-hover)] sm:px-6"
                      >
                        <span className="font-display text-[15.5px] font-bold tracking-tight text-[var(--text-primary)] sm:text-[16.5px]">
                          {item.question}
                        </span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{
                            duration: isReducedMotion ? 0.1 : 0.24,
                            ease: REVEAL_EASE,
                          }}
                          className="shrink-0 text-[var(--text-secondary)]"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </motion.span>
                      </button>
                    </h3>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6 sm:pb-6">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="ddos-cta-heading"
          className="relative border-t border-[var(--border-color)] bg-[var(--bg-main)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: isReducedMotion ? 0.16 : 0.52, ease: REVEAL_EASE }}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-12 text-center shadow-[var(--shadow-card)] sm:px-12 sm:py-16"
            >
              <h2
                id="ddos-cta-heading"
                className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
              >
                Need Assistance or Network Updates?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Connect directly with our team for hosting questions or check
                current operational status anytime.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButtonWrap reducedMotion={isReducedMotion}>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                        return;
                      }
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="accent-focus-ring inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Contact Our Team</span>
                  </a>
                </MagneticButtonWrap>

                <MagneticButtonWrap reducedMotion={isReducedMotion}>
                  <a
                    href={HYPEBITE_STATUS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-focus-ring inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-active)]"
                  >
                    <Activity className="h-4 w-4" aria-hidden="true" />
                    <span>View Status Page</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </MagneticButtonWrap>
              </div>
            </motion.div>
          </div>
        </section>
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
