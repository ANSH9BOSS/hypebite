export type LegalDocId = 'terms' | 'privacy' | 'refund';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentConfig {
  id: LegalDocId;
  route: '/terms-of-service' | '/privacy-policy' | '/refund-policy';
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  notice: string;
  sections: LegalSection[];
}

export const TERMS_OF_SERVICE_DOC: LegalDocumentConfig = {
  id: 'terms',
  route: '/terms-of-service',
  breadcrumbLabel: 'Terms of Service',
  eyebrow: 'SERVICE AGREEMENT',
  title: 'Terms of Service',
  summary:
    'These Terms of Service govern access to and use of Hypebite websites, the control panel, billing portal, Minecraft Hosting, Discord Bot Hosting, and VPS Hosting.',
  notice:
    'By purchasing, provisioning, or operating any Hypebite service, you agree to comply with these terms and all applicable laws.',
  sections: [
    {
      id: 'account-eligibility',
      title: '1. Accounts & Responsibility',
      paragraphs: [
        'You are responsible for maintaining accurate account details on the Hypebite billing portal and securing access to your control panel credentials, SSH keys, SFTP accounts, and sub-user permissions.',
        'All activity carried out under your account or deployed instances—including actions by invited team members or server administrators—is your responsibility.',
      ],
    },
    {
      id: 'hosted-services',
      title: '2. Scope of Hosting Services',
      paragraphs: [
        'Hypebite provides managed game server environments for Minecraft Hosting, containerized runtimes for Discord Bot Hosting, and virtual private server infrastructure across Intel, AMD, and AMD Ryzen platforms.',
        'Resource allocations (RAM, CPU share, NVMe storage, database spaces, backup slots, and network ports) are provisioned according to the specific plan you select at checkout or confirm with our team.',
      ],
    },
    {
      id: 'acceptable-use',
      title: '3. Acceptable Use Policy',
      paragraphs: [
        'To protect network stability and other customers, services may not be used for abusive, unlawful, or disruptive workloads.',
      ],
      bullets: [
        'No denial-of-service attacks, packet flooding, port scanning, or unauthorized network probing.',
        'No distribution of malware, phishing infrastructure, credential harvesters, or unauthorized crypto-mining.',
        'No intentional bypass of container limits, hypervisor isolation, or platform resource quotas.',
        'No hosting or distribution of content that violates applicable copyright, platform terms (including Discord or Minecraft EULA), or local law.',
      ],
    },
    {
      id: 'billing-renewals',
      title: '4. Billing, Renewals & Suspension',
      paragraphs: [
        'Invoices, renewals, and active subscriptions are managed through billing.hypebite.host. Services must remain in good standing to prevent automated suspension or data removal following overdue billing cycles.',
        'You are encouraged to maintain independent backups of critical worlds, bot source code, databases, and server files before plan changes, cancellations, or renewal deadlines.',
      ],
    },
    {
      id: 'availability-protection',
      title: '5. Network Availability & DDoS Protection',
      paragraphs: [
        'Hypebite includes network-level DDoS protection designed to filter malicious traffic and keep hosted services reachable. Scheduled maintenance and live operational updates are posted on our Status Page.',
        'Extreme volumetric attacks or misconfigured customer applications may temporarily affect connectivity while automated mitigation rules stabilize traffic.',
      ],
    },
    {
      id: 'termination-changes',
      title: '6. Suspension, Termination & Updates',
      paragraphs: [
        'Hypebite reserves the right to suspend or terminate services that violate these terms, threaten infrastructure integrity, or remain unpaid after notice.',
        'We may update these Terms of Service as our hosting platform evolves. Continued use of Hypebite services after updates are published constitutes acceptance of the revised terms.',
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
  summary:
    'This Privacy Policy explains what information Hypebite collects when you browse our website, configure services, or manage hosting through our portals, and how that data is handled.',
  notice:
    'Hypebite collects only the operational information required to deliver hosting services, process billing, protect network security, and respond to support requests.',
  sections: [
    {
      id: 'information-collected',
      title: '1. Information We Collect',
      paragraphs: [
        'When you interact with Hypebite, information may be provided directly by you or generated through normal service delivery:',
      ],
      bullets: [
        'Account & billing details submitted through our billing portal, such as your name, email address, and order history.',
        'Service configuration data, server identifiers, support tickets, and communications sent to our team.',
        'Technical connection metadata (such as IP addresses, request timestamps, and user-agent headers) processed for security, DDoS filtering, and diagnostics.',
        'Local browser preferences, such as your selected Dark or Light mode theme stored in localStorage under hypebite-theme.',
      ],
    },
    {
      id: 'how-we-use-data',
      title: '2. How We Use Information',
      paragraphs: [
        'Collected information is used strictly for operating, securing, and improving Hypebite hosting infrastructure:',
      ],
      bullets: [
        'Provisioning, managing, and renewing Minecraft servers, Discord bot containers, and VPS instances.',
        'Authenticating access to the control panel and billing portal and preventing unauthorized account activity.',
        'Detecting and mitigating DDoS floods, abuse reports, and infrastructure threats.',
        'Providing technical support, billing assistance, and operational status communications.',
      ],
    },
    {
      id: 'third-party-portals',
      title: '3. Portals, Payments & External Links',
      paragraphs: [
        'Purchases and billing management occur via our dedicated billing portal (billing.hypebite.host), and server management occurs through our control panel (panel.hypebite.host).',
        'Our website also links to external services such as our Status Page, Trustpilot review feed, and official Discord community. External platforms operate under their own privacy policies.',
      ],
    },
    {
      id: 'data-security-retention',
      title: '4. Data Security & Retention',
      paragraphs: [
        'We apply access controls, transport encryption (HTTPS), and network-level safeguards to protect account records and hosted environments.',
        'Account and billing records are retained only as long as needed to provide active services, resolve disputes, prevent abuse, and satisfy legal or accounting obligations.',
      ],
    },
    {
      id: 'your-choices',
      title: '5. Your Privacy Rights & Contact',
      paragraphs: [
        'You may request access to, correction of, or deletion of personal account details associated with your Hypebite services, subject to necessary retention for active billing or abuse prevention.',
        'To submit a privacy or data request, reach out through our Contact page or open a ticket in the billing portal.',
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
  summary:
    'This Refund Policy outlines how Hypebite reviews refund requests across Minecraft Hosting, Discord Bot Hosting, and VPS Hosting.',
  notice:
    'If a hosting plan is not the right fit, contact our billing team promptly after purchase so we can review your request.',
  sections: [
    {
      id: 'general-eligibility',
      title: '1. Refund Review & Eligibility',
      paragraphs: [
        'If your Minecraft Hosting or Discord Bot Hosting plan is not the right fit shortly after purchase, you may submit a refund request to our billing team for review.',
        'Every request is evaluated against the service status, usage, and order details recorded in billing.hypebite.host.',
      ],
    },
    {
      id: 'vps-custom-deployments',
      title: '2. VPS & Custom Deployments',
      paragraphs: [
        'Eligibility differs for unmanaged VPS Hosting (Intel VPS, AMD VPS, and AMD Ryzen VPS) and custom infrastructure deployments because dedicated virtualization resources and IP allocations are provisioned upon setup.',
        'If you have questions about VPS specifications, hardware availability, or refund eligibility before ordering, please speak with our team before completing payment.',
      ],
    },
    {
      id: 'non-refundable-cases',
      title: '3. Non-Refundable Situations',
      paragraphs: [
        'Refunds are generally not granted in the following circumstances:',
      ],
      bullets: [
        'Services suspended or terminated due to violations of the Hypebite Terms of Service or Acceptable Use Policy.',
        'Accounts involved in fraudulent transactions, chargebacks, or payment disputes.',
        'Renewals or recurring cycles that were not cancelled prior to the invoice renewal date.',
        'Issues caused solely by third-party plugins, modpacks, bot code, or customer-managed OS configurations.',
      ],
    },
    {
      id: 'how-to-request',
      title: '4. How to Request a Refund',
      paragraphs: [
        'To request a refund or billing review, open a billing ticket in billing.hypebite.host or contact our team via the Contact page with your invoice ID, account email, and a brief explanation of the issue.',
        'If a service experiences a verified infrastructure fault that our team cannot resolve, we will review appropriate remedies including account credit or a refund.',
      ],
    },
    {
      id: 'processing-method',
      title: '5. Approved Refund Processing',
      paragraphs: [
        'Once a refund request is approved, the service associated with that invoice may be cancelled or terminated immediately, and the refund is issued back to the original payment method or as account credit where applicable.',
        'Final settlement times depend on your payment provider or card issuer.',
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocumentConfig[] = [
  TERMS_OF_SERVICE_DOC,
  PRIVACY_POLICY_DOC,
  REFUND_POLICY_DOC,
];
