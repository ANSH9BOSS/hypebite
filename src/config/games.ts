export type GameCategory =
  | 'Survival'
  | 'Sandbox'
  | 'Action'
  | 'Roleplay'
  | 'Factory'
  | 'Sci-Fi';

export type GameIconKey =
  | 'compass'
  | 'flame'
  | 'leaf'
  | 'pickaxe'
  | 'car'
  | 'skull'
  | 'shield'
  | 'swords'
  | 'moon'
  | 'wind'
  | 'crosshair'
  | 'factory'
  | 'rocket'
  | 'sparkles';

export interface GamePlanTier {
  id: string;
  name: string;
  priceMonthly: number;
  ramGb: number;
  cpuPercent: number;
  nvmeGb: number;
  backups: number;
  ports: number;
  databases?: number;
  popular?: boolean;
}

export interface GameCatalogEntry {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: GameCategory;
  icon: GameIconKey;
  accentHex: string;
  accentSoftClass: string;
  accentBorderClass: string;
  accentTextClass: string;
  plans: GamePlanTier[];
  includedPerks?: string[];
}

export const GAME_SERVER_LOCATIONS = ['Delhi', 'Mumbai', 'Noida'] as const;

export const GAME_SHARED_PERKS = [
  '5x Cloud Backups',
  '5x Additional Ports',
  'DDoS Protection',
  'Full File Manager & Console',
  'Automatic Restarts',
  'Mod Support (compatible mods)',
] as const;

