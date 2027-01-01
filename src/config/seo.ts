import {
  GAMES_CATALOG,
  getGameBySlug,
  getGameStartingPrice,
  parseGameSlugFromPath,
} from './games';
import { BLOG_ARTICLES, getBlogArticleBySlug } from './blogArticles';

export const SITE_ORIGIN = 'https://www.hypebite.host';
export const SITE_NAME = 'Hypebite';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/png';
export const OG_LOCALE = 'en_IN';

export interface ServiceOfferSeo {
  name: string;
  description: string;
  serviceType: string;
  lowPrice?: number;
  priceCurrency?: 'INR';
  unitText?: string;
}

export interface PageSeoDefinition {
  canonicalPath: string;
  title: string;
  description: string;
  twitterDescription?: string;
  ogImagePath: string;
  ogImageAlt: string;
  ogType?: 'website' | 'article';
  schemaName?: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  breadcrumbLabel?: string;
  breadcrumbParent?: { name: string; path: string };
  serviceOffer?: ServiceOfferSeo;
  priority?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

export interface ResolvedPageSeo {
  canonicalPath: string;
  canonicalUrl: string;
  siteName: string;
  title: string;
  description: string;
  twitterDescription: string;
  ogImagePath: string;
  ogImageUrl: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageType: string;
  ogType: 'website' | 'article';
  ogLocale: string;
  schemaName: string;
  pageType: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  breadcrumbLabel?: string;
  breadcrumbParent?: { name: string; path: string };
  serviceOffer?: ServiceOfferSeo;
  robots: string;
  isHome: boolean;
}

export interface CanonicalRouteEntry {
  path: string;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

export const HOMEPAGE_SEO: PageSeoDefinition = {
  canonicalPath: '/',
  title: 'Minecraft, Game Server & VPS Hosting India | Hypebite',
  description:
    'Explore affordable Minecraft server hosting, Discord bot hosting, VPS and game servers in India across Delhi, Mumbai, and Noida. NVMe hardware, DDoS protection, from ₹30/mo.',
  twitterDescription:
    'Minecraft, Game Server, Discord Bot & VPS Hosting in India — NVMe power, DDoS protection, INR pricing from ₹30/mo.',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'Hypebite Minecraft, Game Server, Discord Bot and VPS Hosting in India',
  ogType: 'website',
  schemaName: 'Hypebite',
  priority: '1.0',
  changefreq: 'weekly',
};

export const NOT_FOUND_SEO: PageSeoDefinition = {
  canonicalPath: '/404',
  title: 'Page Not Found (404) — Hypebite',
  description:
    'The page you requested could not be found on Hypebite. Explore Minecraft, Game Server, Discord Bot, and VPS hosting plans.',
  twitterDescription: 'Page not found on Hypebite.',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'Hypebite Hosting',
  ogType: 'website',
  schemaName: '404 Not Found',
};

const HOMEPAGE_FAQ_SCHEMA = [
  {
    question: 'Why should I host with Hypebite?',
    answer:
      'Hypebite combines instant deployment, built-in DDoS protection, affordable pricing, and responsive 24/7 support under one clean roof. Whether you are launching Minecraft Hosting, always-online Discord Bot Hosting, or full-root VPS infrastructure, everything is engineered for smooth day-one setup.',
  },
  {
    question: "I've never hosted a server before, is it hard?",
    answer:
      'Not at all. Your environment is provisioned automatically right after checkout, with easy management tools for plugins, modpacks, Node.js and Python bot runtimes, and server settings. If you ever get stuck, our team walks you through step by step.',
  },
  {
    question: 'How fast will support respond when I have issues?',
    answer:
      'Our live human support team is active around the clock—days, nights, weekends, and holidays. Whenever you need help with crashes, modpack conflicts, or server configuration, reach out to support and a real specialist will jump in right away.',
  },
  {
    question: 'Can I upgrade my hosting plan later?',
    answer:
      'Yes. As your community, player count, or workload grows, you can scale your plan seamlessly without wiping your worlds, bot repositories, or configurations. Upgrades apply smoothly with minimal interruption.',
  },
  {
    question: 'What is your refund policy?',
    answer:
      'If your hosting plan is not the right fit, contact our billing team shortly after purchase and we will review your request promptly. Eligibility can differ for unmanaged VPS Hosting and custom infrastructure deployments.',
  },
];

const ROUTE_SEO_ENTRIES: Record<string, PageSeoDefinition> = {
  '/': HOMEPAGE_SEO,
  '/minecraft-hosting': {
    canonicalPath: '/minecraft-hosting',
    title: 'Minecraft Server Hosting India (Budget, Standard, Premium) | Hypebite',
    description:
      'Compare Hypebite Minecraft server hosting in India: Budget (₹35/GB), Standard (₹60/GB), Premium (₹70/GB), and Hourly Lab (₹1–₹3/GB/hr). Delhi, Mumbai & Noida NVMe servers.',
    twitterDescription:
      'Compare Budget (₹35/GB), Standard (₹60/GB), Premium (₹70/GB) & Hourly Minecraft hosting in India.',
    ogImagePath: '/og-minecraft-standard.png',
    ogImageAlt: 'Hypebite Minecraft Server Hosting India Comparison',
    ogType: 'website',
    schemaName: 'Minecraft Server Hosting India',
    breadcrumbLabel: 'Minecraft Hosting',
    priority: '0.95',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'Minecraft Server Hosting India',
      description: 'Low-latency Paper, Fabric, Forge, and Bedrock-crossplay Minecraft hosting in India starting at ₹35/GB/mo.',
      serviceType: 'Game Server Hosting',
      lowPrice: 35,
      priceCurrency: 'INR',
      unitText: 'per GB / month',
    },
  },
  '/vds': {
    canonicalPath: '/vds',
    title: 'VDS Hosting India — Virtual Dedicated Servers | Hypebite',
    description:
      'Explore dedicated-resource VDS hosting in India for heavy game networks, databases, and custom workloads. Scope custom CPU, RAM, and NVMe sizing with Hypebite.',
    twitterDescription: 'Dedicated-resource VDS hosting in India scoped to your workload.',
    ogImagePath: '/og-vps.png',
    ogImageAlt: 'Hypebite VDS Hosting India',
    ogType: 'website',
    schemaName: 'VDS Hosting India',
    breadcrumbLabel: 'VDS Hosting',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/faq': {
    canonicalPath: '/faq',
    title: 'Frequently Asked Questions — Hosting, Billing & Ping | Hypebite',
    description:
      'Answers to common questions about Hypebite Minecraft hosting, Discord bots, VPS, INR billing, DDoS protection, locations, and server upgrades.',
    twitterDescription: 'FAQ for Hypebite Minecraft, Game Server, Discord Bot & VPS hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Hosting FAQ',
    ogType: 'website',
    schemaName: 'Hosting FAQ',
    breadcrumbLabel: 'FAQ',
    priority: '0.7',
    changefreq: 'monthly',
  },
  '/blog': {
    canonicalPath: '/blog',
    title: 'Hosting Guides, Minecraft Tutorials & Blog | Hypebite',
    description:
      'Original guides for Indian server owners: Minecraft RAM sizing, lag/TPS tuning, Paper vs Fabric vs Forge, Geyser crossplay, Discord bots, and DNS setup.',
    twitterDescription: 'Technical guides for Minecraft, Discord bots, and VPS hosting in India.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Guides and Blog',
    ogType: 'website',
    pageType: 'CollectionPage',
    schemaName: 'Hypebite Guides & Blog',
    breadcrumbLabel: 'Blog',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/tools': {
    canonicalPath: '/tools',
    title: 'Free Minecraft & Hosting Calculators & Tools | Hypebite',
    description:
      'Free zero-signup tools for server owners: Minecraft RAM calculator, INR price calculator, hourly lab calculator, Discord bot cost tool, MOTD & server.properties generators.',
    twitterDescription: 'Free Minecraft RAM, price, MOTD, server.properties & Discord bot calculators.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Free Hosting Tools',
    ogType: 'website',
    pageType: 'CollectionPage',
    schemaName: 'Free Hosting Tools & Calculators',
    breadcrumbLabel: 'Tools',
    priority: '0.85',
    changefreq: 'weekly',
  },
  '/tools/minecraft-ram-calculator': {
    canonicalPath: '/tools/minecraft-ram-calculator',
    title: 'Minecraft RAM Calculator (Java, Plugins & Modpacks) | Hypebite',
    description: 'Estimate starting RAM for Vanilla, Paper, Fabric, or Forge Minecraft servers with transparent hardware assumptions.',
    ogImagePath: '/og-minecraft-standard.png',
    ogImageAlt: 'Minecraft RAM Calculator',
    schemaName: 'Minecraft RAM Calculator',
    breadcrumbLabel: 'RAM Calculator',
    breadcrumbParent: { name: 'Tools', path: '/tools' },
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/tools/minecraft-price-calculator': {
    canonicalPath: '/tools/minecraft-price-calculator',
    title: 'Minecraft Hosting Price Calculator India (INR) | Hypebite',
    description: 'Compare Budget (₹35/GB), Standard (₹60/GB), and Premium (₹70/GB) Minecraft server pricing across weekly, monthly, and yearly billing.',
    ogImagePath: '/og-minecraft-budget.png',
    ogImageAlt: 'Minecraft Hosting Price Calculator India',
    schemaName: 'Minecraft Price Calculator',
    breadcrumbLabel: 'Price Calculator',
    breadcrumbParent: { name: 'Tools', path: '/tools' },
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/tools/hourly-cost-calculator': {
    canonicalPath: '/tools/hourly-cost-calculator',
    title: 'Hourly Minecraft Server Cost Calculator (₹1–₹3/GB/hr) | Hypebite',
    description: 'Calculate exact hourly testing lab cost for 1–128 GB RAM and 1–24 hours across Budget, Standard, and Premium tiers.',
    ogImagePath: '/og-minecraft-budget.png',
    ogImageAlt: 'Hourly Minecraft Cost Calculator',
    schemaName: 'Hourly Cost Calculator',
    breadcrumbLabel: 'Hourly Calculator',
    breadcrumbParent: { name: 'Tools', path: '/tools' },
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/tools/discord-bot-calculator': {
    canonicalPath: '/tools/discord-bot-calculator',
    title: 'Discord Bot Hosting Cost Calculator (INR) | Hypebite',
    description: 'Match your Python or Node.js Discord bot workload to the right Hypebite plan starting at ₹30/month.',
    ogImagePath: '/og-discord-bots.png',
    ogImageAlt: 'Discord Bot Hosting Cost Calculator',
    schemaName: 'Discord Bot Calculator',
    breadcrumbLabel: 'Discord Bot Calculator',
    breadcrumbParent: { name: 'Tools', path: '/tools' },
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/tools/motd-generator': {
    canonicalPath: '/tools/motd-generator',
    title: 'Minecraft MOTD & Color Code Generator | Hypebite',
    description: 'Design and preview your two-line Minecraft server MOTD with color codes and copy-ready server.properties output.',
    ogImagePath: '/og-minecraft-standard.png',
    ogImageAlt: 'Minecraft MOTD Generator',
    schemaName: 'Minecraft MOTD Generator',
    breadcrumbLabel: 'MOTD Generator',
    breadcrumbParent: { name: 'Tools', path: '/tools' },
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/tools/server-properties-generator': {
    canonicalPath: '/tools/server-properties-generator',
    title: 'Minecraft server.properties Generator | Hypebite',
    description: 'Generate a clean, copyable server.properties configuration with tuned view-distance, simulation-distance, and security defaults.',
    ogImagePath: '/og-minecraft-standard.png',
    ogImageAlt: 'Minecraft server.properties Generator',
    schemaName: 'server.properties Generator',
    breadcrumbLabel: 'server.properties Generator',
    breadcrumbParent: { name: 'Tools', path: '/tools' },
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/minecraft/budget': {
    canonicalPath: '/minecraft/budget',
    title: 'Budget Minecraft Server Hosting India (₹35/GB) — Hypebite',
    description:
      'Affordable Budget Minecraft server hosting in India starting at ₹35/GB. Low ping in Delhi, Mumbai & Noida, NVMe storage, DDoS protection, and instant setup.',
    twitterDescription:
      'Budget Minecraft server hosting in India starting at ₹35/GB with NVMe and DDoS protection.',
    ogImagePath: '/og-minecraft-budget.png',
    ogImageAlt: 'Hypebite Budget Minecraft Server Hosting India',
    ogType: 'website',
    schemaName: 'Budget Minecraft Server Hosting',
    breadcrumbLabel: 'Minecraft Budget',
    priority: '0.9',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'Budget Minecraft Server Hosting',
      description: 'Affordable NVMe Minecraft server hosting in India starting at ₹35/GB.',
      serviceType: 'Game Server Hosting',
      lowPrice: 35,
      priceCurrency: 'INR',
      unitText: 'per GB / month',
    },
  },
  '/minecraft/standard': {
    canonicalPath: '/minecraft/standard',
    title: 'Standard Minecraft Server Hosting India (₹60/GB) — Hypebite',
    description:
      'Balanced Standard Minecraft server hosting for growing SMPs and modded worlds in India, starting at ₹60/GB with fast CPUs, NVMe, and DDoS protection.',
    twitterDescription:
      'Standard Minecraft server hosting in India starting at ₹60/GB for growing SMPs.',
    ogImagePath: '/og-minecraft-standard.png',
    ogImageAlt: 'Hypebite Standard Minecraft Server Hosting India',
    ogType: 'website',
    schemaName: 'Standard Minecraft Server Hosting',
    breadcrumbLabel: 'Minecraft Standard',
    priority: '0.9',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'Standard Minecraft Server Hosting',
      description: 'Balanced Minecraft hosting built for growing worlds and communities.',
      serviceType: 'Game Server Hosting',
      lowPrice: 60,
      priceCurrency: 'INR',
      unitText: 'per GB / month',
    },
  },
  '/minecraft/premium': {
    canonicalPath: '/minecraft/premium',
    title: 'Premium Minecraft Server Hosting India (₹70/GB) — Hypebite',
    description:
      'High-performance Premium Minecraft server hosting in India starting at ₹70/GB. Built for heavy modpacks, large SMPs, and 20 TPS performance.',
    twitterDescription:
      'Flagship Premium Minecraft server hosting in India starting at ₹70/GB.',
    ogImagePath: '/og-minecraft-premium.png',
    ogImageAlt: 'Hypebite Premium Minecraft Server Hosting India',
    ogType: 'website',
    schemaName: 'Premium Minecraft Server Hosting',
    breadcrumbLabel: 'Minecraft Premium',
    priority: '0.9',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'Premium Minecraft Server Hosting',
      description: 'Flagship high-frequency Minecraft server hosting for heavy modpacks and large SMPs.',
      serviceType: 'Game Server Hosting',
      lowPrice: 70,
      priceCurrency: 'INR',
      unitText: 'per GB / month',
    },
  },
  '/minecraft/testing': {
    canonicalPath: '/minecraft/testing',
    title: 'Hourly Minecraft Testing Server (₹1/GB/hr) — Hypebite',
    description:
      'Spin up hourly Minecraft testing servers (1–24 hrs) in India for plugins and modpacks. Budget (₹1/GB/hr), Standard (₹2/GB/hr), and Premium (₹3/GB/hr).',
    twitterDescription:
      'Hourly Minecraft testing servers in India starting at ₹1/GB/hr.',
    ogImagePath: '/og-minecraft-budget.png',
    ogImageAlt: 'Hypebite Hourly Minecraft Testing Lab',
    ogType: 'website',
    schemaName: 'Minecraft Testing Lab',
    breadcrumbLabel: 'Minecraft Testing Lab',
    priority: '0.8',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'Minecraft Hourly Testing Lab',
      description: 'Flexible 1–24 hour Minecraft servers for plugin and modpack testing.',
      serviceType: 'Game Server Hosting',
      lowPrice: 1,
      priceCurrency: 'INR',
      unitText: 'per GB / hour',
    },
  },
  '/discord-bots': {
    canonicalPath: '/discord-bots',
    title: 'Discord Bot Hosting India (from ₹30/mo) — Hypebite',
    description:
      '24/7 Discord bot hosting in India for Node.js and Python developers, starting at ₹30/mo. NVMe storage, DDoS protection, backups, and instant deployment.',
    twitterDescription:
      '24/7 Discord bot hosting in India starting at ₹30/mo for Node.js & Python.',
    ogImagePath: '/og-discord-bots.png',
    ogImageAlt: 'Hypebite Discord Bot Hosting India',
    ogType: 'website',
    schemaName: 'Discord Bot Hosting',
    breadcrumbLabel: 'Discord Bot Hosting',
    priority: '0.9',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'Discord Bot Hosting',
      description: 'Always-on containerized runtimes for Node.js and Python Discord bots.',
      serviceType: 'Application Hosting',
      lowPrice: 30,
      priceCurrency: 'INR',
      unitText: 'per month',
    },
  },
  '/vps': {
    canonicalPath: '/vps',
    title: 'VPS Hosting India (Intel, AMD & Ryzen) — Hypebite',
    description:
      'Fast KVM VPS hosting in India across Delhi, Mumbai & Noida. Choose Intel, AMD, or AMD Ryzen VPS plans with NVMe storage, full root access, and 99.9% SLA.',
    twitterDescription:
      'Intel, AMD & AMD Ryzen VPS Hosting in India with NVMe and 99.9% SLA.',
    ogImagePath: '/og-vps.png',
    ogImageAlt: 'Hypebite VPS Hosting India',
    ogType: 'website',
    schemaName: 'VPS Hosting India',
    breadcrumbLabel: 'VPS Hosting',
    priority: '0.9',
    changefreq: 'weekly',
    serviceOffer: {
      name: 'VPS Hosting India',
      description: 'Intel, AMD, and AMD Ryzen virtual private servers with DDoS protection and 99.9% uptime SLA.',
      serviceType: 'Virtual Private Server Hosting',
    },
  },
  '/games': {
    canonicalPath: '/games',
    title: 'Game Server Hosting India (15+ Games) — Hypebite',
    description:
      'Low-latency game server hosting in Delhi, Mumbai & Noida for Hytale, Rust, Palworld, FiveM, ARK, Valheim, Terraria, Satisfactory, and more with DDoS protection.',
    twitterDescription:
      'Low-latency NVMe game server hosting in India for 15+ multiplayer titles.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Game Server Hosting India',
    ogType: 'website',
    pageType: 'CollectionPage',
    schemaName: 'Game Server Hosting',
    breadcrumbLabel: 'Game Servers',
    priority: '0.9',
    changefreq: 'weekly',
  },
  '/ddos-protection': {
    canonicalPath: '/ddos-protection',
    title: 'DDoS Protection for Game Servers & VPS — Hypebite',
    description:
      'Always-on network-level DDoS mitigation included with Hypebite Minecraft servers, game servers, Discord bots, and VPS infrastructure in India.',
    twitterDescription:
      'Always-on network-level DDoS protection included with Hypebite hosting.',
    ogImagePath: '/og-ddos-protection.png',
    ogImageAlt: 'Hypebite Advanced DDoS Protection',
    ogType: 'website',
    schemaName: 'Advanced DDoS Protection',
    breadcrumbLabel: 'DDoS Protection',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/about': {
    canonicalPath: '/about',
    title: 'About Hypebite — Indian Game & Cloud Hosting',
    description:
      'Learn about Hypebite, our mission, leadership team, and low-latency hosting infrastructure across Delhi NCR, Mumbai, and Noida.',
    twitterDescription:
      'Learn about Hypebite and our Indian hosting infrastructure.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'About Hypebite Hosting',
    ogType: 'website',
    pageType: 'AboutPage',
    schemaName: 'About Hypebite',
    breadcrumbLabel: 'About Us',
    priority: '0.7',
    changefreq: 'monthly',
  },
  '/teams': {
    canonicalPath: '/teams',
    title: 'Our Team — Hypebite Founders & Leadership',
    description:
      'Meet the people behind Hypebite hosting: Founders Sagar Mandal and Pratham Singla.',
    twitterDescription:
      'Meet the leadership team behind Hypebite hosting.',
    ogImagePath: '/og-teams.png',
    ogImageAlt: 'Meet the Team Behind Hypebite',
    ogType: 'website',
    pageType: 'AboutPage',
    schemaName: 'Hypebite Team',
    breadcrumbLabel: 'Teams',
    priority: '0.7',
    changefreq: 'monthly',
  },
  '/careers': {
    canonicalPath: '/careers',
    title: 'Join Our Team & Careers — Hypebite',
    description:
      'Apply to join Hypebite as a technical support specialist, Linux systems administrator, community moderator, or partnerships lead.',
    twitterDescription:
      'Explore open roles and apply to join the Hypebite team.',
    ogImagePath: '/og-teams.png',
    ogImageAlt: 'Join the Hypebite Team',
    ogType: 'website',
    schemaName: 'Hypebite Careers',
    breadcrumbLabel: 'Join Our Team',
    priority: '0.6',
    changefreq: 'monthly',
  },
  '/contact': {
    canonicalPath: '/contact',
    title: 'Contact Hypebite — Support, Billing & Enquiries',
    description:
      'Connect with Hypebite for 24/7 technical support, billing help, abuse reports, partnerships, or direct leadership enquiries.',
    twitterDescription:
      'Contact Hypebite for support, billing, partnerships, and enquiries.',
    ogImagePath: '/og-contact.png',
    ogImageAlt: 'Contact Hypebite Support and Team',
    ogType: 'website',
    pageType: 'ContactPage',
    schemaName: 'Contact Hypebite',
    breadcrumbLabel: 'Contact',
    priority: '0.7',
    changefreq: 'monthly',
  },
  '/abuse': {
    canonicalPath: '/abuse',
    title: 'Report Abuse & DMCA — Hypebite Trust & Safety',
    description:
      'Report DDoS attacks, malware, phishing, copyright infringement, or Acceptable Use violations originating from Hypebite infrastructure.',
    twitterDescription:
      'Report abuse or policy violations to the Hypebite Trust & Safety desk.',
    ogImagePath: '/og-contact.png',
    ogImageAlt: 'Report Abuse to Hypebite',
    ogType: 'website',
    schemaName: 'Report Abuse',
    breadcrumbLabel: 'Report Abuse',
    priority: '0.5',
    changefreq: 'monthly',
  },
  '/terms-of-service': {
    canonicalPath: '/terms-of-service',
    title: 'Terms of Service — Hypebite',
    description:
      'Review the Terms of Service governing Hypebite Minecraft Hosting, Game Server Hosting, Discord Bot Hosting, VPS Hosting, billing, and acceptable use.',
    twitterDescription:
      'Terms of Service and acceptable use guidelines for Hypebite hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Terms of Service',
    ogType: 'website',
    schemaName: 'Terms of Service',
    breadcrumbLabel: 'Terms of Service',
    priority: '0.4',
    changefreq: 'yearly',
  },
  '/privacy-policy': {
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy — Hypebite',
    description:
      'Learn what personal and operational data Hypebite collects under India’s DPDP Act, 2023, how it is protected, and how to exercise your privacy rights.',
    twitterDescription:
      'Privacy Policy and DPDP Act, 2023 data practices for Hypebite hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Privacy Policy',
    ogType: 'website',
    schemaName: 'Privacy Policy',
    breadcrumbLabel: 'Privacy Policy',
    priority: '0.4',
    changefreq: 'yearly',
  },
  '/sla': {
    canonicalPath: '/sla',
    title: 'Service Level Agreement (SLA) — Hypebite',
    description:
      'Review Hypebite’s 99.9% VPS uptime SLA, credit tiers, 72-hour game server outage rule, scheduled maintenance windows, and support response targets.',
    twitterDescription:
      'Hypebite SLA: 99.9% VPS uptime target, credits, and response times.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Service Level Agreement',
    ogType: 'website',
    schemaName: 'Service Level Agreement',
    breadcrumbLabel: 'SLA',
    priority: '0.5',
    changefreq: 'yearly',
  },
  '/billing-policy': {
    canonicalPath: '/billing-policy',
    title: 'Billing Policy — Hypebite',
    description:
      'Learn about Hypebite payment methods, billing cycles, renewals, overdue suspensions, upgrades, credits, taxes, and chargebacks.',
    twitterDescription:
      'Hypebite Billing Policy: invoices, renewals, suspensions, and chargebacks.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Billing Policy',
    ogType: 'website',
    schemaName: 'Billing Policy',
    breadcrumbLabel: 'Billing Policy',
    priority: '0.4',
    changefreq: 'yearly',
  },
  '/refund-policy': {
    canonicalPath: '/refund-policy',
    title: 'Refund Policy — Hypebite',
    description:
      'Understand Hypebite refund review eligibility across Minecraft Hosting, Game Server Hosting, Discord Bot Hosting, and unmanaged VPS Hosting.',
    twitterDescription:
      'Refund Policy and billing review guidelines for Hypebite hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Refund Policy',
    ogType: 'website',
    schemaName: 'Refund Policy',
    breadcrumbLabel: 'Refund Policy',
    priority: '0.4',
    changefreq: 'yearly',
  },
};

