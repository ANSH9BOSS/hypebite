export type ParticleMode = 'environmental' | 'network' | 'dataflow';

export interface AccentPalette {
  primary: string;
  secondary: string;
  deep: string;
  contrastText: string;
  ambientPrimary: string;
  ambientSecondary: string;
  borderTint: string;
  surfaceTint: string;
}

export interface GradientConfig {
  leftScrim: string;
  ambientRadial: string;
  fallbackBackdrop: string;
}

export interface ParticleConfig {
  mode: ParticleMode;
  primaryColor: string;
  secondaryColor: string;
  density: number;
  speed: number;
}

export interface ServicePricing {
  prefix?: string;
  amount: string;
  period: string;
}

export interface ServiceCta {
  label: string;
  href: string;
  actionTitle: string;
  actionSummary: string;
}

export interface ServiceArtwork {
  background: string;
  thumbnail: string;
  alt: string;
  desktopPosition: string;
  mobilePosition: string;
  thumbnailPosition: string;
}

export interface ServiceFeature {
  label: string;
  confirmed?: boolean;
}

export type CatalogIconType = 'minecraft' | 'discord-bot' | 'vps';

export interface ServiceCatalogConfig {
  icon: CatalogIconType;
  description: string;
  features: ServiceFeature[];
  ctaLabel: string;
  route: string;
  accentColor: string;
  hoverBorderColor: string;
  ctaBg: string;
  ctaHoverBg: string;
  ctaLipColor: string;
  ctaTextColor: string;
}

export interface HostingServiceConfig {
  id: string;
  serviceName: string;
  navLabel: string;
  shortLabel: string;
  heading: string;
  tagline: string;
  description: string;
  artwork: ServiceArtwork;
  accent: AccentPalette;
  gradients: GradientConfig;
  features: ServiceFeature[];
  pricing?: ServicePricing;
  primaryCta: ServiceCta;
  secondaryCta: ServiceCta;
  particles: ParticleConfig;
  catalog: ServiceCatalogConfig;
}

export function getPublishedFeatures(service: HostingServiceConfig): ServiceFeature[] {
  return service.features.filter((feature) => feature.confirmed !== false);
}

export function getPublishedCatalogFeatures(
  service: HostingServiceConfig
): ServiceFeature[] {
  return service.catalog.features.filter((feature) => feature.confirmed !== false);
}

export const AUTOPLAY_DURATION_MS = 7000;
export const TRANSITION_LOCK_MS = 280;

