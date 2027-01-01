import type { WarpCard, WarpCardDetail } from '../components/ui/warp-carousel';
import {
  calculateCyclePrice,
  getBillingCycleOption,
  type BillingCycle,
} from './billing';

export type MinecraftTierId = 'budget' | 'standard' | 'premium' | 'testing';
export type MinecraftTestingCpuId = 'budget' | 'standard' | 'premium';

export interface MinecraftTestingCpuConfig {
  id: MinecraftTestingCpuId;
  name: string;
  badgeLabel: string;
  pricePerGbPerHour: number;
  rateDisplay: string;
  summary: string;
  theme: Pick<
    MinecraftTierTheme,
    | 'accent'
    | 'accentBright'
    | 'accentSoft'
    | 'accentBorder'
    | 'accentSurface'
    | 'accentGlow'
  >;
}

export type PlanetaryPlanId =
  | 'pluto'
  | 'triton'
  | 'mercury'
  | 'mars'
  | 'venus'
  | 'earth'
  | 'neptune'
  | 'jupiter'
  | 'sun'
  | 'black-hole'
  | 'pulsar'
  | 'quasar';

export interface MinecraftTierTheme {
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
  stageGlowHex: string;
}

export interface MinecraftTierConfig {
  id: MinecraftTierId;
  name: string;
  shortName: string;
  cardSubtitle: string;
  route: `/minecraft/${MinecraftTierId}`;
  billingMode: 'cycle' | 'hourly';
  pricePerGb: number;
  rateDisplay: string;
  rateLongDisplay: string;
  startingHighlight: string;
  heading: string;
  description: string;
  tierCardSummary: string;
  pageTitle: string;
  coverImageSrc: string;
  coverImageAlt: string;
  theme: MinecraftTierTheme;
}

export interface PlanetaryPlanConfig {
  id: PlanetaryPlanId;
  name: string;
  ramInGb: number;
  ramValue: string;
  ramUnit: 'MB' | 'GB';
  ramLabel: string;
  detail: WarpCardDetail;
  numeral: [string, string];
  accent: string;
  glow: string;
  mesh: string[];
}

export const HYPEBITE_BILLING_URL = 'https://billing.hypebite.host/';

