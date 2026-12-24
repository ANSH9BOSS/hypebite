import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  getPublishedCatalogFeatures,
  type HostingServiceConfig,
} from '../config/services';
import { ServiceCatalogIcon } from './ServiceCatalogIcon';
import { BorderBeamPanel } from './ui/border-beam-panel';

export interface HostingServicesSectionProps {
  services: HostingServiceConfig[];
  reducedMotion: boolean;
  onExploreService: (service: HostingServiceConfig) => void;
}

interface InteractiveServiceCardProps {
  service: HostingServiceConfig;
  index: number;
  reducedMotion: boolean;
  onExploreService: (service: HostingServiceConfig) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TILT_SPRING = {
  stiffness: 260,
  damping: 20,
  mass: 0.55,
};

function InteractiveServiceCard({
  service,
  index,
  reducedMotion,
  onExploreService,
}: InteractiveServiceCardProps) {
  const { catalog } = service;
  const features = getPublishedCatalogFeatures(service);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawMouseX = useMotionValue(140);
  const rawMouseY = useMotionValue(90);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const mouseX = useSpring(rawMouseX, { stiffness: 320, damping: 28 });
  const mouseY = useSpring(rawMouseY, { stiffness: 320, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${catalog.accentColor}26 0%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    rawMouseX.set(px);
    rawMouseY.set(py);

    const normX = (px / rect.width - 0.5) * 2;
    const normY = (py / rect.height - 0.5) * 2;
    rawRotateY.set(normX * 8.5);
    rawRotateX.set(-normY * 7.5);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const cardThemeVars = {
    '--card-accent': catalog.accentColor,
    '--card-border-hover': catalog.hoverBorderColor,
    '--card-cta-bg': catalog.ctaBg,
    '--card-cta-hover': catalog.ctaHoverBg,
    '--card-cta-lip': catalog.ctaLipColor,
    '--card-cta-text': catalog.ctaTextColor,
  } as CSSProperties;

  const titleBase = service.shortLabel;

  return (
    <motion.div
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 52, rotateX: 16, scale: 0.92 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={
        reducedMotion
          ? { duration: 0.18 }
          : {
              type: 'spring',
              stiffness: 205,
              damping: 19,
              mass: 0.9,
              delay: 0.1 + index * 0.1,
            }
      }
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          ...cardThemeVars,
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                y: isHovered ? -9 : 0,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 320,
          damping: 22,
        }}
        className="group relative flex h-full flex-col rounded-[12px] transition-shadow duration-300 ease-out will-change-transform hover:shadow-[0_28px_54px_-18px_rgba(0,0,0,0.85)]"
      >
        <BorderBeamPanel
          beams={2}
          colors={[catalog.accentColor, '#38bdf8']}
          thickness={1.5}
          radius={12}
          glow={false}
          seed={index + 1}
          reducedMotion={reducedMotion}
          className="flex h-full flex-col border-white/[0.08] bg-[#181924] p-0"
        >
        {!reducedMotion && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[11px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlightBg }}
            aria-hidden="true"
          />
        )}

        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] origin-center scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100"
          style={{ backgroundColor: catalog.accentColor }}
          aria-hidden="true"
        />

        <motion.div
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.35, y: -22, rotate: -18 }
          }
          whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={
            reducedMotion
              ? { duration: 0.16 }
              : {
                  type: 'spring',
                  stiffness: 300,
                  damping: 16,
                  delay: 0.22 + index * 0.1,
                }
          }
          style={{ transform: 'translateZ(36px)' }}
          className="pointer-events-none absolute -top-7 left-5 z-20"
        >
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : isHovered
                  ? {
                      y: -8,
                      scale: 1.15,
                      rotate: [0, -7, 6, 0],
                    }
                  : {
                      y: [0, -4, 0],
                      scale: 1,
                      rotate: [-1.2, 1.2, -1.2],
                    }
            }
            transition={
              isHovered
                ? {
                    y: { type: 'spring', stiffness: 420, damping: 16 },
                    scale: { type: 'spring', stiffness: 420, damping: 16 },
                    rotate: { duration: 0.55, ease: 'easeInOut' },
                  }
                : {
                    duration: 3.8 + index * 0.45,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            className="drop-shadow-[0_14px_20px_rgba(0,0,0,0.68)] will-change-transform"
          >
            <ServiceCatalogIcon icon={catalog.icon} />
          </motion.div>
        </motion.div>

        <div
          className="relative z-10 flex flex-1 flex-col px-6 pb-7 pt-12"
          style={{ transform: 'translateZ(18px)' }}
        >
          <h3 className="font-display text-[26px] font-extrabold leading-[1.08] tracking-tight text-white xl:text-[28px]">
            <span className="block">{titleBase}</span>
            <span className="block">Hosting</span>
          </h3>

          <p className="mt-3.5 text-[14px] leading-[1.6] text-[#9c9fb1]">
            {catalog.description}
          </p>

          <ul
            className="mt-6 flex flex-col gap-2.5"
            aria-label={`${service.serviceName} features`}
          >
            {features.map((feature, fIdx) => (
              <motion.li
                key={feature.label}
                initial={
                  reducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                animate={
                  !reducedMotion && isHovered
                    ? { x: 4 }
                    : { x: 0 }
                }
                transition={{
                  opacity: {
                    duration: 0.32,
                    delay: reducedMotion ? 0 : 0.24 + index * 0.1 + fIdx * 0.055,
                  },
                  x: isHovered
                    ? {
                        type: 'spring',
                        stiffness: 420,
                        damping: 20,
                        delay: fIdx * 0.045,
                      }
                    : { duration: 0.2 },
                }}
                className="flex items-center gap-2.5 text-[14px] font-medium text-[#eef1f6]"
              >
                <motion.span
                  animate={
                    !reducedMotion && isHovered
                      ? { scale: [1, 1.24, 1.05], rotate: [0, -10, 0] }
                      : { scale: 1, rotate: 0 }
                  }
                  transition={{
                    duration: 0.36,
                    delay: isHovered ? fIdx * 0.055 : 0,
                    ease: REVEAL_EASE,
                  }}
                  className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: catalog.accentColor,
                    color: '#12131b',
                  }}
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 stroke-[3.2]" />
                </motion.span>
                <span>{feature.label}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <a
          href={catalog.route}
          onClick={(e) => {
            e.preventDefault();
            onExploreService(service);
          }}
          style={{
            borderBottomColor: catalog.ctaLipColor,
            transform: 'translateZ(24px)',
          }}
          className="accent-focus-ring relative z-10 mt-auto flex min-h-[58px] w-full items-center justify-center gap-2 overflow-hidden rounded-b-[11px] border-b-[3px] bg-[color:var(--card-cta-bg)] px-5 py-3.5 text-[14.5px] font-bold tracking-[0.005em] text-[color:var(--card-cta-text)] transition-all duration-[250ms] ease-out group-hover:bg-[color:var(--card-cta-hover)] active:translate-y-[1px]"
        >
          {!reducedMotion && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[125%] group-hover:opacity-100"
            />
          )}

          <span className="relative z-10 whitespace-nowrap">
            {catalog.ctaLabel}
          </span>
          <ArrowRight
            className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-[250ms] ease-out group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        </a>
        </BorderBeamPanel>
      </motion.article>
    </motion.div>
  );
}

export function HostingServicesSection({
  services,
  reducedMotion,
  onExploreService,
}: HostingServicesSectionProps) {
  return (
    <section
      id="hosting-services"
      aria-labelledby="hosting-services-heading"
      className="relative z-20 bg-[#0b0c0f] pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <motion.h2
            id="hosting-services-heading"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.55,
              ease: REVEAL_EASE,
            }}
            className="font-display text-[clamp(2rem,3.6vw,2.8rem)] font-extrabold leading-[1.1] tracking-tight text-white [text-wrap:balance]"
          >
            Powerful hosting. Incredible prices.
          </motion.h2>

          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.5,
              delay: reducedMotion ? 0 : 0.1,
              ease: REVEAL_EASE,
            }}
            className="mt-3.5 text-[15.5px] leading-[1.6] text-[#9c9fb1] sm:text-[17px]"
          >
            From your next{' '}
            <span className="font-semibold text-[#f5b82e]">
              Minecraft adventure
            </span>{' '}
            to powerful{' '}
            <span className="font-semibold text-[#f5b82e]">
              cloud infrastructure
            </span>
            , Hypebite has hosting for every project.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 sm:mt-20 md:grid-cols-3 lg:gap-x-7 xl:gap-x-8">
          {services
            .filter((service) => service.catalog.featuredInCatalog !== false)
            .map((service, index) => (
              <InteractiveServiceCard
                key={service.id}
                service={service}
                index={index}
                reducedMotion={reducedMotion}
                onExploreService={onExploreService}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
