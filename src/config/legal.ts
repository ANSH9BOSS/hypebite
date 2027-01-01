import {
  HYPEBITE_BILLING_URL,
  HYPEBITE_MAIL_EMAIL,
  HYPEBITE_PANEL_URL,
  HYPEBITE_STATUS_URL,
  HYPEBITE_SUPPORT_EMAIL,
} from './contact';

export type LegalDocId = 'terms' | 'privacy' | 'sla' | 'billing' | 'refund';

export type LegalCardIconId =
  | 'user'
  | 'credit-card'
  | 'activity'
  | 'cookie'
  | 'clock'
  | 'message'
  | 'mail'
  | 'shield';

export interface LegalHighlightCard {
  id: string;
  icon: LegalCardIconId;
  title: string;
  badge?: string;
  description: string;
}

export interface LegalTable {
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  id: string;
  number?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  bulletStyle?: 'dot' | 'check';
  cards?: LegalHighlightCard[];
  table?: LegalTable;
  callout?: string;
}

export interface LegalDocumentConfig {
  id: LegalDocId;
  route:
    | '/terms-of-service'
    | '/privacy-policy'
    | '/sla'
    | '/billing-policy'
    | '/refund-policy';
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  effectiveLabel: string;
  summary: string;
  notice: string;
  introCards?: LegalHighlightCard[];
  introCardsTitle?: string;
  sections: LegalSection[];
}

