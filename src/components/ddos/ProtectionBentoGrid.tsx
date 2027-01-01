import { useRef, useState, type MouseEvent } from 'react';
import {
  Activity,
  Cpu,
  Filter,
  Globe,
  Layers,
  Radar,
  Server,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  PROTECTION_BENTO_FEATURES,
  type DdosIconKey,
  type ProtectionBentoItem,
} from '../../config/ddosProtection';

export interface ProtectionBentoGridProps {
  isDark: boolean;
  reducedMotion: boolean;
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

function MonochromeIllustration({
  kind,
  hovered,
  reducedMotion,
}: {
  kind: ProtectionBentoItem['illustration'];
  hovered: boolean;
  reducedMotion: boolean;
}) {
  switch (kind) {
    case 'filtering':
      return (
        <svg
          viewBox="0 0 260 88"
          className="h-[80px] w-full text-[var(--text-primary)]"
          fill="none"
          aria-hidden="true"
        >
          <line x1="8" y1="22" x2="112" y2="34" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="8" y1="44" x2="112" y2="44" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.6" />
          <line x1="8" y1="66" x2="112" y2="54" stroke="#ef4444" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="3 4" />
          <rect x="112" y="14" width="36" height="60" rx="8" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
          <line x1="122" y1="28" x2="138" y2="28" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="122" y1="44" x2="138" y2="44" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="122" y1="60" x2="138" y2="60" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
          <motion.line
            x1="148"
            y1="44"
            x2="250"
            y2="44"
            stroke="currentColor"
            strokeOpacity="0.82"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={
              reducedMotion
                ? undefined
                : { strokeDashoffset: hovered ? -36 : -12 }
            }
            transition={{ duration: 1.4, ease: 'linear', repeat: hovered ? Infinity : 0 }}
          />
          <circle cx="248" cy="44" r="4" fill="currentColor" fillOpacity="0.88" />
        </svg>
      );
    case 'detection':
      return (
        <svg viewBox="0 0 180 78" className="h-[72px] w-full text-[var(--text-primary)]" fill="none" aria-hidden="true">
          <circle cx="90" cy="39" r="30" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" />
          <circle cx="90" cy="39" r="20" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="90" cy="39" r="10" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
          <motion.line
            x1="90"
            y1="39"
            x2="116"
            y2="22"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ transformOrigin: '90px 39px' }}
            animate={reducedMotion ? undefined : { rotate: hovered ? 360 : 0 }}
            transition={{ duration: 3, ease: 'linear', repeat: hovered ? Infinity : 0 }}
          />
          <circle cx="90" cy="39" r="3" fill="currentColor" />
        </svg>
      );
    case 'mitigation':
      return (
        <svg viewBox="0 0 180 78" className="h-[72px] w-full text-[var(--text-primary)]" fill="none" aria-hidden="true">
          <path d="M18 52 L54 52 L72 20 L86 58 L104 34 L120 46 L162 46" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.4" />
          <path d="M90 12 L90 66" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M90 46 L162 46" stroke="currentColor" strokeOpacity="0.9" strokeWidth="2" strokeLinecap="round" />
          <circle cx="72" cy="20" r="3.5" fill="#ef4444" fillOpacity="0.8" />
        </svg>
      );
    case 'availability':
      return (
        <svg viewBox="0 0 180 78" className="h-[72px] w-full text-[var(--text-primary)]" fill="none" aria-hidden="true">
          <path d="M16 40 Q 52 14 90 40 T 164 40" stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.6" />
          <path d="M16 48 Q 52 70 90 48 T 164 48" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="3 4" />
          <circle cx="16" cy="40" r="3" fill="currentColor" />
          <circle cx="90" cy="40" r="3.5" fill="currentColor" />
          <circle cx="164" cy="40" r="3" fill="currentColor" />
        </svg>
      );
    case 'infrastructure':
      return (
        <svg viewBox="0 0 180 78" className="h-[72px] w-full text-[var(--text-primary)]" fill="none" aria-hidden="true">
          {[14, 34, 54].map((y, idx) => (
            <g key={y}>
              <rect
                x="34"
                y={y}
                width="112"
                height="13"
                rx="4"
                stroke="currentColor"
                strokeOpacity={0.28 + idx * 0.18}
                strokeWidth="1.3"
                fill="currentColor"
                fillOpacity="0.04"
              />
              <rect
                x="44"
                y={y + 4.5}
                width={38 + idx * 14}
                height="4"
                rx="2"
                fill="currentColor"
                fillOpacity={0.45 + idx * 0.16}
              />
            </g>
          ))}
        </svg>
      );
    case 'application':
      return (
        <svg viewBox="0 0 260 88" className="h-[80px] w-full text-[var(--text-primary)]" fill="none" aria-hidden="true">
          <rect x="20" y="18" width="64" height="52" rx="8" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1.4" fill="currentColor" fillOpacity="0.04" />
          <rect x="98" y="12" width="64" height="64" rx="8" stroke="currentColor" strokeOpacity="0.62" strokeWidth="1.6" fill="currentColor" fillOpacity="0.06" />
          <rect x="176" y="18" width="64" height="52" rx="8" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1.4" fill="currentColor" fillOpacity="0.04" />
          <line x1="84" y1="44" x2="98" y2="44" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="162" y1="44" x2="176" y2="44" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="114" y="34" width="32" height="5" rx="2" fill="currentColor" fillOpacity="0.82" />
          <rect x="114" y="45" width="22" height="4" rx="2" fill="currentColor" fillOpacity="0.4" />
        </svg>
      );
  }
}

