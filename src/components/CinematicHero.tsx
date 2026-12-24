import { useCallback, useEffect, useRef, type FocusEvent } from 'react';
import { motion } from 'motion/react';
import type { ServiceCta } from '../config/services';
import { useHostingHeroContext } from './DynamicThemeProvider';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { Header } from './Header';
import { HeroBackground } from './HeroBackground';
import { HeroContent } from './HeroContent';
import { HostingServicesSection } from './HostingServicesSection';
import { MinecraftPlanPicker } from './MinecraftPlanPicker';
import { MoreGamesSection } from './MoreGamesSection';
import { ParticleLayer } from './ParticleLayer';
import { PlatformPerksSection } from './PlatformPerksSection';
import { ServiceCarousel } from './ServiceCarousel';
import { TrustpilotSupportSection } from './TrustpilotSupportSection';
import { VdsSection } from './VdsSection';
import { WhyHypebiteSection } from './WhyHypebiteSection';

export interface CinematicHeroProps {
  currentPath: string;
  onNavigate: (
    path: string,
    options?: { serviceId?: string; hash?: string; preserveScroll?: boolean }
  ) => void;
}

export function CinematicHero({
  currentPath,
  onNavigate,
}: CinematicHeroProps) {
  const {
    services,
    activeIndex,
    activeService,
    backgroundService,
    contentService,
    transitionPhase,
    transitionNonce,
    progress,
    isAutoplayActive,
    isTabHidden,
    isReducedMotion,
    selectIndex,
    next,
    prev,
    toggleManualPause,
    setHoverPaused,
    setFocusPaused,
  } = useHostingHeroContext();

  const interactiveRegionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable ||
          target.getAttribute('role') === 'region')
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        next();
      } else if (e.key === 'ArrowLeft') {
        prev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev]);

  const scrollToHomepageSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({
          behavior: isReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [isReducedMotion]
  );

  const navigateToServicePlans = useCallback(
    (serviceId: string) => {
      if (serviceId === 'minecraft') {
        onNavigate('/minecraft/budget', { hash: '#mc-configurator' });
        return;
      }
      if (serviceId === 'discord-bot') {
        onNavigate('/discord-bots', { hash: '#discord-configurator' });
        return;
      }
      if (serviceId === 'vps') {
        onNavigate('/vps', { hash: '#vps-configurator' });
        return;
      }
      const matchedService = services.find((s) => s.id === serviceId);
      if (matchedService && matchedService.catalog.route.startsWith('/games/')) {
        onNavigate(matchedService.catalog.route, { hash: '#game-plans' });
        return;
      }
      scrollToHomepageSection('more-games');
    },
    [onNavigate, scrollToHomepageSection, services]
  );

  const handleHeroCta = useCallback(
    (cta: ServiceCta, kind: 'primary' | 'secondary') => {
      if (kind === 'primary') {
        navigateToServicePlans(contentService.id);
        return;
      }
      if (cta.href === '#more-games') {
        scrollToHomepageSection('more-games');
        return;
      }
      scrollToHomepageSection('platform-perks');
    },
    [contentService.id, navigateToServicePlans, scrollToHomepageSection]
  );

  const handleFocusCapture = () => {
    setFocusPaused(true);
  };

  const handleBlurCapture = (e: FocusEvent<HTMLDivElement>) => {
    if (
      interactiveRegionRef.current &&
      !interactiveRegionRef.current.contains(e.relatedTarget as Node | null)
    ) {
      setFocusPaused(false);
    }
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#0b0c0f]">
      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onOpenActionModal={() => navigateToServicePlans(activeService.id)}
      />

      <section
        aria-label="Featured hosting services"
        className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-x-clip lg:min-h-screen"
      >
        <HeroBackground
          backgroundService={backgroundService}
          colorService={activeService}
          transitionNonce={transitionNonce}
          transitionPhase={transitionPhase}
          reducedMotion={isReducedMotion}
        />

        <ParticleLayer
          config={activeService.particles}
          serviceKey={activeService.id}
          paused={isTabHidden}
          reducedMotion={isReducedMotion}
        />

        <div
          ref={interactiveRegionRef}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pb-14 lg:pt-24"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 xl:gap-16">
            <HeroContent
              service={contentService}
              activeIndex={activeIndex}
              totalServices={services.length}
              reducedMotion={isReducedMotion}
              onCtaAction={handleHeroCta}
            />

            <motion.div
              initial={
                isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isReducedMotion ? 0.14 : 0.52,
                delay: isReducedMotion ? 0 : 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full lg:w-auto"
            >
              <ServiceCarousel
                services={services}
                activeIndex={activeIndex}
                progress={progress}
                isAutoplayActive={isAutoplayActive}
                reducedMotion={isReducedMotion}
                onSelectIndex={(idx) => selectIndex(idx)}
                onNext={next}
                onPrev={prev}
                onTogglePause={toggleManualPause}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <HostingServicesSection
        services={services}
        reducedMotion={isReducedMotion}
        onExploreService={(service) => navigateToServicePlans(service.id)}
      />

      <MoreGamesSection
        reducedMotion={isReducedMotion}
        onNavigate={onNavigate}
      />

      <VdsSection reducedMotion={isReducedMotion} />

      <WhyHypebiteSection reducedMotion={isReducedMotion} />

      <MinecraftPlanPicker
        reducedMotion={isReducedMotion}
        onSelectPlan={(tier, planId) =>
          onNavigate(`/minecraft/${tier}?plan=${planId}`, {
            serviceId: 'minecraft',
            hash: '#mc-configurator',
          })
        }
      />

      <PlatformPerksSection reducedMotion={isReducedMotion} />

      <TrustpilotSupportSection
        reducedMotion={isReducedMotion}
        onContactSupport={() => scrollToHomepageSection('reviews-and-support')}
      />

      <FaqSection
        reducedMotion={isReducedMotion}
        onContactSupport={() => scrollToHomepageSection('reviews-and-support')}
        onSelectService={(serviceId) => navigateToServicePlans(serviceId)}
      />

      <Footer
        reducedMotion={isReducedMotion}
        onSelectService={(serviceId) => navigateToServicePlans(serviceId)}
        onContactSupport={() => scrollToHomepageSection('reviews-and-support')}
        onNavigate={onNavigate}
      />
    </div>
  );
}
