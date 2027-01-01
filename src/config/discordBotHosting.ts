import type { WarpCard, WarpCardDetail } from '../components/ui/warp-carousel';
import {
  calculateCyclePrice,
  getBillingCycleOption,
  type BillingCycle,
} from './billing';
import type { DiscordBotPlanId } from './discordBotPlans';
import { formatInrCurrency } from './minecraftHosting';

export interface DiscordBotPlanTheme {
  accent: string;
  accentBright: string;
  accentSoft: string;
  accentDeep: string;
  accentBorder: string;
  accentSurface: string;
  accentGlow: string;
  ambientPrimary: string;
  ambientSecondary: string;
}

export interface DiscordBotHostingPlan {
  id: DiscordBotPlanId;
  name: string;
  monthlyPrice: number;
  priceLabel: string;
  ramGb: number;
  ramValue: string;
  ramUnit: 'GB';
  ramDisplay: string;
  cpuPercent: number;
  cpuDisplay: string;
  storageGb: number;
  storageDisplay: string;
  additionalPorts: number;
  databaseSpace: number;
  backupLimit: number;
  summaryLine: string;
  detail: WarpCardDetail;
  numeral: [string, string];
  accent: string;
  glow: string;
  mesh: string[];
  theme: DiscordBotPlanTheme;
}

export interface DiscordBotFeatureItem {
  id: string;
  icon: 'memory' | 'cpu' | 'storage' | 'database' | 'backup' | 'ports';
  title: string;
  range: string;
  description: string;
  span: 'wide' | 'standard';
}

export interface DiscordBotFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DISCORD_BOT_PAGE_TITLE = 'Discord Bot Hosting — Hypebite';

export const DISCORD_BOT_HERO_COPY = {
  heading: 'Discord Bot Hosting',
  description:
    'Bring your Discord bots online with reliable hosting built for developers. From your first bot to advanced community applications, choose the resources that fit your project.',
  ctaLabel: 'Explore Plans',
} as const;

