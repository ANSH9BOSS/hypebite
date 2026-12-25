import {
  ArrowUpRight,
  Cpu,
  HardDrive,
  MessageSquare,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export interface VdsSectionProps {
  reducedMotion: boolean;
}

const VDS_DISCORD_URL =
  'https://discord.com/channels/1553018771956826122/1581520982424821891';

const VDS_HIGHLIGHTS = [
  { icon: Cpu, label: 'Dedicated vCPU Threads' },
  { icon: HardDrive, label: 'Pure NVMe SSD Storage' },
  { icon: ShieldCheck, label: 'Always-On DDoS Protection' },
  { icon: Zap, label: 'Custom Indian Locations' },
] as const;

export function VdsSection({ reducedMotion }: VdsSectionProps) {
  const { isLight } = useTheme();

  return (
    <section
      id="vds-hosting"
      aria-labelledby="vds-hosting-heading"
      className={`relative z-20 overflow-hidden border-t py-20 transition-colors duration-300 sm:py-24 ${
        isLight
          ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909]'
          : 'border-white/[0.06] bg-[#09090e] text-white'
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`grid grid-cols-1 overflow-hidden rounded-3xl border lg:grid-cols-2 ${
            isLight
              ? 'border-[#e4e4e7] bg-white shadow-sm'
              : 'border-white/[0.1] bg-[#121218]'
          }`}
        >
          {/* Left Content */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${
                isLight
                  ? 'border-[#e4e4e7] bg-[#fafafa] text-[#52525b]'
                  : 'border-[#d9f96e]/30 bg-[#d9f96e]/10 text-[#d9f96e]'
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Virtual Dedicated Servers</span>
            </span>

            <h2
              id="vds-hosting-heading"
              className="font-display mt-4 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight"
            >
              VDS Hosting Built for Serious Power
            </h2>

            <p
              className={`mt-3.5 max-w-xl text-[15px] leading-relaxed ${
                isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]'
              }`}
            >
              Need isolated, dedicated compute beyond standard VPS plans? Get
              custom VDS configurations tuned for heavy game networks, large
              communities, and high-throughput workloads — direct through our
              Discord team.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {VDS_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px] font-semibold ${
                      isLight
                        ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909]'
                        : 'border-white/[0.08] bg-white/[0.03] text-zinc-200'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isLight ? 'text-[#090909]' : 'text-[#d9f96e]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={VDS_DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-focus-ring inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#d9f96e] px-6 py-2.5 text-[14px] font-bold text-[#0b0d06] transition-all hover:bg-[#e5ff8a] active:scale-[0.98]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Order VDS on Discord</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Image Panel */}
          <div className="relative min-h-[260px] overflow-hidden bg-[#0a0a0f] lg:min-h-full">
            <img
              src="/assets/optimized/hero-vps.webp"
              alt="Hypebite VDS Dedicated Server Infrastructure"
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-[#121218]/65 lg:via-transparent lg:to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/55 px-4 py-3 text-white backdrop-blur-md">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d9f96e]">
                  Custom Deployments
                </p>
                <p className="font-display text-sm font-bold">
                  Delhi • Mumbai • Noida
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold">
                Discord Direct
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
