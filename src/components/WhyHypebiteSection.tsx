import { BadgeCheck, Cpu, LifeBuoy, Smile, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { HardwareCircuitSvg, SupportSignalSvg } from './games/GameSceneSvg';

export interface WhyHypebiteSectionProps {
  reducedMotion: boolean;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function WavyTopEdge({ light }: { light: boolean }) {
  const fill = light ? '#090909' : '#e4e4e7';
  const patternId = light ? 'hb-wave-light' : 'hb-wave-dark';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[12px] overflow-hidden"
    >
      <svg
        viewBox="0 0 600 14"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <pattern
            id={patternId}
            width="28"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0 H28 V7 C21 7 21 12 14 12 C7 12 7 7 0 7 Z"
              fill={fill}
            />
          </pattern>
        </defs>
        <rect width="600" height="14" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

export function WhyHypebiteSection({ reducedMotion }: WhyHypebiteSectionProps) {
  const { isLight } = useTheme();

  const sectionBg = isLight
    ? 'bg-[#fafafa] border-[#e4e4e7] text-[#090909]'
    : 'bg-[#0b0c0f] border-white/[0.05] text-white';

  const subtitleClass = isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]';

  const cardClass = isLight
    ? 'border-[#e4e4e7] bg-white shadow-[0_18px_44px_-28px_rgba(9,9,9,0.16)]'
    : 'border-white/[0.08] bg-[#14151a] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.88)]';

  const cardDescClass = isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]';

  const cardMotion = (index: number) => ({
    initial: reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reducedMotion ? 0.14 : 0.48,
      delay: reducedMotion ? 0 : index * 0.08,
      ease: REVEAL_EASE,
    },
  });

  return (
    <section
      id="why-hypebite"
      aria-labelledby="why-hypebite-heading"
      className={`relative z-20 overflow-hidden border-t py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${sectionBg}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background: isLight
            ? 'radial-gradient(50% 60% at 50% 0%, rgba(9, 9, 9, 0.04) 0%, transparent 100%)'
            : 'radial-gradient(50% 60% at 50% 0%, rgba(255, 255, 255, 0.05) 0%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            id="why-hypebite-heading"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reducedMotion ? 0.14 : 0.5,
              ease: REVEAL_EASE,
            }}
            className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight"
          >
            Why Hypebite?
          </motion.h2>

          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reducedMotion ? 0.14 : 0.46,
              delay: reducedMotion ? 0 : 0.08,
              ease: REVEAL_EASE,
            }}
            className={`mt-3 text-[15.5px] leading-[1.6] sm:text-[16.5px] ${subtitleClass}`}
          >
            Experience unparalleled performance, reliability, and support.
          </motion.p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-7">
          <motion.article
            {...cardMotion(0)}
            className={`group relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border px-7 pb-8 pt-11 transition-transform duration-300 hover:-translate-y-1 sm:px-8 ${cardClass}`}
          >
            <WavyTopEdge light={isLight} />

            <div className="flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                  isLight
                    ? 'bg-[#ecfccb] text-[#4d7c0f]'
                    : 'bg-[#84cc16]/16 text-[#bef264]'
                }`}
              >
                <LifeBuoy className="h-6 w-6 stroke-[2]" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-[21px] font-bold tracking-tight sm:text-[23px]">
                  24/7 - 365 Support
                </h3>
                <p className={`mt-2.5 max-w-[42ch] text-[14.5px] leading-[1.65] ${cardDescClass}`}>
                  Help and support available day and night. Our friendly support
                  team is always happy to help you, whatever the question.
                </p>
              </div>
            </div>

            <div className="mt-auto pt-4">
              <SupportSignalSvg reducedMotion={reducedMotion} isLight={isLight} />
            </div>
          </motion.article>

          <motion.article
            {...cardMotion(1)}
            className={`group relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border px-7 pb-8 pt-11 transition-transform duration-300 hover:-translate-y-1 sm:px-8 ${cardClass}`}
          >
            <WavyTopEdge light={isLight} />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-24 flex items-center justify-center"
            >
              <motion.div
                animate={reducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className={`relative flex h-[300px] w-[300px] items-center justify-center rounded-full border border-dashed ${
                  isLight ? 'border-[#10b981]/25' : 'border-[#34d399]/18'
                }`}
              >
                <div
                  className={`flex h-[220px] w-[220px] items-center justify-center rounded-full border ${
                    isLight ? 'border-[#10b981]/28' : 'border-[#34d399]/22'
                  }`}
                >
                  <div
                    className={`flex h-[142px] w-[142px] items-center justify-center rounded-full border ${
                      isLight ? 'border-[#10b981]/36' : 'border-[#34d399]/30'
                    }`}
                  />
                </div>
              </motion.div>
            </div>

            <div className="relative z-10 flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                  isLight
                    ? 'bg-[#d1fae5] text-[#047857]'
                    : 'bg-[#10b981]/16 text-[#34d399]'
                }`}
              >
                <BadgeCheck className="h-6 w-6 stroke-[2]" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-[21px] font-bold tracking-tight sm:text-[23px]">
                  Performance Promise
                </h3>
                <p className={`mt-2.5 text-[14.5px] leading-[1.65] ${cardDescClass}`}>
                  Your Server. Our Promise.
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="relative z-10 mt-auto flex items-center justify-center gap-10 pt-8 sm:gap-14"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                  isLight
                    ? 'border-[#10b981]/30 bg-[#ecfdf5] text-[#059669]'
                    : 'border-[#34d399]/35 bg-[#10b981]/12 text-[#34d399]'
                }`}
              >
                <Smile className="h-4 w-4 stroke-[2.2]" />
              </span>

              <motion.span
                animate={reducedMotion ? undefined : { scale: [1, 1.06, 1] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                  isLight
                    ? 'border-[#10b981]/45 bg-[#d1fae5] text-[#047857] shadow-[0_0_28px_-6px_rgba(16,185,129,0.35)]'
                    : 'border-[#34d399]/50 bg-[#10b981]/18 text-[#6ee7b7] shadow-[0_0_28px_-4px_rgba(52,211,153,0.45)]'
                }`}
              >
                <BadgeCheck className="h-6 w-6 stroke-[2.2]" />
              </motion.span>

              <span
                className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold tracking-[0.02em] ${
                  isLight
                    ? 'border-[#10b981]/30 bg-[#ecfdf5] text-[#047857]'
                    : 'border-[#34d399]/35 bg-[#10b981]/14 text-[#6ee7b7]'
                }`}
              >
                Hypebite
              </span>
            </div>
          </motion.article>

          <motion.article
            {...cardMotion(2)}
            className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border px-7 pb-8 pt-12 transition-transform duration-300 hover:-translate-y-1 sm:px-8 ${cardClass}`}
          >
            <WavyTopEdge light={isLight} />

            <div
              className="flex items-center justify-center gap-2 py-4"
              aria-label="5 star rating"
            >
              {[0, 1, 2, 3, 4].map((starIndex) => (
                <motion.span
                  key={starIndex}
                  initial={reducedMotion ? undefined : { scale: 0.85, opacity: 0.6 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: reducedMotion ? 0.1 : 0.34,
                    delay: reducedMotion ? 0 : starIndex * 0.055,
                    ease: REVEAL_EASE,
                  }}
                >
                  <Star
                    className="h-7 w-7 fill-[#facc15] text-[#facc15] drop-shadow-[0_0_12px_rgba(250,204,21,0.32)] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </motion.span>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                  isLight
                    ? 'bg-[#fef3c7] text-[#b45309]'
                    : 'bg-[#facc15]/14 text-[#facc15]'
                }`}
              >
                <Star className="h-6 w-6 stroke-[2]" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-[21px] font-bold tracking-tight sm:text-[23px]">
                  Rated Excellent
                </h3>
                <p className={`mt-2 max-w-[40ch] text-[14.5px] leading-[1.6] ${cardDescClass}`}>
                  Check out customer feedback and verified reviews about Hypebite
                  on Trustpilot.
                </p>
              </div>
            </div>
          </motion.article>

          <motion.article
            {...cardMotion(3)}
            className={`group relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border px-7 pb-8 pt-11 transition-transform duration-300 hover:-translate-y-1 sm:px-8 ${cardClass}`}
          >
            <WavyTopEdge light={isLight} />

            <div className="flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                  isLight
                    ? 'bg-[#cffafe] text-[#0e7490]'
                    : 'bg-[#22d3ee]/14 text-[#67e8f9]'
                }`}
              >
                <Cpu className="h-6 w-6 stroke-[2]" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-[21px] font-bold tracking-tight sm:text-[23px]">
                  Powerful Hardware
                </h3>
                <p className={`mt-2.5 max-w-[42ch] text-[14.5px] leading-[1.65] ${cardDescClass}`}>
                  Built on high-performance Ryzen and Intel infrastructure paired
                  with fast NVMe SSD storage for responsive workloads.
                </p>
              </div>
            </div>

            <div className="mt-auto pt-4">
              <HardwareCircuitSvg reducedMotion={reducedMotion} isLight={isLight} />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