function BentoCard({
  item,
  index,
  isDark,
  reducedMotion,
}: {
  item: ProtectionBentoItem;
  index: number;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const Icon = ICON_MAP[item.icon];
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(160);
  const rawY = useMotionValue(90);
  const mouseX = useSpring(rawX, { stiffness: 300, damping: 28 });
  const mouseY = useSpring(rawY, { stiffness: 300, damping: 28 });

  const spotlightColor = isDark
    ? 'rgba(255, 255, 255, 0.08)'
    : 'rgba(9, 9, 9, 0.055)';
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor} 0%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const spanClass =
    item.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1';

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reducedMotion ? 0.16 : 0.48,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: REVEAL_EASE,
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out sm:p-7 ${spanClass} ${
        reducedMotion ? '' : 'hover:-translate-y-1 hover:shadow-[var(--shadow-card)]'
      }`}
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-5 w-5 stroke-[1.9]" aria-hidden="true" />
          </div>
          <span className="text-xs font-medium text-[var(--text-muted)]">
            {item.subtitle}
          </span>
        </div>

        <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-[var(--text-primary)]">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3">
        <MonochromeIllustration
          kind={item.illustration}
          hovered={hovered}
          reducedMotion={reducedMotion}
        />
      </div>
    </motion.article>
  );
}

export function ProtectionBentoGrid({
  isDark,
  reducedMotion,
}: ProtectionBentoGridProps) {
  return (
    <section
      aria-labelledby="protection-features-heading"
      className="relative border-t border-[var(--border-color)] bg-[var(--bg-main)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0.16 : 0.5, ease: REVEAL_EASE }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--text-secondary)]">
            LAYERED NETWORK SECURITY
          </p>
          <h2
            id="protection-features-heading"
            className="font-display mt-2.5 text-[clamp(1.85rem,3.4vw,2.6rem)] font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
          >
            Built to Keep Your Services Reachable
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
            Multi-layered filtering and automated detection working quietly in
            the background across your Hypebite deployments.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4 lg:gap-6">
          {PROTECTION_BENTO_FEATURES.map((item, idx) => (
            <BentoCard
              key={item.id}
              item={item}
              index={idx}
              isDark={isDark}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
