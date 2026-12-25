import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HYPEBITE_BILLING_URL } from '../../config/minecraftHosting';
import { MC_EASE_PRIMARY, MC_TIMING } from '../../config/minecraftMotion';
import { useTierTheme } from './TierThemeProvider';

export interface BillingRedirectButtonProps {
  disabled: boolean;
  onCheckoutClick?: () => void;
}

export function BillingRedirectButton({
  disabled,
  onCheckoutClick,
}: BillingRedirectButtonProps) {
  const { reducedMotion } = useTierTheme();

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className="flex min-h-[48px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.08] px-4 py-2.5 text-sm font-bold text-[#8c93a6]"
      >
        <span>Continue to Billing</span>
      </button>
    );
  }

  return (
    <motion.a
      href={HYPEBITE_BILLING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onCheckoutClick}
      whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
      style={{
        backgroundColor: 'var(--mc-accent)',
        borderBottomColor: 'var(--mc-accent-deep)',
        color: 'var(--mc-accent-contrast)',
      }}
      className="mc-tier-focus flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-b-[3px] px-4 py-2.5 text-sm font-bold shadow-[0_14px_30px_-14px_var(--mc-accent-glow)] transition-opacity hover:opacity-95"
    >
      <span>Continue to Billing</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </motion.a>
  );
}
