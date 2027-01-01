export type DiscordBotPlanId = 'starter' | 'coder' | 'developer' | 'high';

export interface DiscordBotPlanConfig {
  id: DiscordBotPlanId;
  name: string;
  futureRoute: string;
  isRouteReady: boolean;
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

export const DISCORD_BOT_PLANS: DiscordBotPlanConfig[] = [
  {
    id: 'starter',
    name: 'Starter',
    futureRoute: '/discord-bots?plan=starter',
    isRouteReady: true,
    navBannerSrc: '/assets/optimized/bot-starter-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_ebfad055.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Discord Bot Hosting — Starter plan',
    accentHex: '#22c55e',
    hoverTextHex: '#bbf7d0',
    restBorder: 'rgba(34, 197, 94, 0.30)',
    hoverBorder: 'rgba(74, 222, 128, 0.92)',
    hoverGlow: '0 14px 30px -12px rgba(34, 197, 94, 0.44)',
  },
  {
    id: 'coder',
    name: 'Coder',
    futureRoute: '/discord-bots?plan=coder',
    isRouteReady: true,
    navBannerSrc: '/assets/optimized/bot-coder-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_c1ba3c67.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Discord Bot Hosting — Coder plan',
    accentHex: '#38bdf8',
    hoverTextHex: '#bae6fd',
    restBorder: 'rgba(56, 189, 248, 0.32)',
    hoverBorder: 'rgba(96, 205, 255, 0.94)',
    hoverGlow: '0 14px 30px -12px rgba(56, 189, 248, 0.44)',
  },
  {
    id: 'developer',
    name: 'Developer',
    futureRoute: '/discord-bots?plan=developer',
    isRouteReady: true,
    navBannerSrc: '/assets/optimized/bot-developer-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_131b9a19.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Discord Bot Hosting — Developer plan',
    accentHex: '#a855f7',
    hoverTextHex: '#e9d5ff',
    restBorder: 'rgba(168, 85, 247, 0.34)',
    hoverBorder: 'rgba(192, 132, 252, 0.95)',
    hoverGlow: '0 14px 30px -12px rgba(168, 85, 247, 0.46)',
  },
  {
    id: 'high',
    name: 'High',
    futureRoute: '/discord-bots?plan=high',
    isRouteReady: true,
    navBannerSrc: '/assets/optimized/bot-high-nav.webp',
    fallbackBannerSrc: '/assets/aistudio/image_fb7be5f8.webp',
    bannerWidth: 720,
    bannerHeight: 240,
    ariaLabel: 'Discord Bot Hosting — High plan',
    accentHex: '#f5b82e',
    hoverTextHex: '#fef08a',
    restBorder: 'rgba(245, 184, 46, 0.32)',
    hoverBorder: 'rgba(251, 207, 74, 0.95)',
    hoverGlow: '0 14px 30px -12px rgba(245, 184, 46, 0.44)',
  },
];

let discordNavPreloadStarted = false;

export function preloadDiscordBotNavBanners(): void {
  if (discordNavPreloadStarted || typeof window === 'undefined') return;
  discordNavPreloadStarted = true;

  for (const plan of DISCORD_BOT_PLANS) {
    const img = new Image();
    img.decoding = 'async';
    img.src = plan.navBannerSrc;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }
}