function buildDeveloperMesh(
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

export const DISCORD_BOT_HOSTING_PLANS: DiscordBotHostingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 30,
    priceLabel: '₹30/month',
    ramGb: 0.5,
    ramValue: '0.5',
    ramUnit: 'GB',
    ramDisplay: '0.5 GB DDR4',
    cpuPercent: 25,
    cpuDisplay: '25% High Frequency',
    storageGb: 2.5,
    storageDisplay: '2.5 GB NVMe',
    additionalPorts: 1,
    databaseSpace: 2,
    backupLimit: 2,
    summaryLine: '25% CPU · 2.5 GB NVMe · 2 DBs',
    detail: 'terminal',
    numeral: ['#a7f3d0', '#34d399'],
    accent: '#34d399',
    glow: '#10b981',
    mesh: buildDeveloperMesh([
      '#031512', '#062620', '#0a3f36', '#0d6657', '#10b981', '#6ee7b7', '#0f766e',
    ]),
    theme: {
      accent: '#10b981',
      accentBright: '#34d399',
      accentSoft: '#a7f3d0',
      accentDeep: '#047857',
      accentBorder: 'rgba(52, 211, 153, 0.58)',
      accentSurface: 'rgba(16, 185, 129, 0.11)',
      accentGlow: 'rgba(16, 185, 129, 0.30)',
      ambientPrimary: 'rgba(16, 185, 129, 0.16)',
      ambientSecondary: 'rgba(20, 184, 166, 0.08)',
    },
  },
  {
    id: 'coder',
    name: 'Coder',
    monthlyPrice: 60,
    priceLabel: '₹60/month',
    ramGb: 1,
    ramValue: '1',
    ramUnit: 'GB',
    ramDisplay: '1 GB DDR4',
    cpuPercent: 50,
    cpuDisplay: '50% High Frequency',
    storageGb: 5,
    storageDisplay: '5 GB NVMe',
    additionalPorts: 1,
    databaseSpace: 3,
    backupLimit: 3,
    summaryLine: '50% CPU · 5 GB NVMe · 3 DBs',
    detail: 'symbols',
    numeral: ['#bae6fd', '#38bdf8'],
    accent: '#38bdf8',
    glow: '#0ea5e9',
    mesh: buildDeveloperMesh([
      '#041122', '#082040', '#0d376b', '#0e5ca8', '#0ea5e9', '#67e8f9', '#2563eb',
    ]),
    theme: {
      accent: '#0284c7',
      accentBright: '#38bdf8',
      accentSoft: '#bae6fd',
      accentDeep: '#0369a1',
      accentBorder: 'rgba(56, 189, 248, 0.62)',
      accentSurface: 'rgba(14, 165, 233, 0.11)',
      accentGlow: 'rgba(14, 165, 233, 0.32)',
      ambientPrimary: 'rgba(14, 165, 233, 0.18)',
      ambientSecondary: 'rgba(34, 211, 238, 0.08)',
    },
  },
  {
    id: 'developer',
    name: 'Developer',
    monthlyPrice: 120,
    priceLabel: '₹120/month',
    ramGb: 2,
    ramValue: '2',
    ramUnit: 'GB',
    ramDisplay: '2 GB DDR4',
    cpuPercent: 100,
    cpuDisplay: '100% High Frequency',
    storageGb: 10,
    storageDisplay: '10 GB NVMe',
    additionalPorts: 1,
    databaseSpace: 4,
    backupLimit: 4,
    summaryLine: '100% CPU · 10 GB NVMe · 4 DBs',
    detail: 'code',
    numeral: ['#e9d5ff', '#c084fc'],
    accent: '#a855f7',
    glow: '#8b5cf6',
    mesh: buildDeveloperMesh([
      '#0e071e', '#1c0e3d', '#31176b', '#5224a8', '#8b5cf6', '#d8b4fe', '#6d28d9',
    ]),
    theme: {
      accent: '#7c3aed',
      accentBright: '#a78bfa',
      accentSoft: '#ddd6fe',
      accentDeep: '#5b21b6',
      accentBorder: 'rgba(167, 139, 250, 0.62)',
      accentSurface: 'rgba(139, 92, 246, 0.12)',
      accentGlow: 'rgba(139, 92, 246, 0.34)',
      ambientPrimary: 'rgba(124, 58, 237, 0.20)',
      ambientSecondary: 'rgba(88, 101, 242, 0.10)',
    },
  },
  {
    id: 'high',
    name: 'High',
    monthlyPrice: 240,
    priceLabel: '₹240/month',
    ramGb: 4,
    ramValue: '4',
    ramUnit: 'GB',
    ramDisplay: '4 GB DDR4',
    cpuPercent: 150,
    cpuDisplay: '150% High Frequency',
    storageGb: 25,
    storageDisplay: '25 GB NVMe',
    additionalPorts: 1,
    databaseSpace: 5,
    backupLimit: 5,
    summaryLine: '150% CPU · 25 GB NVMe · 5 DBs',
    detail: 'compute',
    numeral: ['#fed7aa', '#fb7185'],
    accent: '#f97316',
    glow: '#ef4444',
    mesh: buildDeveloperMesh([
      '#120507', '#26080c', '#4a0d14', '#88131d', '#dc2626', '#fb923c', '#9a3412',
    ]),
    theme: {
      accent: '#dc2626',
      accentBright: '#fb923c',
      accentSoft: '#fed7aa',
      accentDeep: '#991b1b',
      accentBorder: 'rgba(249, 115, 22, 0.62)',
      accentSurface: 'rgba(239, 68, 68, 0.12)',
      accentGlow: 'rgba(249, 115, 22, 0.32)',
      ambientPrimary: 'rgba(220, 38, 38, 0.18)',
      ambientSecondary: 'rgba(249, 115, 22, 0.09)',
    },
  },
];

export const DISCORD_BOT_MAX_SPECS = {
  ramGb: 4,
  cpuPercent: 150,
  storageGb: 25,
  additionalPorts: 1,
  databaseSpace: 5,
  backupLimit: 5,
} as const;

export const DISCORD_BOT_FEATURES: DiscordBotFeatureItem[] = [
  {
    id: 'ddr4-memory',
    icon: 'memory',
    title: 'DDR4 Memory',
    range: '0.5 GB – 4 GB DDR4',
    description:
      'Dedicated DDR4 RAM allocations scaling from 0.5 GB on Starter up to 4 GB on the High plan for larger bot workloads.',
    span: 'wide',
  },
  {
    id: 'high-frequency-cpu',
    icon: 'cpu',
    title: 'High Frequency CPU',
    range: '25% – 150% Allocation',
    description:
      'High Frequency CPU tiers tailored for responsive command handling, ranging from 25% on Starter to 150% on High.',
    span: 'standard',
  },
  {
    id: 'nvme-storage',
    icon: 'storage',
    title: 'NVMe Storage',
    range: '2.5 GB – 25 GB NVMe',
    description:
      'Fast NVMe disk capacity for project files, dependencies, logs, and assets, scaling from 2.5 GB to 25 GB.',
    span: 'standard',
  },
  {
    id: 'database-allocation',
    icon: 'database',
    title: 'Database Allocation',
    range: '2 – 5 Database Spaces',
    description:
      'Included database spaces on every plan — from 2 databases on Starter up to 5 databases on High for persistent bot state.',
    span: 'wide',
  },
  {
    id: 'backup-allocation',
    icon: 'backup',
    title: 'Backup Allocation',
    range: '2 – 5 Backup Slots',
    description:
      'Built-in backup limits matched to each tier, giving you 2 to 5 backup slots to safeguard your bot configuration and files.',
    span: 'standard',
  },
  {
    id: 'additional-ports',
    icon: 'ports',
    title: 'Additional Network Ports',
    range: '1 Additional Port',
    description:
      'Every Discord Bot Hosting plan includes 1 additional network port alongside your primary allocation for auxiliary endpoints.',
    span: 'standard',
  },
];

