import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildBillingUrl } from '../../config/billing';
import { VPS_DISCORD_SUPPORT_TEXT } from '../../config/vpsHosting';
import { MC_EASE_PRIMARY } from '../../config/minecraftMotion';
import { AnimatedPrice } from '../minecraft/AnimatedPrice';
import { BorderBeamPanel } from '../ui/border-beam-panel';
import { DiscordActionButton } from './DiscordCTA';
import { useVPSTheme } from './VPSThemeProvider';

export function VPSEnquiryPanel() {
  const { category, reducedMotion } = useVPSTheme();

  return (
    <aside aria-label="VPS enquiry summary" className="lg:sticky lg:top-24">
      <BorderBeamPanel
        beams={2}
        colors={[category.theme.accentBright, '#22c55e']}
        thickness={2}
        radius={16}
        glow
        reducedMotion={reducedMotion}
        className="border-white/[0.09] bg-[#11131b] p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.92)]"
      >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, var(--vps-accent-bright) 50%, transparent 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-75"
        style={{
          background:
            'radial-gradient(80% 100% at 50% 0%, var(--vps-ambient-primary) 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10">
        <h2 className="font-display text-[20px] font-bold tracking-tight text-white">
          Order Summary
        </h2>

        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">Hosting Service</dt>
            <dd className="font-medium text-[#eef1f7]">VPS Hosting</dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-[13px] text-[#8e95a8]">Selected Category</dt>
            <dd className="text-right font-semibold">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={category.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: MC_EASE_PRIMARY }}
                  style={{ color: 'var(--vps-accent-bright)' }}
                  className="inline-block"
                >
                  {category.name}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>

          <div className="border-t border-white/[0.07] pt-4">
            <div className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-[13px] text-[#8e95a8]">
                Configuration
              </dt>
              <dd className="text-right text-[13px] font-medium text-[#dce2ee]">
                Contact us for available options
              </dd>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-3">
              <dt className="text-[13px] text-[#8e95a8]">Purchase Enquiries</dt>
              <dd className="font-medium text-[#eef1f7]">Discord</dd>
            </div>
          </div>
        </dl>

        <div className="my-6 border-t border-white/[0.08]" />

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-display text-base font-bold text-white">
              Starting Price
            </p>
            <p className="text-[11.5px] font-medium text-[#8d94a6]">
              Starting from
            </p>
          </div>

          <AnimatedPrice
            value={category.startingPrice}
            reducedMotion={reducedMotion}
            className="font-display text-[28px] font-extrabold leading-none tracking-tight text-[color:var(--vps-accent-bright)]"
          />
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#8d94a6]">
          {VPS_DISCORD_SUPPORT_TEXT}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={buildBillingUrl(`/vps?category=${encodeURIComponent(category.id)}`)}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-b-[3px] px-4 py-2.5 text-sm font-bold transition-opacity hover:opacity-95"
            style={{
              backgroundColor: 'var(--vps-accent)',
              borderBottomColor: 'var(--vps-accent-deep)',
              color: '#ffffff',
            }}
          >
            <span>Continue to Billing</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <DiscordActionButton
            label="Enquire on Discord"
            contextLabel={category.name}
            fullWidth
          />
        </div>
      </div>
      </BorderBeamPanel>
    </aside>
  );
}