export const TERMS_OF_SERVICE_DOC: LegalDocumentConfig = {
  id: 'terms',
  route: '/terms-of-service',
  breadcrumbLabel: 'Terms of Service',
  eyebrow: 'SERVICE AGREEMENT',
  title: 'Terms of Service',
  effectiveLabel: 'Effective Date: December 2026',
  summary:
    'These Terms of Service govern access to and use of Hypebite websites, the control panel, billing portal, Minecraft Hosting, Game Server Hosting, Discord Bot Hosting, and VPS Hosting.',
  notice:
    'Electronic Record Notice: This document is an electronic record published under the Information Technology Act, 2000 (India) and applicable intermediary guidelines. By accessing hypebite.host or purchasing any service, you agree to these terms without requiring a physical signature.',
  sections: [
    {
      id: 'introduction',
      number: '01',
      title: 'Introduction & Eligibility',
      paragraphs: [
        'Welcome to Hypebite. By browsing hypebite.host, registering an account, or provisioning any hosting service, you agree to be bound by these Terms of Service together with our Privacy Policy, Refund Policy, and Service Level Agreement (SLA).',
        'Services are intended for users who are at least 18 years of age. Individuals under 18 may only use Hypebite services with the direct supervision and consent of a parent or legal guardian who holds the billing account.',
      ],
    },
    {
      id: 'accounts-responsibility',
      number: '02',
      title: 'User Accounts & Responsibility',
      paragraphs: [
        `You are responsible for providing accurate account details through ${HYPEBITE_BILLING_URL.replace(/^https?:\/\/|\/$/g, '')} and keeping your login credentials, API keys, SSH keys, SFTP accounts, and sub-user permissions confidential.`,
        'All actions taken under your account or hosted instances—including actions performed by invited team members, moderators, or server administrators—are your sole responsibility.',
      ],
      bullets: [
        'Notify Hypebite immediately if you suspect unauthorized access to your billing or control panel account.',
        'Account deletion or service cancellation can be requested through a support ticket in the billing portal.',
        'Hypebite may suspend accounts that fail verification, contain fraudulent details, or remain involved in payment disputes.',
      ],
    },
    {
      id: 'scope-of-services',
      number: '03',
      title: 'Scope of Hosting Services',
      paragraphs: [
        'Hypebite provides managed game server environments (including Minecraft and additional titles in our game catalog), containerized Discord bot runtimes, and virtual private server infrastructure across Intel, AMD, and AMD Ryzen platforms in India (Delhi, Mumbai, and Noida).',
        'Allocated resources—including RAM, CPU share, NVMe storage, database spaces, backup slots, and network ports—are provisioned strictly according to the plan selected at checkout or confirmed with our team.',
      ],
    },
    {
      id: 'acceptable-use',
      number: '04',
      title: 'Acceptable Use Policy',
      paragraphs: [
        'To keep our network, hardware, and neighboring customer instances stable and lawful, you agree not to use Hypebite services for abusive, malicious, or disruptive activity.',
      ],
      bulletStyle: 'check',
      bullets: [
        'No denial-of-service attacks, packet flooding, port scanning, stress-testing, or unauthorized network probing.',
        'No malware, ransomware, phishing infrastructure, credential harvesters, botnets, or unauthorized cryptocurrency mining.',
        'No intentional attempts to bypass container isolation, hypervisor boundaries, or assigned resource quotas.',
        'No unauthorized scraping, automated abuse, spam, or submission of false or fraudulent account information.',
        'No hosting or distribution of content that violates copyright, applicable platform terms (including Minecraft EULA or Discord ToS), or Indian law.',
      ],
    },
    {
      id: 'billing-pricing',
      number: '05',
      title: 'Billing, Pricing, Renewals & Suspension',
      paragraphs: [
        'All invoices, subscriptions, upgrades, and cancellations are managed through billing.hypebite.host. We reserve the right to revise plan pricing, hardware specifications, or service availability with reasonable notice prior to renewal.',
        'Services must remain paid and in good standing to avoid automated suspension or eventual data deletion after overdue billing cycles. Always keep independent backups of critical worlds, bot source code, databases, and VPS files.',
      ],
    },
    {
      id: 'availability-ddos',
      number: '06',
      title: 'Network Availability & DDoS Protection',
      paragraphs: [
        'Hypebite includes network-level DDoS protection designed to filter malicious traffic and keep hosted workloads reachable. Live incident updates and scheduled maintenance notices are posted on status.hypebite.host.',
        'Applicable uptime targets and credit rules are governed strictly by our Service Level Agreement (/sla). Extreme volumetric attacks or misconfigured customer applications may temporarily interrupt reachability while mitigation rules stabilize traffic.',
      ],
    },
    {
      id: 'ip-third-party',
      number: '07',
      title: 'Intellectual Property & Third-Party Links',
      paragraphs: [
        'All Hypebite trademarks, branding, custom interface designs, copy, graphics, and site code belong to Hypebite or its licensors and are protected by applicable intellectual property laws.',
        'Our site links to external services—including our control panel, billing portal, status page, Discord community, and review platforms. External websites operate under their own terms and privacy policies, and Hypebite is not responsible for their content or availability.',
      ],
    },
    {
      id: 'liability-warranty',
      number: '08',
      title: 'Warranty Disclaimer & Limitation of Liability',
      paragraphs: [
        'Except where explicitly stated in our Service Level Agreement (/sla), Hypebite services and websites are provided on an "as is" and "as available" basis without warranties of uninterrupted or error-free operation.',
        'To the maximum extent permitted by applicable law, Hypebite is not liable for any indirect, incidental, special, or consequential damages—including lost player data, revenue, or goodwill—arising from service interruptions, third-party software bugs, or customer misconfiguration.',
      ],
    },
    {
      id: 'indemnification',
      number: '09',
      title: 'Indemnification',
      paragraphs: [
        'You agree to indemnify and hold harmless Hypebite, its founders, team members, and infrastructure partners from any claims, liabilities, damages, or expenses resulting from your hosted content, use of our services, or violation of these terms or applicable law.',
      ],
    },
    {
      id: 'modifications-governing-law',
      number: '10',
      title: 'Modifications, Termination & Governing Law',
      paragraphs: [
        'Hypebite may suspend or terminate services that violate these terms, endanger infrastructure security, or remain unpaid following notice. We may update these Terms of Service as our platform evolves; continued use of our services after updates are published constitutes acceptance.',
        `These Terms of Service are governed by the laws of India. For questions, notices, or legal enquiries, contact ${HYPEBITE_MAIL_EMAIL} or ${HYPEBITE_SUPPORT_EMAIL}, or reach out via our Contact page.`,
      ],
    },
  ],
};