const PATH_ALIASES: Record<string, string> = {
  '/hosting/discord-bots': '/discord-bots',
  '/hosting/vps': '/vps',
  '/about-us': '/about',
  '/report-abuse': '/abuse',
  '/staff-application': '/careers',
  '/join-our-team': '/careers',
  '/terms': '/terms-of-service',
  '/privacy': '/privacy-policy',
  '/service-level-agreement': '/sla',
  '/billing': '/billing-policy',
  '/refunds': '/refund-policy',
};

function readEnvVar(name: string): string | undefined {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
    if (metaEnv && metaEnv[name]) return metaEnv[name];
  } catch {
    // Ignore when unavailable
  }
  try {
    if (typeof process !== 'undefined' && process.env?.[name]) {
      return process.env[name];
    }
  } catch {
    // Ignore in browser
  }
  return undefined;
}

function getConfiguredSameAsUrls(): string[] {
  const keys = [
    'VITE_HYPEBITE_DISCORD_URL',
    'VITE_HYPEBITE_X_URL',
    'VITE_HYPEBITE_YOUTUBE_URL',
    'VITE_HYPEBITE_INSTAGRAM_URL',
    'VITE_HYPEBITE_LINKEDIN_URL',
    'VITE_HYPEBITE_TIKTOK_URL',
  ];
  const urls: string[] = [];
  for (const key of keys) {
    const raw = readEnvVar(key)?.trim();
    if (!raw) continue;
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:') {
        urls.push(parsed.toString());
      }
    } catch {
      // Skip invalid URL
    }
  }
  return urls;
}

