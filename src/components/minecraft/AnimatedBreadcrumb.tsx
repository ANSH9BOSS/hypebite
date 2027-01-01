import { ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MC_EASE_PRIMARY } from '../../config/minecraftMotion';
import { useTierTheme } from './TierThemeProvider';

export interface AnimatedBreadcrumbProps {
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string }
  ) => void;
}

export function AnimatedBreadcrumb({ onNavigate }: AnimatedBreadcrumbProps) {
  const { tier, reducedMotion } = useTierTheme();

  return (
    <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[#8d94a6]">
        <motion.li
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.34, ease: MC_EASE_PRIMARY }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="mc-tier-focus rounded transition-colors duration-200 hover:text-white"
          >
            Home
          </a>
        </motion.li>

        <motion.li
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reducedMotion ? 0.1 : 0.26,
            delay: reducedMotion ? 0 : 0.06,
          }}
          className="text-[#5e6577]"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </motion.li>

        <motion.li
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: reducedMotion ? 0.12 : 0.34,
            delay: reducedMotion ? 0 : 0.08,
            ease: MC_EASE_PRIMARY,
          }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', { serviceId: 'minecraft' });
            }}
            className="mc-tier-focus rounded transition-colors duration-200 hover:text-white"
          >
            Minecraft Hosting
          </a>
        </motion.li>

        <motion.li
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reducedMotion ? 0.1 : 0.26,
            delay: reducedMotion ? 0 : 0.12,
          }}
          className="text-[#5e6577]"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </motion.li>

        <li aria-current="page" className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={tier.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{
                duration: reducedMotion ? 0.1 : 0.26,
                ease: MC_EASE_PRIMARY,
              }}
              className="inline-block font-medium text-[#eef2f8]"
            >
              {tier.name}
            </motion.span>
          </AnimatePresence>
        </li>
      </ol>
    </nav>
  );
}
