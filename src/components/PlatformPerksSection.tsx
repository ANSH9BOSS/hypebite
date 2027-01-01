import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  CircleDollarSign,
  Globe,
  Rocket,
  ThumbsUp,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';

export type PerkIconKey =
  | 'hardware'
  | 'pricing'
  | 'reliability'
  | 'support'
  | 'setup'
  | 'ddos';

export interface PlatformPerkConfig {
  id: string;
  icon: PerkIconKey;
  title: string;
  description: string;
  confirmed?: boolean;
}

export const PLATFORM_PERKS: PlatformPerkConfig[] = [
  {
    id: 'hardware',
    icon: 'hardware',
    title: 'High-Performance Hardware',
    description:
      'Built for responsive worlds and demanding workloads with fast NVMe storage and modern server infrastructure.',
    confirmed: true,
  },
  {
    id: 'pricing',
    icon: 'pricing',
    title: 'Affordable, Fair Pricing',
    description:
      'Straightforward hosting plans scaled to what your community or project needs, without unnecessary complexity.',
    confirmed: true,
  },
  {
    id: 'reliability',
    icon: 'reliability',
    title: 'Always-On Reliability',
    description:
      'Engineered on dependable enterprise infrastructure to keep your game worlds, bots, and servers consistently online.',
    confirmed: true,
  },
  {
    id: 'support',
    icon: 'support',
    title: '24/7 Support',
    description:
      'Whenever you launch on Hypebite, our team is ready to help with fast responses and practical solutions.',
    confirmed: true,
  },
  {
    id: 'setup',
    icon: 'setup',
    title: 'Instant Setup',
    description:
      'Go from choosing a service to going live in minutes—pick your configuration, deploy, and start right away.',
    confirmed: true,
  },
  {
    id: 'ddos',
    icon: 'ddos',
    title: 'DDoS Protection',
    description:
      'Always-on network mitigation designed to filter malicious traffic and help protect your community from disruptions.',
    confirmed: true,
  },
];

const ICON_MAP: Record<PerkIconKey, LucideIcon> = {
  hardware: Rocket,
  pricing: CircleDollarSign,
  reliability: Zap,
  support: ThumbsUp,
  setup: ArrowRight,
  ddos: Globe,
};

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TILT_SPRING = {
  stiffness: 260,
  damping: 22,
  mass: 0.55,
};

interface PerkTileProps {
  perk: PlatformPerkConfig;
  index: number;
  reducedMotion: boolean;
}

function getIconHoverAnimation(icon: PerkIconKey) {
  switch (icon) {
    case 'hardware':
      return { x: 3, y: -4, rotate: 8, scale: 1.12 };
    case 'pricing':
      return { rotateY: 360, scale: 1.12 };
    case 'reliability':
      return { scale: [1, 1.28, 1.1], rotate: [0, -8, 4, 0] };
    case 'support':
      return { y: -3, rotate: [0, -14, 8, 0], scale: 1.12 };
    case 'setup':
      return { x: [0, 6, 3], scale: 1.1 };
    case 'ddos':
      return { rotate: 180, scale: 1.1 };
  }
}

