import { memo, useEffect, useRef, useState } from 'react';
import { animate } from 'motion/react';
import { formatInrCurrency } from '../../config/minecraftHosting';
import { MC_EASE_PRIMARY, MC_TIMING } from '../../config/minecraftMotion';

export interface AnimatedPriceProps {
  value: number;
  reducedMotion: boolean;
  className?: string;
  duration?: number;
}

export const AnimatedPrice = memo(function AnimatedPrice({
  value,
  reducedMotion,
  className = '',
  duration = MC_TIMING.priceTransition,
}: AnimatedPriceProps) {
  const prevValueRef = useRef<number>(value);
  const [displayText, setDisplayText] = useState<string>(() =>
    formatInrCurrency(value)
  );

  useEffect(() => {
    const startVal = prevValueRef.current;
    prevValueRef.current = value;

    if (reducedMotion || Math.abs(startVal - value) < 1e-6) {
      setDisplayText(formatInrCurrency(value));
      return;
    }

    const controls = animate(startVal, value, {
      duration,
      ease: MC_EASE_PRIMARY,
      onUpdate: (latest) => {
        const targetHasDecimals = Math.abs(value - Math.round(value)) > 1e-4;
        if (targetHasDecimals) {
          setDisplayText(formatInrCurrency(Math.round(latest * 2) / 2));
        } else {
          setDisplayText(formatInrCurrency(Math.round(latest)));
        }
      },
      onComplete: () => {
        setDisplayText(formatInrCurrency(value));
      },
    });

    return () => controls.stop();
  }, [value, reducedMotion, duration]);

  return (
    <span className={`tabular-nums ${className}`}>
      {displayText}
    </span>
  );
});