export const PRIVACY_POLICY_DOC: LegalDocumentConfig = {
  id: 'privacy',
  route: '/privacy-policy',
  breadcrumbLabel: 'Privacy Policy',
  eyebrow: 'DATA & PRIVACY',
  title: 'Privacy Policy',
  effectiveLabel: 'Last Updated: December 2026',
  summary:
    'This Privacy Policy explains what personal and operational information Hypebite collects across hypebite.host, our portals, and hosting infrastructure—and how we protect and limit its use.',
  notice:
    'Hypebite acts as a Data Fiduciary with respect to personal data collected through our website and hosting services, consistent with India’s Digital Personal Data Protection (DPDP) Act, 2023. We collect only what is needed to deliver hosting, process billing, keep infrastructure secure, and respond to support requests.',
  introCardsTitle: 'Data Collection at a Glance',
  introCards: [
    {
      id: 'personal-info',
      icon: 'user',
      title: 'Personal Information',
      description:
        'Name, email address, and account details submitted when you register, order a server, or open a support ticket.',
    },
    {
      id: 'payment-info',
      icon: 'credit-card',
      title: 'Payment Information',
      description:
        'Processed securely via third-party payment gateways on billing.hypebite.host. Hypebite does not store raw card numbers or CVV codes.',
    },
    {
      id: 'usage-data',
      icon: 'activity',
      title: 'Technical & Usage Data',
      description:
        'IP addresses, browser headers, timestamps, and service logs processed for DDoS filtering, diagnostics, and network security.',
    },
    {
      id: 'cookies-storage',
      icon: 'cookie',
      title: 'Local Storage & Cookies',
      description:
        'Essential browser storage keeps session state and your Light/Dark theme preference (hypebite-theme). We do not sell browsing profiles.',
    },
  ],
  sections: [
    {
      id: 'purpose-limitation',
      number: '01',
      title: 'What We Collect & Why (Purpose Limitation)',
      paragraphs: [
        'We process personal and operational data strictly for legitimate, transparent hosting purposes:',
      ],
      bullets: [
        'Account & Billing: Creating customer accounts, issuing invoices, tracking renewals, and complying with applicable tax or accounting rules.',
        'Service Delivery: Provisioning and maintaining Minecraft servers, game servers, Discord bot containers, and VPS instances across Delhi, Mumbai, and Noida.',
        'Support & Enquiries: Responding to tickets, emails, and troubleshooting requests sent to our team.',
        'Security & Abuse Prevention: Detecting volumetric DDoS attacks, preventing fraud, investigating abuse reports, and protecting platform integrity.',
        'Website Preferences: Remembering essential UI preferences such as your chosen display theme.',
      ],
    },
    {
      id: 'consent-withdrawal',
      number: '02',
      title: 'Your Consent & How to Withdraw It',
      paragraphs: [
        'Where processing relies on your consent (such as optional communications or non-essential cookies), consent is requested freely and unambiguously without making essential hosting purchases conditional on optional marketing.',
        `Certain processing—such as billing records, fraud checks, or legal compliance—operates as necessary for service delivery or statutory obligations. You may withdraw optional consent at any time by emailing ${HYPEBITE_MAIL_EMAIL} or ${HYPEBITE_SUPPORT_EMAIL}, or through your browser settings for local storage.`,
      ],
    },
    {
      id: 'sharing-processors',
      number: '03',
      title: 'Data Sharing & Infrastructure Processors',
      paragraphs: [
        'Hypebite never sells, rents, or trades your personal data to advertisers or data brokers. We share information only with trusted infrastructure and operational partners strictly as needed to run our services:',
      ],
      bullets: [
        'Billing & Payment Processors: Completing checkout, refunds, and fraud verification via billing.hypebite.host.',
        'Hosting, Network & DDoS Protection Providers: Delivering low-latency servers, edge filtering, and off-site backup storage.',
        'Control Panel & Status Tools: Operating panel.hypebite.host and status.hypebite.host to manage your workloads and report outages.',
        'External Platforms You Visit: Links to Discord or review sites are governed by those platforms’ own privacy policies.',
        'Legal & Regulatory Disclosures: Where required by valid court order, law enforcement authority, or applicable Indian law.',
      ],
    },
    {
      id: 'security-breaches',
      number: '04',
      title: 'Data Security & Breach Notification',
      paragraphs: [
        'We protect account records and hosted infrastructure using HTTPS/TLS encryption in transit, role-based access controls, network isolation, DDoS mitigation, and automated off-site backup routines where included on your plan.',
        'In the unlikely event of a personal data breach affecting customer information, Hypebite will investigate promptly, take containment measures, and notify affected users and relevant authorities as required by applicable law.',
      ],
    },
    {
      id: 'data-retention',
      number: '05',
      title: 'Data Retention',
      paragraphs: [
        'Personal data is retained only for as long as needed to deliver active services, resolve billing or support matters, prevent abuse, and comply with statutory accounting or tax retention obligations.',
        'Once an account is closed or a support ticket is resolved, associated data is purged or anonymized on a reasonable schedule unless legal, security, or billing obligations require longer retention.',
      ],
    },
    {
      id: 'your-rights',
      number: '06',
      title: 'Your Privacy Rights (DPDP Act, 2023)',
      paragraphs: [
        'Subject to verification and applicable legal exceptions, you may exercise the following rights regarding your personal data held by Hypebite:',
      ],
      bulletStyle: 'check',
      bullets: [
        'Access a summary of the personal data we process about you and the categories of service providers with whom it is shared.',
        'Request correction, completion, or updating of inaccurate account details.',
        'Request erasure of personal data that is no longer necessary for service delivery or legal compliance.',
        'Withdraw consent previously provided for optional processing.',
        'Submit a privacy grievance and escalate unresolved concerns to the Data Protection Board of India under the DPDP Act.',
      ],
      callout: `To exercise any of these rights, contact us at ${HYPEBITE_MAIL_EMAIL} with the subject "Data Protection" from your registered account email. We aim to acknowledge and respond within 7 business days.`,
    },
    {
      id: 'children-data',
      number: '07',
      title: 'Children’s Personal Data',
      paragraphs: [
        'Hypebite accounts and billing portals are intended for adults (18+). Users under 18 must have a parent or legal guardian create, manage, and consent to the account and payments on their behalf.',
        'We do not knowingly conduct behavioral tracking or targeted advertising directed at children.',
      ],
    },
    {
      id: 'grievance-contact',
      number: '08',
      title: 'Privacy & Grievance Contact',
      paragraphs: [
        `For privacy questions, data access or erasure requests, or formal grievances, please email ${HYPEBITE_MAIL_EMAIL} (or ${HYPEBITE_SUPPORT_EMAIL} for account assistance) with "Data Protection" in the subject line, or open a ticket through billing.hypebite.host.`,
        'Hypebite leadership oversees privacy requests and security escalations. This policy may be updated periodically as our platform and regulatory requirements evolve.',
      ],
    },
  ],
};

