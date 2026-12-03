import { BracketButton } from '../components/BracketButton';
import { buildWhatsappUrl, siteConfig } from '../config/siteConfig';
import type { LanguageCode, RouteKey } from '../types';

interface ContactPageProps {
  lang: LanguageCode;
  onNavigate: (route: RouteKey) => void;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const whatsappQuickUrl = buildWhatsappUrl(
    `Hola ${siteConfig.brand.fullName}, quiero cotizar un proyecto de foto/video.`
  );

  return (
    <main className="lava-page">
      {/* Exact animated crimson-magenta lava backdrop + crosshair intersection pins */}
      <div className="lava-bg" aria-hidden="true">
        <div className="lava-blob lava-blob--1" />
        <div className="lava-blob lava-blob--2" />
        <div className="lava-blob lava-blob--3" />
      </div>

      <div className="crosshair-grid-line-h" aria-hidden="true" />
      <div className="crosshair-grid-line-v" aria-hidden="true" />
      <div className="crosshair-pin" style={{ left: 10, top: 'calc(31% - 2px)' }} aria-hidden="true" />
      <div className="crosshair-pin" style={{ left: '50%', top: 'calc(31% - 2px)' }} aria-hidden="true" />
      <div className="crosshair-pin" style={{ right: 10, top: 'calc(31% - 2px)' }} aria-hidden="true" />

      {/* Top Grid: Right column ruled Chile locations */}
      <div className="contact-content">
        <div />
        <div>
          {siteConfig.locations.map((loc) => (
            <div className="ruled-row" key={loc.regionLabel}>
              <span>{loc.regionLabel}</span>
              <span className="ruled-row__muted" style={{ textAlign: 'right' }}>
                {loc.detail}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mid Grid: Producer statement left + Numbered Socials & White Mail Bars right */}
      <div className="contact-content" style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 460 }}>
          <div className="typography-sub-heading-uppercase" style={{ fontSize: 13 }}>
            {lang === 'es' ? 'HABLA DIRECTO CON DIRECCIÓN' : 'TALK DIRECTLY TO THE DIRECTOR'}
            <br />
            {lang === 'es'
              ? 'CADA PROYECTO ES ATENDIDO CON '
              : 'EVERY SHOOT HANDLED WITH '}
            <span className="typography-body-light">
              {lang === 'es' ? 'DIRECCIÓN CREATIVA REAL' : 'EXECUTIVE CREATIVE DIRECTION'}
            </span>
          </div>

          <div className="typography-sub-heading-uppercase" style={{ fontSize: 13 }}>
            {lang === 'es' ? siteConfig.contact.responseSlaEs : siteConfig.contact.responseSlaEn}
            <br />
            {lang === 'es' ? 'ASESORÍA EN LOCACIÓN Y EQUIPO ' : 'LOCATION & GEAR GUIDANCE '}
            <span className="typography-body-light">
              {lang === 'es' ? 'DESDE EL DÍA UNO' : 'FROM DAY ONE'}
            </span>
          </div>

          <div style={{ paddingTop: 6 }}>
            <BracketButton
              label={lang === 'es' ? 'IR A AGENDAMIENTO INTERACTIVO' : 'OPEN BOOKING FORM'}
              cursorText="BOOK"
              onClick={() => onNavigate('agendar')}
            />
          </div>
        </div>

        <div>
          {siteConfig.socials.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ruled-row"
              data-hover-text="OPEN"
            >
              <span className="ruled-row__muted">{soc.index}</span>
              <span>{soc.label}</span>
            </a>
          ))}

          <a
            href={`mailto:${siteConfig.contact.primaryEmail}`}
            className="contact-email-bar"
            data-hover-text="MAIL"
          >
            <span>■ {siteConfig.contact.primaryEmail}</span>
            <span>→</span>
          </a>

          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-email-bar"
            data-hover-text="WHATSAPP"
          >
            <span>■ WHATSAPP // {siteConfig.contact.whatsappDisplay}</span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* Bottom mint-green ® badge + giant mint-green H1 matching reference */}
      <div className="contact-bottom">
        <div className="contact-mint-r" aria-hidden="true">
          R
        </div>

        <h1 className="typography-heading-bold contact-hero-mint">
          {lang === 'es' ? 'NO TE GUARDES NADA' : 'DON’T HOLD BACK'}
          <br />
          {lang === 'es' ? 'TU MEJOR PROYECTO EMPIEZA' : 'THE BEST WORK STARTS'}
          <br />
          {lang === 'es' ? 'CON UN ' : 'WITH '}
          <span className="typography-body-light">{lang === 'es' ? 'HOLA' : 'HELLO'}</span>
        </h1>
      </div>
    </main>
  );
}