function buildPlanetaryMesh(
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

export const MINECRAFT_TESTING_MIN_HOURS = 1;
export const MINECRAFT_TESTING_MAX_HOURS = 24;
export const MINECRAFT_TESTING_MIN_RAM_GB = 1;
export const MINECRAFT_TESTING_MAX_RAM_GB = 128;
export const MINECRAFT_TESTING_PRICE_PER_GB_HR = 1;

export const MINECRAFT_TESTING_CPUS: Record<
  MinecraftTestingCpuId,
  MinecraftTestingCpuConfig
> = {
  budget: {
    id: 'budget',
    name: 'Budget',
    badgeLabel: 'Hourly Budget Tier',
    pricePerGbPerHour: 1,
    rateDisplay: '₹1/GB/hr',
    summary: 'Affordable hourly testing for vanilla, Paper, and light plugins.',
    theme: {
      accent: '#16a34a',
      accentBright: '#4ade80',
      accentSoft: '#86efac',
      accentBorder: 'rgba(34, 197, 94, 0.62)',
      accentSurface: 'rgba(34, 197, 94, 0.10)',
      accentGlow: 'rgba(34, 197, 94, 0.28)',
    },
  },
  standard: {
    id: 'standard',
    name: 'Standard',
    badgeLabel: 'Hourly Standard Tier',
    pricePerGbPerHour: 2,
    rateDisplay: '₹2/GB/hr',
    summary: 'Balanced hourly performance for modpacks and multiplayer tests.',
    theme: {
      accent: '#2563eb',
      accentBright: '#60a5fa',
      accentSoft: '#93c5fd',
      accentBorder: 'rgba(59, 130, 246, 0.65)',
      accentSurface: 'rgba(59, 130, 246, 0.10)',
      accentGlow: 'rgba(59, 130, 246, 0.30)',
    },
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    badgeLabel: 'Hourly Premium Tier',
    pricePerGbPerHour: 3,
    rateDisplay: '₹3/GB/hr',
    summary: 'High-performance hourly sandbox for heavy modpack testing sessions.',
    theme: {
      accent: '#d99b18',
      accentBright: '#facc15',
      accentSoft: '#fde047',
      accentBorder: 'rgba(245, 184, 46, 0.68)',
      accentSurface: 'rgba(245, 184, 46, 0.10)',
      accentGlow: 'rgba(245, 184, 46, 0.28)',
    },
  },
};

export const MINECRAFT_TESTING_CPU_LIST: MinecraftTestingCpuConfig[] = [
  MINECRAFT_TESTING_CPUS.budget,
  MINECRAFT_TESTING_CPUS.standard,
  MINECRAFT_TESTING_CPUS.premium,
];

export const MINECRAFT_TIERS: Record<MinecraftTierId, MinecraftTierConfig> = {
  budget: {
    id: 'budget',
    name: 'Budget Plan',
    shortName: 'Budget',
    cardSubtitle: 'BUDGET HOSTING',
    route: '/minecraft/budget',
    billingMode: 'cycle',
    pricePerGb: 35,
    rateDisplay: '₹35/GB',
    rateLongDisplay: '₹35 per GB of RAM',
    startingHighlight: 'Starting at ₹35/GB',
    heading: 'Minecraft Budget Server Hosting',
    description:
      'Start your Minecraft adventure with affordable hosting built around your budget.',
    tierCardSummary: 'Affordable, accessible and welcoming.',
    pageTitle: 'Minecraft Budget Server Hosting — Hypebite',
    coverImageSrc: '/assets/optimized/mc-budget-cover.webp',
    coverImageAlt:
      'Sunlit voxel watchtower overlooking a turquoise mountain river and pine valley',
    theme: {
      accent: '#16a34a',
      accentBright: '#4ade80',
      accentSoft: '#86efac',
      accentDeep: '#0e6f29',
      accentContrast: '#ffffff',
      accentBorder: 'rgba(34, 197, 94, 0.62)',
      accentSurface: 'rgba(34, 197, 94, 0.08)',
      accentGlow: 'rgba(34, 197, 94, 0.28)',
      ambientPrimary: 'rgba(34, 197, 94, 0.14)',
      ambientSecondary: 'rgba(16, 185, 129, 0.05)',
      stageGlowHex: '#22c55e',
    },
  },
  standard: {
    id: 'standard',
    name: 'Standard Plan',
    shortName: 'Standard',
    cardSubtitle: 'STANDARD HOSTING',
    route: '/minecraft/standard',
    billingMode: 'cycle',
    pricePerGb: 60,
    rateDisplay: '₹60/GB',
    rateLongDisplay: '₹60 per GB of RAM',
    startingHighlight: 'Starting at ₹60/GB',
    heading: 'Minecraft Standard Server Hosting',
    description:
      'Take your Minecraft adventure further with hosting designed for growing worlds and communities.',
    tierCardSummary: 'Balanced, modern and sophisticated.',
    pageTitle: 'Minecraft Standard Server Hosting — Hypebite',
    coverImageSrc: '/assets/optimized/mc-budget-cover.webp',
    coverImageAlt:
      'Sunlit voxel watchtower overlooking a turquoise mountain river and pine valley',
    theme: {
      accent: '#2563eb',
      accentBright: '#60a5fa',
      accentSoft: '#93c5fd',
      accentDeep: '#1d4ed8',
      accentContrast: '#ffffff',
      accentBorder: 'rgba(59, 130, 246, 0.68)',
      accentSurface: 'rgba(59, 130, 246, 0.09)',
      accentGlow: 'rgba(59, 130, 246, 0.30)',
      ambientPrimary: 'rgba(56, 189, 248, 0.15)',
      ambientSecondary: 'rgba(37, 99, 235, 0.05)',
      stageGlowHex: '#38bdf8',
    },
  },
  premium: {
    id: 'premium',
    name: 'Premium Plan',
    shortName: 'Premium',
    cardSubtitle: 'PREMIUM HOSTING',
    route: '/minecraft/premium',
    billingMode: 'cycle',
    pricePerGb: 70,
    rateDisplay: '₹70/GB',
    rateLongDisplay: '₹70 per GB of RAM',
    startingHighlight: 'Starting at ₹70/GB',
    heading: 'Minecraft Premium Server Hosting',
    description:
      "Elevate your Minecraft experience with Hypebite's premium hosting tier.",
    tierCardSummary: 'Refined, powerful and premium.',
    pageTitle: 'Minecraft Premium Server Hosting — Hypebite',
    coverImageSrc: '/assets/optimized/mc-budget-cover.webp',
    coverImageAlt:
      'Sunlit voxel watchtower overlooking a turquoise mountain river and pine valley',
    theme: {
      accent: '#d99b18',
      accentBright: '#facc15',
      accentSoft: '#fde047',
      accentDeep: '#a16207',
      accentContrast: '#160f02',
      accentBorder: 'rgba(245, 184, 46, 0.68)',
      accentSurface: 'rgba(245, 184, 46, 0.09)',
      accentGlow: 'rgba(245, 184, 46, 0.28)',
      ambientPrimary: 'rgba(245, 184, 46, 0.14)',
      ambientSecondary: 'rgba(217, 119, 6, 0.05)',
      stageGlowHex: '#f5b82e',
    },
  },
  testing: {
    id: 'testing',
    name: 'Testing Plan',
    shortName: 'Testing',
    cardSubtitle: 'HOURLY SANDBOX',
    route: '/minecraft/testing',
    billingMode: 'hourly',
    pricePerGb: MINECRAFT_TESTING_PRICE_PER_GB_HR,
    rateDisplay: 'From ₹1/GB/hr',
    rateLongDisplay: 'From ₹1/GB per hour (Budget / Standard / Premium)',
    startingHighlight: 'Hourly Testing · ₹1–₹3/GB/hr',
    heading: 'Minecraft Hourly Testing Lab',
    description:
      'Spin up an isolated testing server from 1 to 24 hours with preset or custom RAM. Choose Budget (₹1/GB/hr), Standard (₹2/GB/hr), or Premium (₹3/GB/hr).',
    tierCardSummary: 'Hourly sandbox (1–24 hrs) across Budget, Standard, or Premium.',
    pageTitle: 'Minecraft Testing Server Hosting — Hypebite',
    coverImageSrc: '/assets/optimized/hero-minecraft.webp',
    coverImageAlt:
      'Cinematic voxel cliffside fortress overlooking a misty emerald river valley',
    theme: {
      accent: '#0d9488',
      accentBright: '#2dd4bf',
      accentSoft: '#99f6e4',
      accentDeep: '#0f766e',
      accentContrast: '#ffffff',
      accentBorder: 'rgba(45, 212, 191, 0.64)',
      accentSurface: 'rgba(20, 184, 166, 0.10)',
      accentGlow: 'rgba(20, 184, 166, 0.30)',
      ambientPrimary: 'rgba(20, 184, 166, 0.16)',
      ambientSecondary: 'rgba(13, 148, 136, 0.06)',
      stageGlowHex: '#2dd4bf',
    },
  },
};

export const MINECRAFT_TIER_LIST: MinecraftTierConfig[] = [
  MINECRAFT_TIERS.budget,
  MINECRAFT_TIERS.standard,
  MINECRAFT_TIERS.premium,
];

export const PLANETARY_PLANS: PlanetaryPlanConfig[] = [
  {
    id: 'pluto',
    name: 'Pluto',
    ramInGb: 2,
    ramValue: '2',
    ramUnit: 'GB',
    ramLabel: '2 GB',
    detail: 'cross',
    numeral: ['#e0f2fe', '#ffffff'],
    accent: '#bae6fd',
    glow: '#7dd3fc',
    mesh: buildPlanetaryMesh([
      '#071324', '#0e223d', '#1b3d63', '#2e6599', '#67a6db', '#dceeff', '#4479b3',
    ]),
  },
  {
    id: 'triton',
    name: 'Triton',
    ramInGb: 4,
    ramValue: '4',
    ramUnit: 'GB',
    ramLabel: '4 GB',
    detail: 'wave',
    numeral: ['#67e8f9', '#e0f7ff'],
    accent: '#22d3ee',
    glow: '#06b6d4',
    mesh: buildPlanetaryMesh([
      '#031726', '#062b42', '#0b4768', '#0e7490', '#22b8cf', '#99f6ff', '#0891b2',
    ]),
  },
  {
    id: 'mercury',
    name: 'Mercury',
    ramInGb: 6,
    ramValue: '6',
    ramUnit: 'GB',
    ramLabel: '6 GB',
    detail: 'slider',
    numeral: ['#fed7aa', '#d6d3d1'],
    accent: '#d99b66',
    glow: '#b47b4e',
    mesh: buildPlanetaryMesh([
      '#15110e', '#261e18', '#423328', '#6b4e39', '#9d6e4c', '#d8b493', '#78665a',
    ]),
  },
  {
    id: 'mars',
    name: 'Mars',
    ramInGb: 8,
    ramValue: '8',
    ramUnit: 'GB',
    ramLabel: '8 GB',
    detail: 'wave',
    numeral: ['#ffedd5', '#fb923c'],
    accent: '#f97316',
    glow: '#ea580c',
    mesh: buildPlanetaryMesh([
      '#1f0706', '#3c0d0a', '#6b1811', '#a32818', '#dc4c24', '#ff9e64', '#b91c1c',
    ]),
  },
  {
    id: 'venus',
    name: 'Venus',
    ramInGb: 10,
    ramValue: '10',
    ramUnit: 'GB',
    ramLabel: '10 GB',
    detail: 'ring',
    numeral: ['#fef3c7', '#fbbf24'],
    accent: '#f59e0b',
    glow: '#d97706',
    mesh: buildPlanetaryMesh([
      '#1d0f05', '#361c08', '#61330e', '#9a5216', '#cf7924', '#ffd074', '#b45309',
    ]),
  },
  {
    id: 'earth',
    name: 'Earth',
    ramInGb: 12,
    ramValue: '12',
    ramUnit: 'GB',
    ramLabel: '12 GB',
    detail: 'cross',
    numeral: ['#6ee7b7', '#7dd3fc'],
    accent: '#34d399',
    glow: '#10b981',
    mesh: buildPlanetaryMesh([
      '#041621', '#072b3b', '#0b4a5e', '#0d6f7a', '#169c7e', '#6ee7c8', '#0284c7',
    ]),
  },
  {
    id: 'neptune',
    name: 'Neptune',
    ramInGb: 16,
    ramValue: '16',
    ramUnit: 'GB',
    ramLabel: '16 GB',
    detail: 'slider',
    numeral: ['#93c5fd', '#c4b5fd'],
    accent: '#818cf8',
    glow: '#4f46e5',
    mesh: buildPlanetaryMesh([
      '#060a24', '#0e1647', '#1a2878', '#2c41b5', '#525ee6', '#a8b3ff', '#6d28d9',
    ]),
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    ramInGb: 20,
    ramValue: '20',
    ramUnit: 'GB',
    ramLabel: '20 GB',
    detail: 'wave',
    numeral: ['#fff7ed', '#fdba74'],
    accent: '#f59e66',
    glow: '#c26d3a',
    mesh: buildPlanetaryMesh([
      '#1c0e08', '#361b10', '#5e311d', '#945232', '#c77d52', '#f7dec8', '#9a4726',
    ]),
  },
  {
    id: 'sun',
    name: 'Sun',
    ramInGb: 24,
    ramValue: '24',
    ramUnit: 'GB',
    ramLabel: '24 GB',
    detail: 'ring',
    numeral: ['#fffbeb', '#fde047'],
    accent: '#facc15',
    glow: '#f59e0b',
    mesh: buildPlanetaryMesh([
      '#240c02', '#471a04', '#853208', '#c7540c', '#f58c16', '#ffef8a', '#ea580c',
    ]),
  },
  {
    id: 'black-hole',
    name: 'Black Hole',
    ramInGb: 32,
    ramValue: '32',
    ramUnit: 'GB',
    ramLabel: '32 GB',
    detail: 'ring',
    numeral: ['#ffe4e6', '#fb7185'],
    accent: '#f43f5e',
    glow: '#be123c',
    mesh: buildPlanetaryMesh([
      '#06040a', '#110714', '#260a1e', '#4c102d', '#881337', '#fb7185', '#4c1d95',
    ]),
  },
  {
    id: 'pulsar',
    name: 'Pulsar',
    ramInGb: 48,
    ramValue: '48',
    ramUnit: 'GB',
    ramLabel: '48 GB',
    detail: 'cross',
    numeral: ['#f3e8ff', '#c084fc'],
    accent: '#a855f7',
    glow: '#7e22ce',
    mesh: buildPlanetaryMesh([
      '#0d051a', '#1c0b36', '#331263', '#521b9c', '#7c3aed', '#d8b4fe', '#6b21a8',
    ]),
  },
  {
    id: 'quasar',
    name: 'Quasar',
    ramInGb: 64,
    ramValue: '64',
    ramUnit: 'GB',
    ramLabel: '64 GB',
    detail: 'slider',
    numeral: ['#fdf4ff', '#f0abfc'],
    accent: '#e879f9',
    glow: '#c026d3',
    mesh: buildPlanetaryMesh([
      '#14041a', '#2b0938', '#4f1066', '#7e1a9e', '#b832d6', '#fae8ff', '#9333ea',
    ]),
  },
];

export function clampTestingHours(hours: number): number {
  if (!Number.isFinite(hours)) return MINECRAFT_TESTING_MIN_HOURS;
  return Math.max(
    MINECRAFT_TESTING_MIN_HOURS,
    Math.min(MINECRAFT_TESTING_MAX_HOURS, Math.round(hours))
  );
}

export function clampTestingRamGb(ramGb: number): number {
  if (!Number.isFinite(ramGb)) return MINECRAFT_TESTING_MIN_RAM_GB;
  return Math.max(
    MINECRAFT_TESTING_MIN_RAM_GB,
    Math.min(MINECRAFT_TESTING_MAX_RAM_GB, Math.round(ramGb))
  );
}

export function calculatePlanPrice(
  ramInGb: number,
  pricePerGb: number
): number {
  return Math.round(ramInGb * pricePerGb * 100) / 100;
}

export function getMinecraftTierRatePerGb(
  tier: MinecraftTierConfig,
  billingCycle: BillingCycle,
  testingCpuId: MinecraftTestingCpuId = 'budget'
): number {
  if (tier.billingMode === 'hourly') {
    return MINECRAFT_TESTING_CPUS[testingCpuId].pricePerGbPerHour;
  }
  return calculateCyclePrice(tier.pricePerGb, billingCycle);
}

export function getMinecraftTierRateDisplay(
  tier: MinecraftTierConfig,
  billingCycle: BillingCycle,
  testingCpuId: MinecraftTestingCpuId = 'budget'
): string {
  if (tier.billingMode === 'hourly') {
    return MINECRAFT_TESTING_CPUS[testingCpuId].rateDisplay;
  }
  const rate = getMinecraftTierRatePerGb(tier, billingCycle, testingCpuId);
  const { shortUnit } = getBillingCycleOption(billingCycle);
  return `${formatInrCurrency(rate)}/GB${shortUnit}`;
}

export function calculateMinecraftPlanPrice(
  ramInGb: number,
  tier: MinecraftTierConfig,
  billingCycle: BillingCycle,
  testingHours: number,
  testingCpuId: MinecraftTestingCpuId = 'budget'
): number {
  if (tier.billingMode === 'hourly') {
    const hrs = clampTestingHours(testingHours);
    const hourlyRate = MINECRAFT_TESTING_CPUS[testingCpuId].pricePerGbPerHour;
    return Math.round(ramInGb * hourlyRate * hrs * 100) / 100;
  }
  const monthlyPrice = calculatePlanPrice(ramInGb, tier.pricePerGb);
  return calculateCyclePrice(monthlyPrice, billingCycle);
}

export function formatInrCurrency(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const isWhole = Math.abs(rounded - Math.round(rounded)) < 1e-6;
  if (isWhole) {
    return `₹${Math.round(rounded).toLocaleString('en-IN')}`;
  }
  return `₹${rounded.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getMinecraftTierFromPath(
  pathname: string
): MinecraftTierId | null {
  switch (pathname) {
    case '/minecraft/budget':
      return 'budget';
    case '/minecraft/standard':
      return 'standard';
    case '/minecraft/premium':
      return 'premium';
    case '/minecraft/testing':
      return 'testing';
    default:
      return null;
  }
}

export function buildWarpCardsForTier(
  tier: MinecraftTierConfig,
  confirmedPlanId: PlanetaryPlanId | null,
  billingCycle: BillingCycle = 'monthly',
  testingHours = 1,
  testingCpuId: MinecraftTestingCpuId = 'budget'
): WarpCard[] {
  const total = PLANETARY_PLANS.length;
  const cycleOption = getBillingCycleOption(billingCycle);
  const safeHours = clampTestingHours(testingHours);
  const cpu = MINECRAFT_TESTING_CPUS[testingCpuId];
  const rateDisplay = getMinecraftTierRateDisplay(
    tier,
    billingCycle,
    testingCpuId
  );

  return PLANETARY_PLANS.map((plan, idx) => {
    const price = calculateMinecraftPlanPrice(
      plan.ramInGb,
      tier,
      billingCycle,
      safeHours,
      testingCpuId
    );
    const formattedPrice = formatInrCurrency(price);
    const isConfirmed = confirmedPlanId === plan.id;

    return {
      title: `${plan.name.toUpperCase()}\n${tier.cardSubtitle}`,
      value: plan.ramValue,
      unit: plan.ramUnit,
      footer:
        tier.billingMode === 'hourly'
          ? `${formattedPrice} (${safeHours} hr${safeHours === 1 ? '' : 's'})`
          : `${formattedPrice}${cycleOption.shortUnit}`,
      footerMeta:
        tier.billingMode === 'hourly'
          ? `${cpu.name} · ${rateDisplay}`
          : `${tier.name} · ${rateDisplay}`,
      badge: isConfirmed ? 'SELECTED' : undefined,
      sliderRatio: (idx + 1) / total,
      detail: plan.detail,
      numeral: plan.numeral,
      accent: plan.accent,
      glow: plan.glow,
      mesh: plan.mesh,
    };
  });
}
