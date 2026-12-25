export interface BlogSection {
  heading: string;
  body: string;
  bullets?: string[];
  code?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  category: 'Minecraft' | 'Discord Bots' | 'VPS & Infra' | 'Domains & Tools';
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  author: string;
  relatedCta: { label: string; to: string };
  sections: BlogSection[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'create-minecraft-server-india',
    title: 'How to Create a Minecraft Server in India (2026 Guide)',
    description: 'Step-by-step guide to launching a low-ping Paper, Fabric, or Forge Minecraft server in Delhi, Mumbai, or Noida with INR pricing.',
    category: 'Minecraft',
    readingMinutes: 6,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Compare Minecraft Plans', to: '/minecraft-hosting' },
    sections: [
      {
        heading: 'Pick the Right Indian Location First',
        body: 'Hosting inside India (Delhi, Mumbai, or Noida) avoids routing your traffic through Singapore or Europe. North and NCR players generally get the lowest ping to Delhi/Noida, while West and South Indian players usually prefer Mumbai.',
      },
      {
        heading: 'Choose Software and RAM',
        body: 'For survival SMPs with plugins, choose Paper on Java 21 (for Minecraft 1.20.5/1.21+). For lightweight modded servers use Fabric; for large Forge modpacks pick Standard or Premium tiers with stronger single-thread CPU performance.',
        bullets: [
          '2–4 GB RAM: Small vanilla/Paper SMPs with friends',
          '6–8 GB RAM: Public SMPs with EssentialsX, LuckPerms, and claim plugins',
          '12–16 GB+ RAM: Heavy modpacks or multi-world networks',
        ],
      },
      {
        heading: 'First-Boot Checklist',
        body: 'After instant deployment on your Pterodactyl panel, accept the Minecraft EULA on first startup, set a whitelist if playing privately, and generate an initial backup before inviting players.',
      },
    ],
  },
  {
    slug: 'minecraft-server-ram-guide',
    title: 'How Much RAM Does a Minecraft Server Need?',
    description: 'Understand realistic RAM requirements for vanilla, Paper, plugins, and modded Minecraft servers — and why CPU clock speed matters equally.',
    category: 'Minecraft',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Try the RAM Calculator', to: '/tools/minecraft-ram-calculator' },
    sections: [
      {
        heading: 'RAM Does Not Equal Player Count Alone',
        body: 'Minecraft runs its core game loop primarily on a single CPU thread. Adding extra RAM helps prevent Out-of-Memory (Exit Code 137) crashes and supports more loaded chunks and mods, but single-core CPU speed drives TPS stability.',
      },
      {
        heading: 'Baseline Starting Recommendations',
        body: 'Always leave 10–20% headroom above expected peak usage so garbage collection pauses stay brief.',
        bullets: [
          'Vanilla / Paper (small SMP): 2–4 GB',
          'Paper + 20–40 plugins (Lifesteal / Economy): 6–8 GB',
          'Fabric light mods (Performance + QoL): 6–8 GB',
          'Heavy Forge / NeoForge modpacks (200+ mods): 12–16 GB+',
        ],
      },
    ],
  },
  {
    slug: 'minecraft-hosting-price-india',
    title: 'Minecraft Hosting Price in India: Transparent INR Breakdown',
    description: 'Compare Budget (₹35/GB), Standard (₹60/GB), Premium (₹70/GB), and Hourly Lab (₹1–₹3/GB/hr) Minecraft hosting prices in INR.',
    category: 'Minecraft',
    readingMinutes: 4,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Open Price Calculator', to: '/tools/minecraft-price-calculator' },
    sections: [
      {
        heading: 'Per-GB Pricing Explained',
        body: 'With Hypebite, pricing scales linearly per GB with zero surprise currency-conversion fees because every plan is billed directly in INR.',
        bullets: [
          'Budget Tier (₹35/GB/mo): 2 GB = ₹70/mo · 4 GB = ₹140/mo · 8 GB = ₹280/mo',
          'Standard Tier (₹60/GB/mo): 2 GB = ₹120/mo · 4 GB = ₹240/mo · 8 GB = ₹480/mo',
          'Premium Tier (₹70/GB/mo): 2 GB = ₹140/mo · 4 GB = ₹280/mo · 8 GB = ₹560/mo',
          'Hourly Testing Lab: Budget ₹1/GB/hr · Standard ₹2/GB/hr · Premium ₹3/GB/hr',
        ],
      },
      {
        heading: 'What to Verify Before Comparing Cheap Hosts',
        body: 'Check whether the host uses NVMe storage, includes DDoS protection, hosts inside India rather than Singapore, and discloses renewal prices clearly.',
      },
    ],
  },
  {
    slug: 'start-minecraft-smp',
    title: 'How to Start a Minecraft SMP for Friends or a Community',
    description: 'Plan your SMP rules, plugins, backups, and world settings for a smooth launch.',
    category: 'Minecraft',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Explore Budget Plans', to: '/minecraft/budget' },
    sections: [
      {
        heading: 'Essential SMP Setup',
        body: 'Start with Paper so you get fast chunk loading and bug fixes while keeping vanilla mechanics intact. Install only plugins you actively need.',
        bullets: [
          'CoreProtect for rollbacks and grief investigation',
          'LuckPerms for clean staff/player permissions',
          'Chunky to pre-generate the world border before launch day',
        ],
      },
      {
        heading: 'Protect Your World Early',
        body: 'Pre-generate a 5,000-block radius before opening the server so exploration does not spike CPU usage during peak hours, and take regular off-server backups.',
      },
    ],
  },
  {
    slug: 'reduce-minecraft-server-lag',
    title: 'How to Reduce Minecraft Server Lag & Stabilize TPS',
    description: 'Practical server.properties, view-distance, and plugin tips to keep your Minecraft server smooth at 20 TPS.',
    category: 'Minecraft',
    readingMinutes: 6,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Generate Optimized server.properties', to: '/tools/server-properties-generator' },
    sections: [
      {
        heading: 'Tune View & Simulation Distance',
        body: 'Lowering simulation-distance trims entity ticking dramatically while leaving distant terrain visible through view-distance.',
        code: 'view-distance=8\nsimulation-distance=5\nnetwork-compression-threshold=256',
      },
      {
        heading: 'Profile Before Guessing',
        body: 'Run the Spark profiler plugin during lag spikes to pinpoint the exact chunk, plugin event, or mob farm consuming tick time before upgrading hardware.',
      },
    ],
  },
  {
    slug: 'paper-vs-spigot-vs-fabric-vs-forge',
    title: 'Paper vs Spigot vs Fabric vs Forge: Which Should You Choose?',
    description: 'Clear comparison of the four major Minecraft server software options for plugins, mods, and performance.',
    category: 'Minecraft',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Test Software Hourly', to: '/minecraft/testing' },
    sections: [
      {
        heading: 'Quick Selection Guide',
        body: 'Pick your server loader based on whether you want server-side plugins or client+server mods.',
        bullets: [
          'Paper: Best default for SMPs, minigames, and Bukkit/Spigot plugins with major performance patches.',
          'Spigot: Legacy baseline; Paper supports Spigot plugins and outperforms it in most workloads.',
          'Fabric: Lightweight, fast-updating mod loader ideal for Sodium/Lithium ecosystems and custom SMPs.',
          'Forge / NeoForge: Standard for massive content modpacks (200+ mods).',
        ],
      },
    ],
  },
  {
    slug: 'create-lifesteal-smp',
    title: 'How to Create a Lifesteal SMP Server',
    description: 'Set up a balanced Lifesteal SMP on Paper with heart stealing, ban rules, and anti-exploit settings.',
    category: 'Minecraft',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'View Standard Plans', to: '/minecraft/standard' },
    sections: [
      {
        heading: 'Recommended Setup',
        body: 'Use Paper on Java 21 with a maintained Lifesteal plugin from Modrinth or Hangar. Set max hearts and revive-beacon crafting recipes before launch so PvP stays competitive without instant elimination.',
      },
      {
        heading: 'Anti-Combat-Log & Backups',
        body: 'Pair your Lifesteal plugin with a lightweight combat-tag plugin to prevent combat logging, and take scheduled backups before major PvP events.',
      },
    ],
  },
  {
    slug: 'install-minecraft-plugins',
    title: 'How to Install Minecraft Plugins Safely',
    description: 'Upload .jar plugins from trusted sources, match Minecraft versions, and verify startup logs cleanly.',
    category: 'Minecraft',
    readingMinutes: 4,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Try Hourly Plugin Lab', to: '/minecraft/testing' },
    sections: [
      {
        heading: 'Step-by-Step Plugin Install',
        body: 'Download plugins only from official repositories (Modrinth, Hangar, SpigotMC) to avoid compromised .jar files.',
        bullets: [
          'Stop your server before adding or removing plugins.',
          'Upload the .jar file into the /plugins folder.',
          'Start the server and check Console for version mismatch or missing dependency errors.',
        ],
      },
    ],
  },
  {
    slug: 'host-minecraft-server-24-7',
    title: 'How to Host a Minecraft Server 24/7 Without Leaving Your PC On',
    description: 'Why cloud hosting beats home port-forwarding for uptime, ping stability, DDoS safety, and electricity costs.',
    category: 'Minecraft',
    readingMinutes: 4,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'See All Minecraft Plans', to: '/minecraft-hosting' },
    sections: [
      {
        heading: 'Cloud vs Home PC Hosting',
        body: 'Running a home PC 24/7 exposes your residential IP address, relies on unstable ISP upload bandwidth, and costs more in electricity than an entry Indian Minecraft server starting at ₹70/month (2 GB Budget).',
      },
    ],
  },
  {
    slug: 'connect-java-and-bedrock-geyser',
    title: 'How to Connect Java and Bedrock Players Using GeyserMC',
    description: 'Allow Minecraft Pocket Edition / Bedrock mobile players to join your Java Paper server cleanly.',
    category: 'Minecraft',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Browse Minecraft Plans', to: '/minecraft-hosting' },
    sections: [
      {
        heading: 'How GeyserMC + Floodgate Work',
        body: 'Install both Geyser and Floodgate in /plugins on your Paper server. Floodgate lets Bedrock players authenticate securely via Xbox Live without owning a Java account.',
        bullets: [
          'Allocate an additional UDP port in your panel Network tab (default Bedrock port 19132 if available).',
          'Set bedrock.port in Geyser config.yml to your assigned extra port.',
          'Share both the Java address and the Bedrock address/port with players.',
        ],
      },
    ],
  },
  {
    slug: 'host-discord-bot-24-7',
    title: 'How to Host a Discord Bot 24/7 in India (from ₹30/mo)',
    description: 'Keep your Node.js or Python Discord bot online continuously with DDoS protection, automatic restarts, and NVMe storage.',
    category: 'Discord Bots',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'View Discord Bot Plans', to: '/discord-bots' },
    sections: [
      {
        heading: 'Why Dedicated Bot Hosting Beats Free Tiers',
        body: 'Free hosts frequently sleep idle containers or throttle CPU mid-command. Hypebite’s Starter plan begins at ₹30/month (₹7.50/week) with continuous 24/7 uptime and zero sleep timers.',
      },
      {
        heading: 'Token Safety',
        body: 'Store your DISCORD_TOKEN in your panel Startup environment variables or a protected .env file — never commit tokens to public GitHub repositories.',
      },
    ],
  },
  {
    slug: 'host-python-discord-bot',
    title: 'How to Host a Python Discord Bot (discord.py / Pycord)',
    description: 'Structure requirements.txt, environment variables, and startup scripts for a reliable 24/7 Python bot.',
    category: 'Discord Bots',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Discord Bot Cost Calculator', to: '/tools/discord-bot-calculator' },
    sections: [
      {
        heading: 'Create a Clean requirements.txt',
        body: 'List your dependencies explicitly so container rebuilds install exact libraries automatically.',
        code: 'discord.py>=2.4.0\npython-dotenv>=1.0.1',
      },
      {
        heading: 'Enable Required Gateway Intents',
        body: 'If your bot reads message content or member joins, enable Message Content Intent and Server Members Intent inside the Discord Developer Portal.',
      },
    ],
  },
  {
    slug: 'host-nodejs-discord-bot',
    title: 'How to Host a Node.js Discord Bot (discord.js v14)',
    description: 'Deploy a JavaScript or TypeScript Discord bot cleanly with package.json auto-install and crash recovery.',
    category: 'Discord Bots',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Explore Discord Bot Hosting', to: '/discord-bots' },
    sections: [
      {
        heading: 'Verify Node.js Version & package.json',
        body: 'discord.js v14 requires modern Node.js (20 LTS or 22 LTS). Select the matching runtime image in your panel Startup settings and ensure package.json lists all production dependencies.',
        code: '{\n  "name": "my-hypebite-bot",\n  "main": "index.js",\n  "dependencies": {\n    "discord.js": "^14.16.0",\n    "dotenv": "^16.4.0"\n  }\n}',
      },
    ],
  },
  {
    slug: 'vps-vs-minecraft-server-hosting',
    title: 'VPS vs Minecraft Server Hosting: Which Should You Buy?',
    description: 'Decide between managed Pterodactyl Minecraft hosting and full-root KVM VPS hosting based on control, time, and cost.',
    category: 'VPS & Infra',
    readingMinutes: 5,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Compare VPS Options', to: '/vps' },
    sections: [
      {
        heading: 'When Managed Minecraft Hosting Wins',
        body: 'If you want one-click server deployment, built-in backups, easy file management, and zero Linux administration, managed Minecraft hosting saves hours every week.',
      },
      {
        heading: 'When a Full-Root VPS Makes Sense',
        body: 'Choose an Intel, AMD, or Ryzen VPS when you need custom OS packages, Docker stacks, web dashboards, multiple databases, or multi-service proxy networks under full SSH root control.',
      },
    ],
  },
  {
    slug: 'custom-minecraft-domain-srv',
    title: 'How to Set Up a Custom Minecraft Domain (A + SRV Record)',
    description: 'Let players connect via play.yourdomain.com without typing an IP address or port number.',
    category: 'Domains & Tools',
    readingMinutes: 4,
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'Hypebite Technical Team',
    relatedCta: { label: 'Try MOTD Generator', to: '/tools/motd-generator' },
    sections: [
      {
        heading: 'Required DNS Records',
        body: 'If you use Cloudflare, set the A record to DNS Only (grey cloud) because Minecraft Java traffic is not HTTP.',
        code: 'Type: A    | Name: play                | Value: <Server IPv4> | Proxy: DNS Only\nType: SRV  | Service: _minecraft         | Proto: _tcp\n           | Name: play                | Priority: 0 | Weight: 5\n           | Port: <Assigned Port>     | Target: play.yourdomain.com',
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
