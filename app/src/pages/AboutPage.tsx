import { BracketButton } from '../components/BracketButton';
import { SbdEmblem } from '../components/SbdEmblem';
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
      <div style={{ marginBottom: 32, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#ff2c7d', marginBottom: 8 }}>
            [ {siteConfig.brand.fullName} · {siteConfig.brand.subtitle.toUpperCase()} · CEO {siteConfig.brand.ceoHandle.toUpperCase()} ]
          </div>
          <h1 className="typography-heading-bold">
            {lang === 'es' ? 'VISIÓN' : 'ARTIST'}
            <br />
            {lang === 'es' ? 'URBANA' : 'VISUALS'}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <SbdEmblem size={68} />
          <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.35, textTransform: 'uppercase' }}>
            <div style={{ color: '#3ffbbf' }}>@SHOTBYDOLCEE</div>
            <div style={{ opacity: 0.92 }}>PHOTOGRAPHY &amp; VISUAL PRODUCTION</div>
            <div style={{ opacity: 0.78 }}>{siteConfig.brand.city}</div>
          </div>
        </div>
      </div>

      <section className="editorial-grid-2" style={{ alignItems: 'start', marginBottom: 42 }}>
        <div style={{ border: '1px solid rgba(255,255,255,0.18)', overflow: 'hidden' }}>
          <img
            src={withBase('media/urban-04.jpg')}
            alt="SHOTBYDOLCEE — Photography & Visual Production · Set A.V.N. Session en Chile"
            style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 className="typography-sub-heading-uppercase" style={{ fontSize: 22, margin: 0 }}>
            {lang === 'es'
              ? 'PHOTOGRAPHY & VISUAL PRODUCTION · IMPULSANDO LA ESCENA URBANA DESDE PUERTO MONTT A TODO CHILE'
              : 'PHOTOGRAPHY & VISUAL PRODUCTION · ARTIST-FOCUSED VISUALS FROM PUERTO MONTT TO ALL OF CHILE'}
          </h2>
          <p style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.86, margin: 0 }}>
            {lang === 'es'
              ? `${siteConfig.brand.fullName} (@shotbydolcee) desarrolla dirección de videoclips, sesiones en vivo y fotografía editorial enfocada en el artista. Co-impulsor del proyecto audiovisual A.V.N. SESSION junto a @moby.og para proyectar el talento urbano de Puerto Montt y la Región de Los Lagos hacia toda la escena nacional.`
              : `${siteConfig.brand.fullName} (@shotbydolcee) specializes in artist-focused music videos, live sessions and editorial street photography. Co-creator of A.V.N. SESSION with @moby.og, propelling urban music from Puerto Montt & Los Lagos across Chile.`}
          </p>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#3ffbbf', marginBottom: 8 }}>
              [ {lang === 'es' ? 'PILARES DE PRODUCCIÓN & EQUIPAMIENTO' : 'PRODUCTION WORKFLOW & GEAR'} ]
            </div>
            <div className="ruled-row">
              <span>PROYECTO INSIGNIA</span>
              <span className="ruled-row__muted">A.V.N. SESSION · SESIONES &amp; ENTREVISTAS</span>
            </div>
            <div className="ruled-row">
              <span>VIDEOCLIPS &amp; REELS</span>
              <span className="ruled-row__muted">ESTUDIO OSCURO · CALLE · ANAMÓRFICO</span>
            </div>
            <div className="ruled-row">
              <span>FOTOGRAFÍA &amp; FLASH</span>
              <span className="ruled-row__muted">FLASH NOCTURNO · SPOTLIGHT · DARK BEAUTY</span>
            </div>
            <div className="ruled-row">
              <span>COBERTURA LIVE</span>
              <span className="ruled-row__muted">CLUBS · WIZARD PARTY · BANDERAP BATTLES</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 8 }}>
            <BracketButton
              label={lang === 'es' ? 'AGENDAR PROYECTO' : 'BOOK A SHOOT'}
              isCurrent
              onClick={() => onNavigate('agendar')}
            />
            <BracketButton
              label={lang === 'es' ? 'VER VIDEOCLIPS & FOTOS' : 'VIEW PORTFOLIO'}
              onClick={() => onNavigate('portafolio')}
            />
          </div>
        </div>
      </section>

      <section style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 22 }}>
        <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 12, opacity: 0.78 }}>
          [ {lang === 'es' ? 'ARTISTAS, SESIONES Y COLABORACIONES (@SHOTBYDOLCEE)' : 'FEATURED ARTISTS, SESSIONS & COLLABS (@SHOTBYDOLCEE)'} ]
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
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
