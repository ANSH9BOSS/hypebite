/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CinematicHero } from './components/CinematicHero';
import {
  DynamicThemeProvider,
  useHostingHeroContext,
} from './components/DynamicThemeProvider';
import { IntroLoader } from './components/IntroLoader';
import type { BillingCycle } from './config/billing';
import {
  isDiscordBotHostingPath,
  parseDiscordBotPlanIndex,
} from './config/discordBotHosting';
import type { DiscordBotPlanId } from './config/discordBotPlans';
import {
  MINECRAFT_TIERS,
  PLANETARY_PLANS,
  clampTestingHours,
  clampTestingRamGb,
  getMinecraftTierFromPath,
  type MinecraftTestingCpuId,
  type MinecraftTierId,
  type PlanetaryPlanId,
} from './config/minecraftHosting';
import { buildJsonLd, getSeoForPath } from './config/seo';
import { HOSTING_SERVICES } from './config/services';
import {
  isGameHostingPath,
  parseGameSlugFromPath,
} from './config/games';
import {
  isVpsHostingPath,
  parseVpsCategoryIndex,
} from './config/vpsHosting';
import { ThemeProvider } from './context/ThemeContext';
import { ConsentBanner } from './components/ConsentBanner';
import {
  bindGlobalOutboundTracking,
  initAnalytics,
  trackPageView,
} from './lib/analytics';