export function getAllCanonicalRoutes(): CanonicalRouteEntry[] {
  const entries: CanonicalRouteEntry[] = Object.values(ROUTE_SEO_ENTRIES).map(
    (entry) => ({
      path: entry.canonicalPath,
      priority: entry.priority ?? '0.6',
      changefreq: entry.changefreq ?? 'monthly',
    })
  );

  for (const game of GAMES_CATALOG) {
    entries.push({
      path: `/games/${game.slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    });
  }

  for (const article of BLOG_ARTICLES) {
    entries.push({
      path: `/blog/${article.slug}`,
      priority: '0.75',
      changefreq: 'monthly',
    });
  }

  return entries;
}

export function getAliasRedirect(rawPathname: string): string | null {
  const withoutQuery = rawPathname.split('?')[0]?.split('#')[0] ?? '/';
  const cleaned = withoutQuery.replace(/\/+$/, '');
  const normalized = cleaned.length > 0 ? cleaned.toLowerCase() : '/';
  return PATH_ALIASES[normalized] ?? null;
}

export function isKnownSeoPath(rawPathname: string): boolean {
  const normalized = normalizeSeoPath(rawPathname);
  if (normalized === '/pay') return true;
  if (ROUTE_SEO_ENTRIES[normalized]) return true;
  const gameSlug = parseGameSlugFromPath(normalized);
  if (gameSlug && getGameBySlug(gameSlug)) return true;
  if (normalized.startsWith('/blog/') && getBlogArticleBySlug(normalized.slice('/blog/'.length))) return true;
  return false;
}

export function normalizeSeoPath(rawPathname: string): string {
  const withoutQuery = rawPathname.split('?')[0]?.split('#')[0] ?? '/';
  const cleaned = withoutQuery.replace(/\/+$/, '');
  const normalized = cleaned.length > 0 ? cleaned.toLowerCase() : '/';
  return PATH_ALIASES[normalized] ?? normalized;
}

export function getSeoForPath(rawPathname: string): ResolvedPageSeo {
  const normalized = normalizeSeoPath(rawPathname);
  let entry = ROUTE_SEO_ENTRIES[normalized];
  let isNotFound = false;

  if (!entry) {
    const gameSlug = parseGameSlugFromPath(normalized);
    const game = gameSlug ? getGameBySlug(gameSlug) : undefined;
    if (game) {
      const startPrice = getGameStartingPrice(game);
      entry = {
        canonicalPath: `/games/${game.slug}`,
        title: `${game.name} Server Hosting India (₹${startPrice}/mo) — Hypebite`,
        description: `Launch low-latency ${game.name} server hosting in Delhi, Mumbai, and Noida starting at ₹${startPrice}/month with NVMe storage, DDoS protection, and 5x cloud backups.`,
        twitterDescription: `${game.name} server hosting in India starting at ₹${startPrice}/mo on Hypebite.`,
        ogImagePath: '/og-image.png',
        ogImageAlt: `Hypebite ${game.name} Server Hosting India`,
        ogType: 'website',
        pageType: 'WebPage',
        schemaName: `${game.name} Server Hosting`,
        breadcrumbLabel: game.name,
        breadcrumbParent: { name: 'Game Servers', path: '/games' },
        serviceOffer: {
          name: `${game.name} Server Hosting`,
          description: `Managed low-latency ${game.name} server hosting in India with DDoS protection and cloud backups.`,
          serviceType: 'Game Server Hosting',
          lowPrice: startPrice,
          priceCurrency: 'INR',
          unitText: 'per month',
        },
      };
    } else if (normalized === '/pay') {
      entry = {
        canonicalPath: '/pay',
        title: 'Secure Checkout — Hypebite',
        description: 'Complete your Hypebite invoice payment securely via Cashfree.',
        ogImagePath: '/og-image.png',
        ogImageAlt: 'Hypebite Secure Checkout',
        schemaName: 'Secure Checkout',
      };
      isNotFound = true; // forces noindex, follow (never indexed!)
    } else if (normalized.startsWith('/blog/')) {
      const article = getBlogArticleBySlug(normalized.slice('/blog/'.length));
      if (article) {
        entry = {
          canonicalPath: `/blog/${article.slug}`,
          title: `${article.title} | Hypebite`,
          description: article.description,
          twitterDescription: article.description,
          ogImagePath: article.category === 'Discord Bots' ? '/og-discord-bots.png' : article.category === 'VPS & Infra' ? '/og-vps.png' : '/og-minecraft-standard.png',
          ogImageAlt: article.title,
          ogType: 'article',
          pageType: 'WebPage',
          schemaName: article.title,
          breadcrumbLabel: article.title,
          breadcrumbParent: { name: 'Blog', path: '/blog' },
        };
      } else {
        entry = NOT_FOUND_SEO;
        isNotFound = true;
      }
    } else {
      entry = NOT_FOUND_SEO;
      isNotFound = true;
    }
  }

  const canonicalUrl =
    entry.canonicalPath === '/'
      ? `${SITE_ORIGIN}/`
      : `${SITE_ORIGIN}${entry.canonicalPath}`;
  const ogImageUrl = `${SITE_ORIGIN}${entry.ogImagePath}`;

  return {
    canonicalPath: entry.canonicalPath,
    canonicalUrl,
    siteName: SITE_NAME,
    title: entry.title,
    description: entry.description,
    twitterDescription: entry.twitterDescription ?? entry.description,
    ogImagePath: entry.ogImagePath,
    ogImageUrl,
    ogImageAlt: entry.ogImageAlt,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogImageType: OG_IMAGE_TYPE,
    ogType: entry.ogType ?? 'website',
    ogLocale: OG_LOCALE,
    schemaName: entry.schemaName ?? entry.title,
    pageType: entry.pageType ?? 'WebPage',
    breadcrumbLabel: entry.breadcrumbLabel,
    breadcrumbParent: entry.breadcrumbParent,
    serviceOffer: entry.serviceOffer,
    robots: isNotFound ? 'noindex, follow' : 'index, follow',
    isHome: entry.canonicalPath === '/',
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildJsonLd(seo: ResolvedPageSeo): string {
  const sameAs = getConfiguredSameAsUrls();
  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    email: 'mail@hypebite.host',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    founder: [
      { '@type': 'Person', name: 'Sagar Mandal' },
      { '@type': 'Person', name: 'Pratham Singla' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'technical support',
        email: 'support@hypebite.host',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'billing support',
        email: 'billing@hypebite.host',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'abuse reports',
        email: 'abuse@hypebite.host',
        areaServed: 'IN',
        availableLanguage: ['English'],
      },
    ],
  };

  if (sameAs.length > 0) {
    organization.sameAs = sameAs;
  }

  const graph: Array<Record<string, unknown>> = [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      inLanguage: 'en-IN',
      description: HOMEPAGE_SEO.description,
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
    },
    {
      '@type': seo.pageType,
      '@id': `${seo.canonicalUrl}#webpage`,
      url: seo.canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${SITE_ORIGIN}/#website`,
      },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: seo.ogImageUrl,
        width: seo.ogImageWidth,
        height: seo.ogImageHeight,
      },
    },
  ];

  if (seo.breadcrumbLabel) {
    const itemListElement: Array<Record<string, unknown>> = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
    ];
    if (seo.breadcrumbParent) {
      itemListElement.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.breadcrumbParent.name,
        item: `${SITE_ORIGIN}${seo.breadcrumbParent.path}`,
      });
    }
    itemListElement.push({
      '@type': 'ListItem',
      position: itemListElement.length + 1,
      name: seo.breadcrumbLabel,
      item: seo.canonicalUrl,
    });

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${seo.canonicalUrl}#breadcrumb`,
      itemListElement,
    });
  }

  if (seo.serviceOffer) {
    const serviceNode: Record<string, unknown> = {
      '@type': 'Service',
      '@id': `${seo.canonicalUrl}#service`,
      name: seo.serviceOffer.name,
      description: seo.serviceOffer.description,
      serviceType: seo.serviceOffer.serviceType,
      url: seo.canonicalUrl,
      provider: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
    };
    if (typeof seo.serviceOffer.lowPrice === 'number') {
      serviceNode.offers = {
        '@type': 'Offer',
        price: seo.serviceOffer.lowPrice,
        priceCurrency: seo.serviceOffer.priceCurrency ?? 'INR',
        availability: 'https://schema.org/InStock',
        url: seo.canonicalUrl,
        ...(seo.serviceOffer.unitText
          ? { description: seo.serviceOffer.unitText }
          : {}),
      };
    }
    graph.push(serviceNode);
  }

  const normalized = seo.canonicalPath;
  if (normalized.startsWith('/blog/')) {
    const article = getBlogArticleBySlug(normalized.slice('/blog/'.length));
    if (article) {
      graph.push({
        '@type': 'BlogPosting',
        '@id': `${seo.canonicalUrl}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: { '@type': 'Organization', name: article.author },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        mainEntityOfPage: { '@id': `${seo.canonicalUrl}#webpage` },
        image: seo.ogImageUrl,
      });
    }
  }

  if (seo.isHome) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_ORIGIN}/#faq`,
      mainEntity: HOMEPAGE_FAQ_SCHEMA.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  const payload = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return JSON.stringify(payload).replace(/</g, '\\u003c');
}