export const DISCORD_BOT_FAQS: DiscordBotFaqItem[] = [
  {
    id: 'which-plan',
    question: 'Which Discord bot hosting plan should I choose?',
    answer:
      'Start with Starter (0.5 GB DDR4, 25% CPU) for a lightweight first bot, Coder (1 GB DDR4, 50% CPU) for active utility bots, Developer (2 GB DDR4, 100% CPU) for multi-feature community bots, or High (4 GB DDR4, 150% CPU) for resource-intensive applications.',
  },
  {
    id: 'how-much-ram',
    question: 'How much RAM does my Discord bot need?',
    answer:
      'Available DDR4 RAM allocations are 0.5 GB on Starter, 1 GB on Coder, 2 GB on Developer, and 4 GB on High. Bots with minimal caching typically fit comfortably within 0.5 GB to 1 GB, while bots storing larger state or serving busy communities benefit from 2 GB or 4 GB.',
  },
  {
    id: 'included-resources',
    question: 'What resources are included in each plan?',
    answer:
      'Every plan includes DDR4 RAM, High Frequency CPU allocation, NVMe storage, 1 additional port, database spaces, and backup slots: Starter (₹30/month) includes 0.5 GB RAM, 25% CPU, 2.5 GB NVMe, 1 port, 2 databases, 2 backups; Coder (₹60/month) includes 1 GB RAM, 50% CPU, 5 GB NVMe, 1 port, 3 databases, 3 backups; Developer (₹120/month) includes 2 GB RAM, 100% CPU, 10 GB NVMe, 1 port, 4 databases, 4 backups; High (₹240/month) includes 4 GB RAM, 150% CPU, 25 GB NVMe, 1 port, 5 databases, 5 backups.',
  },
  {
    id: 'available-storage',
    question: 'How much storage is available?',
    answer:
      'Each plan includes NVMe storage: 2.5 GB NVMe on Starter, 5 GB NVMe on Coder, 10 GB NVMe on Developer, and 25 GB NVMe on High.',
  },
  {
    id: 'databases-and-backups',
    question: 'How many databases and backups are included?',
    answer:
      'Starter includes 2 database spaces and 2 backups, Coder includes 3 database spaces and 3 backups, Developer includes 4 database spaces and 4 backups, and High includes 5 database spaces and 5 backups.',
  },
  {
    id: 'where-to-purchase',
    question: 'Where can I purchase a hosting plan?',
    answer:
      'Select your preferred plan on this page and click Continue to Billing to visit the official Hypebite billing portal at billing.hypebite.host to complete your order.',
  },
];

export function buildDiscordBotWarpCards(
  confirmedPlanId: DiscordBotPlanId | null,
  billingCycle: BillingCycle = 'monthly'
): WarpCard[] {
  const { unitLabel } = getBillingCycleOption(billingCycle);
  return DISCORD_BOT_HOSTING_PLANS.map((plan, idx) => {
    const cyclePrice = calculateCyclePrice(plan.monthlyPrice, billingCycle);
    return {
      variant: 'developer',
      title: `${plan.name.toUpperCase()}\nDISCORD BOT HOSTING`,
      value: plan.ramValue,
      unit: plan.ramUnit,
      footer: `${formatInrCurrency(cyclePrice)}${unitLabel}`,
      footerMeta: plan.summaryLine,
      badge: confirmedPlanId === plan.id ? 'SELECTED' : undefined,
      sliderRatio: (idx + 1) / DISCORD_BOT_HOSTING_PLANS.length,
      detail: plan.detail,
      numeral: plan.numeral,
      accent: plan.accent,
      glow: plan.glow,
      mesh: plan.mesh,
    };
  });
}

export function isDiscordBotHostingPath(pathname: string): boolean {
  return (
    pathname === '/discord-bots' ||
    pathname.startsWith('/discord-bots/') ||
    pathname === '/hosting/discord-bots' ||
    pathname.startsWith('/hosting/discord-bots/')
  );
}

export function parseDiscordBotPlanIndex(
  pathname: string,
  search: string
): number | null {
  const params = new URLSearchParams(search);
  const queryPlan = params.get('plan')?.toLowerCase();
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1]?.toLowerCase();
  const candidate = queryPlan || lastSegment;

  const idx = DISCORD_BOT_HOSTING_PLANS.findIndex((p) => p.id === candidate);
  return idx >= 0 ? idx : null;
}
