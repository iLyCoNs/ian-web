import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import type { LanguageCode, RouteKey } from '../types';
import { routeToUrl } from '../utils/paths';
import { BracketButton } from './BracketButton';
import { BrandLogo } from './BrandLogo';
import { SbdEmblem } from './SbdEmblem';

interface HeaderProps {
  currentRoute: RouteKey;
  isLightHeader: boolean;
  lang: LanguageCode;
  onToggleLang: () => void;
  onNavigate: (route: RouteKey) => void;
}

export function Header({
  currentRoute,
  isLightHeader,
  lang,
  onToggleLang,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLElement>, route: RouteKey) => {
    e.preventDefault();
    setMobileOpen(false);
    setDropdownOpen(false);
    onNavigate(route);
  };

  const labels =
    lang === 'es'
      ? {
          portfolio: 'PORTAFOLIO',
          videos: 'Videoclips',
          photos: 'Fotografía',
          allWork: 'Todo el Archivo',
          locations: 'LOCACIONES',
          services: 'SERVICIOS',
          about: 'SOBRE MÍ',
          book: 'AGENDAR',
          contact: 'CONTACTO',
          langCode: 'ES',
        }
      : {
          portfolio: 'WORK',
          videos: 'Music Videos',
          photos: 'Photography',
          allWork: 'All Projects',
          locations: 'LOCATIONS',
          services: 'SERVICES',
          about: 'ABOUT',
          book: 'BOOKING',
          contact: 'CONTACT',
          langCode: 'EN',
        };

  const isPortfolioActive =
    currentRoute === 'portafolio' || currentRoute === 'videoclips' || currentRoute === 'fotografia';

  return (
    <>
      <header className={`site-header ${isLightHeader ? 'is-light-page' : ''} ${scrolled ? 'is-scrolled' : ''}`.trim()}>
        <a
          href={routeToUrl('home')}
          className="site-header__logo-link"
          data-hover-text="HOME"
          onClick={(e) => handleLink(e, 'home')}
        >
          <SbdEmblem size={34} className="site-header__sbd-badge" />
          <BrandLogo />
        </a>

        <nav className="site-header__nav" aria-label="Navegación principal">
          <div className="site-header__nav-group">
            <div
              className={`header-dropdown ${dropdownOpen ? 'is-open' : ''}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <BracketButton
                label={labels.portfolio}
                isCurrent={isPortfolioActive}
                href={routeToUrl('portafolio')}
                ariaExpanded={dropdownOpen}
                onClick={(e) => handleLink(e, 'portafolio')}
              />
              <div className="header-dropdown__menu">
                <BracketButton
                  label={labels.videos}
                  isCurrent={currentRoute === 'videoclips'}
                  href={routeToUrl('videoclips')}
                  onClick={(e) => handleLink(e, 'videoclips')}
                />
                <BracketButton
                  label={labels.photos}
                  isCurrent={currentRoute === 'fotografia'}
                  href={routeToUrl('fotografia')}
                  onClick={(e) => handleLink(e, 'fotografia')}
                />
                <BracketButton
                  label={labels.allWork}
                  isCurrent={currentRoute === 'portafolio'}
                  href={routeToUrl('portafolio')}
                  onClick={(e) => handleLink(e, 'portafolio')}
                />
              </div>
            </div>

            <BracketButton
              label={labels.locations}
              isCurrent={currentRoute === 'locaciones' || currentRoute === 'home'}
              href={routeToUrl('locaciones')}
              onClick={(e) => handleLink(e, 'locaciones')}
            />

            <BracketButton
              label={labels.services}
              isCurrent={currentRoute === 'servicios'}
              href={routeToUrl('servicios')}
              onClick={(e) => handleLink(e, 'servicios')}
            />

            <BracketButton
              label={labels.about}
              isCurrent={currentRoute === 'sobre-mi'}
              href={routeToUrl('sobre-mi')}
              onClick={(e) => handleLink(e, 'sobre-mi')}
            />
          </div>

          <div className="site-header__nav-group site-header__nav-group--right">
            <BracketButton
              label={labels.langCode}
              cursorText={lang === 'es' ? 'SWITCH EN' : 'CAMBIAR ES'}
              onClick={onToggleLang}
            />
            <BracketButton
              label={labels.book}
              isCurrent={currentRoute === 'agendar'}
              href={routeToUrl('agendar')}
              onClick={(e) => handleLink(e, 'agendar')}
            />
            <BracketButton
              label={labels.contact}
              isCurrent={currentRoute === 'contacto'}
              href={routeToUrl('contacto')}
              onClick={(e) => handleLink(e, 'contacto')}
            />
          </div>
        </nav>

        <button
          type="button"
          className="site-header__mobile-toggle"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
        >
          <span>[</span>
          <span>MENU</span>
          <span>]</span>
        </button>
      </header>

      <div className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mobile-menu__top">
          <a
            href={routeToUrl('home')}
            onClick={(e) => handleLink(e, 'home')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
          >
            <SbdEmblem size={32} />
            <BrandLogo />
          </a>
          <BracketButton label={lang === 'es' ? 'CERRAR' : 'CLOSE'} onClick={() => setMobileOpen(false)} />
        </div>

        <div className="mobile-menu__links">
          <button
            type="button"
            className={`mobile-menu__link ${currentRoute === 'home' || currentRoute === 'locaciones' ? 'is-current' : ''}`}
            onClick={(e) => handleLink(e, 'locaciones')}
          >
            [ {labels.locations} ]
          </button>

          <button
            type="button"
            className={`mobile-menu__link ${isPortfolioActive ? 'is-current' : ''}`}
            onClick={(e) => handleLink(e, 'portafolio')}
          >
            [ {labels.portfolio} ]
          </button>
          <div className="mobile-menu__sublinks">
            <a href={routeToUrl('videoclips')} onClick={(e) => handleLink(e, 'videoclips')}>
              [ {labels.videos} ]
            </a>
            <a href={routeToUrl('fotografia')} onClick={(e) => handleLink(e, 'fotografia')}>
              [ {labels.photos} ]
            </a>
          </div>

          <button
            type="button"
            className={`mobile-menu__link ${currentRoute === 'servicios' ? 'is-current' : ''}`}
            onClick={(e) => handleLink(e, 'servicios')}
          >
            [ {labels.services} ]
          </button>
          <button
            type="button"
            className={`mobile-menu__link ${currentRoute === 'sobre-mi' ? 'is-current' : ''}`}
            onClick={(e) => handleLink(e, 'sobre-mi')}
          >
            [ {labels.about} ]
          </button>
          <button
            type="button"
            className={`mobile-menu__link ${currentRoute === 'agendar' ? 'is-current' : ''}`}
            onClick={(e) => handleLink(e, 'agendar')}
          >
            [ {labels.book} ]
          </button>
          <button
            type="button"
            className={`mobile-menu__link ${currentRoute === 'contacto' ? 'is-current' : ''}`}
            onClick={(e) => handleLink(e, 'contacto')}
          >
            [ {labels.contact} ]
          </button>
        </div>

        <div className="mobile-menu__footer">
          <div>
            <div>{siteConfig.brand.city}</div>
            <div>{siteConfig.contact.primaryEmail}</div>
          </div>
          <BracketButton label={lang === 'es' ? 'CAMBIAR A EN' : 'SWITCH TO ES'} onClick={onToggleLang} />
        </div>
      </div>
    </>
  );
}