export const SLA_DOC: LegalDocumentConfig = {
  id: 'sla',
  route: '/sla',
  breadcrumbLabel: 'SLA',
  eyebrow: 'SERVICE LEVEL AGREEMENT',
  title: 'Service Level Agreement',
  effectiveLabel: 'Last Updated: December 2026',
  summary:
    'Our uptime commitment, support response targets, maintenance windows, and compensation credit rules for Hypebite VPS Hosting, managed infrastructure, game servers, and Discord bots.',
  notice:
    'Important Scope Distinction: The 99.9% monthly uptime commitment and credit tiers below apply strictly to paid VPS Hosting (Intel, AMD, and AMD Ryzen) and managed network infrastructure. Game server hosting (Minecraft, Hytale, Rust, Palworld, etc.) and Discord Bot Hosting operate on a best-effort basis and are covered under the 72-hour continuous outage extension rule in Section 4.',
  sections: [
    {
      id: 'uptime-commitment',
      number: '01',
      title: 'Uptime Commitment (99.9% Monthly)',
      paragraphs: [
        'Hypebite commits to 99.9% monthly network and host-node availability for all active, paid VPS Hosting plans, measured per service per calendar month using Hypebite’s internal and external monitoring records (allowing approximately 43 minutes of unscheduled downtime per month).',
        'For this agreement, "Downtime" means a complete, verified outage on Hypebite’s infrastructure or network causing a covered service to be unreachable. Temporary latency spikes, isolated packet loss, in-game lag, or ISP-specific routing problems do not qualify as downtime.',
      ],
    },
    {
      id: 'support-response',
      number: '02',
      title: 'Support & Response Time Targets',
      paragraphs: [
        'Response time targets indicate our goal for an initial meaningful reply based on severity. Major incidents are communicated with live status updates on status.hypebite.host.',
      ],
      cards: [
        {
          id: 'critical',
          icon: 'clock',
          title: 'Critical Issues',
          badge: 'Target: ~30 mins',
          description:
            'Complete server down or major infrastructure impact affecting multiple users. Best reached via priority billing ticket or support@hypebite.host.',
        },
        {
          id: 'non-critical',
          icon: 'message',
          title: 'Non-Critical Issues',
          badge: 'Target: ~6 hours',
          description:
            'Performance investigations, panel errors, or configuration questions submitted via billing.hypebite.host or Discord support.',
        },
        {
          id: 'general',
          icon: 'mail',
          title: 'General Enquiries',
          badge: 'Target: ~24 hours',
          description:
            `Pre-sales questions, plan sizing, upgrades, or general requests sent to ${HYPEBITE_MAIL_EMAIL} or our ticket portal.`,
        },
      ],
    },
    {
      id: 'compensation-tiers',
      number: '03',
      title: 'VPS Compensation & Credit Tiers',
      paragraphs: [
        'When verified monthly downtime on a covered VPS Hosting service exceeds the 99.9% allowance (~43 minutes in a calendar month), eligible customers may claim account credit as calculated below:',
      ],
      table: {
        headers: ['Cumulative Monthly Downtime', 'VPS Monthly Uptime', 'Compensation'],
        rows: [
          ['Up to 43 minutes', '≥ 99.9%', 'No credit (within SLA target)'],
          ['43 minutes – 2 hours', '99.72% – < 99.9%', '10% of monthly fee as Account Credit'],
          ['2 hours – 6 hours', '99.17% – < 99.72%', '25% of monthly fee as Account Credit'],
          ['6 hours – 12 hours', '98.33% – < 99.17%', '50% of monthly fee as Account Credit'],
          [
            'More than 12 hours',
            '< 98.33%',
            '100% of monthly fee as Account Credit or 1-month extension',
          ],
        ],
      },
      bullets: [
        'Claims are not automatic: open a ticket in billing.hypebite.host within 7 days of the incident with your service ID and downtime window.',
        'Total compensation is capped at 100% of the affected service’s monthly fee (multi-month plans are pro-rated monthly).',
        'Account credits have no cash value, are non-transferable and non-refundable, expire after 12 months, and represent your sole and exclusive remedy for downtime.',
        'Free, trial, promotional, beta, or overdue/suspended services are ineligible for SLA credits.',
      ],
    },
    {
      id: 'game-server-rule',
      number: '04',
      title: 'Game Servers & Discord Bots — 72-Hour Rule',
      paragraphs: [
        'Because game server engines, modpacks, plugins, and custom Discord bot runtimes vary heavily in resource usage and stability, Minecraft Hosting, additional Game Server Hosting plans, and Discord Bot Hosting do not carry a percentage uptime SLA.',
        'If a paid game server or Discord bot instance experiences a verified Hypebite infrastructure outage lasting more than 72 continuous hours, affected customers may open a ticket within 7 days to receive a service extension equal to the confirmed downtime duration. Outages of 72 hours or less do not qualify for credits, refunds, or extensions.',
      ],
    },
    {
      id: 'exclusions',
      number: '05',
      title: 'Exclusions & Limitations',
      paragraphs: [
        'The following events are excluded from downtime calculations and do not qualify for SLA compensation:',
      ],
      bulletStyle: 'check',
      bullets: [
        'Scheduled or emergency maintenance performed under Section 6.',
        'Customer-side issues including faulty plugins, modpacks, bot scripts, corrupted worlds, misconfigured firewalls, or accidental deletions.',
        'Resource exhaustion caused by exceeding plan RAM, CPU, NVMe storage, disk I/O, or bandwidth limits.',
        'Bugs or crashes in third-party software (Minecraft/Paper/Forge/Fabric, game engines, OS kernels, Node/Python runtimes, or control panel software).',
        'Volumetric DDoS attacks exceeding protected network capacity, attacks intentionally invited by a user, or upstream ISP/datacenter routing disruptions.',
        'Connectivity problems outside Hypebite’s network (player ISPs, VPNs, mobile carriers, or regional last-mile routing).',
        'Suspension or termination due to non-payment, expiry, chargebacks, abuse, or Terms of Service violations.',
        'Force majeure events such as natural disasters, power-grid failures, fiber cuts, civil unrest, or government directives.',
      ],
    },
    {
      id: 'maintenance-windows',
      number: '06',
      title: 'Scheduled Maintenance & Advance Notice',
      paragraphs: [
        'Hypebite aims to provide at least 24 hours advance notice for planned maintenance via status.hypebite.host, Discord announcements, or email. Typical maintenance windows are scheduled during off-peak hours (01:00 – 06:00 IST).',
        'Planned maintenance and critical emergency security patches are excluded from SLA calculations for up to 24 consecutive hours per event. Only verified downtime extending beyond that window counts toward monthly SLA limits.',
      ],
    },
    {
      id: 'backups-data-safety',
      number: '07',
      title: 'Backups & Data Safety',
      paragraphs: [
        'Where automated cloud backups are included with your plan (such as backup slots on Minecraft and game server hosting), they are provided as a convenience rather than a guarantee against all data loss. Customers remain responsible for maintaining independent off-site copies of critical worlds, databases, and code.',
        'In the event of verified Hypebite hardware corruption, we will attempt to restore your service from the latest available backup. If data cannot be recovered due solely to an unpreventable infrastructure failure, eligible paid services may receive up to a 1-month service extension (no cash refunds).',
      ],
    },
    {
      id: 'monitoring-disclaimer',
      number: '08',
      title: 'Monitoring, Channels & Disclaimer',
      paragraphs: [
        `Real-time node status and incident updates are tracked on ${HYPEBITE_STATUS_URL.replace(/^https?:\/\/|\/$/g, '')}. Support is delivered via ${HYPEBITE_PANEL_URL.replace(/^https?:\/\/|\/$/g, '')}, ${HYPEBITE_BILLING_URL.replace(/^https?:\/\/|\/$/g, '')}, ${HYPEBITE_SUPPORT_EMAIL}, and ${HYPEBITE_MAIL_EMAIL}.`,
        'This SLA applies solely to active, paid services in good standing. In the event of any conflict between this SLA and our Terms of Service or Refund Policy, the Terms of Service and Refund Policy take precedence. Hypebite is not liable for indirect or consequential damages resulting from downtime. Governed by the laws of India.',
      ],
    },
  ],
};

