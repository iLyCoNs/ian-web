import { useMemo, useState } from 'react';
import { CinemaPreviewPlayer } from '../components/CinemaPreviewPlayer';
import { FullScreenIcon, GalleryGridIcon } from '../components/Icons';
import type { LanguageCode, PortfolioItem, RouteKey } from '../types';

interface WorkPortfolioPageProps {
  items: PortfolioItem[];
  lang: LanguageCode;
  initialFilter?: 'all' | 'video' | 'photo';
  onOpenLightbox: (list: PortfolioItem[], index: number) => void;
  onNavigate: (route: RouteKey) => void;
}

export function WorkPortfolioPage({
  items,
  lang,
  initialFilter = 'all',
  onOpenLightbox,
  onNavigate,
}: WorkPortfolioPageProps) {
  const [filter, setFilter] = useState<'all' | 'video' | 'photo'>(initialFilter);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.kind === filter);
  }, [filter, items]);

  const titleLines =
    filter === 'video'
      ? lang === 'es'
        ? ['VIDEO', 'CLIPS']
        : ['MUSIC', 'VIDEOS']
      : filter === 'photo'
      ? lang === 'es'
        ? ['FOTO', 'GRAFÍA']
        : ['STILL', 'PHOTO']
      : lang === 'es'
      ? ['NUESTRO', 'TRABAJO']
      : ['OUR', 'WORK'];

  return (
    <main className="work-page is-light-surface">
      <div className="work-page__header">
        <h1 className="typography-heading-bold">
          {titleLines[0]}
          <br />
          {titleLines[1]}
        </h1>

        <div className="work-page__toolbar">
          <div className="work-page__tabs">
            <button
              type="button"
              className={`filter-pill-text ${filter === 'all' ? 'is-active' : ''}`}
              style={{ color: '#000' }}
              data-hover-text="ALL"
              onClick={() => setFilter('all')}
            >
              {lang === 'es' ? 'Todos (Foto + Video)' : 'All (Photo + Video)'}
            </button>
            <button
              type="button"
              className={`filter-pill-text ${filter === 'video' ? 'is-active' : ''}`}
              style={{ color: '#000' }}
              data-hover-text="VIDEOS"
              onClick={() => setFilter('video')}
            >
              {lang === 'es' ? 'Videoclips' : 'Music Videos'}
            </button>
            <button
              type="button"
              className={`filter-pill-text ${filter === 'photo' ? 'is-active' : ''}`}
              style={{ color: '#000' }}
              data-hover-text="PHOTOS"
              onClick={() => setFilter('photo')}
            >
              {lang === 'es' ? 'Fotografía' : 'Photography'}
            </button>
          </div>

          <div className="view-switcher">
            <button
              type="button"
              className="switcher-btn is-active"
              data-hover-text="GRID"
            >
              <GalleryGridIcon />
              <span>Gallery View</span>
            </button>
            <button
              type="button"
              className="switcher-btn"
              data-hover-text="FULL-SCREEN"
              onClick={() => onNavigate('locaciones')}
            >
              <FullScreenIcon />
              <span>Full-Screen</span>
            </button>
          </div>
        </div>
      </div>

      <section className="work-gallery" aria-label="Proyectos audiovisuales y fotografía">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="work-card"
            data-hover-text={item.kind === 'video' ? 'PLAY REEL' : 'VER FOTO'}
            onClick={() => onOpenLightbox(visibleItems, idx)}
          >
            <div className="work-card__media">
              <CinemaPreviewPlayer item={item} mode="card" lang={lang} />
            </div>

            <div className="work-card__title typography-sub-heading-uppercase blend-difference">
              {item.title}
            </div>

            <div className="work-card__footer">
              <span>
                {item.artistOrClient} · {item.locationRegion.toUpperCase()}
              </span>
              <span className={`work-card__type-chip ${item.kind === 'video' ? 'is-video' : ''}`}>
                {item.kind === 'video'
                  ? item.embedUrl
                    ? `▶ ${item.duration ?? 'VIDEO'} · YOUTUBE`
                    : `▶ ${item.duration ?? 'REEL'} · VIDEO`
                  : 'FOTOGRAFÍA'}
              </span>
            </div>
          </button>
        ))}
      </section>
    </main>
  );
}
