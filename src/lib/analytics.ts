// Centralized, privacy-first GTM + GA4 + Google Consent Mode v2 integration.
// Strictly scoped to the public marketing website (www.hypebite.host).
// NEVER loads GTM on localhost, previews, or sensitive /pay routes.
// NEVER sends PII or fake purchase/revenue events.

export const GTM_CONTAINER_ID = 'GTM-KWPSXP7T';
export const GA4_MEASUREMENT_ID = 'G-H6JMFNZEMS';
export const GA4_STREAM_ID = '16625438358';

const CONSENT_STORAGE_KEY = 'hypebite-consent-v2';
const GTM_SCRIPT_ID = 'hypebite-gtm-script';

export type ConsentValue = 'granted' | 'denied';

export interface ConsentPreferences {
  analytics_storage: ConsentValue;
  ad_storage: ConsentValue;
  ad_user_data: ConsentValue;
  ad_personalization: ConsentValue;
  decided: boolean;
  updatedAt: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __hbGtmLoaded?: boolean;
  }
}

const DEFAULT_DENIED_CONSENT: ConsentPreferences = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  decided: false,
  updatedAt: '',
};

const SENSITIVE_KEY_PATTERN =
  /email|pass(word)?|token|secret|phone|card|cvv|address|cookie|auth|credential|session/i;

export function isProductionAnalyticsHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host === 'www.hypebite.host' || host === 'hypebite.host';
}

export function isSensitivePath(rawPathname: string): boolean {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0].toLowerCase();
  return clean === '/pay' || clean.startsWith('/pay/') || clean.startsWith('/api/');
}

export function sanitizePagePath(rawPathname: string): string {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0];
  const normalized = clean.replace(/\/+$/, '');
  return normalized.length > 0 ? normalized : '/';
}

function getPageSection(pathname: string): string {
  if (pathname === '/') return 'home';
  if (pathname === '/minecraft-hosting' || pathname.startsWith('/minecraft/')) return 'minecraft';
  if (pathname.startsWith('/discord-bots')) return 'discord_bots';
  if (pathname.startsWith('/vps') || pathname.startsWith('/vds')) return 'vps';
  if (pathname.startsWith('/games')) return 'games';
  if (pathname.startsWith('/blog')) return 'blog';
  if (pathname.startsWith('/tools')) return 'tools';
  if (pathname === '/faq') return 'faq';
  if (pathname === '/contact') return 'contact';
  return 'marketing';
}

function scrubParams(params: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(params)) {
    if (SENSITIVE_KEY_PATTERN.test(k)) continue;
    if (v === undefined || v === null) continue;
    if (typeof v === 'string') {
      out[k] = v.slice(0, 160);
    } else if (Array.isArray(v)) {
      out[k] = v.slice(0, 20).map((item) =>
        item && typeof item === 'object' ? scrubParams(item as Record<string, unknown>) : item
      );
    } else if (typeof v === 'object') {
      out[k] = scrubParams(v as Record<string, unknown>);
    } else {
      out[k] = v;
    }
  }
  return out;
}

function ensureGtag() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
}

export function loadStoredConsent(): ConsentPreferences {
  if (typeof window === 'undefined') return DEFAULT_DENIED_CONSENT;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return DEFAULT_DENIED_CONSENT;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    return {
      analytics_storage: parsed.analytics_storage === 'granted' ? 'granted' : 'denied',
      ad_storage: parsed.ad_storage === 'granted' ? 'granted' : 'denied',
      ad_user_data: parsed.ad_user_data === 'granted' ? 'granted' : 'denied',
      ad_personalization: parsed.ad_personalization === 'granted' ? 'granted' : 'denied',
      decided: Boolean(parsed.decided),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return DEFAULT_DENIED_CONSENT;
  }
}

function clearGaCookies() {
  if (typeof document === 'undefined') return;
  const host = window.location.hostname;
  const rootDomain = host.replace(/^www\./, '');
  const names = document.cookie
    .split(';')
    .map((c) => c.trim().split('=')[0])
    .filter((n) => n === '_ga' || n === '_gid' || n.startsWith('_ga_') || n.startsWith('_gat'));
  for (const name of names) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${rootDomain}`;
  }
}

export function loadGtmIfConsented(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (!isProductionAnalyticsHost()) return false;
  if (isSensitivePath(window.location.pathname)) return false;

  const consent = loadStoredConsent();
  if (consent.analytics_storage !== 'granted' && consent.ad_storage !== 'granted') {
    return false;
  }

  if (window.__hbGtmLoaded || document.getElementById(GTM_SCRIPT_ID)) {
    return true;
  }

  ensureGtag();
  window.dataLayer!.push({
    'gtm.start': Date.now(),
    event: 'gtm.js',
  });

  const script = document.createElement('script');
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_CONTAINER_ID)}`;
  document.head.appendChild(script);
  window.__hbGtmLoaded = true;
  return true;
}

export function applyConsentPreferences(prefs: {
  analytics: boolean;
  advertising: boolean;
}): ConsentPreferences {
  const next: ConsentPreferences = {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.advertising ? 'granted' : 'denied',
    ad_user_data: prefs.advertising ? 'granted' : 'denied',
    ad_personalization: prefs.advertising ? 'granted' : 'denied',
    decided: true,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable
  }

  ensureGtag();
  window.gtag!('consent', 'update', {
    analytics_storage: next.analytics_storage,
    ad_storage: next.ad_storage,
    ad_user_data: next.ad_user_data,
    ad_personalization: next.ad_personalization,
  });

  if (!prefs.analytics && !prefs.advertising) {
    clearGaCookies();
  } else {
    loadGtmIfConsented();
    // Fire current page_view immediately when user grants analytics consent
    if (prefs.analytics && !isSensitivePath(window.location.pathname)) {
      lastTrackedPath = null;
      trackPageView(window.location.pathname, document.title);
    }
  }

  return next;
}

