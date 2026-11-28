import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getPublishedFeatures,
  type HostingServiceConfig,
  type ServiceCta,
} from '../config/services';
import { AnimatedText } from './AnimatedText';

export interface HeroContentProps {
  service: HostingServiceConfig;
  activeIndex: number;
  totalServices: number;
  reducedMotion: boolean;
  onCtaAction: (cta: ServiceCta, kind: 'primary' | 'secondary') => void;
}

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EXIT_DURATION = 0.22;
const FEATURE_STAGGER = 0.055;

export function HeroContent({
  service,
  reducedMotion,
  onCtaAction,
}: HeroContentProps) {
  const publishedFeatures = getPublishedFeatures(service);

  return (
    <div
      className="relative min-h-[290px] sm:min-h-[310px] lg:min-h-[325px]"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={service.id}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: { opacity: 1 },
            visible: { opacity: 1 },
            exit: {
              opacity: 0,
              y: reducedMotion ? 0 : -8,
              transition: {
                duration: reducedMotion ? 0.12 : EXIT_DURATION,
                ease: [0.4, 0, 1, 1],
              },
            },
          }}
          className="flex flex-col items-start"
        >
          <AnimatedText
            text={service.heading}
            as="h1"
            reducedMotion={reducedMotion}
            staggerDelay={0.065}
            initialDelay={0.08}
            className="font-display max-w-2xl text-[clamp(2.55rem,5.2vw,4.4rem)] font-extrabold leading-[1.03] tracking-tight text-[#f8fafc] [text-wrap:balance]"
          />

          <div className="mt-6 min-h-[78px] w-full sm:mt-7 sm:min-h-[72px]">
            <ul
              className="flex flex-wrap items-center gap-x-6 gap-y-3.5 lg:inline-grid lg:grid-cols-[repeat(3,max-content)] lg:gap-x-6 lg:gap-y-4 xl:gap-x-8"
              aria-label={`${service.serviceName} highlights`}
            >
              {publishedFeatures.map((feature, idx) => (
                <motion.li
                  key={feature.label}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: reducedMotion ? 0.14 : 0.42,
                    delay: reducedMotion ? 0 : 0.2 + idx * FEATURE_STAGGER,
                    ease: CINEMATIC_EASE,
                  }}
                  className="flex items-center gap-2.5 text-[15px] font-medium leading-snug tracking-[0.005em] text-[#e6eaf0] sm:text-base xl:text-[17px]"
                >
                  <span
                    className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: '#0b0c0f',
                    }}
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3 stroke-[3.1]" />
                  </span>
                  <span className="whitespace-nowrap">{feature.label}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {service.pricing && (
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0.14 : 0.42,
                delay: reducedMotion ? 0 : 0.38,
                ease: CINEMATIC_EASE,
              }}
              className="mt-5 flex items-baseline gap-2"
            >
              {service.pricing.prefix && (
                <span className="text-sm text-[#a1a8b5]">
                  {service.pricing.prefix}
                </span>
              )}
              <span className="font-display text-2xl font-bold tabular-nums text-[#f8fafc]">
                {service.pricing.amount}
              </span>
              <span className="text-sm text-[#a1a8b5]">
                {service.pricing.period}
              </span>
            </motion.div>
          )}

          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0.14 : 0.48,
              delay: reducedMotion ? 0 : 0.42,
              ease: CINEMATIC_EASE,
            }}
            className="mt-8 flex w-full flex-col gap-3.5 sm:mt-9 sm:w-auto sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => onCtaAction(service.primaryCta, 'primary')}
              className="accent-btn-primary accent-focus-ring group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-bold tracking-[0.01em] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]"
            >
              <span>{service.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onCtaAction(service.secondaryCta, 'secondary')}
              className="accent-focus-ring inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/18 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-[#f4f6f9] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/32 hover:bg-white/[0.11] active:translate-y-0 active:scale-[0.985]"
            >
              <span>{service.secondaryCta.label}</span>
            </button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