export const BILLING_POLICY_DOC: LegalDocumentConfig = {
  id: 'billing',
  route: '/billing-policy',
  breadcrumbLabel: 'Billing Policy',
  eyebrow: 'PAYMENTS & INVOICES',
  title: 'Billing Policy',
  effectiveLabel: 'Last Updated: December 2026',
  summary:
    'Clear rules covering payment methods, invoice cycles, renewals, grace periods, suspensions, upgrades, and chargebacks across all Hypebite hosting plans.',
  notice:
    'All invoices, active subscriptions, and payment records are managed securely through billing.hypebite.host. For billing assistance, email billing@hypebite.host or open a ticket in the billing portal.',
  sections: [
    {
      id: 'payment-cycles',
      number: '01',
      title: 'Payment Methods & Billing Cycles',
      paragraphs: [
        'Hypebite plans are offered on prepaid billing cycles (hourly for the Minecraft Testing Lab, and monthly or multi-month cycles for Minecraft Hosting, Game Server Hosting, Discord Bot Hosting, and VPS Hosting).',
        'Payments are processed through trusted payment gateways available on billing.hypebite.host. Hypebite never stores raw card numbers, UPI PINs, or sensitive payment credentials on its own servers.',
      ],
    },
    {
      id: 'invoices-renewals',
      number: '02',
      title: 'Invoices & Renewals',
      paragraphs: [
        'Renewal invoices are generated ahead of your service due date and sent to your registered billing email address. It is your responsibility to ensure invoices are paid on time if you wish to keep a service active.',
        'If you no longer need a server or bot container, submit a cancellation request in billing.hypebite.host before the next renewal date to avoid further charges.',
      ],
    },
    {
      id: 'overdue-suspension',
      number: '03',
      title: 'Overdue Invoices, Suspension & Termination',
      paragraphs: [
        'To protect hardware capacity and keep pricing affordable, unpaid services follow a predictable suspension and termination schedule:',
      ],
      table: {
        headers: ['Stage', 'Timing After Due Date', 'What Happens'],
        rows: [
          ['Active Grace', 'Day 0 – Day 1', 'Service remains online while reminder notice is sent'],
          ['Suspended', 'After Grace Period', 'Server/instance is paused; files remain temporarily intact'],
          ['Terminated', 'Extended Non-Payment', 'Instance and stored backups are permanently deleted'],
        ],
      },
      callout:
        'Always maintain your own off-site backups of critical worlds, databases, and bot code. Once a service is terminated for non-payment, deleted data cannot be recovered.',
    },
    {
      id: 'upgrades-downgrades',
      number: '04',
      title: 'Plan Upgrades, Downgrades & Pricing Changes',
      paragraphs: [
        'You can upgrade RAM, CPU share, or tier resources through billing.hypebite.host at any time; upgrades are pro-rated for the remainder of your current billing cycle where supported.',
        'Downgrades take effect on the next billing cycle or via support ticket after verifying disk and resource usage fit within the target plan. Any future price adjustments will be communicated before your next renewal invoice.',
      ],
    },
    {
      id: 'credits-refunds',
      number: '05',
      title: 'Account Credits & Refunds',
      paragraphs: [
        'Account credits issued from SLA claims, promotions, or approved billing adjustments have no cash value, are non-transferable, and apply exclusively toward Hypebite invoices.',
        'For refund eligibility, non-refundable cases, and processing methods, please review our Refund Policy (/refund-policy) and Service Level Agreement (/sla).',
      ],
    },
    {
      id: 'chargebacks-fraud',
      number: '06',
      title: 'Chargebacks, Fraud & Disputes',
      paragraphs: [
        'If you spot an unexpected charge or billing error, please contact billing@hypebite.host or open a billing ticket first—our team resolves legitimate issues far faster than bank disputes.',
      ],
      bulletStyle: 'check',
      bullets: [
        'Unauthorized chargebacks or payment disputes result in immediate suspension of the associated service and account pending review.',
        'Accounts verified to involve stolen payment instruments, false identity details, or abusive dispute behavior may be permanently terminated without refund.',
        'Any legitimate dispute resolved in your favor will be reconciled directly with your payment provider.',
      ],
    },
    {
      id: 'taxes-contact',
      number: '07',
      title: 'Taxes & Billing Support',
      paragraphs: [
        'Applicable taxes, gateway charges, or currency conversion fees are displayed prior to completing checkout on billing.hypebite.host.',
        'For invoice copies, GST/tax questions, or renewal help, email billing@hypebite.host with your invoice ID and registered account email.',
      ],
    },
  ],
};

