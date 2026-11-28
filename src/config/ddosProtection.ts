
export type DdosIconKey =
  | 'activity'
  | 'shield'
  | 'server'
  | 'radar'
  | 'filter'
  | 'layers'
  | 'cpu'
  | 'globe';

export interface FloatingGlobeCardConfig {
  id: string;
  label: string;
  icon: DdosIconKey;
  confirmed: boolean;
  confirmedMetric?: string;
  descriptiveHeadline: string;
  descriptiveDetail: string;
  slot: 'top-left' | 'bottom-left' | 'top-right' | 'bottom-right';
  globeAnchor: [number, number];
  cardAnchor: [number, number];
}

export interface DdosStatConfig {
  id: string;
  label: string;
  confirmed: boolean;
  numericValue?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  descriptiveValue: string;
  descriptiveNote: string;
}

export interface ProtectionBentoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: DdosIconKey;
  span: 'wide' | 'standard';
  illustration:
    | 'filtering'
    | 'detection'
    | 'mitigation'
    | 'availability'
    | 'infrastructure'
    | 'application';
}

export interface DdosWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface DdosFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DDOS_HERO_COPY = {
  eyebrow: 'ADVANCED DDOS PROTECTION',
  heading: 'Your Server. Protected.',
  description:
    'Help keep your projects accessible with network protection designed to reduce the impact of malicious traffic.',
  globeCaption:
    'Illustrative global network visualization — routes and nodes shown are conceptual.',
} as const;

export const FLOATING_GLOBE_CARDS: FloatingGlobeCardConfig[] = [
  {
    id: 'protected-infrastructure',
    label: 'Protected Infrastructure',
    icon: 'server',
    confirmed: false,
    descriptiveHeadline: 'Game, Bot & VPS',
    descriptiveDetail: 'Edge-protected hosting environments',
    slot: 'top-left',
    globeAnchor: [35, 58],
    cardAnchor: [23, 55],
  },
  {
    id: 'traffic-mitigation',
    label: 'Traffic Mitigation',
    icon: 'shield',
    confirmed: false,
    descriptiveHeadline: 'Automated Filtering',
    descriptiveDetail: 'Reduces abusive flood traffic',
    slot: 'bottom-left',
    globeAnchor: [47, 68],
    cardAnchor: [42, 82],
  },
  {
    id: 'attack-detection',
    label: 'Attack Detection',
    icon: 'radar',
    confirmed: false,
    descriptiveHeadline: 'Continuous Inspection',
    descriptiveDetail: 'Monitors incoming packet patterns',
    slot: 'top-right',
    globeAnchor: [59, 49],
    cardAnchor: [66, 36],
  },
  {
    id: 'network-availability',
    label: 'Network Availability',
    icon: 'activity',
    confirmed: false,
    descriptiveHeadline: 'Always-On Routing',
    descriptiveDetail: 'Built to sustain normal access',
    slot: 'bottom-right',
    globeAnchor: [69, 66],
    cardAnchor: [79, 71],
  },
];

export const DDOS_STATS: DdosStatConfig[] = [
  {
    id: 'uptime',
    label: 'UPTIME',
    confirmed: false,
    descriptiveValue: 'Always-On',
    descriptiveNote: 'Continuously monitored network',
  },
  {
    id: 'attacks-blocked',
    label: 'ATTACKS BLOCKED',
    confirmed: false,
    descriptiveValue: 'Automated',
    descriptiveNote: 'Active malicious traffic filtering',
  },
  {
    id: 'servers-protected',
    label: 'SERVERS PROTECTED',
    confirmed: false,
    descriptiveValue: 'All Plans',
    descriptiveNote: 'Minecraft, Discord Bots & VPS',
  },
  {
    id: 'upstream-capacity',
    label: 'UPSTREAM CAPACITY',
    confirmed: false,
    descriptiveValue: 'Multi-Layer',
    descriptiveNote: 'Scalable edge traffic handling',
  },
];