export const GAMES_CATALOG: GameCatalogEntry[] = [
  {
    slug: 'hytale',
    name: 'Hytale',
    shortName: 'Hytale',
    tagline: 'Power Meets Performance',
    description:
      'High-clock NVMe hosting ready for adventure worlds, modding, and active multiplayer communities across India.',
    category: 'Sandbox',
    icon: 'compass',
    accentHex: '#38bdf8',
    accentSoftClass: 'bg-sky-500/12',
    accentBorderClass: 'border-sky-400/45',
    accentTextClass: 'text-sky-400',
    plans: [
      { id: 'pebble', name: 'Pebble', priceMonthly: 199, ramGb: 4, cpuPercent: 200, nvmeGb: 15, backups: 5, ports: 5 },
      { id: 'scout', name: 'Scout', priceMonthly: 299, ramGb: 6, cpuPercent: 300, nvmeGb: 25, backups: 5, ports: 5 },
      { id: 'explorer', name: 'Explorer', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 40, backups: 5, ports: 5, popular: true },
      { id: 'warrior', name: 'Warrior', priceMonthly: 699, ramGb: 12, cpuPercent: 500, nvmeGb: 60, backups: 5, ports: 5 },
      { id: 'champion', name: 'Champion', priceMonthly: 1099, ramGb: 16, cpuPercent: 600, nvmeGb: 100, backups: 5, ports: 5, databases: 5 },
      { id: 'titan', name: 'Titan', priceMonthly: 1599, ramGb: 24, cpuPercent: 800, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
      { id: 'legend', name: 'Legend', priceMonthly: 1999, ramGb: 32, cpuPercent: 1000, nvmeGb: 160, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'rust',
    name: 'Rust',
    shortName: 'Rust',
    tagline: 'Low-Latency PvP & Wipe Performance',
    description:
      'Built to handle high-population Rust wipes, Oxide/uMod plugins, and fast map saves without lag spikes.',
    category: 'Survival',
    icon: 'flame',
    accentHex: '#f97316',
    accentSoftClass: 'bg-orange-500/12',
    accentBorderClass: 'border-orange-400/45',
    accentTextClass: 'text-orange-400',
    plans: [
      { id: 'survivor', name: 'Survivor', priceMonthly: 249, ramGb: 4, cpuPercent: 200, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'wasteland', name: 'Wasteland', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 50, backups: 5, ports: 5 },
      { id: 'raider', name: 'Raider', priceMonthly: 649, ramGb: 12, cpuPercent: 600, nvmeGb: 70, backups: 5, ports: 5, popular: true },
      { id: 'outlaw', name: 'Outlaw', priceMonthly: 899, ramGb: 16, cpuPercent: 800, nvmeGb: 100, backups: 5, ports: 5 },
      { id: 'warlord', name: 'Warlord', priceMonthly: 1399, ramGb: 24, cpuPercent: 1000, nvmeGb: 150, backups: 5, ports: 5 },
      { id: 'annihilator', name: 'Annihilator', priceMonthly: 1899, ramGb: 32, cpuPercent: 1200, nvmeGb: 200, backups: 5, ports: 5 },
    ],
  },
  {
    slug: 'palworld',
    name: 'Palworld',
    shortName: 'Palworld',
    tagline: 'Smooth Co-Op Bases & Raids',
    description:
      'Generous RAM headroom and fast NVMe storage tuned for dedicated Palworld worlds, bases, and guild play.',
    category: 'Survival',
    icon: 'leaf',
    accentHex: '#22c55e',
    accentSoftClass: 'bg-emerald-500/12',
    accentBorderClass: 'border-emerald-400/45',
    accentTextClass: 'text-emerald-400',
    plans: [
      { id: 'tamer', name: 'Tamer', priceMonthly: 399, ramGb: 8, cpuPercent: 300, nvmeGb: 40, backups: 5, ports: 5 },
      { id: 'explorer', name: 'Explorer', priceMonthly: 599, ramGb: 12, cpuPercent: 400, nvmeGb: 60, backups: 5, ports: 5, popular: true },
      { id: 'hunter', name: 'Hunter', priceMonthly: 899, ramGb: 16, cpuPercent: 600, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
      { id: 'warrior', name: 'Warrior', priceMonthly: 1399, ramGb: 24, cpuPercent: 800, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
      { id: 'legend', name: 'Legend', priceMonthly: 1899, ramGb: 32, cpuPercent: 1000, nvmeGb: 160, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'terraria',
    name: 'Terraria',
    shortName: 'Terraria',
    tagline: 'Vanilla & tModLoader Ready',
    description:
      'Affordable always-on Terraria servers for classic worlds, Calamity runs, and modded multiplayer adventures.',
    category: 'Sandbox',
    icon: 'pickaxe',
    accentHex: '#10b981',
    accentSoftClass: 'bg-emerald-500/12',
    accentBorderClass: 'border-emerald-400/45',
    accentTextClass: 'text-emerald-400',
    plans: [
      { id: 'slime', name: 'Slime', priceMonthly: 99, ramGb: 2, cpuPercent: 100, nvmeGb: 10, backups: 5, ports: 5 },
      { id: 'miner', name: 'Miner', priceMonthly: 149, ramGb: 4, cpuPercent: 200, nvmeGb: 15, backups: 5, ports: 5 },
      { id: 'warrior', name: 'Warrior', priceMonthly: 249, ramGb: 6, cpuPercent: 300, nvmeGb: 25, backups: 5, ports: 5, popular: true },
      { id: 'champion', name: 'Champion', priceMonthly: 399, ramGb: 8, cpuPercent: 400, nvmeGb: 40, backups: 5, ports: 5 },
      { id: 'titan', name: 'Titan', priceMonthly: 599, ramGb: 12, cpuPercent: 500, nvmeGb: 60, backups: 5, ports: 5, databases: 5 },
      { id: 'legend', name: 'Legend', priceMonthly: 899, ramGb: 16, cpuPercent: 600, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'fivem',
    name: 'GTA V / FiveM',
    shortName: 'FiveM',
    tagline: 'Custom RP Frameworks & Scripts',
    description:
      'High-frequency hosting built for ESX, QBCore, custom vehicles, MLOs, and busy Indian roleplay servers.',
    category: 'Roleplay',
    icon: 'car',
    accentHex: '#f59e0b',
    accentSoftClass: 'bg-amber-500/12',
    accentBorderClass: 'border-amber-400/45',
    accentTextClass: 'text-amber-400',
    plans: [
      { id: 'rookie', name: 'Rookie', priceMonthly: 299, ramGb: 4, cpuPercent: 200, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'street', name: 'Street', priceMonthly: 499, ramGb: 6, cpuPercent: 300, nvmeGb: 40, backups: 5, ports: 5 },
      { id: 'turbo', name: 'Turbo', priceMonthly: 699, ramGb: 8, cpuPercent: 400, nvmeGb: 50, backups: 5, ports: 5, popular: true },
      { id: 'elite', name: 'Elite', priceMonthly: 999, ramGb: 12, cpuPercent: 500, nvmeGb: 70, backups: 5, ports: 5, databases: 5 },
      { id: 'dominator', name: 'Dominator', priceMonthly: 1399, ramGb: 16, cpuPercent: 600, nvmeGb: 100, backups: 5, ports: 5, databases: 5 },
      { id: 'predator', name: 'Predator', priceMonthly: 1899, ramGb: 24, cpuPercent: 800, nvmeGb: 150, backups: 5, ports: 5, databases: 5 },
      { id: 'legend', name: 'Legend', priceMonthly: 2499, ramGb: 32, cpuPercent: 1000, nvmeGb: 200, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'ark',
    name: 'ARK: Survival Evolved',
    shortName: 'ARK',
    tagline: 'Clusters, Mods & Fast Map Loads',
    description:
      'High-memory ARK servers with NVMe storage, automatic restarts, and full support for compatible mods.',
    category: 'Survival',
    icon: 'swords',
    accentHex: '#84cc16',
    accentSoftClass: 'bg-lime-500/12',
    accentBorderClass: 'border-lime-400/45',
    accentTextClass: 'text-lime-400',
    plans: [
      { id: 'dodo', name: 'Dodo', priceMonthly: 299, ramGb: 6, cpuPercent: 200, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'raptor', name: 'Raptor', priceMonthly: 499, ramGb: 8, cpuPercent: 300, nvmeGb: 50, backups: 5, ports: 5 },
      { id: 'trike', name: 'Trike', priceMonthly: 699, ramGb: 12, cpuPercent: 400, nvmeGb: 70, backups: 5, ports: 5, popular: true },
      { id: 'rex', name: 'Rex', priceMonthly: 999, ramGb: 16, cpuPercent: 500, nvmeGb: 100, backups: 5, ports: 5 },
      { id: 'spino', name: 'Spino', priceMonthly: 1499, ramGb: 24, cpuPercent: 700, nvmeGb: 150, backups: 5, ports: 5 },
      { id: 'giganotosaurus', name: 'Giganotosaurus', priceMonthly: 2199, ramGb: 32, cpuPercent: 1000, nvmeGb: 200, backups: 5, ports: 5 },
    ],
  },
  {
    slug: 'project-zomboid',
    name: 'Project Zomboid',
    shortName: 'Project Zomboid',
    tagline: 'Persistent Apocalyptic Co-Op',
    description:
      'Stable memory allocation and rapid backups for long-running Project Zomboid builds with Workshop mods.',
    category: 'Survival',
    icon: 'skull',
    accentHex: '#ef4444',
    accentSoftClass: 'bg-red-500/12',
    accentBorderClass: 'border-red-400/45',
    accentTextClass: 'text-red-400',
    plans: [
      { id: 'survivor', name: 'Survivor', priceMonthly: 149, ramGb: 4, cpuPercent: 200, nvmeGb: 20, backups: 5, ports: 5 },
      { id: 'scavenger', name: 'Scavenger', priceMonthly: 299, ramGb: 6, cpuPercent: 300, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'builder', name: 'Builder', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 40, backups: 5, ports: 5, popular: true },
      { id: 'veteran', name: 'Veteran', priceMonthly: 699, ramGb: 12, cpuPercent: 500, nvmeGb: 60, backups: 5, ports: 5, databases: 5 },
      { id: 'apocalypse', name: 'Apocalypse', priceMonthly: 999, ramGb: 16, cpuPercent: 700, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
      { id: 'immortal', name: 'Immortal', priceMonthly: 1499, ramGb: 24, cpuPercent: 900, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'left-4-dead-2',
    name: 'Left 4 Dead 2',
    shortName: 'Left 4 Dead 2',
    tagline: 'Snappy Tickrate Co-Op & Versus',
    description:
      'Responsive Indian servers tailored for custom campaigns, SourceMod plugins, and competitive Versus matches.',
    category: 'Action',
    icon: 'crosshair',
    accentHex: '#f43f5e',
    accentSoftClass: 'bg-rose-500/12',
    accentBorderClass: 'border-rose-400/45',
    accentTextClass: 'text-rose-400',
    plans: [
      { id: 'survivor', name: 'Survivor', priceMonthly: 99, ramGb: 2, cpuPercent: 100, nvmeGb: 15, backups: 5, ports: 5 },
      { id: 'hunter', name: 'Hunter', priceMonthly: 199, ramGb: 4, cpuPercent: 200, nvmeGb: 25, backups: 5, ports: 5 },
      { id: 'smoker', name: 'Smoker', priceMonthly: 299, ramGb: 6, cpuPercent: 300, nvmeGb: 35, backups: 5, ports: 5, popular: true },
      { id: 'tank', name: 'Tank', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 50, backups: 5, ports: 5, databases: 5 },
      { id: 'witch', name: 'Witch', priceMonthly: 699, ramGb: 12, cpuPercent: 500, nvmeGb: 70, backups: 5, ports: 5, databases: 5 },
      { id: 'apocalypse', name: 'Apocalypse', priceMonthly: 999, ramGb: 16, cpuPercent: 600, nvmeGb: 100, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'valheim',
    name: 'Valheim',
    shortName: 'Valheim',
    tagline: 'Dedicated Viking Realms 24/7',
    description:
      'Keep your longhouse and Mistlands progress online around the clock with Valheim Plus & BepInEx compatibility.',
    category: 'Survival',
    icon: 'shield',
    accentHex: '#0ea5e9',
    accentSoftClass: 'bg-sky-500/12',
    accentBorderClass: 'border-sky-400/45',
    accentTextClass: 'text-sky-400',
    plans: [
      { id: 'viking', name: 'Viking', priceMonthly: 149, ramGb: 4, cpuPercent: 200, nvmeGb: 20, backups: 5, ports: 5 },
      { id: 'warrior', name: 'Warrior', priceMonthly: 299, ramGb: 6, cpuPercent: 300, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'berserker', name: 'Berserker', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 40, backups: 5, ports: 5, popular: true },
      { id: 'jarl', name: 'Jarl', priceMonthly: 699, ramGb: 12, cpuPercent: 500, nvmeGb: 60, backups: 5, ports: 5, databases: 5 },
      { id: 'einherjar', name: 'Einherjar', priceMonthly: 999, ramGb: 16, cpuPercent: 700, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
      { id: 'odin', name: 'Odin', priceMonthly: 1499, ramGb: 24, cpuPercent: 900, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'v-rising',
    name: 'V Rising',
    shortName: 'V Rising',
    tagline: 'Build Castles Without Downtime',
    description:
      'Reliable PvE and PvP V Rising hosting engineered for smooth combat, clan castles, and low latency across India.',
    category: 'Action',
    icon: 'moon',
    accentHex: '#dc2626',
    accentSoftClass: 'bg-red-500/12',
    accentBorderClass: 'border-red-400/45',
    accentTextClass: 'text-red-400',
    plans: [
      { id: 'neophyte', name: 'Neophyte', priceMonthly: 199, ramGb: 4, cpuPercent: 200, nvmeGb: 25, backups: 5, ports: 5 },
      { id: 'bloodhunter', name: 'Bloodhunter', priceMonthly: 349, ramGb: 6, cpuPercent: 300, nvmeGb: 35, backups: 5, ports: 5 },
      { id: 'slayer', name: 'Slayer', priceMonthly: 499, ramGb: 8, cpuPercent: 400, nvmeGb: 50, backups: 5, ports: 5, popular: true },
      { id: 'nightstalker', name: 'Nightstalker', priceMonthly: 749, ramGb: 12, cpuPercent: 500, nvmeGb: 70, backups: 5, ports: 5, databases: 5 },
      { id: 'vampire-lord', name: 'Vampire Lord', priceMonthly: 1099, ramGb: 16, cpuPercent: 700, nvmeGb: 100, backups: 5, ports: 5, databases: 5 },
      { id: 'dracula', name: 'Dracula', priceMonthly: 1599, ramGb: 24, cpuPercent: 900, nvmeGb: 150, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'enshrouded',
    name: 'Enshrouded',
    shortName: 'Enshrouded',
    tagline: 'Co-Op Voxel World Hosting',
    description:
      'High-memory Enshrouded instances with automated backups so your squad can build and explore anytime.',
    category: 'Survival',
    icon: 'wind',
    accentHex: '#14b8a6',
    accentSoftClass: 'bg-teal-500/12',
    accentBorderClass: 'border-teal-400/45',
    accentTextClass: 'text-teal-400',
    plans: [
      { id: 'rookie', name: 'Rookie', priceMonthly: 299, ramGb: 6, cpuPercent: 200, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'ranger', name: 'Ranger', priceMonthly: 499, ramGb: 8, cpuPercent: 300, nvmeGb: 40, backups: 5, ports: 5 },
      { id: 'warrior', name: 'Warrior', priceMonthly: 699, ramGb: 12, cpuPercent: 400, nvmeGb: 60, backups: 5, ports: 5, popular: true },
      { id: 'champion', name: 'Champion', priceMonthly: 999, ramGb: 16, cpuPercent: 600, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
      { id: 'legend', name: 'Legend', priceMonthly: 1499, ramGb: 24, cpuPercent: 800, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
      { id: 'immortal', name: 'Immortal', priceMonthly: 1999, ramGb: 32, cpuPercent: 1000, nvmeGb: 160, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'unturned',
    name: 'Unturned',
    shortName: 'Unturned',
    tagline: 'RocketMod & Workshop Ready',
    description:
      'Lightweight, DDoS-protected Unturned hosting for PvP communities, RP maps, and custom Workshop plugins.',
    category: 'Action',
    icon: 'crosshair',
    accentHex: '#eab308',
    accentSoftClass: 'bg-yellow-500/12',
    accentBorderClass: 'border-yellow-400/45',
    accentTextClass: 'text-yellow-400',
    plans: [
      { id: 'scavenger', name: 'Scavenger', priceMonthly: 99, ramGb: 2, cpuPercent: 100, nvmeGb: 15, backups: 5, ports: 5 },
      { id: 'survivor', name: 'Survivor', priceMonthly: 199, ramGb: 4, cpuPercent: 200, nvmeGb: 25, backups: 5, ports: 5 },
      { id: 'ranger', name: 'Ranger', priceMonthly: 299, ramGb: 6, cpuPercent: 300, nvmeGb: 35, backups: 5, ports: 5, popular: true },
      { id: 'commander', name: 'Commander', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 50, backups: 5, ports: 5, databases: 5 },
      { id: 'warrior', name: 'Warrior', priceMonthly: 699, ramGb: 12, cpuPercent: 500, nvmeGb: 70, backups: 5, ports: 5, databases: 5 },
      { id: 'apocalypse', name: 'Apocalypse', priceMonthly: 999, ramGb: 16, cpuPercent: 600, nvmeGb: 100, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'satisfactory',
    name: 'Satisfactory',
    shortName: 'Satisfactory',
    tagline: 'Power Massive Automated Factories',
    description:
      'Dedicated CPU headroom and speedy NVMe saves engineered for megabases, train networks, and 1.0 co-op.',
    category: 'Factory',
    icon: 'factory',
    accentHex: '#fb923c',
    accentSoftClass: 'bg-orange-500/12',
    accentBorderClass: 'border-orange-400/45',
    accentTextClass: 'text-orange-400',
    plans: [
      { id: 'engineer', name: 'Engineer', priceMonthly: 299, ramGb: 6, cpuPercent: 200, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'builder', name: 'Builder', priceMonthly: 499, ramGb: 8, cpuPercent: 300, nvmeGb: 40, backups: 5, ports: 5 },
      { id: 'industrial', name: 'Industrial', priceMonthly: 699, ramGb: 12, cpuPercent: 400, nvmeGb: 60, backups: 5, ports: 5, popular: true },
      { id: 'automation', name: 'Automation', priceMonthly: 999, ramGb: 16, cpuPercent: 600, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
      { id: 'mega-factory', name: 'Mega Factory', priceMonthly: 1499, ramGb: 24, cpuPercent: 800, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
      { id: 'ficsit-elite', name: 'FICSIT Elite', priceMonthly: 1999, ramGb: 32, cpuPercent: 1000, nvmeGb: 160, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'space-engineers',
    name: 'Space Engineers',
    shortName: 'Space Engineers',
    tagline: 'Keep Sim Speed High in Orbit',
    description:
      'High-frequency computing designed for complex grids, voxel asteroids, and modded multiplayer fleets.',
    category: 'Sci-Fi',
    icon: 'rocket',
    accentHex: '#60a5fa',
    accentSoftClass: 'bg-blue-500/12',
    accentBorderClass: 'border-blue-400/45',
    accentTextClass: 'text-blue-400',
    plans: [
      { id: 'explorer', name: 'Explorer', priceMonthly: 299, ramGb: 6, cpuPercent: 200, nvmeGb: 30, backups: 5, ports: 5 },
      { id: 'engineer', name: 'Engineer', priceMonthly: 499, ramGb: 8, cpuPercent: 300, nvmeGb: 40, backups: 5, ports: 5 },
      { id: 'builder', name: 'Builder', priceMonthly: 699, ramGb: 12, cpuPercent: 400, nvmeGb: 60, backups: 5, ports: 5, popular: true },
      { id: 'commander', name: 'Commander', priceMonthly: 999, ramGb: 16, cpuPercent: 600, nvmeGb: 80, backups: 5, ports: 5, databases: 5 },
      { id: 'galactic', name: 'Galactic', priceMonthly: 1499, ramGb: 24, cpuPercent: 800, nvmeGb: 120, backups: 5, ports: 5, databases: 5 },
      { id: 'overlord', name: 'Overlord', priceMonthly: 1999, ramGb: 32, cpuPercent: 1000, nvmeGb: 160, backups: 5, ports: 5, databases: 5 },
    ],
  },
  {
    slug: 'starbound',
    name: 'Starbound',
    shortName: 'Starbound',
    tagline: 'Explore Infinite Galaxies Together',
    description:
      'Consistent uptime for Starbound universes, Frackin’ Universe modpacks, and dedicated friend groups.',
    category: 'Sci-Fi',
    icon: 'sparkles',
    accentHex: '#a78bfa',
    accentSoftClass: 'bg-violet-500/12',
    accentBorderClass: 'border-violet-400/45',
    accentTextClass: 'text-violet-400',
    plans: [
      { id: 'novice', name: 'Novice', priceMonthly: 99, ramGb: 2, cpuPercent: 100, nvmeGb: 15, backups: 5, ports: 5 },
      { id: 'explorer', name: 'Explorer', priceMonthly: 199, ramGb: 4, cpuPercent: 200, nvmeGb: 25, backups: 5, ports: 5 },
      { id: 'adventurer', name: 'Adventurer', priceMonthly: 299, ramGb: 6, cpuPercent: 300, nvmeGb: 35, backups: 5, ports: 5, popular: true },
      { id: 'galactic', name: 'Galactic', priceMonthly: 449, ramGb: 8, cpuPercent: 400, nvmeGb: 50, backups: 5, ports: 5 },
      { id: 'legendary', name: 'Legendary', priceMonthly: 699, ramGb: 12, cpuPercent: 500, nvmeGb: 70, backups: 5, ports: 5 },
      { id: 'cosmic', name: 'Cosmic', priceMonthly: 999, ramGb: 16, cpuPercent: 600, nvmeGb: 100, backups: 5, ports: 5 },
    ],
  },
];

export const GAME_CATEGORIES: Array<'All' | GameCategory> = [
  'All',
  'Survival',
  'Sandbox',
  'Action',
  'Roleplay',
  'Factory',
  'Sci-Fi',
];

export function getGameBySlug(slug: string): GameCatalogEntry | undefined {
  return GAMES_CATALOG.find((g) => g.slug === slug.toLowerCase());
}

export function isGameHostingPath(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/games' || clean.startsWith('/games/');
}

export function parseGameSlugFromPath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (!clean.startsWith('/games/')) return null;
  const slug = clean.slice('/games/'.length).split('/')[0]?.trim().toLowerCase();
  return slug ? slug : null;
}

export function getGameStartingPrice(game: GameCatalogEntry): number {
  return Math.min(...game.plans.map((p) => p.priceMonthly));
}
