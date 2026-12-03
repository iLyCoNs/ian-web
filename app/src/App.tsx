import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Header } from './components/Header';
import { ViewboxLightbox } from './components/ViewboxLightbox';
import { ViewfinderCursor } from './components/ViewfinderCursor';
import { portfolioItems } from './data/portfolio';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LocationsShowcasePage } from './pages/LocationsShowcasePage';
import { ServicesBookingPage } from './pages/ServicesBookingPage';
import { WorkPortfolioPage } from './pages/WorkPortfolioPage';
import type { LanguageCode, PortfolioItem, RouteKey } from './types';
import { resolveRouteFromLocation, routeToUrl } from './utils/paths';

const ROUTE_TITLES: Record<RouteKey, { es: string; en: string }> = {
  home: {
    es: 'IAN PRODUCTION × ShotByDolcee — Videoclips & Fotografía Urbana en Chile',
    en: 'IAN PRODUCTION × ShotByDolcee — Urban Music Videos & Photography Chile',
  },
  locaciones: {
    es: 'Locaciones y Sets en Chile | IAN PRODUCTION × @shotbydolcee',
    en: 'Locations & Sets in Chile | IAN PRODUCTION × @shotbydolcee',
  },
  portafolio: {
    es: 'Portafolio A.V.N. Session & Foto | IAN PRODUCTION × @shotbydolcee',
    en: 'Portfolio A.V.N. Session & Photo | IAN PRODUCTION × @shotbydolcee',
  },
  videoclips: {
    es: 'Videoclips & A.V.N. Session | IAN PRODUCTION × @shotbydolcee',
    en: 'Music Videos & A.V.N. Session | IAN PRODUCTION × @shotbydolcee',
  },
  fotografia: {
    es: 'Fotografía Urbana y Cover Arts | IAN PRODUCTION × @shotbydolcee',
    en: 'Urban Photography & Cover Art | IAN PRODUCTION × @shotbydolcee',
  },
  servicios: {
    es: 'Servicios y Packs de Rodaje | IAN PRODUCTION × @shotbydolcee',
    en: 'Production Services & Packages | IAN PRODUCTION × @shotbydolcee',
  },
  'sobre-mi': {
    es: 'Sobre ShotByDolcee | IAN PRODUCTION Puerto Montt & Chile',
    en: 'About ShotByDolcee | IAN PRODUCTION Puerto Montt & Chile',
  },
  agendar: {
    es: 'Agendar Rodaje o Sesión | IAN PRODUCTION × @shotbydolcee',
    en: 'Book a Shoot or Session | IAN PRODUCTION × @shotbydolcee',
  },
  contacto: {
    es: 'Contacto Directo @shotbydolcee | IAN PRODUCTION — Puerto Montt, Chile',
    en: 'Contact @shotbydolcee | IAN PRODUCTION — Puerto Montt, Chile',
  },
};

