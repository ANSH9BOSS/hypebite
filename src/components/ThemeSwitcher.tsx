import { useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export interface ThemeSwitcherProps {
  overDarkHero?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const ICON_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ThemeSwitcher({
  overDarkHero = false,
  reducedMotion = false,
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

  const surfaceClass = overDarkHero
    ? 'border-white/18 bg-white/[0.07] text-[#ffffff] hover:border-white/32 hover:bg-white/[0.14]'
    : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]';

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleToggle}
      aria-label={tooltipText}
      title={tooltipText}
      aria-pressed={!isDark}
      className={`accent-focus-ring group relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-all duration-200 active:scale-[0.94] ${surfaceClass} ${className}`}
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
            <Moon className="h-[17px] w-[17px]" />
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
            <Sun className="h-[18px] w-[18px]" />
          </motion.span>
        )}
      </AnimatePresence>

      <span
        role="tooltip"
        className="pointer-events-none absolute -bottom-9 left-1/2 z-50 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-color)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
      >
        {tooltipText}
      </span>
    </button>
  );
}
