export type VpsPlanId = 'intel' | 'amd' | 'amd-ryzen';

export interface VpsPlanConfig {
  id: VpsPlanId;
  name: string;
  route: string;
  navBannerSrc: string;
  fallbackBannerSrc: string;
  bannerWidth: number;
  bannerHeight: number;
  ariaLabel: string;
  accentHex: string;
  hoverTextHex: string;
  restBorder: string;
  hoverBorder: string;
  hoverGlow: string;
}

export const VPS_PLANS: VpsPlanConfig[] = [
  {
    id: 'intel',
    name: 'Intel VPS',
    route: '/vps?category=intel',
    navBannerSrc: '/assets/optimized/vps-intel-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_891a16a9.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Intel VPS — View Intel VPS Hosting',
    accentHex: '#2563eb',
    hoverTextHex: '#bfdbfe',
    restBorder: 'rgba(56, 189, 248, 0.34)',
    hoverBorder: 'rgba(59, 130, 246, 0.96)',
    hoverGlow: '0 14px 30px -12px rgba(37, 99, 235, 0.48)',
  },
  {
    id: 'amd',
    name: 'AMD VPS',
    route: '/vps?category=amd',
    navBannerSrc: '/assets/optimized/vps-amd-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_71f4dc8e.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'AMD VPS — View AMD VPS Hosting',
    accentHex: '#ef4444',
    hoverTextHex: '#fecaca',
    restBorder: 'rgba(239, 68, 68, 0.34)',
    hoverBorder: 'rgba(248, 113, 113, 0.96)',
    hoverGlow: '0 14px 30px -12px rgba(239, 68, 68, 0.46)',
  },
  {
    id: 'amd-ryzen',
    name: 'AMD Ryzen VPS',
    route: '/vps?category=amd-ryzen',
    navBannerSrc: '/assets/optimized/vps-ryzen-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_afc3f77d.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'AMD Ryzen VPS — View AMD Ryzen VPS Hosting',
    accentHex: '#f97316',
    hoverTextHex: '#fed7aa',
    restBorder: 'rgba(249, 115, 22, 0.34)',
    hoverBorder: 'rgba(251, 146, 60, 0.96)',
    hoverGlow: '0 14px 30px -12px rgba(249, 115, 22, 0.46)',
  },
];

let vpsNavPreloadStarted = false;

export function preloadVpsNavBanners(): void {
  if (vpsNavPreloadStarted || typeof window === 'undefined') return;
  vpsNavPreloadStarted = true;

  for (const plan of VPS_PLANS) {
    const img = new Image();
    img.decoding = 'async';
    img.src = plan.navBannerSrc;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }
}
