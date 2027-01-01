import type { WarpCard } from '../components/ui/warp-carousel';
import { formatInrCurrency } from './minecraftHosting';
import type { VpsPlanId } from './vpsPlans';

export interface VpsCategoryTheme {
  accent: string;
  accentBright: string;
  accentSoft: string;
  accentDeep: string;
  accentContrast: string;
  accentBorder: string;
  accentSurface: string;
  accentGlow: string;
  ambientPrimary: string;
  ambientSecondary: string;
  circuitPrimary: string;
  circuitSecondary: string;
}

export interface VpsCategoryConfig {
  id: VpsPlanId;
  name: string;
  shortName: string;
  platformBadge: string;
  startingPrice: number;
  startingPriceLabel: string;
  artworkSrc: string;
  artworkFallbackSrc: string;
  artworkAlt: string;
  tagline: string;
  description: string;
  accent: string;
  glow: string;
  mesh: string[];
  theme: VpsCategoryTheme;
}

export interface VpsUseCaseItem {
  id: string;
  icon: 'globe' | 'code' | 'bot' | 'terminal' | 'server' | 'layers';
  title: string;
  description: string;
  span: 'wide' | 'standard';
}

export interface VpsStepItem {
  number: string;
  title: string;
  description: string;
}

export interface VpsFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const VPS_PAGE_TITLE = 'VPS Hosting — Hypebite';

export const VPS_HERO_COPY = {
  heading: 'Power Your Projects with VPS Hosting',
  description:
    'From personal projects to demanding applications, discover flexible virtual server hosting with Hypebite. Choose your preferred processor platform and find a configuration that fits your requirements.',
  primaryCta: 'Explore VPS Hosting',
  secondaryCta: 'Contact Us on Discord',
} as const;

export const VPS_DISCORD_SUPPORT_TEXT =
  'Contact our team for available configurations, pricing and purchasing enquiries.';

function buildVpsMesh(
  c: [string, string, string, string, string, string, string]
): string[] {
  const [dk, dp, ms, md, br, pk, ed] = c;
  return [
    dk, dp, dp, dk, dp, ed,
    dp, ms, dp, ms, md, br,
    dk, dp, ms, md, br, pk,
    dk, dk, dp, ms, md, br,
    dp, ms, md, br, pk, ed,
    ms, md, br, md, br, pk,
    dk, dp, ms, dp, md, br,
  ];
}

