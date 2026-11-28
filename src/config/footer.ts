import { HYPEBITE_DISCORD_INVITE_URL } from './community';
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
  links: FooterNavLink[];
}

export const FOOTER_BRAND = {
  name: 'Hypebite',
  logoSrc: '/assets/optimized/hypebite-logo.webp',
  logoAlt: 'Hypebite logo',
  description:
    'Powering your games, bots and digital projects with hosting built around your needs.',
  closingStatement: 'Built for your next adventure.',
} as const;

export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  { id: 'discord', label: 'Discord', href: HYPEBITE_DISCORD_INVITE_URL },
  { id: 'x', label: 'X', href: null },
  { id: 'youtube', label: 'YouTube', href: null },
  { id: 'tiktok', label: 'TikTok', href: null },
  { id: 'instagram', label: 'Instagram', href: null },
  { id: 'linkedin', label: 'LinkedIn', href: null },
];

export const FOOTER_NAV_GROUPS: FooterNavGroup[] = [
  {
    id: 'game-hosting',
    heading: 'Game Hosting',
    links: [
      {
        id: 'minecraft-hosting',
        label: 'Minecraft Hosting',
        kind: 'service',
        serviceId: 'minecraft',
        href: '/minecraft/budget',
      },
    ],
  },
  {
    id: 'cloud-hosting',
    heading: 'Cloud Hosting',
    links: [
      {
        id: 'discord-bot-hosting',
        label: 'Discord Bot Hosting',
        kind: 'service',
        serviceId: 'discord-bot',
        href: '/discord-bots',
      },
      {
        id: 'vps-hosting',
        label: 'VPS Hosting',
        kind: 'service',
        serviceId: 'vps',
        href: '/vps',
      },
      {
        id: 'ddos-protection',
        label: 'DDoS Protection',
        kind: 'route',
        href: '/ddos-protection',
      },
    ],
  },
  {
    id: 'company',
    heading: 'Company',
    links: [
      {
        id: 'teams',
        label: 'Teams',
        kind: 'route',
        href: '/teams',
      },
      {
        id: 'contact',
        label: 'Contact',
        kind: 'route',
        href: '/contact',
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
    id: 'for-clients',
    heading: 'For Clients',
    links: [
      {
        id: 'control-panel',
        label: 'Control Panel',
        kind: 'external',
        href: HYPEBITE_PANEL_URL,
      },
      {
        id: 'billing',
        label: 'Billing',
        kind: 'external',
        href: HYPEBITE_BILLING_URL,
      },
    ],
  },
  {
    id: 'support',
    heading: 'Support',
    links: [
      {
        id: 'help-center',
        label: 'Help Center',
        kind: 'section',
        href: '#faq',
      },
      {
        id: 'status-page',
        label: 'Status Page',
        kind: 'external',
        href: HYPEBITE_STATUS_URL,
      },
      {
        id: 'support-mail',
        label: HYPEBITE_SUPPORT_EMAIL,
        kind: 'external',
        href: `mailto:${HYPEBITE_SUPPORT_EMAIL}`,
      },
      {
        id: 'discord-community',
        label: 'Discord Community',
        kind: 'external',
        href: HYPEBITE_DISCORD_INVITE_URL,
      },
    ],
  },
  {
    id: 'legal',
    heading: 'Legal',
    links: [
      {
        id: 'terms-of-service',
        label: 'Terms of Service',
        kind: 'route',
        href: '/terms-of-service',
      },
      {
        id: 'privacy-policy',
        label: 'Privacy Policy',
        kind: 'route',
        href: '/privacy-policy',
      },
      {
        id: 'refund-policy',
        label: 'Refund Policy',
        kind: 'route',
        href: '/refund-policy',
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
