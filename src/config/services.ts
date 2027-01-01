import heroHytale from '../assets/images/hero_hytale_1798099421175.webp';
import heroRust from '../assets/images/hero_rust_1798099424771.webp';
import heroPalworld from '../assets/images/hero_palworld_1798099424055.webp';
import heroFivem from '../assets/images/hero_fivem_1798099426240.webp';
import heroArk from '../assets/images/hero_ark_1798099424607.webp';
import heroValheim from '../assets/images/hero_valheim_1798099427340.webp';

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
  featuredInCatalog?: boolean;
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
  {
    id: 'hytale',
    serviceName: 'Hytale Hosting',
    navLabel: 'Hytale',
    shortLabel: 'Hytale',
    heading: 'Hytale Hosting',
    tagline: 'Power Meets Performance.',
    description:
      'High-clock NVMe hosting ready for adventure worlds, modding, and active multiplayer communities across India.',
    artwork: {
      background: heroHytale,
      thumbnail: heroHytale,
      alt: 'Fantasy voxel citadel perched above glowing sky-blue waterfalls and lantern-lit pine bridges at twilight',
      desktopPosition: '62% 48%',
      mobilePosition: '66% 44%',
      thumbnailPosition: '66% 46%',
    },
    accent: {
      primary: '#38bdf8',
      secondary: '#7dd3fc',
      deep: '#0284c7',
      contrastText: '#03131c',
      ambientPrimary: 'rgba(56, 189, 248, 0.25)',
      ambientSecondary: 'rgba(14, 165, 233, 0.14)',
      borderTint: 'rgba(125, 211, 252, 0.48)',
      surfaceTint: 'rgba(56, 189, 248, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.78) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 44%, rgba(56, 189, 248, 0.22) 0%, rgba(14, 165, 233, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #06131d 0%, #0b2233 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Delhi • Mumbai • Noida', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: '5x Cloud Backups', confirmed: true },
      { label: 'Starting at ₹199/mo', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure Hytale Server',
      href: '/games/hytale',
      actionTitle: 'Hytale Server Plans',
      actionSummary: 'Choose from Pebble through Legend plans starting at ₹199/month.',
    },
    secondaryCta: {
      label: 'Browse All Games',
      href: '#more-games',
      actionTitle: 'All Hypebite Game Servers',
      actionSummary: 'Explore 16+ game server hosting options across India.',
    },
    particles: {
      mode: 'environmental',
      primaryColor: '#38bdf8',
      secondaryColor: '#bae6fd',
      density: 38,
      speed: 0.7,
    },
    catalog: {
      icon: 'minecraft',
      featuredInCatalog: false,
      description: 'Power meets performance for Hytale adventure servers.',
      features: [],
      ctaLabel: 'Explore Hytale',
      route: '/games/hytale',
      accentColor: '#38bdf8',
      hoverBorderColor: 'rgba(56, 189, 248, 0.72)',
      ctaBg: '#0284c7',
      ctaHoverBg: '#0ea5e9',
      ctaLipColor: '#0369a1',
      ctaTextColor: '#ffffff',
    },
  },
  {
    id: 'rust',
    serviceName: 'Rust Hosting',
    navLabel: 'Rust',
    shortLabel: 'Rust',
    heading: 'Rust Hosting',
    tagline: 'Low-Latency PvP & Wipe Performance.',
    description:
      'Built to handle high-population Rust wipes, Oxide/uMod plugins, and fast map saves across India.',
    artwork: {
      background: heroRust,
      thumbnail: heroRust,
      alt: 'Post-apocalyptic survival island outpost with rusted watchtower and glowing campfire embers at sunset',
      desktopPosition: '64% 48%',
      mobilePosition: '68% 46%',
      thumbnailPosition: '68% 46%',
    },
    accent: {
      primary: '#f97316',
      secondary: '#fb923c',
      deep: '#c2410c',
      contrastText: '#1a0a02',
      ambientPrimary: 'rgba(249, 115, 22, 0.25)',
      ambientSecondary: 'rgba(234, 88, 12, 0.14)',
      borderTint: 'rgba(251, 146, 60, 0.48)',
      surfaceTint: 'rgba(249, 115, 22, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.80) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 44%, rgba(249, 115, 22, 0.22) 0%, rgba(194, 65, 12, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #1a0c06 0%, #2a1408 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Delhi • Mumbai • Noida', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: '5x Cloud Backups', confirmed: true },
      { label: 'Starting at ₹249/mo', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure Rust Server',
      href: '/games/rust',
      actionTitle: 'Rust Server Plans',
      actionSummary: 'Choose from Survivor through Annihilator plans starting at ₹249/month.',
    },
    secondaryCta: {
      label: 'Browse All Games',
      href: '#more-games',
      actionTitle: 'All Hypebite Game Servers',
      actionSummary: 'Explore 16+ game server hosting options across India.',
    },
    particles: {
      mode: 'environmental',
      primaryColor: '#fb923c',
      secondaryColor: '#fed7aa',
      density: 36,
      speed: 0.85,
    },
    catalog: {
      icon: 'minecraft',
      featuredInCatalog: false,
      description: 'Low-latency Rust wipe performance.',
      features: [],
      ctaLabel: 'Explore Rust',
      route: '/games/rust',
      accentColor: '#f97316',
      hoverBorderColor: 'rgba(249, 115, 22, 0.72)',
      ctaBg: '#ea580c',
      ctaHoverBg: '#f97316',
      ctaLipColor: '#9a3412',
      ctaTextColor: '#ffffff',
    },
  },
  {
    id: 'palworld',
    serviceName: 'Palworld Hosting',
    navLabel: 'Palworld',
    shortLabel: 'Palworld',
    heading: 'Palworld Hosting',
    tagline: 'Smooth Co-Op Bases & Raids.',
    description:
      'Generous RAM headroom and fast NVMe storage tuned for dedicated Palworld worlds and guild play.',
    artwork: {
      background: heroPalworld,
      thumbnail: heroPalworld,
      alt: 'Stylized open-world fantasy valley with ancient emerald ruins and glowing turquoise crystal obelisk at dusk',
      desktopPosition: '66% 46%',
      mobilePosition: '70% 44%',
      thumbnailPosition: '70% 44%',
    },
    accent: {
      primary: '#14b8a6',
      secondary: '#2dd4bf',
      deep: '#0f766e',
      contrastText: '#031512',
      ambientPrimary: 'rgba(20, 184, 166, 0.25)',
      ambientSecondary: 'rgba(13, 148, 136, 0.14)',
      borderTint: 'rgba(45, 212, 191, 0.48)',
      surfaceTint: 'rgba(20, 184, 166, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.78) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 44%, rgba(20, 184, 166, 0.22) 0%, rgba(15, 118, 110, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #041917 0%, #092c28 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Delhi • Mumbai • Noida', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: '5x Cloud Backups', confirmed: true },
      { label: 'Starting at ₹399/mo', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure Palworld Server',
      href: '/games/palworld',
      actionTitle: 'Palworld Server Plans',
      actionSummary: 'Choose from Tamer through Legend plans starting at ₹399/month.',
    },
    secondaryCta: {
      label: 'Browse All Games',
      href: '#more-games',
      actionTitle: 'All Hypebite Game Servers',
      actionSummary: 'Explore 16+ game server hosting options across India.',
    },
    particles: {
      mode: 'environmental',
      primaryColor: '#2dd4bf',
      secondaryColor: '#99f6e4',
      density: 38,
      speed: 0.72,
    },
    catalog: {
      icon: 'minecraft',
      featuredInCatalog: false,
      description: 'Dedicated Palworld co-op servers in India.',
      features: [],
      ctaLabel: 'Explore Palworld',
      route: '/games/palworld',
      accentColor: '#14b8a6',
      hoverBorderColor: 'rgba(20, 184, 166, 0.72)',
      ctaBg: '#0d9488',
      ctaHoverBg: '#14b8a6',
      ctaLipColor: '#115e59',
      ctaTextColor: '#ffffff',
    },
  },
  {
    id: 'fivem',
    serviceName: 'GTA V / FiveM Hosting',
    navLabel: 'FiveM',
    shortLabel: 'FiveM',
    heading: 'FiveM Hosting',
    tagline: 'Custom RP Frameworks & Scripts.',
    description:
      'High-frequency hosting built for ESX, QBCore, custom vehicles, MLOs, and busy roleplay communities.',
    artwork: {
      background: heroFivem,
      thumbnail: heroFivem,
      alt: 'Coastal metropolis skyline at dusk with glowing highway overpass headlight trails curving into city towers',
      desktopPosition: '68% 52%',
      mobilePosition: '72% 52%',
      thumbnailPosition: '72% 52%',
    },
    accent: {
      primary: '#f59e0b',
      secondary: '#fbbf24',
      deep: '#b45309',
      contrastText: '#1a1102',
      ambientPrimary: 'rgba(245, 158, 11, 0.25)',
      ambientSecondary: 'rgba(217, 119, 6, 0.14)',
      borderTint: 'rgba(251, 191, 36, 0.48)',
      surfaceTint: 'rgba(245, 158, 11, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.80) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 48%, rgba(245, 158, 11, 0.22) 0%, rgba(180, 83, 9, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #171207 0%, #241b0a 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Delhi • Mumbai • Noida', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: '5x Cloud Backups', confirmed: true },
      { label: 'Starting at ₹299/mo', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure FiveM Server',
      href: '/games/fivem',
      actionTitle: 'FiveM Server Plans',
      actionSummary: 'Choose from Rookie through Legend plans starting at ₹299/month.',
    },
    secondaryCta: {
      label: 'Browse All Games',
      href: '#more-games',
      actionTitle: 'All Hypebite Game Servers',
      actionSummary: 'Explore 16+ game server hosting options across India.',
    },
    particles: {
      mode: 'dataflow',
      primaryColor: '#fbbf24',
      secondaryColor: '#fde68a',
      density: 34,
      speed: 1.0,
    },
    catalog: {
      icon: 'minecraft',
      featuredInCatalog: false,
      description: 'High-clock GTA V / FiveM RP hosting.',
      features: [],
      ctaLabel: 'Explore FiveM',
      route: '/games/fivem',
      accentColor: '#f59e0b',
      hoverBorderColor: 'rgba(245, 158, 11, 0.72)',
      ctaBg: '#d97706',
      ctaHoverBg: '#f59e0b',
      ctaLipColor: '#92400e',
      ctaTextColor: '#160f02',
    },
  },
  {
    id: 'ark',
    serviceName: 'ARK Hosting',
    navLabel: 'ARK',
    shortLabel: 'ARK',
    heading: 'ARK Hosting',
    tagline: 'Clusters, Mods & Fast Map Loads.',
    description:
      'High-memory ARK: Survival Evolved servers with NVMe storage, automatic restarts, and mod support.',
    artwork: {
      background: heroArk,
      thumbnail: heroArk,
      alt: 'Prehistoric jungle valley at twilight with glowing floating alien crystal obelisk emitting lime-emerald beams',
      desktopPosition: '66% 44%',
      mobilePosition: '70% 42%',
      thumbnailPosition: '70% 42%',
    },
    accent: {
      primary: '#84cc16',
      secondary: '#a3e635',
      deep: '#4d7c0f',
      contrastText: '#0b1402',
      ambientPrimary: 'rgba(132, 204, 22, 0.24)',
      ambientSecondary: 'rgba(101, 163, 13, 0.14)',
      borderTint: 'rgba(163, 230, 53, 0.45)',
      surfaceTint: 'rgba(132, 204, 22, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.80) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 40%, rgba(132, 204, 22, 0.2) 0%, rgba(77, 124, 15, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #0c1705 0%, #162909 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Delhi • Mumbai • Noida', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: '5x Cloud Backups', confirmed: true },
      { label: 'Starting at ₹299/mo', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure ARK Server',
      href: '/games/ark',
      actionTitle: 'ARK Server Plans',
      actionSummary: 'Choose from Dodo through Giganotosaurus plans starting at ₹299/month.',
    },
    secondaryCta: {
      label: 'Browse All Games',
      href: '#more-games',
      actionTitle: 'All Hypebite Game Servers',
      actionSummary: 'Explore 16+ game server hosting options across India.',
    },
    particles: {
      mode: 'environmental',
      primaryColor: '#a3e635',
      secondaryColor: '#d9f99d',
      density: 36,
      speed: 0.7,
    },
    catalog: {
      icon: 'minecraft',
      featuredInCatalog: false,
      description: 'High-memory ARK: Survival Evolved hosting.',
      features: [],
      ctaLabel: 'Explore ARK',
      route: '/games/ark',
      accentColor: '#84cc16',
      hoverBorderColor: 'rgba(132, 204, 22, 0.72)',
      ctaBg: '#65a30d',
      ctaHoverBg: '#84cc16',
      ctaLipColor: '#3f6212',
      ctaTextColor: '#0b1402',
    },
  },
  {
    id: 'valheim',
    serviceName: 'Valheim Hosting',
    navLabel: 'Valheim',
    shortLabel: 'Valheim',
    heading: 'Valheim Hosting',
    tagline: 'Dedicated Viking Realms 24/7.',
    description:
      'Keep your longhouse and Mistlands progress online around the clock with mod compatibility.',
    artwork: {
      background: heroValheim,
      thumbnail: heroValheim,
      alt: 'Nordic timber longhouse with glowing hearth windows on a cliff beside a misty fjord beneath northern aurora',
      desktopPosition: '66% 48%',
      mobilePosition: '70% 46%',
      thumbnailPosition: '70% 46%',
    },
    accent: {
      primary: '#22d3ee',
      secondary: '#67e8f9',
      deep: '#0e7490',
      contrastText: '#03151a',
      ambientPrimary: 'rgba(34, 211, 238, 0.24)',
      ambientSecondary: 'rgba(8, 145, 178, 0.14)',
      borderTint: 'rgba(103, 232, 249, 0.45)',
      surfaceTint: 'rgba(34, 211, 238, 0.14)',
    },
    gradients: {
      leftScrim:
        'linear-gradient(95deg, rgba(11, 12, 15, 0.94) 0%, rgba(11, 12, 15, 0.78) 36%, rgba(11, 12, 15, 0.34) 66%, rgba(11, 12, 15, 0.48) 100%)',
      ambientRadial:
        'radial-gradient(60% 60% at 72% 44%, rgba(34, 211, 238, 0.2) 0%, rgba(14, 116, 144, 0.06) 52%, transparent 100%)',
      fallbackBackdrop:
        'linear-gradient(135deg, #04151c 0%, #092633 50%, #0b0c0f 100%)',
    },
    features: [
      { label: 'Delhi • Mumbai • Noida', confirmed: true },
      { label: 'DDoS Protection', confirmed: true },
      { label: '5x Cloud Backups', confirmed: true },
      { label: 'Starting at ₹149/mo', confirmed: true },
      { label: '24/7 Support', confirmed: true },
    ],
    primaryCta: {
      label: 'Configure Valheim Server',
      href: '/games/valheim',
      actionTitle: 'Valheim Server Plans',
      actionSummary: 'Choose from Viking through Odin plans starting at ₹149/month.',
    },
    secondaryCta: {
      label: 'Browse All Games',
      href: '#more-games',
      actionTitle: 'All Hypebite Game Servers',
      actionSummary: 'Explore 16+ game server hosting options across India.',
    },
    particles: {
      mode: 'environmental',
      primaryColor: '#67e8f9',
      secondaryColor: '#cffafe',
      density: 34,
      speed: 0.6,
    },
    catalog: {
      icon: 'minecraft',
      featuredInCatalog: false,
      description: 'Dedicated Valheim hosting 24/7.',
      features: [],
      ctaLabel: 'Explore Valheim',
      route: '/games/valheim',
      accentColor: '#22d3ee',
      hoverBorderColor: 'rgba(34, 211, 238, 0.72)',
      ctaBg: '#0891b2',
      ctaHoverBg: '#06b6d4',
      ctaLipColor: '#155e75',
      ctaTextColor: '#ffffff',
    },
  },
];
