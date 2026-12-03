import { useEffect, useState } from 'react';
import type { LanguageCode, PortfolioItem } from '../types';
import { withBase } from '../utils/paths';

interface CinemaPreviewPlayerProps {
  item: PortfolioItem;
  mode: 'card' | 'lightbox';
  lang: LanguageCode;
}

export function CinemaPreviewPlayer({ item, mode, lang }: CinemaPreviewPlayerProps) {
  const [frameTick, setFrameTick] = useState(0);

  useEffect(() => {
    if (item.kind !== 'video' || item.videoUrl || item.embedUrl) return;
    const id = window.setInterval(() => {
      setFrameTick((prev) => (prev + 1) % 240);
    }, 125);
    return () => window.clearInterval(id);
  }, [item.embedUrl, item.kind, item.videoUrl]);

  // 1. Archivo MP4 real conectado
  if (item.kind === 'video' && item.videoUrl) {
    return (
      <video
        src={item.videoUrl.startsWith('http') ? item.videoUrl : withBase(item.videoUrl)}
        poster={withBase(item.image)}
        autoPlay
        loop
        muted={mode === 'card'}
        controls={mode === 'lightbox'}
        playsInline
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  // 2. Embed real de YouTube / Vimeo en Lightbox
  if (item.kind === 'video' && item.embedUrl && mode === 'lightbox') {
    return (
      <iframe
        src={item.embedUrl}
        title={item.title}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }

  // 3. Fotografía o Reel Demo animado (listo para reemplazar MP4 / YouTube)
  const panOffset = item.kind === 'video' ? Math.sin(frameTick * 0.08) * 1.4 : 0;
  const scale = item.kind === 'video' ? 1.04 + Math.cos(frameTick * 0.06) * 0.015 : 1;
  const seconds = String(Math.floor(frameTick / 8) % 60).padStart(2, '0');
  const sub = String((frameTick * 3) % 24).padStart(2, '0');

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <img
        src={withBase(item.image)}
        alt={`${item.title} — ${item.artistOrClient}`}
        loading={mode === 'card' ? 'lazy' : 'eager'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale.toFixed(3)}) translate3d(${panOffset.toFixed(2)}%, 0, 0)`,
          transition: 'transform 0.25s linear',
        }}
      />

      {item.kind === 'video' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              mode === 'lightbox'
                ? 'radial-gradient(circle at center, transparent 45%, rgba(12,14,14,0.45) 100%)'
                : 'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 45%, rgba(0,0,0,0.42) 100%)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.06em',
              padding: '3px 7px',
              background: 'rgba(12, 14, 14, 0.82)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              color: '#ffffff',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#ff004d',
                opacity: frameTick % 8 < 4 ? 1 : 0.35,
              }}
            />
            <span>REC · 00:00:{seconds}:{sub}</span>
          </div>

          {mode === 'lightbox' && (
            <div
              style={{
                position: 'absolute',
                left: 14,
                bottom: 14,
                padding: '6px 10px',
                background: 'rgba(12, 14, 14, 0.85)',
                border: '1px solid #3ffbbf',
                color: '#3ffbbf',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.02em',
              }}
            >
              {lang === 'es'
                ? '[ PREVIEW REEL · LISTO PARA CONECTAR YOUTUBE / VIMEO / MP4 ]'
                : '[ REEL PREVIEW · READY TO LINK YOUTUBE / VIMEO / MP4 ]'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