function PerkTile({ perk, index, reducedMotion }: PerkTileProps) {
  const Icon = ICON_MAP[perk.icon];
  const tileRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawMouseX = useMotionValue(160);
  const rawMouseY = useMotionValue(80);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const mouseX = useSpring(rawMouseX, { stiffness: 320, damping: 28 });
  const mouseY = useSpring(rawMouseY, { stiffness: 320, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(245, 184, 46, 0.14) 0%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    rawMouseX.set(px);
    rawMouseY.set(py);

    const normX = (px / rect.width - 0.5) * 2;
    const normY = (py / rect.height - 0.5) * 2;
    rawRotateY.set(normX * 6.5);
    rawRotateX.set(-normY * 6);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 38, scale: 0.93, rotateX: 12 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={
        reducedMotion
          ? { duration: 0.16 }
          : {
              type: 'spring',
              stiffness: 220,
              damping: 20,
              mass: 0.85,
              delay: 0.08 + index * 0.08,
            }
      }
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.div
        ref={tileRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={reducedMotion ? undefined : { y: isHovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 22 }}
        className="group relative flex h-full flex-col items-center rounded-2xl border border-white/[0.04] bg-[#11121a]/45 px-6 py-8 text-center transition-[border-color,background-color,box-shadow] duration-300 ease-out will-change-transform hover:border-[#f5b82e]/30 hover:bg-[#151722]/90 hover:shadow-[0_24px_46px_-22px_rgba(0,0,0,0.85)]"
      >
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-transparent via-[#f5b82e] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
        />

        <motion.div
          initial={
            reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.55, y: 12 }
          }
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={
            reducedMotion
              ? { duration: 0.16 }
              : {
                  type: 'spring',
                  stiffness: 320,
                  damping: 17,
                  delay: 0.16 + index * 0.08,
                }
          }
          style={{ transform: 'translateZ(28px)' }}
          className="relative mb-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#f5b82e]/15 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
          />

          <motion.div
            animate={
              reducedMotion
                ? undefined
                : isHovered
                  ? { y: -3, scale: 1.08 }
                  : { y: 0, scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 380, damping: 18 }}
            className="relative flex h-[54px] w-[54px] items-center justify-center rounded-xl border border-white/[0.11] bg-[#161823] text-[#f5b82e] shadow-[0_10px_22px_-10px_rgba(0,0,0,0.8)] transition-colors duration-300 group-hover:border-[#f5b82e]/50 group-hover:bg-[#1c1a15]"
          >
            <motion.div
              animate={
                !reducedMotion && isHovered
                  ? getIconHoverAnimation(perk.icon)
                  : { x: 0, y: 0, rotate: 0, rotateY: 0, scale: 1 }
              }
              transition={
                perk.icon === 'pricing' || perk.icon === 'ddos'
                  ? { duration: 0.55, ease: REVEAL_EASE }
                  : { duration: 0.42, ease: REVEAL_EASE }
              }
              className="flex items-center justify-center"
            >
              <Icon className="h-[22px] w-[22px] stroke-[2.2]" aria-hidden="true" />
            </motion.div>
          </motion.div>
        </motion.div>

        <h3
          style={{ transform: 'translateZ(18px)' }}
          className="font-display relative z-10 text-[19px] font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#fef3c7]"
        >
          {perk.title}
        </h3>

        <p
          style={{ transform: 'translateZ(12px)' }}
          className="relative z-10 mt-2.5 max-w-[30ch] text-[14px] leading-[1.65] text-[#9c9fb1] transition-colors duration-200 group-hover:text-[#b7bccb]"
        >
          {perk.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export interface PlatformPerksSectionProps {
  perks?: PlatformPerkConfig[];
  reducedMotion: boolean;
}

export function PlatformPerksSection({
  perks = PLATFORM_PERKS,
  reducedMotion,
}: PlatformPerksSectionProps) {
  const publishedPerks = perks.filter((perk) => perk.confirmed !== false);

  return (
    <section
      id="platform-perks"
      aria-labelledby="platform-perks-heading"
      className="relative z-20 overflow-hidden border-t border-white/[0.05] bg-[#0b0c0f] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            'radial-gradient(48% 60% at 50% 0%, rgba(245, 184, 46, 0.08) 0%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.42,
              ease: REVEAL_EASE,
            }}
            className="text-sm font-bold tracking-[0.06em] text-[#f5b82e]"
          >
            Industry Leading Perks
          </motion.p>

          <motion.h2
            id="platform-perks-heading"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.52,
              delay: reducedMotion ? 0 : 0.08,
              ease: REVEAL_EASE,
            }}
            className="font-display mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] tracking-tight text-white [text-wrap:balance]"
          >
            With exclusive features you won&apos;t get anywhere else.
          </motion.h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {publishedPerks.map((perk, index) => (
            <PerkTile
              key={perk.id}
              perk={perk}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
