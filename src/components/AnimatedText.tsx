import { motion } from 'motion/react';

export interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'p' | 'span';
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
  reducedMotion?: boolean;
}

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AnimatedText({
  text,
  as = 'h1',
  className = '',
  staggerDelay = 0.065,
  initialDelay = 0.04,
  reducedMotion = false,
}: AnimatedTextProps) {
  const words = text.split(' ');
  const Component = as;

  return (
    <Component className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top py-[0.04em] mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: '0.42em' }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: '0em' }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: '-0.28em' }
            }
            transition={{
              duration: reducedMotion ? 0.14 : 0.5,
              delay: reducedMotion ? 0 : initialDelay + idx * staggerDelay,
              ease: CINEMATIC_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}
