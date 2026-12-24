import { motion } from 'motion/react';
import type { GameCategory } from '../../config/games';

interface BaseSvgProps {
  reducedMotion: boolean;
  isLight?: boolean;
  accentHex?: string;
  className?: string;
}

/**
 * Animated network constellation & orbital radar SVG behind the /games hero.
 */
export function DirectoryHeroSvg({
  reducedMotion,
  isLight = false,
  className = '',
}: BaseSvgProps) {
  const stroke = isLight ? 'rgba(9, 9, 9, 0.08)' : 'rgba(255, 255, 255, 0.09)';
  const accent = isLight ? 'rgba(9, 9, 9, 0.18)' : 'rgba(56, 189, 248, 0.35)';
  const dot = isLight ? '#090909' : '#e4e4e7';

  return (
    <svg
      viewBox="0 0 900 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Orbital rings */}
      <motion.ellipse
        cx="450"
        cy="170"
        rx="340"
        ry="118"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="6 10"
        animate={reducedMotion ? undefined : { strokeDashoffset: [0, -64] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />
      <motion.ellipse
        cx="450"
        cy="170"
        rx="235"
        ry="82"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="4 8"
        animate={reducedMotion ? undefined : { strokeDashoffset: [0, 48] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      {/* Connecting signal arcs */}
      <motion.path
        d="M160 220 Q 320 40 450 155 T 740 120"
        stroke={accent}
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0.25, opacity: 0.35 }}
        animate={
          reducedMotion
            ? { pathLength: 1, opacity: 0.35 }
            : { pathLength: [0.15, 0.95, 0.15], opacity: [0.25, 0.65, 0.25] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M120 130 Q 410 280 780 195"
        stroke={accent}
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={{ pathLength: 0.3, opacity: 0.25 }}
        animate={
          reducedMotion
            ? { pathLength: 1, opacity: 0.25 }
            : { pathLength: [0.9, 0.2, 0.9], opacity: [0.2, 0.55, 0.2] }
        }
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Drifting network nodes */}
      {[
        { cx: 160, cy: 220, r: 3.2, d: 0 },
        { cx: 295, cy: 96, r: 2.5, d: 0.6 },
        { cx: 450, cy: 155, r: 3.8, d: 1.1 },
        { cx: 610, cy: 102, r: 2.8, d: 1.7 },
        { cx: 740, cy: 120, r: 3.4, d: 2.2 },
        { cx: 705, cy: 215, r: 2.4, d: 2.8 },
        { cx: 245, cy: 235, r: 2.2, d: 3.1 },
      ].map((n, i) => (
        <motion.circle
          key={i}
          cx={n.cx}
          cy={n.cy}
          r={n.r}
          fill={dot}
          animate={
            reducedMotion
              ? { opacity: 0.28 }
              : {
                  opacity: [0.2, 0.72, 0.2],
                  scale: [0.9, 1.35, 0.9],
                }
          }
          transition={{
            duration: 3.4 + (i % 3) * 0.8,
            repeat: Infinity,
            delay: n.d,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  );
}

/**
 * Tailored animated SVG hero illustration for each game category on /games/:slug.
 */
export function GameCategorySceneSvg({
  category,
  reducedMotion,
  isLight = false,
  accentHex = '#38bdf8',
  className = '',
}: BaseSvgProps & { category: GameCategory }) {
  const strokeMain = isLight ? '#090909' : accentHex;
  const strokeMuted = isLight
    ? 'rgba(9, 9, 9, 0.18)'
    : 'rgba(255, 255, 255, 0.18)';

  if (category === 'Factory') {
    return (
      <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
        {/* Large rotating gear */}
        <motion.g
          style={{ transformOrigin: '66px 64px' }}
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="66" cy="64" r="24" stroke={strokeMain} strokeWidth="2.5" strokeDasharray="7 5" />
          <circle cx="66" cy="64" r="10" stroke={strokeMuted} strokeWidth="2" />
          <circle cx="66" cy="64" r="3.5" fill={strokeMain} />
        </motion.g>
        {/* Small counter-rotating gear */}
        <motion.g
          style={{ transformOrigin: '116px 44px' }}
          animate={reducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="116" cy="44" r="16" stroke={strokeMain} strokeWidth="2.2" strokeDasharray="6 4" />
          <circle cx="116" cy="44" r="6" stroke={strokeMuted} strokeWidth="1.6" />
        </motion.g>
        {/* Conveyor flow line */}
        <motion.path
          d="M16 102 H164"
          stroke={strokeMain}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="8 8"
          animate={reducedMotion ? undefined : { strokeDashoffset: [0, -32] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    );
  }

  if (category === 'Sci-Fi') {
    return (
      <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
        <circle cx="90" cy="60" r="16" stroke={strokeMain} strokeWidth="2" />
        <motion.circle
          cx="90"
          cy="60"
          r="9"
          fill={strokeMain}
          fillOpacity="0.22"
          animate={reducedMotion ? undefined : { scale: [0.92, 1.12, 0.92] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.ellipse
          cx="90"
          cy="60"
          rx="58"
          ry="20"
          stroke={strokeMuted}
          strokeWidth="1.4"
          transform="rotate(-16 90 60)"
          strokeDasharray="8 6"
          animate={reducedMotion ? undefined : { strokeDashoffset: [0, -56] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.g
          style={{ transformOrigin: '90px 60px' }}
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="146" cy="52" r="4.5" fill={strokeMain} />
        </motion.g>
        {[
          { x: 26, y: 24, d: 0 },
          { x: 152, y: 22, d: 0.9 },
          { x: 140, y: 98, d: 1.5 },
          { x: 34, y: 94, d: 0.4 },
        ].map((s, idx) => (
          <motion.circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r="2"
            fill={strokeMain}
            animate={reducedMotion ? { opacity: 0.4 } : { opacity: [0.15, 0.9, 0.15] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: s.d, ease: 'easeInOut' }}
          />
        ))}
      </svg>
    );
  }

  if (category === 'Action') {
    return (
      <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
        <motion.circle
          cx="90"
          cy="60"
          r="24"
          stroke={strokeMain}
          strokeWidth="1.8"
          animate={
            reducedMotion
              ? undefined
              : { scale: [0.9, 1.5, 0.9], opacity: [0.65, 0.1, 0.65] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '90px 60px' }}
        />
        <motion.g
          style={{ transformOrigin: '90px 60px' }}
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="90" cy="60" r="34" stroke={strokeMuted} strokeWidth="1.5" strokeDasharray="10 8" />
        </motion.g>
        <path d="M90 16 V34 M90 86 V104 M46 60 H64 M116 60 H134" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="90" cy="60" r="4" fill={strokeMain} />
      </svg>
    );
  }

  if (category === 'Roleplay') {
    return (
      <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
        {/* Minimalist skyline bars */}
        {[
          { x: 24, h: 42, d: 0 },
          { x: 46, h: 68, d: 0.2 },
          { x: 68, h: 52, d: 0.4 },
          { x: 90, h: 80, d: 0.6 },
          { x: 112, h: 58, d: 0.8 },
          { x: 134, h: 44, d: 1.0 },
        ].map((b, i) => (
          <motion.rect
            key={i}
            x={b.x}
            y={96 - b.h}
            width="16"
            height={b.h}
            rx="2"
            stroke={i === 3 ? strokeMain : strokeMuted}
            strokeWidth="1.6"
            fill={i === 3 ? strokeMain : 'transparent'}
            fillOpacity={i === 3 ? 0.14 : 0}
            animate={reducedMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: b.d, ease: 'easeInOut' }}
          />
        ))}
        {/* Moving road telemetry pulse */}
        <motion.path
          d="M12 104 H168"
          stroke={strokeMain}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="18 28"
          animate={reducedMotion ? undefined : { strokeDashoffset: [0, -92] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    );
  }

  if (category === 'Sandbox') {
    return (
      <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
        {/* Floating isometric cube */}
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon points="90,20 124,40 90,60 56,40" fill={strokeMain} fillOpacity="0.22" stroke={strokeMain} strokeWidth="2" />
          <polygon points="56,40 90,60 90,96 56,76" fill={strokeMain} fillOpacity="0.1" stroke={strokeMain} strokeWidth="2" />
          <polygon points="124,40 90,60 90,96 124,76" fill={strokeMain} fillOpacity="0.06" stroke={strokeMain} strokeWidth="2" />
        </motion.g>
        <motion.rect
          x="32"
          y="64"
          width="10"
          height="10"
          rx="2"
          stroke={strokeMuted}
          strokeWidth="1.5"
          animate={reducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, 18, 0] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.rect
          x="138"
          y="36"
          width="12"
          height="12"
          rx="2"
          stroke={strokeMain}
          strokeWidth="1.5"
          animate={reducedMotion ? undefined : { y: [0, 9, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  // Survival default: radar pulse & shield compass
  return (
    <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
      <motion.circle
        cx="90"
        cy="60"
        r="18"
        stroke={strokeMain}
        strokeWidth="1.6"
        animate={reducedMotion ? undefined : { scale: [1, 2.2], opacity: [0.6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
        style={{ transformOrigin: '90px 60px' }}
      />
      <motion.circle
        cx="90"
        cy="60"
        r="18"
        stroke={strokeMain}
        strokeWidth="1.6"
        animate={reducedMotion ? undefined : { scale: [1, 2.2], opacity: [0.6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: 1.3, ease: 'easeOut' }}
        style={{ transformOrigin: '90px 60px' }}
      />
      <path
        d="M90 28 L114 38 V60 C114 78 103 88 90 94 C77 88 66 78 66 60 V38 Z"
        stroke={strokeMain}
        strokeWidth="2.2"
        fill={strokeMain}
        fillOpacity="0.14"
      />
      <motion.path
        d="M79 60 L87 68 L103 50"
        stroke={strokeMain}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.7, ease: 'easeOut' }}
      />
    </svg>
  );
}

/**
 * Animated CPU PCB circuit traces for the Powerful Hardware card in WhyHypebiteSection.
 */
export function HardwareCircuitSvg({
  reducedMotion,
  isLight = false,
}: BaseSvgProps) {
  const stroke = isLight ? 'rgba(14, 116, 144, 0.25)' : 'rgba(34, 211, 238, 0.28)';
  const pulse = isLight ? '#0e7490' : '#22d3ee';

  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none h-24 w-full select-none"
    >
      <path d="M10 30 H90 L110 50 H150 L170 30 H250" stroke={stroke} strokeWidth="1.5" />
      <path d="M10 60 H70 L95 85 H165 L190 60 H250" stroke={stroke} strokeWidth="1.5" />
      <path d="M40 95 H115 L130 75 H220" stroke={stroke} strokeWidth="1.5" />
      <motion.path
        d="M10 30 H90 L110 50 H150 L170 30 H250"
        stroke={pulse}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="24 220"
        animate={reducedMotion ? undefined : { strokeDashoffset: [244, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M10 60 H70 L95 85 H165 L190 60 H250"
        stroke={pulse}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="22 240"
        animate={reducedMotion ? undefined : { strokeDashoffset: [262, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, delay: 0.7, ease: 'linear' }}
      />
      <circle cx="130" cy="50" r="3.5" fill={pulse} />
      <circle cx="130" cy="75" r="3" fill={pulse} opacity="0.7" />
    </svg>
  );
}

/**
 * Animated signal waves SVG for the 24/7 Support card in WhyHypebiteSection.
 */
export function SupportSignalSvg({
  reducedMotion,
  isLight = false,
}: BaseSvgProps) {
  const stroke = isLight ? 'rgba(77, 124, 15, 0.35)' : 'rgba(190, 242, 100, 0.35)';
  const dot = isLight ? '#4d7c0f' : '#bef264';

  return (
    <svg
      viewBox="0 0 260 90"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none h-20 w-full select-none"
    >
      <motion.path
        d="M10 60 Q 65 20 130 50 T 250 38"
        stroke={stroke}
        strokeWidth="1.8"
        strokeDasharray="6 6"
        animate={reducedMotion ? undefined : { strokeDashoffset: [0, -48] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
      <circle cx="62" cy="39" r="3.5" fill={dot} />
      <motion.circle
        cx="62"
        cy="39"
        r="3.5"
        stroke={dot}
        strokeWidth="1.5"
        animate={reducedMotion ? undefined : { scale: [1, 3.2], opacity: [0.7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        style={{ transformOrigin: '62px 39px' }}
      />
      <circle cx="195" cy="48" r="3.5" fill={dot} />
      <motion.circle
        cx="195"
        cy="48"
        r="3.5"
        stroke={dot}
        strokeWidth="1.5"
        animate={reducedMotion ? undefined : { scale: [1, 3.2], opacity: [0.7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, delay: 1.1, ease: 'easeOut' }}
        style={{ transformOrigin: '195px 48px' }}
      />
    </svg>
  );
}

/**
 * Animated semicircular utilization gauge for MinecraftPlanPicker.
 */
export function PlanPickerGaugeSvg({
  utilizationPct,
  tpsRiskLabel,
  reducedMotion,
  isLight = false,
}: {
  utilizationPct: number;
  tpsRiskLabel: 'Low' | 'Medium' | 'High';
  reducedMotion: boolean;
  isLight: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, utilizationPct));
  const arcLength = Math.PI * 30; // radius 30
  const dashOffset = arcLength * (1 - clamped / 100);
  const strokeColor =
    tpsRiskLabel === 'Low'
      ? '#10b981'
      : tpsRiskLabel === 'Medium'
        ? '#f59e0b'
        : '#f43f5e';

  return (
    <div className="relative flex h-12 w-20 shrink-0 items-end justify-center">
      <svg viewBox="0 0 80 46" className="h-full w-full" aria-hidden="true">
        <path
          d="M10 40 A30 30 0 0 1 70 40"
          fill="none"
          stroke={isLight ? '#e4e4e7' : 'rgba(255,255,255,0.12)'}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <motion.path
          d="M10 40 A30 30 0 0 1 70 40"
          fill="none"
          stroke={strokeColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={arcLength}
          initial={false}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span
        className={`absolute bottom-0 font-mono text-[11px] font-bold tabular-nums ${
          isLight ? 'text-[#090909]' : 'text-white'
        }`}
      >
        {clamped}%
      </span>
    </div>
  );
}
