
export const HYPEBITE_PANEL_URL = 'https://panel.hypebite.host/';
export const HYPEBITE_BILLING_URL = 'https://billing.hypebite.host/';
export const HYPEBITE_SUPPORT_EMAIL = 'support@hypebite.host';
export const HYPEBITE_MAIL_EMAIL = 'mail@hypebite.host';

function resolveStatusUrl(): string {
  const raw = import.meta.env.VITE_HYPEBITE_STATUS_URL;
  if (typeof raw === 'string' && raw.trim().length > 0) {
    try {
      const parsed = new URL(raw.trim());
      if (parsed.protocol === 'https:') return parsed.toString();
    } catch {
    }
  }
  return 'https://status.hypebite.host/';
}

export const HYPEBITE_STATUS_URL = resolveStatusUrl();
export const DDOS_PAGE_TITLE = 'DDoS Protection — Hypebite';

export type ContactDepartmentIcon =
  | 'mail'
  | 'life-buoy'
  | 'wallet'
  | 'shield-alert'
  | 'handshake'
  | 'crown'
  | 'user-check';

export interface ContactMailboxConfig {
  id: string;
  department: string;
  description: string;
  address: string;
  icon: ContactDepartmentIcon;
  confirmed: boolean;
  enabled: boolean;
}

export interface TeamMemberProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarSrc?: string;
  mailboxId?: string;
}

export const CONTACT_MAILBOXES: ContactMailboxConfig[] = [
  {
    id: 'general',
    department: 'General Enquiries',
    description: 'Questions about Hypebite hosting and general information.',
    address: HYPEBITE_MAIL_EMAIL,
    icon: 'mail',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'support',
    department: 'Technical Support',
    description: 'Assistance with servers, configurations, and technical issues.',
    address: HYPEBITE_SUPPORT_EMAIL,
    icon: 'life-buoy',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'billing',
    department: 'Billing',
    description: 'Invoices, renewals, payments, and account billing questions.',
    address: 'billing@hypebite.host',
    icon: 'wallet',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'abuse',
    department: 'Abuse Reports',
    description: 'Report policy violations, security concerns, or network abuse.',
    address: 'abuse@hypebite.host',
    icon: 'shield-alert',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'partnerships',
    department: 'Partnerships',
    description: 'Creator collaborations, community partnerships, and sponsorships.',
    address: 'partnerships@hypebite.host',
    icon: 'handshake',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'founder',
    department: 'Founder',
    description: 'Direct correspondence for Hypebite Founder Pratham Singla.',
    address: 'pratham@hypebite.host',
    icon: 'crown',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'co-founder',
    department: 'Founder (Sagar)',
    description: 'Direct correspondence for Hypebite Founder Sagar.',
    address: 'sagar@hypebite.host',
    icon: 'user-check',
    confirmed: true,
    enabled: true,
  },
  {
    id: 'rengoku',
    department: 'Co-Founder',
    description: 'Direct correspondence for Hypebite Co-Founder Rengoku.',
    address: 'rengoku@hypebite.host',
    icon: 'user-check',
    confirmed: true,
    enabled: true,
  },
];

export const LEADERSHIP_TEAM: TeamMemberProfile[] = [
  {
    id: 'sagar',
    name: 'Sagar',
    role: 'Founder',
    initials: 'S',
    avatarSrc: '/assets/team/sagar.jpg',
    mailboxId: 'co-founder',
  },
  {
    id: 'pratham-singla',
    name: 'Pratham Singla',
    role: 'Founder',
    initials: 'PS',
    avatarSrc: '/assets/team/pratham.jpg',
    mailboxId: 'founder',
  },
  {
    id: 'rengoku',
    name: 'Rengoku',
    role: 'Co-Founder',
    initials: 'R',
    avatarSrc: '/assets/team/rengoku.jpg',
    mailboxId: 'rengoku',
  },
];

export function getActiveMailbox(mailboxId?: string): ContactMailboxConfig | null {
  if (!mailboxId) return null;
  const entry = CONTACT_MAILBOXES.find((item) => item.id === mailboxId);
  if (!entry || !entry.confirmed || !entry.enabled) return null;
  return entry;
}

export function isMailboxActive(mailbox: ContactMailboxConfig): boolean {
  return mailbox.confirmed && mailbox.enabled;
}

export const TEAMS_PAGE_TITLE = 'Teams — Hypebite';
export const CONTACT_PAGE_TITLE = 'Contact — Hypebite';
