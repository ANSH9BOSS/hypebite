import { HYPEBITE_DISCORD_INVITE_URL, HYPEBITE_SOCIAL_URLS } from './community';
import {
  HYPEBITE_BILLING_URL,
  HYPEBITE_MAIL_EMAIL,
  HYPEBITE_PANEL_URL,
  HYPEBITE_STATUS_URL,
  HYPEBITE_SUPPORT_EMAIL,
} from './contact';

export type FooterSocialPlatform =
  | 'discord'
  | 'x'
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'linkedin';

export interface FooterSocialLink {
  id: FooterSocialPlatform;
  label: string;
  href: string | null;
}

export type FooterLinkKind =
  | 'service'
  | 'section'
  | 'support'
  | 'route'
  | 'external';

export interface FooterNavLink {
  id: string;
  label: string;
  kind: FooterLinkKind;
  serviceId?: string;
  href: string | null;
}

export interface FooterNavGroup {
  id: string;
  heading: string;
  row: 'primary' | 'secondary';
  links: FooterNavLink[];
}

export const FOOTER_BRAND = {
  name: 'Hypebite',
  logoSrc: '/assets/optimized/hypebite-logo.webp',
  logoAlt: 'Hypebite logo',
  description:
    'Powering your games, bots and digital projects with hosting built around your needs.',
  tagline: 'Power Meets Performance',
  locations: 'Delhi • Mumbai • Noida',
  closingStatement: 'Premium Performance • Reliable Infrastructure • 24/7 Support',
} as const;

export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  { id: 'discord', label: 'Discord', href: HYPEBITE_SOCIAL_URLS.discord },
  { id: 'x', label: 'X', href: HYPEBITE_SOCIAL_URLS.x },
  { id: 'youtube', label: 'YouTube', href: HYPEBITE_SOCIAL_URLS.youtube },
  { id: 'tiktok', label: 'TikTok', href: HYPEBITE_SOCIAL_URLS.tiktok },
  { id: 'instagram', label: 'Instagram', href: HYPEBITE_SOCIAL_URLS.instagram },
  { id: 'linkedin', label: 'LinkedIn', href: HYPEBITE_SOCIAL_URLS.linkedin },
];