export const PROTECTION_BENTO_FEATURES: ProtectionBentoItem[] = [
  {
    id: 'traffic-filtering',
    title: 'Traffic Filtering',
    subtitle: 'Packet-level inspection',
    description:
      'Incoming connections are evaluated against filtering rules designed to separate legitimate player and user traffic from malformed or abusive floods.',
    icon: 'filter',
    span: 'wide',
    illustration: 'filtering',
  },
  {
    id: 'attack-detection',
    title: 'Attack Detection',
    subtitle: 'Continuous anomaly analysis',
    description:
      'Ongoing traffic monitoring identifies sudden spikes, irregular packet rates, and suspicious connection patterns as they emerge.',
    icon: 'radar',
    span: 'standard',
    illustration: 'detection',
  },
  {
    id: 'traffic-mitigation',
    title: 'Traffic Mitigation',
    subtitle: 'Automated edge response',
    description:
      'When abusive traffic is detected, mitigation rules engage automatically to drop unwanted packets before they saturate your server.',
    icon: 'shield',
    span: 'standard',
    illustration: 'mitigation',
  },
  {
    id: 'network-availability',
    title: 'Network Availability',
    subtitle: 'Resilient routing paths',
    description:
      'Protection operates transparently in front of hosted services to help keep communities connected during disruptive traffic events.',
    icon: 'activity',
    span: 'standard',
    illustration: 'availability',
  },
  {
    id: 'infrastructure-protection',
    title: 'Infrastructure Protection',
    subtitle: 'Network & transport defense',
    description:
      'Mitigation layers address volumetric floods and transport-layer disruption targeting game servers, bot runtimes, and virtual private servers.',
    icon: 'server',
    span: 'standard',
    illustration: 'infrastructure',
  },
  {
    id: 'application-protection',
    title: 'Application Protection',
    subtitle: 'Service-aware safeguards',
    description:
      'Tailored handling helps shield game server protocols, bot connections, and hosted workloads while keeping normal gameplay and API traffic flowing.',
    icon: 'layers',
    span: 'wide',
    illustration: 'application',
  },
];

export const DDOS_WORKFLOW_STEPS: DdosWorkflowStep[] = [
  {
    step: '01',
    title: 'Traffic Ingress',
    description:
      'All inbound requests headed for your hosted service pass through the network edge before reaching your server.',
  },
  {
    step: '02',
    title: 'Pattern Inspection',
    description:
      'Incoming packet streams are examined for flood signatures, malformed payloads, and abnormal connection bursts.',
  },
  {
    step: '03',
    title: 'Selective Mitigation',
    description:
      'Malicious or abusive packets are dropped at the filtering layer while legitimate player and application sessions continue.',
  },
  {
    step: '04',
    title: 'Clean Delivery',
    description:
      'Verified traffic is forwarded to your Minecraft server, Discord bot container, or VPS with minimal disruption.',
  },
];

export const DDOS_FAQ_ITEMS: DdosFaqItem[] = [
  {
    id: 'included-by-default',
    question: 'Is DDoS protection included with Hypebite hosting services?',
    answer:
      'Yes. Network-level DDoS protection is designed to work across Hypebite hosting services—including Minecraft Hosting, Discord Bot Hosting, and VPS Hosting—to help keep your services reachable.',
  },
  {
    id: 'manual-setup',
    question: 'Do I need to configure DDoS protection manually?',
    answer:
      'No manual setup is required for baseline protection. Inbound traffic passes through our protection layer automatically so you can focus on running your server or project.',
  },
  {
    id: 'legitimate-players',
    question: 'Will protection disconnect legitimate players or bot traffic?',
    answer:
      'Protection rules are designed to separate abnormal flood patterns from normal player, bot, and client traffic so genuine users can stay connected.',
  },
  {
    id: 'check-status',
    question: 'Where can I check current network or service status?',
    answer:
      'You can check current operational updates anytime on the official Hypebite Status Page, or reach out through our Contact page if you notice unusual connectivity issues.',
  },
];
