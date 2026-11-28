import { useEffect, useState } from 'react';

export const MC_EASE_PRIMARY: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

export const MC_EASE_THEME: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const MC_TIMING = {
  buttonHover: 0.18,
  cardHover: 0.25,
  planSelect: 0.3,
  priceTransition: 0.42,
  tierSwitch: 0.48,
  pageEntrance: 0.5,
  cardStagger: 0.055,
  accentColor: 0.6,
} as const;

export const MC_SPRING_CARD_ENTRANCE = {
  type: 'spring' as const,
  stiffness: 230,
  damping: 24,
  mass: 0.85,
};

export const MC_SPRING_TILT = {
  stiffness: 280,
  damping: 26,
  mass: 0.45,
};

export const MC_SPRING_SELECTION = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 26,
};

export const MC_SPRING_TIER_PILL = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 30,
};

export function useDesktopPointerCapable(): boolean {
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCapable(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return capable;
}

export function useTabVisible(): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibilityChange = () =>
      setVisible(document.visibilityState === 'visible');
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return visible;
}