export const VPS_CATEGORIES: VpsCategoryConfig[] = [
  {
    id: 'intel',
    name: 'Intel VPS',
    shortName: 'Intel',
    platformBadge: 'Intel Platform',
    startingPrice: 500,
    startingPriceLabel: `Starting from ${formatInrCurrency(500)}`,
    artworkSrc: '/assets/aistudio/image_891a16a9.webp',
    artworkFallbackSrc: '/assets/optimized/vps-intel-nav.webp',
    artworkAlt: 'Metallic Intel-inspired server processor mounted on a dark motherboard with electric blue ambient lighting',
    tagline: 'Electric blue infrastructure',
    description:
      'Explore Intel-based virtual private server options with Hypebite. Connect with our team on Discord to review available configurations and pricing.',
    accent: '#60a5fa',
    glow: '#2563eb',
    mesh: buildVpsMesh([
      '#040914', '#08142b', '#0d2552', '#154296', '#2563eb', '#93c5fd', '#1d4ed8',
    ]),
    theme: {
      accent: '#2563eb',
      accentBright: '#60a5fa',
      accentSoft: '#bfdbfe',
      accentDeep: '#1d4ed8',
      accentContrast: '#ffffff',
      accentBorder: 'rgba(59, 130, 246, 0.64)',
      accentSurface: 'rgba(37, 99, 235, 0.12)',
      accentGlow: 'rgba(59, 130, 246, 0.34)',
      ambientPrimary: 'rgba(37, 99, 235, 0.22)',
      ambientSecondary: 'rgba(56, 189, 248, 0.08)',
      circuitPrimary: '#60a5fa',
      circuitSecondary: '#38bdf8',
    },
  },
  {
    id: 'amd',
    name: 'AMD VPS',
    shortName: 'AMD',
    platformBadge: 'AMD Platform',
    startingPrice: 550,
    startingPriceLabel: `Starting from ${formatInrCurrency(550)}`,
    artworkSrc: '/assets/aistudio/image_71f4dc8e.webp',
    artworkFallbackSrc: '/assets/optimized/vps-amd-nav.webp',
    artworkAlt: 'Anodized AMD-inspired server processor mounted on a dark graphite motherboard with crimson ambient lighting',
    tagline: 'Crimson graphite architecture',
    description:
      'Explore AMD-based virtual private server options with Hypebite. Connect with our team on Discord to discuss available configurations for your workload.',
    accent: '#f87171',
    glow: '#dc2626',
    mesh: buildVpsMesh([
      '#100507', '#21090d', '#420f17', '#7f1622', '#dc2626', '#fca5a5', '#991b1b',
    ]),
    theme: {
      accent: '#dc2626',
      accentBright: '#f87171',
      accentSoft: '#fecaca',
      accentDeep: '#991b1b',
      accentContrast: '#ffffff',
      accentBorder: 'rgba(239, 68, 68, 0.64)',
      accentSurface: 'rgba(220, 38, 38, 0.12)',
      accentGlow: 'rgba(239, 68, 68, 0.34)',
      ambientPrimary: 'rgba(220, 38, 38, 0.22)',
      ambientSecondary: 'rgba(244, 63, 94, 0.08)',
      circuitPrimary: '#f87171',
      circuitSecondary: '#ef4444',
    },
  },
  {
    id: 'amd-ryzen',
    name: 'AMD Ryzen VPS',
    shortName: 'AMD Ryzen',
    platformBadge: 'AMD Ryzen Platform',
    startingPrice: 1100,
    startingPriceLabel: `Starting from ${formatInrCurrency(1100)}`,
    artworkSrc: '/assets/aistudio/image_afc3f77d.webp',
    artworkFallbackSrc: '/assets/optimized/vps-ryzen-nav.webp',
    artworkAlt: 'Sculpted AMD Ryzen-inspired server processor mounted on an obsidian motherboard with warm fiery orange lighting',
    tagline: 'Obsidian & copper compute',
    description:
      'Explore AMD Ryzen-based virtual private server options with Hypebite. Connect with our team on Discord for current availability, configurations and pricing.',
    accent: '#fb923c',
    glow: '#ea580c',
    mesh: buildVpsMesh([
      '#120803', '#241005', '#4a1e08', '#8c360c', '#ea580c', '#fdba74', '#b45309',
    ]),
    theme: {
      accent: '#ea580c',
      accentBright: '#fb923c',
      accentSoft: '#fed7aa',
      accentDeep: '#c2410c',
      accentContrast: '#ffffff',
      accentBorder: 'rgba(249, 115, 22, 0.66)',
      accentSurface: 'rgba(234, 88, 12, 0.12)',
      accentGlow: 'rgba(249, 115, 22, 0.36)',
      ambientPrimary: 'rgba(234, 88, 12, 0.22)',
      ambientSecondary: 'rgba(245, 158, 11, 0.09)',
      circuitPrimary: '#fb923c',
      circuitSecondary: '#f59e0b',
    },
  },
];

