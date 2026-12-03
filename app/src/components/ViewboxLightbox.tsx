import { useEffect } from 'react';
import type { LanguageCode, PortfolioItem, RouteKey } from '../types';
import { BracketButton } from './BracketButton';
import { CinemaPreviewPlayer } from './CinemaPreviewPlayer';

interface ViewboxLightboxProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onNavigate: (route: RouteKey, presetServiceId?: string) => void;
  lang: LanguageCode;
}

export function ViewboxLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onNavigate,
  lang,
}: ViewboxLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isOpen, items.length, onChangeIndex, onClose]);

  if (!isOpen || !item || activeIndex === null) return null;

  const counterCurrent = String(activeIndex + 1).padStart(2, '0');
  const counterTotal = String(items.length).padStart(2, '0');

  return (
    <div className="viewbox-lightbox" role="dialog" aria-modal="true" aria-label={item.title}>
      <div
        className="viewbox-lightbox__backdrop"
        data-hover-text="CLOSE"
        onClick={onClose}
      />

      <div className="viewbox-lightbox__top">
        <BracketButton
          label={lang === 'es' ? 'CERRAR' : 'CLOSE'}
          cursorText="CLOSE"
          onClick={onClose}
        />
        <div className="viewbox-lightbox__counter">
          [ {counterCurrent} / {counterTotal} ]
        </div>
        <BracketButton
          label={lang === 'es' ? 'AGENDAR SIMILAR' : 'BOOK SIMILAR'}
          cursorText="BOOK"
          onClick={() => {
            onClose();
            onNavigate('agendar', item.kind === 'video' ? 'pack-videoclip-full' : 'pack-photo-editorial');
          }}
        />
      </div>

      <div className="viewbox-lightbox__stage">
        <div className="viewbox-lightbox__media-wrap">
          <CinemaPreviewPlayer item={item} mode="lightbox" lang={lang} />
        </div>

        <div className="viewbox-lightbox__meta">
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>
              {item.title} — <span className="typography-body-light">{item.artistOrClient}</span>
            </div>
            <div style={{ opacity: 0.78, fontSize: 11, marginTop: 4 }}>
              {lang === 'es' ? item.descriptionEs : item.descriptionEn}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 11, opacity: 0.9, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
            <div>{item.formatTag}</div>
            <div>
              {item.locationRegion.toUpperCase()}, CHILE · {item.cameraSpec}
            </div>
            {item.externalPostUrl && (
              <a
                href={item.externalPostUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-brackets=""
                data-hover-text="OPEN"
                style={{ color: '#3ffbbf', fontWeight: 700 }}
              >
                <span className="bracket-mark">[</span>
                <span className="bracket-label">
                  {item.embedUrl
                    ? lang === 'es'
                      ? 'VER EN YOUTUBE'
                      : 'WATCH ON YOUTUBE'
                    : lang === 'es'
                    ? 'VER ORIGINAL EN IG'
                    : 'VIEW ON INSTAGRAM'}
                </span>
                <span className="bracket-mark">]</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="viewbox-lightbox__bottom">
        <BracketButton
          label="PREV"
          cursorText="PREV"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
        />
        <BracketButton
          label="NEXT"
          cursorText="NEXT"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
        />
      </div>
    </div>
  );
}