export const HOSTING_SERVICES: HostingServiceConfig[] = [
  {
    id: 'minecraft',
    serviceName: 'Minecraft Hosting',
    navLabel: 'Minecraft',
    shortLabel: 'Minecraft',
    heading: 'Minecraft Hosting',
    tagline: 'Build Your World. Without Limits.',
    description:
      'Launch survival realms, custom networks, or heavily modded SMP worlds with streamlined modpack management, automated world backups, and responsive routing.',
    artwork: {
      background: '/assets/optimized/hero-minecraft.webp',
      thumbnail: '/assets/optimized/thumb-minecraft.webp',
      alt: 'Cinematic voxel cliffside fortress overlooking a misty emerald river valley with volumetric dusk shaders',
      desktopPosition: '62% 45%',
      mobilePosition: '70% 42%',
      thumbnailPosition: '72% 42%',
    },
    accent: {
      primary: '#10b981',
      secondary: '#34d399',
      deep: '#059669',
      contrastText: '#03140d',
      ambientPrimary: 'rgba(16, 185, 129, 0.24)',
      ambientSecondary: 'rgba(5, 150, 105, 0.14)',
      borderTint: 'rgba(52, 211, 153, 0.45)',
      surfaceTint: 'rgba(16, 185, 129, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.80) 36%, rgba(11, 12, 15, 0.36) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 74% 38%, rgba(16, 185, 129, 0.22) 0%, rgba(5, 150, 105, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #07130f 0%, #0b1d17 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Instant Setup', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: 'Plugins & Modded Support', confirmed: true },
      { label: 'Affordable Pricing', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure Minecraft Server',
      href: '#minecraft-configure',
      actionTitle: 'Minecraft Server Setup',
      actionSummary:
        'Choose Java or Bedrock edition, select your preferred server software or modpack loader, and deploy on Hypebite.',
    },
    secondaryCta: {
      label: 'Explore Game Features',
      href: '#minecraft-features',
      actionTitle: 'Minecraft Platform Overview',
      actionSummary:
        'Review automated backup scheduling, SFTP access, sub-user permissions, and version switching built into the Hypebite panel.',
    },
    particles: {
      mode: 'environmental',
      primaryColor: '#34d399',
      secondaryColor: '#a7f3d0',
      density: 42,
      speed: 0.75,
    },
    catalog: {
      icon: 'minecraft',
      description: 'Bring your world to life with hosting built for Minecraft.',
      features: [
        { label: 'Plugins & Modded Support', confirmed: true },
        { label: 'Easy Management', confirmed: true },
        { label: 'Instant Setup', confirmed: true },
      ],
      ctaLabel: 'Explore Minecraft Hosting',
      route: '/hosting/minecraft',
      accentColor: '#22c55e',
      hoverBorderColor: 'rgba(34, 197, 94, 0.72)',
      ctaBg: '#169c3c',
      ctaHoverBg: '#1db949',
      ctaLipColor: '#0e6f29',
      ctaTextColor: '#ffffff',
    },
  },
  {
    id: 'discord-bot',
    serviceName: 'Discord Bot Hosting',
    navLabel: 'Discord Bots',
    shortLabel: 'Discord Bot',
    heading: 'Discord Bot Hosting',
    tagline: 'Keep Your Bots Always Online.',
    description:
      'Run community moderation, music, and utility bots in isolated containers with native Git deployments, live terminal logs, and automatic crash recovery.',
    artwork: {
      background: '/assets/optimized/hero-discord-bots.webp',
      thumbnail: '/assets/optimized/thumb-discord-bots.webp',
      alt: 'Futuristic dark obsidian monoliths connected by luminous blurple and violet fiber-optic network arcs',
      desktopPosition: '66% 48%',
      mobilePosition: '68% 46%',
      thumbnailPosition: '68% 50%',
    },
    accent: {
      primary: '#818cf8',
      secondary: '#a78bfa',
      deep: '#4f46e5',
      contrastText: '#0b0c0f',
      ambientPrimary: 'rgba(99, 102, 241, 0.28)',
      ambientSecondary: 'rgba(139, 92, 246, 0.16)',
      borderTint: 'rgba(167, 139, 250, 0.48)',
      surfaceTint: 'rgba(99, 102, 241, 0.16)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.80) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 44%, rgba(99, 102, 241, 0.26) 0%, rgba(139, 92, 246, 0.08) 54%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #0c0d1f 0%, #15142d 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Instant Setup', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: 'Node.js & Python Support', confirmed: true },
      { label: 'Affordable Pricing', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Launch Discord Bot',
      href: '#discord-launch',
      actionTitle: 'Discord Bot Container Setup',
      actionSummary:
        'Select your runtime environment, connect a Git repository or upload your build, and configure encrypted environment variables on Hypebite.',
    },
    secondaryCta: {
      label: 'View Supported Runtimes',
      href: '#discord-runtimes',
      actionTitle: 'Supported Bot Runtimes',
      actionSummary:
        'Pre-configured container images for Node.js, Python, Java, Go, and Rust with automatic dependency installation on startup.',
    },
    particles: {
      mode: 'network',
      primaryColor: '#818cf8',
      secondaryColor: '#c4b5fd',
      density: 38,
      speed: 0.65,
    },
    catalog: {
      icon: 'discord-bot',
      description: 'Give your Discord bots a reliable place to run.',
      features: [
        { label: 'Node.js & Python Support', confirmed: true },
        { label: 'Easy Deployment', confirmed: true },
        { label: '24/7 Bot Hosting', confirmed: true },
      ],
      ctaLabel: 'Explore Bot Hosting',
      route: '/hosting/discord-bots',
      accentColor: '#9b7dff',
      hoverBorderColor: 'rgba(139, 92, 246, 0.78)',
      ctaBg: '#6d35bd',
      ctaHoverBg: '#7f43d6',
      ctaLipColor: '#4e228e',
      ctaTextColor: '#ffffff',
    },
  },
  {
    id: 'vps',
    serviceName: 'VPS Hosting',
    navLabel: 'VPS',
    shortLabel: 'VPS',
    heading: 'VPS Hosting',
    tagline: 'Your Server. Your Rules.',
    description:
      'Deploy isolated virtual machines with full root access, clean Linux or custom ISO environments, private networking, and instant snapshot recovery.',
    artwork: {
      background: '/assets/optimized/hero-vps.webp',
      thumbnail: '/assets/optimized/thumb-vps.webp',
      alt: 'Dark enterprise cloud data center corridor with matte-black server racks and crisp electric blue and cyan lighting',
      desktopPosition: '58% 52%',
      mobilePosition: '62% 52%',
      thumbnailPosition: '64% 52%',
    },
    accent: {
      primary: '#0ea5e9',
      secondary: '#38bdf8',
      deep: '#0284c7',
      contrastText: '#03131c',
      ambientPrimary: 'rgba(14, 165, 233, 0.25)',
      ambientSecondary: 'rgba(34, 211, 238, 0.14)',
      borderTint: 'rgba(56, 189, 248, 0.45)',
      surfaceTint: 'rgba(14, 165, 233, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.80) 38%, rgba(11, 12, 15, 0.34) 68%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 70% 52%, rgba(14, 165, 233, 0.24) 0%, rgba(34, 211, 238, 0.08) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #06131d 0%, #0a1f2e 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Instant Deployment', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: 'Full Root Access', confirmed: true },
      { label: 'High-Speed NVMe SSD', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure VPS Instance',
      href: '#vps-configure',
      actionTitle: 'Virtual Private Server Setup',
      actionSummary:
        'Pick your operating system image, attach SSH keys, configure firewall policies, and provision your dedicated virtual instance on Hypebite.',
    },
    secondaryCta: {
      label: 'Inspect Architecture',
      href: '#vps-architecture',
      actionTitle: 'VPS Infrastructure Overview',
      actionSummary:
        'Explore KVM virtualization isolation, private VPC routing, web-based VNC console access, and snapshot rollback controls.',
    },
    particles: {
      mode: 'dataflow',
      primaryColor: '#38bdf8',
      secondaryColor: '#22d3ee',
      density: 34,
      speed: 1.05,
    },
    catalog: {
      icon: 'vps',
      description: 'Take control of your projects with flexible virtual servers.',
      features: [
        { label: 'Full Root Access', confirmed: true },
        { label: 'NVMe Storage', confirmed: true },
        { label: 'DDoS Protection', confirmed: true },
      ],
      ctaLabel: 'Explore VPS Hosting',
      route: '/hosting/vps',
      accentColor: '#4f8cff',
      hoverBorderColor: 'rgba(79, 140, 255, 0.78)',
      ctaBg: '#3b7cff',
      ctaHoverBg: '#518dff',
      ctaLipColor: '#2558c4',
      ctaTextColor: '#ffffff',
    },
  },
];
