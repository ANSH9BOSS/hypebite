import { useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export interface ThemeSwitcherProps {
  overDarkHero?: boolean;
  reducedMotion?: boolean;
  shape?: 'rounded' | 'circle';
  className?: string;
}

const ICON_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ThemeSwitcher({
  overDarkHero = false,
  reducedMotion = false,
  shape = 'rounded',
  className = '',
}: ThemeSwitcherProps) {
  const { isDark, toggleTheme } = useTheme();
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const tooltipText = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  const handleToggle = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    const x =
      e.clientX && e.clientX > 0
        ? e.clientX
        : rect
          ? rect.left + rect.width / 2
          : window.innerWidth - 88;
    const y =
      e.clientY && e.clientY > 0
        ? e.clientY
        : rect
          ? rect.top + rect.height / 2
          : 40;
    toggleTheme({ x, y });
  };

  const shapeClass =
    shape === 'circle' ? 'h-9 w-9 rounded-full' : 'h-10 w-10 rounded-lg';

  const tooltipAlignClass =
    shape === 'circle' ? 'right-0' : 'left-1/2 -translate-x-1/2';

  const surfaceClass = overDarkHero
    ? 'border-white/18 bg-white/[0.08] text-[#ffffff] hover:border-white/35 hover:bg-white/[0.16]'
    : 'border-[#d4d4d8] bg-[#f4f4f5] text-[#090909] hover:border-[#a1a1aa] hover:bg-[#e4e4e7]';

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleToggle}
      aria-label={tooltipText}
      title={tooltipText}
      aria-pressed={!isDark}
      className={`accent-focus-ring group relative inline-flex shrink-0 cursor-pointer items-center justify-center border transition-all duration-200 active:scale-[0.94] ${shapeClass} ${surfaceClass} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon-icon"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: -70, scale: 0.65 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: 70, scale: 0.65 }
            }
            transition={{
              duration: reducedMotion ? 0.1 : 0.24,
              ease: ICON_EASE,
            }}
            className="inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <Moon className="h-[16px] w-[16px]" />
          </motion.span>
        ) : (
          <motion.span
            key="sun-icon"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: 70, scale: 0.65 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: -70, scale: 0.65 }
            }
            transition={{
              duration: reducedMotion ? 0.1 : 0.24,
              ease: ICON_EASE,
            }}
            className="inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <Sun className="h-[17px] w-[17px]" />
          </motion.span>
        )}
      </AnimatePresence>

      <span
        role="tooltip"
        className={`pointer-events-none absolute -bottom-10 z-50 hidden whitespace-nowrap rounded-md border border-[var(--border-color)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 md:block ${tooltipAlignClass}`}
      >
        {tooltipText}
      </span>
    </button>
  );
}