export function buildSeoHeadMarkup(seo: ResolvedPageSeo): string {
  const title = escapeHtmlAttr(seo.title);
  const desc = escapeHtmlAttr(seo.description);
  const twitterDesc = escapeHtmlAttr(seo.twitterDescription);
  const canonical = escapeHtmlAttr(seo.canonicalUrl);
  const ogImage = escapeHtmlAttr(seo.ogImageUrl);
  const ogAlt = escapeHtmlAttr(seo.ogImageAlt);
  const siteName = escapeHtmlAttr(seo.siteName);
  const jsonLd = buildJsonLd(seo);

  return [
    `<title>${title}</title>`,
    `    <meta name="description" content="${desc}" />`,
    `    <meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `    <meta name="author" content="Hypebite" />`,
    `    <meta name="geo.region" content="IN" />`,
    `    <link rel="canonical" href="${canonical}" />`,
    `    <meta property="og:type" content="${seo.ogType}" />`,
    `    <meta property="og:locale" content="${escapeHtmlAttr(seo.ogLocale)}" />`,
    `    <meta property="og:site_name" content="${siteName}" />`,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${desc}" />`,
    `    <meta property="og:url" content="${canonical}" />`,
    `    <meta property="og:image" content="${ogImage}" />`,
    `    <meta property="og:image:secure_url" content="${ogImage}" />`,
    `    <meta property="og:image:width" content="${seo.ogImageWidth}" />`,
    `    <meta property="og:image:height" content="${seo.ogImageHeight}" />`,
    `    <meta property="og:image:type" content="${seo.ogImageType}" />`,
    `    <meta property="og:image:alt" content="${ogAlt}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${title}" />`,
    `    <meta name="twitter:description" content="${twitterDesc}" />`,
    `    <meta name="twitter:image" content="${ogImage}" />`,
    `    <meta name="twitter:image:alt" content="${ogAlt}" />`,
    `    <script type="application/ld+json" id="hypebite-jsonld">${jsonLd}</script>`,
  ].join('\n');
}

const SEO_BLOCK_REGEX =
  /<!-- HYPEBITE_SEO_START -->[\s\S]*?<!-- HYPEBITE_SEO_END -->/;

export function injectSeoIntoHtml(html: string, rawPathname: string): string {
  const seo = getSeoForPath(rawPathname);
  const markup = `<!-- HYPEBITE_SEO_START -->\n    ${buildSeoHeadMarkup(seo)}\n    <!-- HYPEBITE_SEO_END -->`;
  if (SEO_BLOCK_REGEX.test(html)) {
    return html.replace(SEO_BLOCK_REGEX, markup);
  }
  return html.replace('</head>', `    ${markup}\n  </head>`);
}
