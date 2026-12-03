import { BracketButton } from '../components/BracketButton';
import { siteConfig } from '../config/siteConfig';
import type { LanguageCode, RouteKey } from '../types';
import { withBase } from '../utils/paths';

interface AboutPageProps {
  lang: LanguageCode;
  onNavigate: (route: RouteKey) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  return (
    <main className="editorial-page">
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#ff2c7d', marginBottom: 8 }}>
          [ {siteConfig.brand.fullName} · {siteConfig.brand.city.toUpperCase()} ]
        </div>
        <h1 className="typography-heading-bold">
          {lang === 'es' ? 'VISIÓN' : 'URBAN'}
          <br />
          {lang === 'es' ? 'URBANA' : 'CINEMA'}
        </h1>
      </div>

      <section className="editorial-grid-2" style={{ alignItems: 'start', marginBottom: 42 }}>
        <div style={{ border: '1px solid rgba(255,255,255,0.18)', overflow: 'hidden' }}>
          <img
            src={withBase('media/urban-04.jpg')}
            alt="IAN PRODUCTION Set de Rodaje Urbano en Chile"
            style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 className="typography-sub-heading-uppercase" style={{ fontSize: 22, margin: 0 }}>
            {lang === 'es'
              ? 'DIRECCIÓN AUDIOVISUAL Y FOTOGRAFÍA PARA LA NUEVA ESCENA MUSICAL DE CHILE'
              : 'DIRECTING & PHOTOGRAPHY BUILT FOR CHILE’S URBAN MUSIC MOVEMENT'}
          </h2>
          <p style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
            {lang === 'es'
              ? `${siteConfig.brand.fullName} nace para elevar el estándar visual del género urbano en Chile. Combinamos lenguaje cinematográfico, dirección de arte cruda y fotografía editorial para que cada lanzamiento —desde el teaser hasta el videoclip principal y la portada en Spotify— proyecte identidad y nivel internacional.`
              : `${siteConfig.brand.fullName} elevates the visual standard of urban music in Chile, pairing bold cinema framing, art direction and editorial stills so every drop carries international weight.`}
          </p>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#3ffbbf', marginBottom: 8 }}>
              [ {lang === 'es' ? 'FLUJO TÉCNICO & EQUIPAMIENTO' : 'TECHNICAL WORKFLOW & GEAR'} ]
            </div>
            <div className="ruled-row">
              <span>CÁMARA & SENSOR</span>
              <span className="ruled-row__muted">4K / 6K LOG &amp; RAW · 24FPS / 60FPS</span>
            </div>
            <div className="ruled-row">
              <span>ÓPTICA &amp; MOVIMIENTO</span>
              <span className="ruled-row__muted">CINE PRIMES · ANAMÓRFICOS · GIMBAL</span>
            </div>
            <div className="ruled-row">
              <span>ILUMINACIÓN</span>
              <span className="ruled-row__muted">TUBOS RGB · FLASH EDITORIAL · GELES</span>
            </div>
            <div className="ruled-row">
              <span>POSTPRODUCCIÓN</span>
              <span className="ruled-row__muted">EDICIÓN RITMO · COLOR DAVINCI · PORTADAS</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 14, paddingTop: 8 }}>
            <BracketButton
              label={lang === 'es' ? 'AGENDAR PROYECTO' : 'BOOK A SHOOT'}
              isCurrent
              onClick={() => onNavigate('agendar')}
            />
            <BracketButton
              label={lang === 'es' ? 'VER PORTAFOLIO' : 'VIEW WORK'}
              onClick={() => onNavigate('portafolio')}
            />
          </div>
        </div>
      </section>

      <section style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 22 }}>
        <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 12, opacity: 0.75 }}>
          [ {lang === 'es' ? 'ÁREAS & FORMATOS DE TRABAJO' : 'FOCUS AREAS & CREDITS'} ]
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {siteConfig.featuredCredits.map((credit) => (
            <span
              key={credit}
              style={{
                padding: '6px 10px',
                border: '1px solid rgba(255,255,255,0.24)',
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {credit}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