export const VPS_USE_CASES: VpsUseCaseItem[] = [
  {
    id: 'website-hosting',
    icon: 'globe',
    title: 'Website Hosting',
    description:
      'A common option for running web projects, portfolios, and custom web applications in a dedicated virtual server environment.',
    span: 'wide',
  },
  {
    id: 'application-development',
    icon: 'code',
    title: 'Application Development',
    description:
      'Suitable for deploying backend services, APIs, and staging builds tailored to your chosen configuration.',
    span: 'standard',
  },
  {
    id: 'discord-bots',
    icon: 'bot',
    title: 'Discord Bots',
    description:
      'A flexible environment for developers looking to manage multiple bots or custom automation services together.',
    span: 'standard',
  },
  {
    id: 'development-environments',
    icon: 'terminal',
    title: 'Development Environments',
    description:
      'Useful for remote workspaces, build sandboxes, and isolated test setups outside your local machine.',
    span: 'wide',
  },
  {
    id: 'self-hosted-services',
    icon: 'server',
    title: 'Self-Hosted Services',
    description:
      'Well suited for personal tools, dashboards, and private self-hosted software configured to your preferences.',
    span: 'standard',
  },
  {
    id: 'personal-projects',
    icon: 'layers',
    title: 'Personal Projects',
    description:
      'A practical foundation for experimenting, learning server administration, and launching side projects.',
    span: 'standard',
  },
];

export const VPS_GETTING_STARTED_STEPS: VpsStepItem[] = [
  {
    number: '01',
    title: 'Choose Your Platform',
    description: 'Browse Intel, AMD and AMD Ryzen VPS categories.',
  },
  {
    number: '02',
    title: 'Contact Us on Discord',
    description:
      'Discuss your project requirements and available server configurations with the Hypebite team.',
  },
  {
    number: '03',
    title: 'Choose Your Configuration',
    description:
      'Confirm the resources, pricing and purchasing details with the team.',
  },
];

export const VPS_FAQS: VpsFaqItem[] = [
  {
    id: 'vps-categories',
    question: 'What VPS hosting categories are available?',
    answer:
      'Hypebite offers three VPS hosting categories: Intel VPS, AMD VPS, and AMD Ryzen VPS.',
  },
  {
    id: 'vps-starting-prices',
    question: 'How much does VPS hosting start at?',
    answer:
      'Intel VPS starts from ₹500, AMD VPS starts from ₹550, and AMD Ryzen VPS starts from ₹1,100. Contact our team on Discord for full pricing and billing period details.',
  },
  {
    id: 'choose-configuration',
    question: 'How do I choose a VPS configuration?',
    answer:
      'Select your preferred processor platform on this page and reach out to the Hypebite team on Discord with your project requirements so we can walk you through currently available options.',
  },
  {
    id: 'hardware-specifications',
    question: 'Where can I find hardware specifications?',
    answer:
      'Specific hardware allocations, resource combinations, and current availability are shared directly by our team on Discord based on the platform category you choose.',
  },
  {
    id: 'how-to-purchase',
    question: 'How do I purchase a VPS?',
    answer:
      'All VPS purchasing enquiries are handled directly through Hypebite’s official Discord server. Use any Enquire on Discord or Join Our Discord button on this page to connect with our team.',
  },
  {
    id: 'how-to-contact',
    question: 'How can I contact Hypebite?',
    answer:
      'You can contact the Hypebite team directly through our official Discord server to ask about Intel, AMD, or AMD Ryzen VPS availability, configurations, and purchasing.',
  },
];

export function buildVpsWarpCards(): WarpCard[] {
  return VPS_CATEGORIES.map((category) => ({
    variant: 'processor',
    processorBrand: category.id,
    title: `${category.name.toUpperCase()}\nVIRTUAL PRIVATE SERVER`,
    value: formatInrCurrency(category.startingPrice),
    footer: formatInrCurrency(category.startingPrice),
    footerMeta: 'Starting from',
    accent: category.accent,
    glow: category.glow,
    mesh: category.mesh,
  }));
}

export function isVpsHostingPath(pathname: string): boolean {
  return (
    pathname === '/vps' ||
    pathname.startsWith('/vps/') ||
    pathname === '/hosting/vps' ||
    pathname.startsWith('/hosting/vps/')
  );
}

export function parseVpsCategoryIndex(
  pathname: string,
  search: string
): number | null {
  const params = new URLSearchParams(search);
  const queryCategory = params.get('category')?.toLowerCase();
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1]?.toLowerCase();
  const candidate = queryCategory || lastSegment;

  const idx = VPS_CATEGORIES.findIndex((c) => c.id === candidate);
  return idx >= 0 ? idx : null;
}