const DiscordBotHostingPage = lazy(() =>
  import('./components/discord/DiscordBotHostingPage').then((m) => ({
    default: m.DiscordBotHostingPage,
  }))
);
const MinecraftHostingPage = lazy(() =>
  import('./components/minecraft/MinecraftHostingPage').then((m) => ({
    default: m.MinecraftHostingPage,
  }))
);
const AboutPage = lazy(() =>
  import('./components/pages/AboutPage').then((m) => ({
    default: m.AboutPage,
  }))
);
const AbusePage = lazy(() =>
  import('./components/pages/AbusePage').then((m) => ({
    default: m.AbusePage,
  }))
);
const CareersPage = lazy(() =>
  import('./components/pages/CareersPage').then((m) => ({
    default: m.CareersPage,
  }))
);
const ContactPage = lazy(() =>
  import('./components/pages/ContactPage').then((m) => ({
    default: m.ContactPage,
  }))
);
const DdosProtectionPage = lazy(() =>
  import('./components/pages/DdosProtectionPage').then((m) => ({
    default: m.DdosProtectionPage,
  }))
);
const TeamsPage = lazy(() =>
  import('./components/pages/TeamsPage').then((m) => ({
    default: m.TeamsPage,
  }))
);
const TermsOfServicePage = lazy(() =>
  import('./components/pages/LegalDocumentPage').then((m) => ({
    default: m.TermsOfServicePage,
  }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/pages/LegalDocumentPage').then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);
const SlaPage = lazy(() =>
  import('./components/pages/LegalDocumentPage').then((m) => ({
    default: m.SlaPage,
  }))
);
const BillingPolicyPage = lazy(() =>
  import('./components/pages/LegalDocumentPage').then((m) => ({
    default: m.BillingPolicyPage,
  }))
);
const RefundPolicyPage = lazy(() =>
  import('./components/pages/LegalDocumentPage').then((m) => ({
    default: m.RefundPolicyPage,
  }))
);
const VPSHostingPage = lazy(() =>
  import('./components/vps/VPSHostingPage').then((m) => ({
    default: m.VPSHostingPage,
  }))
);
const GameHostingPage = lazy(() =>
  import('./components/games/GameHostingPage').then((m) => ({
    default: m.GameHostingPage,
  }))
);
const PayPage = lazy(() =>
  import('./components/pages/PayPage').then((m) => ({
    default: m.PayPage,
  }))
);
const NotFoundPage = lazy(() =>
  import('./components/pages/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
);
const MinecraftHubPage = lazy(() =>
  import('./components/pages/MinecraftHubPage').then((m) => ({
    default: m.MinecraftHubPage,
  }))
);
const BlogPage = lazy(() =>
  import('./components/pages/BlogPage').then((m) => ({
    default: m.BlogPage,
  }))
);
const ToolsPage = lazy(() =>
  import('./components/pages/ToolsPage').then((m) => ({
    default: m.ToolsPage,
  }))
);
const FaqPage = lazy(() =>
  import('./components/pages/FaqPage').then((m) => ({
    default: m.FaqPage,
  }))
);
const VdsPage = lazy(() =>
  import('./components/pages/VdsPage').then((m) => ({
    default: m.VdsPage,
  }))
);

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned.length > 0 ? cleaned : '/';
}

function splitUrlParts(rawTarget: string): {
  pathname: string;
  search: string;
  hash: string;
} {
  const hashIdx = rawTarget.indexOf('#');
  const beforeHash = hashIdx >= 0 ? rawTarget.slice(0, hashIdx) : rawTarget;
  const hash = hashIdx >= 0 ? rawTarget.slice(hashIdx) : '';

  const queryIdx = beforeHash.indexOf('?');
  const rawPathname = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;
  const search = queryIdx >= 0 ? beforeHash.slice(queryIdx) : '';

  return {
    pathname: normalizePath(rawPathname),
    search,
    hash,
  };
}

function parseMinecraftPlanIndex(
  pathname: string,
  search: string
): number | null {
  const tier = getMinecraftTierFromPath(pathname);
  if (!tier || !search) return null;
  const params = new URLSearchParams(search);
  const planParam = params.get('plan');
  if (!planParam) return null;
  const idx = PLANETARY_PLANS.findIndex((p) => p.id === planParam);
  return idx >= 0 ? idx : null;
}

function HypebiteRouter() {
  const { selectById, isReducedMotion } = useHostingHeroContext();
  const [locationState, setLocationState] = useState<{
    pathname: string;
    search: string;
  }>(() =>
    typeof window !== 'undefined'
      ? {
          pathname: normalizePath(window.location.pathname),
          search: window.location.search,
        }
      : { pathname: '/', search: '' }
  );

  const [activeCarouselIndex, setActiveCarouselIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return (
      parseMinecraftPlanIndex(
        normalizePath(window.location.pathname),
        window.location.search
      ) ?? 0
    );
  });
  const [confirmedPlanId, setConfirmedPlanId] =
    useState<PlanetaryPlanId | null>(null);
  const [confirmPulseKey, setConfirmPulseKey] = useState<number>(0);
  const [mcBillingCycle, setMcBillingCycle] = useState<BillingCycle>('monthly');
  const [mcTestingHours, setMcTestingHours] = useState<number>(1);
  const [mcTestingCpu, setMcTestingCpu] =
    useState<MinecraftTestingCpuId>('budget');
  const [mcTestingCustomRamGb, setMcTestingCustomRamGb] = useState<
    number | null
  >(null);

  const [discordActiveIndex, setDiscordActiveIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return (
      parseDiscordBotPlanIndex(
        normalizePath(window.location.pathname),
        window.location.search
      ) ?? 0
    );
  });
  const [discordConfirmedPlanId, setDiscordConfirmedPlanId] =
    useState<DiscordBotPlanId | null>(null);
  const [discordConfirmPulseKey, setDiscordConfirmPulseKey] =
    useState<number>(0);
  const [discordBillingCycle, setDiscordBillingCycle] =
    useState<BillingCycle>('monthly');

  const [vpsActiveIndex, setVpsActiveIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return (
      parseVpsCategoryIndex(
        normalizePath(window.location.pathname),
        window.location.search
      ) ?? 0
    );
  });

  const { pathname } = locationState;
  const activeMinecraftTier = getMinecraftTierFromPath(pathname);
  const isDiscordBotRoute = isDiscordBotHostingPath(pathname);
  const isVpsRoute = isVpsHostingPath(pathname);
  const isGamesRoute = isGameHostingPath(pathname);
  const activeGameSlug = parseGameSlugFromPath(pathname);
  const isDdosRoute = pathname === '/ddos-protection';
  const isAboutRoute = pathname === '/about' || pathname === '/about-us';
  const isAbuseRoute = pathname === '/abuse' || pathname === '/report-abuse';
  const isCareersRoute =
    pathname === '/careers' ||
    pathname === '/staff-application' ||
    pathname === '/join-our-team';
  const isTeamsRoute = pathname === '/teams';
  const isContactRoute = pathname === '/contact';
  const isTermsRoute =
    pathname === '/terms-of-service' || pathname === '/terms';
  const isPrivacyRoute =
    pathname === '/privacy-policy' || pathname === '/privacy';
  const isSlaRoute =
    pathname === '/sla' || pathname === '/service-level-agreement';
  const isBillingRoute =
    pathname === '/billing-policy' || pathname === '/billing';
  const isRefundRoute =
    pathname === '/refund-policy' || pathname === '/refunds';

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      const nextSearch = window.location.search;
      setLocationState({ pathname: nextPath, search: nextSearch });

      if (getMinecraftTierFromPath(nextPath)) {
        const mcPlanIdx = parseMinecraftPlanIndex(nextPath, nextSearch);
        if (mcPlanIdx !== null) setActiveCarouselIndex(mcPlanIdx);
      } else if (isDiscordBotHostingPath(nextPath)) {
        const planIdx = parseDiscordBotPlanIndex(nextPath, nextSearch);
        if (planIdx !== null) setDiscordActiveIndex(planIdx);
      } else if (isVpsHostingPath(nextPath)) {
        const catIdx = parseVpsCategoryIndex(nextPath, nextSearch);
        if (catIdx !== null) setVpsActiveIndex(catIdx);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = getSeoForPath(pathname);
    document.title = seo.title;

    const upsertMeta = (
      attrName: 'name' | 'property',
      attrValue: string,
      content: string
    ) => {
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[${attrName}="${attrValue}"]`
      );
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:locale', seo.ogLocale);
    upsertMeta('property', 'og:site_name', seo.siteName);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:image', seo.ogImageUrl);
    upsertMeta('property', 'og:image:secure_url', seo.ogImageUrl);
    upsertMeta('property', 'og:image:alt', seo.ogImageAlt);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.twitterDescription);
    upsertMeta('name', 'twitter:image', seo.ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonicalUrl);

    let jsonLdScript = document.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]#hypebite-jsonld'
    );
    if (!jsonLdScript) {
      jsonLdScript = document.querySelector<HTMLScriptElement>(
        'script[type="application/ld+json"]'
      );
    }
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.id = 'hypebite-jsonld';
    jsonLdScript.textContent = buildJsonLd(seo);

    trackPageView(pathname, seo.title);
  }, [pathname]);

  const navigate = useCallback(
    (
      targetPath: string,
      options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
    ) => {
      const parts = splitUrlParts(targetPath);
      const effectiveHash = options?.hash ?? parts.hash;

      if (options?.serviceId) {
        selectById(options.serviceId);
      }

      if (getMinecraftTierFromPath(parts.pathname)) {
        const mcPlanIdx = parseMinecraftPlanIndex(parts.pathname, parts.search);
        if (mcPlanIdx !== null) {
          setActiveCarouselIndex(mcPlanIdx);
        }
      } else if (isDiscordBotHostingPath(parts.pathname)) {
        const planIdx = parseDiscordBotPlanIndex(parts.pathname, parts.search);
        if (planIdx !== null) {
          setDiscordActiveIndex(planIdx);
        }
      } else if (isVpsHostingPath(parts.pathname)) {
        const catIdx = parseVpsCategoryIndex(parts.pathname, parts.search);
        if (catIdx !== null) {
          setVpsActiveIndex(catIdx);
        }
      }

      if (typeof window !== 'undefined') {
        const nextUrl = `${parts.pathname}${parts.search}${effectiveHash}`;
        if (
          normalizePath(window.location.pathname) !== parts.pathname ||
          window.location.search !== parts.search ||
          (effectiveHash && window.location.hash !== effectiveHash)
        ) {
          window.history.pushState({}, '', nextUrl);
        }
      }

      setLocationState({ pathname: parts.pathname, search: parts.search });

      if (options?.preserveScroll) {
        return;
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (effectiveHash) {
            const targetId = effectiveHash.replace(/^#/, '');
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({
                behavior: isReducedMotion ? 'auto' : 'smooth',
                block: 'start',
              });
              return;
            }
          }
          window.scrollTo({ top: 0, behavior: 'auto' });
        });
      });
    },
    [selectById, isReducedMotion]
  );

  const handleSelectTier = useCallback(
    (nextTier: MinecraftTierId) => {
      navigate(MINECRAFT_TIERS[nextTier].route, { preserveScroll: true });
    },
    [navigate]
  );

  const handleConfirmPlan = useCallback((planId: PlanetaryPlanId) => {
    setMcTestingCustomRamGb(null);
    setConfirmedPlanId(planId);
    setConfirmPulseKey((k) => k + 1);
  }, []);

  const handleTestingHoursChange = useCallback((hours: number) => {
    setMcTestingHours(clampTestingHours(hours));
  }, []);

  const handleTestingCustomRamChange = useCallback((ramGb: number | null) => {
    if (ramGb === null) {
      setMcTestingCustomRamGb(null);
      return;
    }
    setMcTestingCustomRamGb(clampTestingRamGb(ramGb));
    setConfirmPulseKey((k) => k + 1);
  }, []);

  const handleConfirmDiscordPlan = useCallback((planId: DiscordBotPlanId) => {
    setDiscordConfirmedPlanId(planId);
    setDiscordConfirmPulseKey((k) => k + 1);
  }, []);

  const renderRouteFallback = (
    <div
      className="flex min-h-screen items-center justify-center bg-[var(--bg-main)]"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[var(--text-primary)]" />
      </div>
    </div>
  );

  if (activeMinecraftTier) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <MinecraftHostingPage
          tierId={activeMinecraftTier}
          currentPath={pathname}
          activeCarouselIndex={activeCarouselIndex}
          onActiveCarouselIndexChange={setActiveCarouselIndex}
          confirmedPlanId={confirmedPlanId}
          onConfirmPlan={handleConfirmPlan}
          confirmPulseKey={confirmPulseKey}
          billingCycle={mcBillingCycle}
          onBillingCycleChange={setMcBillingCycle}
          testingHours={mcTestingHours}
          onTestingHoursChange={handleTestingHoursChange}
          testingCpuId={mcTestingCpu}
          onTestingCpuChange={setMcTestingCpu}
          testingCustomRamGb={mcTestingCustomRamGb}
          onTestingCustomRamChange={handleTestingCustomRamChange}
          onSelectTier={handleSelectTier}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  if (isDiscordBotRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <DiscordBotHostingPage
          currentPath={pathname}
          activeIndex={discordActiveIndex}
          onActiveIndexChange={setDiscordActiveIndex}
          confirmedPlanId={discordConfirmedPlanId}
          onConfirmPlan={handleConfirmDiscordPlan}
          confirmPulseKey={discordConfirmPulseKey}
          billingCycle={discordBillingCycle}
          onBillingCycleChange={setDiscordBillingCycle}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  if (isVpsRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <VPSHostingPage
          currentPath={pathname}
          activeIndex={vpsActiveIndex}
          onActiveIndexChange={setVpsActiveIndex}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  if (pathname === '/pay') {
    return (
      <Suspense fallback={renderRouteFallback}>
        <PayPage />
      </Suspense>
    );
  }

  if (isGamesRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <GameHostingPage
          slug={activeGameSlug}
          currentPath={pathname}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  if (isDdosRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <DdosProtectionPage currentPath={pathname} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isAboutRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <AboutPage currentPath="/about" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isAbuseRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <AbusePage currentPath="/abuse" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isCareersRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <CareersPage currentPath="/careers" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isTeamsRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <TeamsPage currentPath={pathname} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isContactRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <ContactPage currentPath={pathname} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isTermsRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <TermsOfServicePage currentPath="/terms-of-service" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isPrivacyRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <PrivacyPolicyPage currentPath="/privacy-policy" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isSlaRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <SlaPage currentPath="/sla" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isBillingRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <BillingPolicyPage currentPath="/billing-policy" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (isRefundRoute) {
    return (
      <Suspense fallback={renderRouteFallback}>
        <RefundPolicyPage currentPath="/refund-policy" onNavigate={navigate} />
      </Suspense>
    );
  }

  if (pathname === '/minecraft-hosting') {
    return (
      <Suspense fallback={renderRouteFallback}>
        <MinecraftHubPage currentPath={pathname} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (pathname === '/vds') {
    return (
      <Suspense fallback={renderRouteFallback}>
        <VdsPage currentPath={pathname} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (pathname === '/faq') {
    return (
      <Suspense fallback={renderRouteFallback}>
        <FaqPage currentPath={pathname} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (pathname === '/blog' || pathname.startsWith('/blog/')) {
    const slug = pathname.startsWith('/blog/') ? decodeURIComponent(pathname.slice('/blog/'.length)) : null;
    return (
      <Suspense fallback={renderRouteFallback}>
        <BlogPage currentPath={pathname} slug={slug} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (pathname === '/tools' || pathname.startsWith('/tools/')) {
    const toolSlug = pathname.startsWith('/tools/') ? decodeURIComponent(pathname.slice('/tools/'.length)) : null;
    return (
      <Suspense fallback={renderRouteFallback}>
        <ToolsPage currentPath={pathname} toolSlug={toolSlug} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (pathname === '/') {
    return <CinematicHero currentPath={pathname} onNavigate={navigate} />;
  }

  return (
    <Suspense fallback={renderRouteFallback}>
      <NotFoundPage currentPath={pathname} onNavigate={navigate} />
    </Suspense>
  );
}

const INTRO_SEEN_KEY = 'hypebite-intro-seen';

function shouldShowIntroLoader(): boolean {
  if (typeof window === 'undefined') return false;
  const path = normalizePath(window.location.pathname);
  if (path !== '/') return false;
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showIntroLoader, setShowIntroLoader] = useState<boolean>(
    shouldShowIntroLoader
  );
  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // sessionStorage unavailable
    }
    setShowIntroLoader(false);
  }, []);

  useEffect(() => {
    initAnalytics();
    return bindGlobalOutboundTracking();
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <DynamicThemeProvider services={HOSTING_SERVICES}>
          {showIntroLoader && <IntroLoader onComplete={handleIntroComplete} />}
          <HypebiteRouter />
          <ConsentBanner />
        </DynamicThemeProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