export const FOOTER_NAV_GROUPS: FooterNavGroup[] = [
  {
    id: 'company',
    heading: 'Company',
    row: 'primary',
    links: [
      { id: 'about', label: 'About Us', kind: 'route', href: '/about' },
      { id: 'teams', label: 'Our Team', kind: 'route', href: '/teams' },
      { id: 'careers', label: 'Join Our Team', kind: 'route', href: '/careers' },
      { id: 'contact', label: 'Contact Us', kind: 'route', href: '/contact' },
      {
        id: 'discord-support',
        label: 'Discord Support',
        kind: 'external',
        href: HYPEBITE_DISCORD_INVITE_URL,
      },
      {
        id: 'ddos-protection',
        label: 'DDoS Protection',
        kind: 'route',
        href: '/ddos-protection',
      },
      {
        id: 'general-mail',
        label: HYPEBITE_MAIL_EMAIL,
        kind: 'external',
        href: `mailto:${HYPEBITE_MAIL_EMAIL}`,
      },
    ],
  },
  {
    id: 'game-hosting',
    heading: 'Game Hosting',
    row: 'primary',
    links: [
      {
        id: 'minecraft-hosting',
        label: 'Minecraft Server Hosting',
        kind: 'service',
        serviceId: 'minecraft',
        href: '/minecraft/budget',
      },
      { id: 'hytale', label: 'Hytale Hosting', kind: 'route', href: '/games/hytale' },
      { id: 'rust', label: 'Rust Hosting', kind: 'route', href: '/games/rust' },
      { id: 'palworld', label: 'Palworld Hosting', kind: 'route', href: '/games/palworld' },
      { id: 'fivem', label: 'GTA V / FiveM', kind: 'route', href: '/games/fivem' },
      { id: 'ark', label: 'ARK: Survival Evolved', kind: 'route', href: '/games/ark' },
      { id: 'valheim', label: 'Valheim Hosting', kind: 'route', href: '/games/valheim' },
      { id: 'terraria', label: 'Terraria Hosting', kind: 'route', href: '/games/terraria' },
      { id: 'all-games', label: 'All Game Servers', kind: 'route', href: '/games' },
    ],
  },
  {
    id: 'cloud-hosting',
    heading: 'Cloud & Bots',
    row: 'primary',
    links: [
      {
        id: 'vps-hosting',
        label: 'VPS Hosting',
        kind: 'service',
        serviceId: 'vps',
        href: '/vps',
      },
      {
        id: 'discord-bot-hosting',
        label: 'Discord Bot',
        kind: 'service',
        serviceId: 'discord-bot',
        href: '/discord-bots',
      },
      {
        id: 'minecraft-testing',
        label: 'Hourly Testing Lab',
        kind: 'route',
        href: '/minecraft/testing',
      },
      {
        id: 'plan-picker',
        label: 'Minecraft Plan Picker',
        kind: 'section',
        href: '#plan-picker',
      },
    ],
  },
  {
    id: 'resources',
    heading: 'Resources',
    row: 'primary',
    links: [
      {
        id: 'control-panel',
        label: 'Game Panel',
        kind: 'external',
        href: HYPEBITE_PANEL_URL,
      },
      {
        id: 'billing-portal',
        label: 'Billing Area',
        kind: 'external',
        href: HYPEBITE_BILLING_URL,
      },
      {
        id: 'status-page',
        label: 'Status Page',
        kind: 'external',
        href: HYPEBITE_STATUS_URL,
      },
      {
        id: 'faq',
        label: 'FAQ',
        kind: 'section',
        href: '#faq',
      },
      {
        id: 'why-hypebite',
        label: 'Why Hypebite?',
        kind: 'section',
        href: '#why-hypebite',
      },
    ],
  },
  {
    id: 'customers',
    heading: 'Customers',
    row: 'secondary',
    links: [
      {
        id: 'my-account',
        label: 'My Account',
        kind: 'external',
        href: HYPEBITE_BILLING_URL,
      },
      { id: 'customer-contact', label: 'Contact Us', kind: 'route', href: '/contact' },
      {
        id: 'support-mail',
        label: HYPEBITE_SUPPORT_EMAIL,
        kind: 'external',
        href: `mailto:${HYPEBITE_SUPPORT_EMAIL}`,
      },
    ],
  },
  {
    id: 'legal',
    heading: 'Legal',
    row: 'secondary',
    links: [
      {
        id: 'privacy-policy',
        label: 'Privacy Policy',
        kind: 'route',
        href: '/privacy-policy',
      },
      {
        id: 'terms-of-service',
        label: 'Terms of Service (TOS)',
        kind: 'route',
        href: '/terms-of-service',
      },
      {
        id: 'sla',
        label: 'Service Level Agreement (SLA)',
        kind: 'route',
        href: '/sla',
      },
      {
        id: 'billing-policy',
        label: 'Billing Policy',
        kind: 'route',
        href: '/billing-policy',
      },
      {
        id: 'refund-policy',
        label: 'Refund Policy',
        kind: 'route',
        href: '/refund-policy',
      },
      {
        id: 'report-abuse',
        label: 'Report Abuse',
        kind: 'route',
        href: '/abuse',
      },
    ],
  },
];

function isValidConfiguredHref(href: string | null, kind: FooterLinkKind): boolean {
  if (!href) return false;
  const trimmed = href.trim();
  if (!trimmed || trimmed === '#') return false;

  if (kind === 'external') {
    if (trimmed.startsWith('mailto:')) {
      return trimmed.length > 'mailto:'.length;
    }
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  return true;
}

export function getActiveSocialLinks(): Array<
  FooterSocialLink & { href: string }
> {
  return FOOTER_SOCIAL_LINKS.filter((item): item is FooterSocialLink & { href: string } => {
    if (!item.href) return false;
    try {
      const parsed = new URL(item.href);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  });
}

export function getActiveFooterNavGroups(): FooterNavGroup[] {
  return FOOTER_NAV_GROUPS.map((group) => ({
    ...group,
    links: group.links.filter((link) => isValidConfiguredHref(link.href, link.kind)),
  })).filter((group) => group.links.length > 0);
}
