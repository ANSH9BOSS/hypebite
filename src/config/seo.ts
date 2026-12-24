
import { getGameBySlug, getGameStartingPrice, parseGameSlugFromPath } from './games';

export const SITE_ORIGIN = 'https://hypebite.host';
export const SITE_NAME = 'Hypebite';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/png';

export interface PageSeoDefinition {
  canonicalPath: string;
  title: string;
  description: string;
  twitterDescription?: string;
  ogImagePath: string;
  ogImageAlt: string;
  ogType?: 'website' | 'article';
  schemaName?: string;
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
  schemaName: string;
  robots: string;
}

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

export const HOMEPAGE_SEO: PageSeoDefinition = {
  canonicalPath: '/',
  title: 'Hypebite — Premium Hosting, Affordable Pricing',
  description:
    'Power your next project with Hypebite. Explore Minecraft Hosting, Discord Bot Hosting and VPS Hosting at affordable prices.',
  twitterDescription:
    'Power your next project with Hypebite. Explore Minecraft Hosting, Discord Bot Hosting and VPS Hosting.',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'Hypebite Minecraft, Discord Bot and VPS Hosting',
  ogType: 'website',
  schemaName: 'Hypebite',
};

const ROUTE_SEO_ENTRIES: Record<string, PageSeoDefinition> = {
  '/': HOMEPAGE_SEO,
  '/minecraft/budget': {
    canonicalPath: '/minecraft/budget',
    title: 'Minecraft Budget Server Hosting — Hypebite',
    description:
      'Start your Minecraft adventure with affordable Budget server hosting on Hypebite, starting at ₹35/GB across flexible planetary plans.',
    twitterDescription:
      'Affordable Minecraft Budget server hosting on Hypebite, starting at ₹35/GB.',
    ogImagePath: '/og-minecraft-budget.png',
    ogImageAlt: 'Hypebite Minecraft Budget Server Hosting',
    ogType: 'website',
    schemaName: 'Minecraft Budget Server Hosting',
  },
  '/minecraft/standard': {
    canonicalPath: '/minecraft/standard',
    title: 'Minecraft Standard Server Hosting — Hypebite',
    description:
      'Take your Minecraft adventure further with Standard server hosting built for growing worlds and communities, starting at ₹60/GB.',
    twitterDescription:
      'Balanced Minecraft Standard server hosting on Hypebite, starting at ₹60/GB.',
    ogImagePath: '/og-minecraft-standard.png',
    ogImageAlt: 'Hypebite Minecraft Standard Server Hosting',
    ogType: 'website',
    schemaName: 'Minecraft Standard Server Hosting',
  },
  '/minecraft/premium': {
    canonicalPath: '/minecraft/premium',
    title: 'Minecraft Premium Server Hosting — Hypebite',
    description:
      "Elevate your Minecraft server with Hypebite's flagship Premium hosting tier, starting at ₹70/GB.",
    twitterDescription:
      'High-performance Minecraft Premium server hosting on Hypebite, starting at ₹70/GB.',
    ogImagePath: '/og-minecraft-premium.png',
    ogImageAlt: 'Hypebite Minecraft Premium Server Hosting',
    ogType: 'website',
    schemaName: 'Minecraft Premium Server Hosting',
  },
  '/minecraft/testing': {
    canonicalPath: '/minecraft/testing',
    title: 'Minecraft Testing Server Hosting — Hypebite',
    description:
      'Test Minecraft plugins and modpacks from 1 to 24 hours on Hypebite across Budget (₹1/GB/hr), Standard (₹2/GB/hr), and Premium (₹3/GB/hr) with custom RAM.',
    twitterDescription:
      'Hourly Minecraft Testing server hosting (1–24 hrs) starting at ₹1/GB/hr across Budget, Standard, and Premium.',
    ogImagePath: '/og-minecraft-budget.png',
    ogImageAlt: 'Hypebite Minecraft Testing Server Hosting',
    ogType: 'website',
    schemaName: 'Minecraft Testing Server Hosting',
  },
  '/discord-bots': {
    canonicalPath: '/discord-bots',
    title: 'Discord Bot Hosting — Hypebite',
    description:
      'Bring your Discord bots online with reliable hosting built for developers. Choose Starter, Coder, Developer, or High Plans on Hypebite.',
    twitterDescription:
      'Reliable Discord Bot Hosting built for developers on Hypebite.',
    ogImagePath: '/og-discord-bots.png',
    ogImageAlt: 'Hypebite Discord Bot Hosting for Developers',
    ogType: 'website',
    schemaName: 'Discord Bot Hosting',
  },
  '/vps': {
    canonicalPath: '/vps',
    title: 'VPS Hosting — Hypebite',
    description:
      'Power your projects with flexible VPS Hosting on Hypebite. Choose from Intel VPS, AMD VPS, and AMD Ryzen VPS platforms.',
    twitterDescription:
      'Flexible Intel, AMD, and AMD Ryzen VPS Hosting on Hypebite.',
    ogImagePath: '/og-vps.png',
    ogImageAlt: 'Hypebite Intel, AMD and AMD Ryzen VPS Hosting',
    ogType: 'website',
    schemaName: 'VPS Hosting',
  },
  '/games': {
    canonicalPath: '/games',
    title: 'Game Server Hosting — Hypebite',
    description:
      'Host Hytale, Rust, Palworld, Terraria, GTA V / FiveM, ARK, Project Zomboid, Valheim, V Rising, Enshrouded, Satisfactory, and more in Delhi, Mumbai, and Noida.',
    twitterDescription:
      'Low-latency NVMe game server hosting in India for 15+ games on Hypebite.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Game Server Hosting',
    ogType: 'website',
    schemaName: 'Game Server Hosting',
  },
  '/ddos-protection': {
    canonicalPath: '/ddos-protection',
    title: 'DDoS Protection — Hypebite',
    description:
      'Your Server. Protected. Help keep your Minecraft servers, Discord bots, and VPS projects accessible with Hypebite DDoS protection.',
    twitterDescription:
      'Your Server. Protected. Network-level DDoS protection on Hypebite.',
    ogImagePath: '/og-ddos-protection.png',
    ogImageAlt: 'Hypebite Advanced DDoS Protection',
    ogType: 'website',
    schemaName: 'Advanced DDoS Protection',
  },
  '/about': {
    canonicalPath: '/about',
    title: 'About Us — Hypebite',
    description:
      'Learn about Hypebite, our mission, leadership, and low-latency Minecraft, Game Server, Discord Bot, and VPS hosting across Delhi, Mumbai, and Noida.',
    twitterDescription:
      'Learn about Hypebite and our Indian hosting infrastructure.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'About Hypebite Hosting',
    ogType: 'website',
    schemaName: 'About Hypebite',
  },
  '/teams': {
    canonicalPath: '/teams',
    title: 'Teams — Hypebite',
    description:
      'Meet the people building and managing Hypebite hosting infrastructure.',
    twitterDescription:
      'Meet the team behind Hypebite hosting.',
    ogImagePath: '/og-teams.png',
    ogImageAlt: 'Meet the Team Behind Hypebite',
    ogType: 'website',
    schemaName: 'Hypebite Team',
  },
  '/contact': {
    canonicalPath: '/contact',
    title: 'Contact — Hypebite',
    description:
      'Connect with the Hypebite team for technical support, billing assistance, partnerships, and general enquiries.',
    twitterDescription:
      'Connect with the Hypebite team for support, billing, and enquiries.',
    ogImagePath: '/og-contact.png',
    ogImageAlt: 'Contact Hypebite Support and Team',
    ogType: 'website',
    schemaName: 'Contact Hypebite',
  },
  '/careers': {
    canonicalPath: '/careers',
    title: 'Join Our Team — Hypebite',
    description:
      'Apply to join Hypebite as a technical support specialist, Linux systems administrator, community moderator, or partnerships lead.',
    twitterDescription:
      'Explore open roles and apply to join the Hypebite team.',
    ogImagePath: '/og-teams.png',
    ogImageAlt: 'Join the Hypebite Team',
    ogType: 'website',
    schemaName: 'Hypebite Careers',
  },
  '/abuse': {
    canonicalPath: '/abuse',
    title: 'Report Abuse — Hypebite',
    description:
      'Report DDoS attacks, malware, phishing, copyright infringement, or Acceptable Use violations originating from Hypebite infrastructure.',
    twitterDescription:
      'Report abuse or policy violations directly to the Hypebite Trust & Safety desk.',
    ogImagePath: '/og-contact.png',
    ogImageAlt: 'Report Abuse to Hypebite',
    ogType: 'website',
    schemaName: 'Report Abuse',
  },
  '/terms-of-service': {
    canonicalPath: '/terms-of-service',
    title: 'Terms of Service — Hypebite',
    description:
      'Review the Terms of Service governing Hypebite Minecraft Hosting, Discord Bot Hosting, VPS Hosting, billing, and acceptable use.',
    twitterDescription:
      'Terms of Service and acceptable use guidelines for Hypebite hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Terms of Service',
    ogType: 'website',
    schemaName: 'Terms of Service',
  },
  '/privacy-policy': {
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy — Hypebite',
    description:
      'Learn what operational and account information Hypebite collects and how it is protected across our hosting services.',
    twitterDescription:
      'Privacy Policy and data handling practices for Hypebite hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Privacy Policy',
    ogType: 'website',
    schemaName: 'Privacy Policy',
  },
  '/sla': {
    canonicalPath: '/sla',
    title: 'Service Level Agreement (SLA) — Hypebite',
    description:
      'Review Hypebite’s 99.9% VPS uptime commitment, credit tiers, 72-hour game server outage rule, maintenance windows, and support response targets.',
    twitterDescription:
      'Hypebite Service Level Agreement (SLA): uptime commitments, response targets, and credits.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Service Level Agreement',
    ogType: 'website',
    schemaName: 'Service Level Agreement',
  },
  '/billing-policy': {
    canonicalPath: '/billing-policy',
    title: 'Billing Policy — Hypebite',
    description:
      'Learn about Hypebite payment methods, billing cycles, renewals, overdue suspensions, plan upgrades, credits, and chargebacks.',
    twitterDescription:
      'Hypebite Billing Policy: invoices, renewals, suspensions, and chargebacks.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Billing Policy',
    ogType: 'website',
    schemaName: 'Billing Policy',
  },
  '/refund-policy': {
    canonicalPath: '/refund-policy',
    title: 'Refund Policy — Hypebite',
    description:
      'Understand Hypebite refund review eligibility across Minecraft Hosting, Discord Bot Hosting, and unmanaged VPS Hosting.',
    twitterDescription:
      'Refund Policy and billing review guidelines for Hypebite hosting.',
    ogImagePath: '/og-image.png',
    ogImageAlt: 'Hypebite Refund Policy',
    ogType: 'website',
    schemaName: 'Refund Policy',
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
        title: `${game.name} Server Hosting — Hypebite`,
        description: `Launch low-latency ${game.name} server hosting in Delhi, Mumbai, and Noida starting at ₹${startPrice}/month with DDoS protection and 5x cloud backups.`,
        twitterDescription: `${game.name} server hosting in India starting at ₹${startPrice}/mo on Hypebite.`,
        ogImagePath: '/og-image.png',
        ogImageAlt: `Hypebite ${game.name} Server Hosting`,
        ogType: 'website',
        schemaName: `${game.name} Server Hosting`,
      };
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
    schemaName: entry.schemaName ?? entry.title,
    robots: isNotFound ? 'noindex, follow' : 'index, follow',
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildJsonLd(seo: ResolvedPageSeo): string {
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      description: HOMEPAGE_SEO.description,
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${seo.canonicalUrl}#webpage`,
      url: seo.canonicalUrl,
      name: seo.title,
      description: seo.description,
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
    `    <link rel="canonical" href="${canonical}" />`,
    `    <meta property="og:type" content="${seo.ogType}" />`,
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
    `    <script type="application/ld+json">${jsonLd}</script>`,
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