export function App() {
  const [route, setRoute] = useState<RouteKey>(() => resolveRouteFromLocation());
  const [lang, setLang] = useState<LanguageCode>('es');
  const [showcaseMode, setShowcaseMode] = useState<'fullscreen' | 'gallery'>('fullscreen');
  const [presetServiceId, setPresetServiceId] = useState<string | undefined>(undefined);
  const [lightboxState, setLightboxState] = useState<{
    items: PortfolioItem[];
    index: number | null;
  }>({ items: portfolioItems, index: null });

  const fullscreenStageRef = useRef<HTMLDivElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route][lang];
    document.documentElement.lang = lang === 'es' ? 'es-CL' : 'en';
  }, [lang, route]);

  const navigateWithCurtain = useCallback(
    (nextRoute: RouteKey, serviceId?: string) => {
      if (serviceId) setPresetServiceId(serviceId);
      if (nextRoute === route && !serviceId) return;

      const bars = curtainRef.current?.querySelectorAll('.page-transition__bar');
      if (!bars || bars.length === 0 || isTransitioningRef.current) {
        window.history.pushState({}, '', routeToUrl(nextRoute));
        setRoute(nextRoute);
        window.scrollTo({ top: 0 });
        return;
      }

      isTransitioningRef.current = true;
      const tl = gsap.timeline({
        onComplete: () => {
          isTransitioningRef.current = false;
        },
      });

      tl.set(bars, { transformOrigin: 'bottom' })
        .to(bars, {
          scaleY: 1,
          duration: 0.28,
          stagger: 0.035,
          ease: 'power3.inOut',
        })
        .add(() => {
          window.history.pushState({}, '', routeToUrl(nextRoute));
          setRoute(nextRoute);
          if (nextRoute === 'home' || nextRoute === 'locaciones') {
            setShowcaseMode('fullscreen');
          }
          window.scrollTo({ top: 0 });
        })
        .set(bars, { transformOrigin: 'top' })
        .to(bars, {
          scaleY: 0,
          duration: 0.34,
          stagger: 0.035,
          ease: 'power3.out',
        });
    },
    [route]
  );

  const isShowcaseRoute = route === 'home' || route === 'locaciones';
  const isLightHeader =
    route === 'portafolio' ||
    route === 'videoclips' ||
    route === 'fotografia' ||
    (isShowcaseRoute && showcaseMode === 'gallery');

  const enableHoldLens = isShowcaseRoute && showcaseMode === 'fullscreen' && lightboxState.index === null;

  return (
    <>
      <Header
        currentRoute={route}
        isLightHeader={isLightHeader}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        onNavigate={(r) => navigateWithCurtain(r)}
      />

      {isShowcaseRoute && (
        <LocationsShowcasePage
          key={route}
          items={portfolioItems}
          lang={lang}
          initialMode={showcaseMode}
          onViewModeChange={setShowcaseMode}
          onOpenLightbox={(items, index) => setLightboxState({ items, index })}
          onNavigate={(r) => navigateWithCurtain(r)}
          stageRef={fullscreenStageRef}
          headlineEs={route === 'locaciones' ? ['NUESTRAS', 'LOCACIONES'] : ['FOTOS &', 'VIDEOS']}
          headlineEn={route === 'locaciones' ? ['OUR', 'LOCATIONS'] : ['PHOTO &', 'CINEMA']}
        />
      )}

      {(route === 'portafolio' || route === 'videoclips' || route === 'fotografia') && (
        <WorkPortfolioPage
          key={route}
          items={portfolioItems}
          lang={lang}
          initialFilter={
            route === 'videoclips' ? 'video' : route === 'fotografia' ? 'photo' : 'all'
          }
          onOpenLightbox={(items, index) => setLightboxState({ items, index })}
          onNavigate={(r) => navigateWithCurtain(r)}
        />
      )}

      {(route === 'servicios' || route === 'agendar') && (
        <ServicesBookingPage
          lang={lang}
          mode={route}
          presetServiceId={presetServiceId}
        />
      )}

      {route === 'sobre-mi' && (
        <AboutPage lang={lang} onNavigate={(r) => navigateWithCurtain(r)} />
      )}

      {route === 'contacto' && (
        <ContactPage lang={lang} onNavigate={(r) => navigateWithCurtain(r)} />
      )}

      <ViewboxLightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(next) => setLightboxState((prev) => ({ ...prev, index: next }))}
        onNavigate={navigateWithCurtain}
        lang={lang}
      />

      <ViewfinderCursor
        holdTargetRef={fullscreenStageRef}
        enableHoldLens={enableHoldLens}
      />

      <div className="page-transition" ref={curtainRef} aria-hidden="true">
        <div className="page-transition__bar" />
        <div className="page-transition__bar" />
        <div className="page-transition__bar" />
        <div className="page-transition__bar" />
        <div className="page-transition__bar" />
      </div>
    </>
  );
}