export const REFUND_POLICY_DOC: LegalDocumentConfig = {
  id: 'refund',
  route: '/refund-policy',
  breadcrumbLabel: 'Refund Policy',
  eyebrow: 'BILLING & REFUNDS',
  title: 'Refund Policy',
  effectiveLabel: 'Last Updated: December 2026',
  summary:
    'This Refund Policy outlines how Hypebite reviews refund requests across Minecraft Hosting, Game Server Hosting, Discord Bot Hosting, and VPS Hosting.',
  notice:
    'If a hosting plan is not the right fit, contact our billing team promptly after purchase so we can review your request. For downtime remedies and uptime credits, please also review our Service Level Agreement (/sla).',
  sections: [
    {
      id: 'general-eligibility',
      number: '01',
      title: 'Refund Review & Eligibility',
      paragraphs: [
        'If your Minecraft Hosting, Game Server Hosting, or Discord Bot Hosting plan is not the right fit shortly after purchase, you may submit a refund request to our billing team for review.',
        'Every request is evaluated against the service status, resource usage, and order history recorded in billing.hypebite.host.',
      ],
    },
    {
      id: 'vps-custom-deployments',
      number: '02',
      title: 'VPS & Custom Deployments',
      paragraphs: [
        'Eligibility differs for unmanaged VPS Hosting (Intel VPS, AMD VPS, and AMD Ryzen VPS) and custom infrastructure deployments because dedicated virtualization resources and IP allocations are provisioned upon setup.',
        'If you have questions about VPS specifications, hardware availability, or refund eligibility before ordering, please speak with our team before completing payment.',
      ],
    },
    {
      id: 'non-refundable-cases',
      number: '03',
      title: 'Non-Refundable Situations',
      paragraphs: [
        'Refunds are generally not granted in the following circumstances:',
      ],
      bulletStyle: 'check',
      bullets: [
        'Services suspended or terminated due to violations of the Hypebite Terms of Service or Acceptable Use Policy.',
        'Accounts involved in fraudulent transactions, chargebacks, or payment disputes.',
        'Renewals or recurring cycles that were not cancelled prior to the invoice renewal date.',
        'Issues caused solely by third-party plugins, modpacks, bot code, or customer-managed OS configurations.',
        'Downtime covered strictly by account credits or extensions under our Service Level Agreement (/sla).',
      ],
    },
    {
      id: 'how-to-request',
      number: '04',
      title: 'How to Request a Refund',
      paragraphs: [
        `To request a refund or billing review, open a billing ticket in billing.hypebite.host or contact our team at ${HYPEBITE_SUPPORT_EMAIL} with your invoice ID, account email, and a brief explanation of the issue.`,
        'If a service experiences a verified infrastructure fault that our team cannot resolve, we will review appropriate remedies including account credit or a refund.',
      ],
    },
    {
      id: 'processing-method',
      number: '05',
      title: 'Approved Refund Processing',
      paragraphs: [
        'Once a refund request is approved, the service associated with that invoice may be cancelled or terminated immediately, and the refund is issued back to the original payment method or as account credit where applicable.',
        'Final settlement times depend on your payment provider, bank, or card issuer.',
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocumentConfig[] = [
  TERMS_OF_SERVICE_DOC,
  PRIVACY_POLICY_DOC,
  SLA_DOC,
  BILLING_POLICY_DOC,
  REFUND_POLICY_DOC,
];