export function initAnalytics(): void {
  if (typeof window === 'undefined') return;
  if (isSensitivePath(window.location.pathname)) return;
  ensureGtag();

  const stored = loadStoredConsent();
  if (stored.decided) {
    window.gtag!('consent', 'update', {
      analytics_storage: stored.analytics_storage,
      ad_storage: stored.ad_storage,
      ad_user_data: stored.ad_user_data,
      ad_personalization: stored.ad_personalization,
    });
    if (stored.analytics_storage === 'granted' || stored.ad_storage === 'granted') {
      loadGtmIfConsented();
    }
  }
}

export function pushEvent(eventName: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  if (isSensitivePath(window.location.pathname)) return;
  const consent = loadStoredConsent();
  if (consent.analytics_storage !== 'granted') return;
  if (!isProductionAnalyticsHost()) return;

  ensureGtag();
  window.dataLayer!.push({
    event: eventName,
    ...scrubParams(params),
  });
}

let lastTrackedPath: string | null = null;

export function trackPageView(rawPathname: string, title?: string): void {
  if (typeof window === 'undefined') return;
  const safePath = sanitizePagePath(rawPathname);
  if (isSensitivePath(safePath)) return;
  if (lastTrackedPath === safePath) return;

  const consent = loadStoredConsent();
  if (consent.analytics_storage !== 'granted') return;
  if (!isProductionAnalyticsHost()) return;

  lastTrackedPath = safePath;
  ensureGtag();
  window.dataLayer!.push({
    event: 'page_view',
    page_path: safePath,
    page_location: `${window.location.origin}${safePath}`,
    page_title: (title || document.title || 'Hypebite').slice(0, 140),
    page_section: getPageSection(safePath),
  });
}

export interface Ga4Item {
  item_id: string;
  item_name: string;
  item_category: string;
  item_variant?: string;
  price: number;
  quantity?: number;
}

function pushEcommerceEvent(
  eventName: string,
  ecommercePayload: Record<string, unknown>,
  extraParams: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  if (isSensitivePath(window.location.pathname)) return;
  const consent = loadStoredConsent();
  if (consent.analytics_storage !== 'granted') return;
  if (!isProductionAnalyticsHost()) return;

  ensureGtag();
  window.dataLayer!.push({ ecommerce: null });
  window.dataLayer!.push({
    event: eventName,
    ...scrubParams(extraParams),
    ecommerce: scrubParams(ecommercePayload),
  });
}

export function trackViewItemList(listName: string, items: Ga4Item[]): void {
  pushEcommerceEvent('view_item_list', {
    item_list_name: listName,
    currency: 'INR',
    items: items.map((i) => ({ ...i, quantity: i.quantity ?? 1 })),
  });
}

export function trackViewItem(item: Ga4Item): void {
  pushEcommerceEvent('view_item', {
    currency: 'INR',
    value: item.price,
    items: [{ ...item, quantity: item.quantity ?? 1 }],
  });
}

export function trackSelectItem(listName: string, item: Ga4Item): void {
  pushEcommerceEvent('select_item', {
    item_list_name: listName,
    currency: 'INR',
    items: [{ ...item, quantity: item.quantity ?? 1 }],
  });
}

export function trackBeginCheckout(
  item: Ga4Item,
  billingCycle?: string,
  extra?: Record<string, unknown>
): void {
  pushEcommerceEvent(
    'begin_checkout',
    {
      currency: 'INR',
      value: item.price,
      items: [{ ...item, quantity: item.quantity ?? 1 }],
    },
    {
      ...(billingCycle ? { billing_cycle: billingCycle } : {}),
      ...(extra ?? {}),
    }
  );
}

let clickListenerBound = false;

export function bindGlobalOutboundTracking(): () => void {
  if (typeof document === 'undefined' || clickListenerBound) return () => {};
  clickListenerBound = true;

  const handler = (ev: MouseEvent) => {
    const target = ev.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (!href) return;

    try {
      const url = new URL(href, window.location.origin);
      const host = url.hostname.toLowerCase();
      if (host === 'billing.hypebite.host') {
        pushEvent('checkout_click', {
          link_domain: host,
          page_path: sanitizePagePath(window.location.pathname),
          action_label: (anchor.textContent || 'Continue to Billing').trim().slice(0, 60),
        });
      } else if (host === 'discord.gg' || (host.includes('discord.com') && url.pathname.includes('/invite'))) {
        pushEvent('discord_join_click', {
          link_domain: host,
          page_path: sanitizePagePath(window.location.pathname),
        });
      } else if (host === window.location.hostname && !isSensitivePath(url.pathname)) {
        pushEvent('nav_clicked', {
          link_path: sanitizePagePath(url.pathname),
          page_path: sanitizePagePath(window.location.pathname),
        });
      }
    } catch {
      // Ignore malformed href
    }
  };

  document.addEventListener('click', handler, { capture: true, passive: true });
  return () => {
    document.removeEventListener('click', handler, { capture: true });
    clickListenerBound = false;
  };
}
