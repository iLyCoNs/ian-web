import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { BracketButton } from '../components/BracketButton';
import { ExpandTileIcon, FullScreenIcon, GalleryGridIcon } from '../components/Icons';
import { PortfolioImage } from '../components/PortfolioImage';
import { ThreeBackdropCanvas } from '../components/ThreeBackdropCanvas';
import type { LanguageCode, PortfolioItem, RouteKey } from '../types';
import { withBase } from '../utils/paths';

type FilterKind = 'all' | 'video' | 'photo';
type ViewMode = 'fullscreen' | 'gallery';

interface LocationsShowcasePageProps {
  items: PortfolioItem[];
  lang: LanguageCode;
  initialMode?: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onOpenLightbox: (list: PortfolioItem[], index: number) => void;
  onNavigate: (route: RouteKey) => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
  headlineEs?: [string, string];
  headlineEn?: [string, string];
}

function getSideCountForWidth(w: number): number {
  if (w <= 700) return 1;
  if (w <= 900) return 2;
  if (w <= 1200) return 3;
  if (w <= 1500) return 4;
  return 5;
}

export function LocationsShowcasePage({
  items,
  lang,
  initialMode = 'fullscreen',
  onViewModeChange,
  onOpenLightbox,
  onNavigate,
  stageRef,
  headlineEs = ['FOTOS &', 'VIDEOS'],
  headlineEn = ['PHOTO &', 'CINEMA'],
}: LocationsShowcasePageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>(initialMode);
  const [filter, setFilter] = useState<FilterKind>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [sideCount, setSideCount] = useState(() =>
    typeof window !== 'undefined' ? getSideCountForWidth(window.innerWidth) : 4
  );

  const leftInnerRef = useRef<HTMLDivElement | null>(null);
  const centerInnerRef = useRef<HTMLDivElement | null>(null);
  const rightInnerRef = useRef<HTMLDivElement | null>(null);
  const leftSideBoxRef = useRef<HTMLDivElement | null>(null);
  const galleryGridRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);
  const prevSlideSignatureRef = useRef<string>('');

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.kind === filter);
  }, [filter, items]);

  const safeActiveIndex = filteredItems.length > 0 ? activeIndex % filteredItems.length : 0;
  const activeItem = filteredItems[safeActiveIndex] ?? items[0];

  // Build circular buffer so left/center/right synchronized tracks never run out of slides
  const { repeatedSlides, anchorOffset } = useMemo(() => {
    const n = Math.max(filteredItems.length, 1);
    const copies = n < 6 ? 5 : 3;
    const list: { item: PortfolioItem; originalIndex: number; key: string }[] = [];
    for (let c = 0; c < copies; c++) {
      for (let i = 0; i < n; i++) {
        const item = filteredItems[i];
        list.push({ item, originalIndex: i, key: `${c}-${item.id}-${i}` });
      }
    }
    return { repeatedSlides: list, anchorOffset: Math.floor(copies / 2) * n };
  }, [filteredItems]);

  const changeViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    onViewModeChange(mode);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const onResize = () => setSideCount(getSideCountForWidth(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Sync GSAP 3-panel carousel tracks whenever activeIndex, filter or viewport changes
  useEffect(() => {
    if (viewMode !== 'fullscreen' || filteredItems.length === 0) return;

    const sideBoxWidth = leftSideBoxRef.current?.clientWidth ?? 0;
    const singleSlidePx = sideBoxWidth > 0 ? sideBoxWidth / sideCount : 150;
    const centerAnchor = anchorOffset + safeActiveIndex;

    const leftTargetX = -((centerAnchor - sideCount) * singleSlidePx);
    const rightTargetX = -((centerAnchor + 1) * singleSlidePx);
    const centerTargetPct = -(centerAnchor * 100);

    const contextSignature = `${viewMode}:${filter}:${sideCount}`;
    const shouldAnimate = prevSlideSignatureRef.current === contextSignature;
    prevSlideSignatureRef.current = contextSignature;

    const applyPosition = (
      el: HTMLDivElement | null,
      vars: gsap.TweenVars
    ) => {
      if (!el) return;
      if (shouldAnimate) {
        gsap.to(el, { ...vars, duration: 0.62, ease: 'power3.out', overwrite: 'auto' });
      } else {
        gsap.set(el, vars);
      }
    };

    applyPosition(leftInnerRef.current, { x: leftTargetX });
    applyPosition(rightInnerRef.current, { x: rightTargetX });
    applyPosition(centerInnerRef.current, { xPercent: centerTargetPct });
  }, [anchorOffset, filter, filteredItems.length, safeActiveIndex, sideCount, viewMode]);

  // Keyboard navigation in Full-Screen mode
  useEffect(() => {
    if (viewMode !== 'fullscreen' || filteredItems.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filteredItems.length, viewMode]);

  // Smooth scroll + vertical parallax in Gallery View
  useEffect(() => {
    if (viewMode !== 'gallery') return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let rafId = 0;

    const updateParallax = () => {
      const grid = galleryGridRef.current;
      if (!grid) return;
      const tiles = grid.querySelectorAll<HTMLElement>('.bento-tile');
      const vh = window.innerHeight || 900;
      tiles.forEach((tile) => {
        const rect = tile.getBoundingClientRect();
        const centerProgress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const offsetPx = Math.max(-28, Math.min(28, centerProgress * -26));
        tile.style.setProperty('--gallery-parallax-offset', `${offsetPx.toFixed(1)}px`);
      });
    };

    const raf = (time: number) => {
      lenis.raf(time);
      updateParallax();
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [viewMode, filter]);

  const stepSlide = (delta: number) => {
    if (filteredItems.length === 0) return;
    setActiveIndex((prev) => (prev + delta + filteredItems.length) % filteredItems.length);
  };

  const handleStripWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(dominant) > 12) {
      wheelLockRef.current = now;
      stepSlide(dominant > 0 ? 1 : -1);
    }
  };

  const handleFilterChange = (next: FilterKind) => {
    setFilter(next);
    setActiveIndex(0);
  };

  const subtitleCategory =
    filter === 'video'
      ? lang === 'es'
        ? 'VIDEOCLIPS'
        : 'MUSIC VIDEOS'
      : filter === 'photo'
      ? lang === 'es'
        ? 'FOTOGRAFÍA'
        : 'PHOTOGRAPHY'
      : lang === 'es'
      ? 'CHILE'
      : 'CHILE';

  const filterLabels: { key: FilterKind; es: string; en: string }[] = [
    { key: 'all', es: 'Todo', en: 'All' },
    { key: 'video', es: 'Videoclips', en: 'Music Videos' },
    { key: 'photo', es: 'Fotografía', en: 'Photography' },
  ];

  const leftVisibleStart = anchorOffset + safeActiveIndex - sideCount;
  const rightVisibleStart = anchorOffset + safeActiveIndex + 1;

  if (viewMode === 'gallery') {
    return (
      <main className="gallery-page is-light-surface">
        <div className="gallery-page__toolbar">
          <div className="gallery-page__left-controls">
            <div className="view-switcher">
              <button
                type="button"
                className="switcher-btn"
                data-hover-text="FULL-SCREEN"
                onClick={() => changeViewMode('fullscreen')}
              >
                <FullScreenIcon />
                <span>Full-Screen</span>
              </button>
              <button
                type="button"
                className="switcher-btn is-active"
                data-hover-text="GALLERY"
                onClick={() => changeViewMode('gallery')}
              >
                <GalleryGridIcon />
                <span>Gallery View</span>
              </button>
            </div>

            <div className="gallery-page__filters">
              {filterLabels.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`filter-pill-text ${filter === item.key ? 'is-active' : ''}`}
                  data-hover-text="FILTER"
                  onClick={() => handleFilterChange(item.key)}
                >
                  {lang === 'es' ? item.es : item.en}
                </button>
              ))}
            </div>
          </div>

          <h2 className="gallery-page__subtitle">
            [{' '}
            {lang === 'es'
              ? 'PRODUCCIONES AUDIOVISUALES & FOTOGRAFÍA URBANA EN '
              : 'MUSIC VIDEO PRODUCTION & URBAN PHOTOGRAPHY IN '}
            <span className="typography-body-light">{subtitleCategory}</span> ]
          </h2>
        </div>

        <h1 className="sr-only">
          {lang === 'es'
            ? 'SHOTBYDOLCEE — Photography & Visual Production Chile'
            : 'SHOTBYDOLCEE — Photography & Visual Production Chile'}
        </h1>

        <div className="bento-grid" ref={galleryGridRef}>
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="bento-tile"
              data-hover-text={item.kind === 'video' ? 'PLAY REEL' : 'VIEW'}
              onClick={() => onOpenLightbox(filteredItems, idx)}
            >
              <span className={`bento-tile__badge ${item.kind === 'video' ? 'is-video' : ''}`}>
                {item.kind === 'video' ? `▶ ${item.duration ?? 'REEL'}` : 'FOTO'}
              </span>
              <div className="bento-tile__media">
                <PortfolioImage item={item} loading="lazy" />
              </div>
              <div className="bento-tile__scrim">
                <div style={{ fontSize: 10, fontWeight: 700, alignSelf: 'flex-end', opacity: 0.88 }}>
                  {item.locationRegion.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '-0.03em' }}>{item.title}</div>
                  <div style={{ fontSize: 10, opacity: 0.85, marginTop: 2 }}>{item.formatTag}</div>
                </div>
              </div>
              <span className="bento-tile__expand">
                <ExpandTileIcon />
              </span>
            </button>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main
      ref={stageRef}
      className="locations-fullscreen"
      data-hover-text="Click & Hold"
    >
      {/* Ambient blurred fill (mobile 9:16 cinema backdrop) + sharp centered image + desktop Three.js shader */}
      <div className="locations-fullscreen__bg" data-hover-text="Click & Hold">
        <img
          src={withBase(activeItem.image)}
          alt=""
          aria-hidden="true"
          className="locations-fullscreen__bg-ambient"
        />
        <img
          src={withBase(activeItem.image)}
          alt={`${activeItem.title} — SHOTBYDOLCEE`}
          className="locations-fullscreen__bg-img"
          fetchPriority="high"
        />
        <ThreeBackdropCanvas
          imagePath={activeItem.image}
          isVideoSlide={activeItem.kind === 'video'}
        />
      </div>

      {/* Top-left switcher (Full-Screen / Gallery View) */}
      <div className="locations-fullscreen__controls-top">
        <div className="view-switcher">
          <button
            type="button"
            className="switcher-btn is-active"
            aria-label="Full-Screen View"
            data-hover-text="FULL-SCREEN"
            onClick={() => changeViewMode('fullscreen')}
          >
            <FullScreenIcon />
          </button>
          <button
            type="button"
            className="switcher-btn"
            data-hover-text="GALLERY VIEW"
            onClick={() => changeViewMode('gallery')}
          >
            <GalleryGridIcon />
            <span>Gallery View</span>
          </button>
        </div>
      </div>

      {/* Category Filter aligned exactly where Portugal / Spain sits */}
      <div className="locations-fullscreen__filters">
        {filterLabels.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`filter-pill-text ${filter === item.key ? 'is-active' : ''}`}
            data-hover-text="FILTER"
            onClick={() => handleFilterChange(item.key)}
          >
            {lang === 'es' ? item.es : item.en}
          </button>
        ))}
      </div>

      {/* Synchronized 3-panel filmstrip carousel */}
      <div
        className="filmstrip-stage"
        onWheel={handleStripWheel}
        onPointerDown={(e) => {
          dragStartXRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartXRef.current === null) return;
          const delta = e.clientX - dragStartXRef.current;
          dragStartXRef.current = null;
          if (Math.abs(delta) > 42) {
            stepSlide(delta < 0 ? 1 : -1);
          }
        }}
      >
        {/* Left synchronized track */}
        <div className="filmstrip-track-side" ref={leftSideBoxRef}>
          <div className="filmstrip-track-inner" ref={leftInnerRef}>
            {repeatedSlides.map((slide, slotIdx) => {
              const stepDelta = slotIdx - (leftVisibleStart + sideCount);
              return (
                <button
                  key={`left-${slide.key}`}
                  type="button"
                  className="filmstrip-slide"
                  data-hover-text="CLICK"
                  aria-label={slide.item.title}
                  onClick={() => {
                    if (stepDelta !== 0) {
                      setActiveIndex(slide.originalIndex);
                    }
                  }}
                >
                  <PortfolioImage item={slide.item} loading="eager" />
                  {slide.item.kind === 'video' && <span className="filmstrip-slide__badge">▶ VIDEO</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center active 1.5x highlighted frame with 4 white corner pins */}
        <div className="filmstrip-center-panel">
          <div className="filmstrip-center-viewport">
            <div className="filmstrip-center-track" ref={centerInnerRef}>
              {repeatedSlides.map((slide) => (
                <button
                  key={`center-${slide.key}`}
                  type="button"
                  className="filmstrip-center-slide"
                  data-hover-text={slide.item.kind === 'video' ? 'PLAY REEL' : 'ABRIR'}
                  onClick={() => onOpenLightbox(filteredItems, safeActiveIndex)}
                >
                  <PortfolioImage item={slide.item} loading="eager" />
                  <div className="filmstrip-center-meta">
                    <span className={slide.item.kind === 'video' ? 'filmstrip-center-tag' : ''}>
                      {slide.item.kind === 'video' ? `▶ ${slide.item.duration ?? 'VIDEO'}` : 'FOTO'}
                    </span>
                    <span>{slide.item.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right synchronized track */}
        <div className="filmstrip-track-side">
          <div className="filmstrip-track-inner" ref={rightInnerRef}>
            {repeatedSlides.map((slide, slotIdx) => {
              const offsetFromCenter = slotIdx - rightVisibleStart + 1;
              return (
                <button
                  key={`right-${slide.key}`}
                  type="button"
                  className="filmstrip-slide"
                  data-hover-text="CLICK"
                  aria-label={slide.item.title}
                  onClick={() => {
                    if (offsetFromCenter !== 0) {
                      setActiveIndex(slide.originalIndex);
                    }
                  }}
                >
                  <PortfolioImage item={slide.item} loading="eager" />
                  {slide.item.kind === 'video' && <span className="filmstrip-slide__badge">▶ VIDEO</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bracketed subtitle centered below active frame */}
      <h2 className="locations-fullscreen__subtitle">
        [{' '}
        {lang === 'es'
          ? 'DIRECCIÓN DE VIDEOCLIPS & FOTOGRAFÍA URBANA EN '
          : 'MUSIC VIDEO DIRECTION & URBAN PHOTOGRAPHY IN '}
        <span className="typography-body-light">{subtitleCategory}</span> ]
      </h2>

      {/* Bottom-left bold display H1 with difference blend mode */}
      <h1 className="typography-heading-bold blend-difference locations-fullscreen__h1">
        {(lang === 'es' ? headlineEs : headlineEn)[0]}
        <br />
        {(lang === 'es' ? headlineEs : headlineEn)[1]}
      </h1>

      {/* Subtle right corner quick links to booking & reel */}
      <div className="locations-fullscreen__quick-actions">
        <BracketButton
          label={lang === 'es' ? 'VER PROYECTO' : 'OPEN PROJECT'}
          cursorText="OPEN"
          onClick={() => onOpenLightbox(filteredItems, safeActiveIndex)}
        />
        <BracketButton
          label={lang === 'es' ? 'AGENDAR FECHA' : 'BOOK SHOOT'}
          cursorText="BOOK"
          onClick={() => onNavigate('agendar')}
        />
      </div>
    </main>
  );
}
