import type { MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HYPEBITE_DISCORD_INVITE_URL } from '../../config/community';
import { MC_EASE_PRIMARY, MC_TIMING } from '../../config/minecraftMotion';
import { useVPSTheme } from './VPSThemeProvider';

export interface DiscordActionButtonProps {
  label: string;
  contextLabel?: string;
  fullWidth?: boolean;
  className?: string;
}

export function DiscordActionButton({
  label,
  contextLabel = 'VPS Hosting',
  fullWidth = false,
  className = '',
}: DiscordActionButtonProps) {
  const { reducedMotion, onRequestDiscordConfigNotice } = useVPSTheme();

  const handleUnconfiguredClick = (e: ReactMouseEvent<HTMLElement>) => {
    e.preventDefault();
    onRequestDiscordConfigNotice(contextLabel);
  };

  const buttonClass = `vps-focus group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-b-[3px] px-5 py-3 text-[15px] font-bold shadow-[0_14px_30px_-14px_var(--vps-accent-glow)] transition-opacity hover:opacity-95 ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  const buttonStyle = {
    backgroundColor: 'var(--vps-accent)',
    borderBottomColor: 'var(--vps-accent-deep)',
    color: '#ffffff',
  };

  const inner = (
    <>
      <span>{label}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  );

  if (HYPEBITE_DISCORD_INVITE_URL) {
    return (
      <motion.a
        href={HYPEBITE_DISCORD_INVITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={reducedMotion ? undefined : { y: -1.5, scale: 1.01 }}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
        style={buttonStyle}
        className={buttonClass}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleUnconfiguredClick}
      whileHover={reducedMotion ? undefined : { y: -1.5, scale: 1.01 }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: MC_TIMING.buttonHover, ease: MC_EASE_PRIMARY }}
      style={buttonStyle}
      className={buttonClass}
    >
      {inner}
    </motion.button>
  );
}
