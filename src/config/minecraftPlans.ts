export type MinecraftPlanId = 'budget' | 'standard' | 'premium' | 'testing';

export interface MinecraftPlanConfig {
  id: MinecraftPlanId;
  name: string;
  futureRoute: string;
  isRouteReady: boolean;
  pricePerGbInr: number;
  priceDisplay: string;
  navBannerSrc: string;
  bannerSrc: string;
  fallbackBannerSrc: string;
  bannerWidth: number;
  bannerHeight: number;
  ariaLabel: string;
  overlayLabel?: string;
  hoverTextHex?: string;
  accentHex: string;
  restBorder: string;
  hoverBorder: string;
  hoverGlow: string;
}

export const MINECRAFT_PLANS: MinecraftPlanConfig[] = [
  {
    id: 'budget',
    name: 'Budget Plan',
    futureRoute: '/minecraft/budget',
    isRouteReady: true,
    pricePerGbInr: 35,
    priceDisplay: '₹35/GB',
    navBannerSrc: '/assets/optimized/mc-budget-nav.webp',
    bannerSrc: '/assets/optimized/mc-budget-hero.webp',
    fallbackBannerSrc: '/assets/aistudio/image_5c74d1d5.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Minecraft Hosting — Budget Plan',
    accentHex: '#f5c842',
    restBorder: 'rgba(245, 200, 66, 0.28)',
    hoverBorder: 'rgba(250, 214, 92, 0.92)',
    hoverGlow: '0 14px 32px -12px rgba(245, 200, 66, 0.42)',
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    futureRoute: '/minecraft/standard',
    isRouteReady: true,
    pricePerGbInr: 60,
    priceDisplay: '₹60/GB',
    navBannerSrc: '/assets/optimized/mc-standard-nav.webp',
    bannerSrc: '/assets/optimized/mc-standard-hero.webp',
    fallbackBannerSrc: '/assets/aistudio/image_94c11847.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Minecraft Hosting — Standard Plan',
    accentHex: '#22d3ee',
    restBorder: 'rgba(34, 211, 238, 0.34)',
    hoverBorder: 'rgba(56, 229, 255, 0.95)',
    hoverGlow: '0 14px 32px -12px rgba(34, 211, 238, 0.42)',
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    futureRoute: '/minecraft/premium',
    isRouteReady: true,
    pricePerGbInr: 70,
    priceDisplay: '₹70/GB',
    navBannerSrc: '/assets/optimized/mc-premium-nav.webp',
    bannerSrc: '/assets/optimized/mc-premium-hero.webp',
    fallbackBannerSrc: '/assets/aistudio/image_a832b691.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Minecraft Hosting — Premium Plan',
    accentHex: '#c084fc',
    restBorder: 'rgba(192, 132, 252, 0.36)',
    hoverBorder: 'rgba(216, 162, 255, 0.95)',
    hoverGlow: '0 14px 32px -12px rgba(192, 132, 252, 0.44)',
  },
  {
    id: 'testing',
    name: 'Testing Plan',
    futureRoute: '/minecraft/testing',
    isRouteReady: true,
    pricePerGbInr: 1,
    priceDisplay: 'From ₹1/GB/hr',
    navBannerSrc: '/assets/optimized/hero-minecraft.webp',
    bannerSrc: '/assets/optimized/hero-minecraft.webp',
    fallbackBannerSrc: '/assets/optimized/thumb-minecraft.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Minecraft Hosting — Testing Plan (1–24 hrs, Budget ₹1 · Standard ₹2 · Premium ₹3/GB/hr)',
    overlayLabel: 'Testing Plan',
    hoverTextHex: '#99f6e4',
    accentHex: '#2dd4bf',
    restBorder: 'rgba(45, 212, 191, 0.34)',
    hoverBorder: 'rgba(94, 234, 212, 0.95)',
    hoverGlow: '0 14px 32px -12px rgba(20, 184, 166, 0.44)',
  },
];

let navPreloadStarted = false;

export function preloadMinecraftPlanNavBanners(): void {
  if (navPreloadStarted || typeof window === 'undefined') return;
  navPreloadStarted = true;

  for (const plan of MINECRAFT_PLANS) {
    const img = new Image();
    img.decoding = 'async';
    img.src = plan.navBannerSrc;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }
}
