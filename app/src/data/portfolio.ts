import type { PortfolioItem, ServicePackage } from '../types';

/**
 * ============================================================================
 * CATÁLOGO DE PORTAFOLIO (VIDEOS Y FOTOS) + LOCACIONES DE CHILE
 * ============================================================================
 * Listo para editar:
 * 1. Sube tus fotos/stills a `app/public/media/` y actualiza el campo `image`.
 * 2. Para videos reales, pega la URL embed de YouTube/Vimeo en `embedUrl`
 *    (ej: 'https://www.youtube.com/embed/XXXXXXXXX') o un .mp4 en `videoUrl`.
 * 3. Actualiza `artistOrClient`, `title` y créditos por proyecto.
 * ============================================================================
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'stgo-rooftop-clip',
    title: 'CORDILLERA NOCTURNA',
    artistOrClient: 'ARTISTA URBANO [DEMO]',
    kind: 'video',
    category: 'Videoclips',
    locationRegion: 'Santiago',
    year: '2026',
    image: 'media/urban-01.jpg',
    duration: '03:14',
    formatTag: 'VIDEOCLIP 4K · ANAMÓRFICO',
    cameraSpec: '4K RAW · 24FPS · ÓPTICA ANAMÓRFICA 35MM',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'DAVINCI FILM PRINT',
    },
    descriptionEs:
      'Rodaje nocturno en azotea brutalista de Santiago centro con la cordillera de fondo, iluminación automotriz y óptica anamórfica.',
    descriptionEn:
      'Night rooftop shoot in downtown Santiago framed against the Andes skyline, amber automotive practicals and anamorphic glass.',
  },
  {
    id: 'studio-magenta-session',
    title: 'GEL MAGENTA // PRESS KIT',
    artistOrClient: 'SESIÓN EDITORIAL [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Estudio',
    year: '2026',
    image: 'media/urban-02.jpg',
    formatTag: 'FOTOGRAFÍA EDITORIAL · MEDIO FORMATO',
    cameraSpec: 'FULL FRAME + GELES RGB · HUMO DENSO',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'RETOQUE EDITORIAL HI-RES',
    },
    descriptionEs:
      'Sesión de retrato urbano en estudio oscuro con esquema bicolor magenta/cian pensado para portadas Spotify, Apple Music y prensa.',
    descriptionEn:
      'Low-key urban studio portrait session sculpted with magenta and cyan gels for DSP covers, editorial features and press kits.',
  },
  {
    id: 'valpo-cerros-reel',
    title: 'HORA AZUL VALPARAÍSO',
    artistOrClient: 'VISUALIZER URBANO [DEMO]',
    kind: 'video',
    category: 'Videoclips',
    locationRegion: 'Valparaíso',
    year: '2026',
    image: 'media/urban-03.jpg',
    duration: '02:38',
    formatTag: 'VIDEOCLIP & SCOUTING · V REGIÓN',
    cameraSpec: '4K CINE · GIMBAL + PLANOS AÉREOS',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'KODAK 2383 LUT',
    },
    descriptionEs:
      'Locaciones en altura sobre los cerros y puerto de Valparaíso aprovechando la transición de hora azul y alumbrado tungsteno.',
    descriptionEn:
      'Hillside and harbor frames across Valparaiso during blue hour balancing cool dusk shadows with warm tungsten streetlamps.',
  },
  {
    id: 'warehouse-rig-bts',
    title: 'GALPÓN INDUSTRIAL // LIVE SESSION',
    artistOrClient: 'SESIÓN EN VIVO [DEMO]',
    kind: 'video',
    category: 'Videoclips',
    locationRegion: 'Santiago',
    year: '2026',
    image: 'media/urban-04.jpg',
    duration: '04:05',
    formatTag: 'PERFORMANCE VIDEO · TUBOS RGB',
    cameraSpec: 'CINEMA RIG + STEADICAM · TUBOS ASTERA',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'CONTRASTE CINE',
    },
    descriptionEs:
      'Montaje de estudio industrial en Santiago con suelo mojado, tubos LED programables y seguimiento continuo en plano secuencia.',
    descriptionEn:
      'Industrial warehouse performance session featuring wet concrete reflections, programmable RGB tubes and single-take gimbal tracking.',
  },
  {
    id: 'atacama-saltflats-clip',
    title: 'SALAR // TRILOGÍA NORTE',
    artistOrClient: 'LANZAMIENTO ÁLBUM [DEMO]',
    kind: 'video',
    category: 'Videoclips',
    locationRegion: 'Norte',
    year: '2026',
    image: 'media/urban-05.jpg',
    duration: '03:42',
    formatTag: 'VIDEOCLIP EXTERIOR · 6K WIDE',
    cameraSpec: '6K OPEN GATE · ANAMÓRFICO 50MM',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'COLOR GRADING CINE',
    },
    descriptionEs:
      'Producción de alto impacto visual en el norte de Chile explotando geometría minimalista, atardecer andino y vestuario editorial.',
    descriptionEn:
      'High-impact production in northern Chile leveraging minimalist desert geometry, sunset horizon grading and editorial styling.',
  },
  {
    id: 'underpass-concrete-clip',
    title: 'PASO BAJO NIVEL // TRAP',
    artistOrClient: 'SINGLE RELEASE [DEMO]',
    kind: 'video',
    category: 'Videoclips',
    locationRegion: 'Santiago',
    year: '2026',
    image: 'media/urban-07.jpg',
    duration: '02:51',
    formatTag: 'VIDEOCLIP NOCTURNO · GRAN ANGULAR',
    cameraSpec: '14MM PRIME · 60FPS / 24FPS MIX',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'LOOK TUNGSTENO / MENTA',
    },
    descriptionEs:
      'Estética cruda urbana grabada en túnel de hormigón con iluminación fluorescente práctica y dinámica de cámara baja.',
    descriptionEn:
      'Raw nocturnal street aesthetic inside a concrete underpass utilizing practical overhead fluorescents and low-angle tracking.',
  },
  {
    id: 'crimson-cover-art',
    title: 'RED ROOM // COVER ART',
    artistOrClient: 'PORTADA SINGLE [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Estudio',
    year: '2026',
    image: 'media/urban-08.jpg',
    formatTag: 'COVER ART · FLASH ANALÓGICO',
    cameraSpec: 'FLASH DIRECTO + FILTRO CARMESÍ',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'GRANO ANALÓGICO 35MM',
    },
    descriptionEs:
      'Dirección de arte y fotografía pensada específicamente para portadas de singles, vinilos digitales y visuales de Spotify Canvas.',
    descriptionEn:
      'High-contrast crimson darkroom photography tailored for album covers, digital artwork and Spotify Canvas loops.',
  },
  {
    id: 'pacific-cliffs-scouting',
    title: 'ACANTILADOS COSTA CENTRAL',
    artistOrClient: 'SCOUTING & EDITORIAL [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Valparaíso',
    year: '2026',
    image: 'media/urban-09.jpg',
    formatTag: 'FOTOGRAFÍA LOCACIÓN · COSTA',
    cameraSpec: '35MM / 85MM · HORA AZUL NUBLADA',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'TONO BRUTALISTA',
    },
    descriptionEs:
      'Locación costera de roca basáltica y bruma marina a 90 minutos de Santiago, ideal para sesiones editoriales de estética minimal.',
    descriptionEn:
      'Moody basalt coastline ninety minutes from Santiago, curated for minimalist editorial shoots and dramatic visualizers.',
  },
  {
    id: 'santiago-night-stills',
    title: 'STILLS // NOCHE EN RM',
    artistOrClient: 'BACKSTAGE & PORTADA [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Santiago',
    year: '2026',
    image: 'media/urban-01.jpg',
    formatTag: 'FOTOGRAFÍA FIJA EN SET',
    cameraSpec: '35MM SILENCIOSO · LUZ AMBIENTE',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'TEAL & ÁMBAR',
    },
    descriptionEs:
      'Captura paralela durante rodaje para asegurar material promocional, reels de lanzamiento y portadas sin frenar la jornada.',
    descriptionEn:
      'On-set still photography captured simultaneously during video production for immediate release campaigns and press coverage.',
  },
  {
    id: 'valparaiso-editorial-photo',
    title: 'PUERTO & ESCALERAS // FOTO',
    artistOrClient: 'LOOKBOOK URBANO [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Valparaíso',
    year: '2026',
    image: 'media/urban-03.jpg',
    formatTag: 'LOOKBOOK & EDITORIAL',
    cameraSpec: '50MM F/1.4 · LUZ NATURAL + RELLENO',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'TONO FILM WARM',
    },
    descriptionEs:
      'Serie fotográfica en locaciones patrimoniales y escaleras nocturnas para lanzamientos musicales y cápsulas de streetwear.',
    descriptionEn:
      'Editorial photo series across coastal stairs and harbor alleys tailored for music drops and streetwear capsule lookbooks.',
  },
  {
    id: 'rig-behind-photo',
    title: 'UNIT STILLS // RODAJE CINE',
    artistOrClient: 'MAKING OF [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Estudio',
    year: '2026',
    image: 'media/urban-04.jpg',
    formatTag: 'COBERTURA BACKSTAGE',
    cameraSpec: '24-70MM F/2.8 · ALTA SENSIBILIDAD',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'GRADE NEÓN INDUSTRIAL',
    },
    descriptionEs:
      'Documentación visual del proceso de rodaje para storytelling en Instagram, TikTok y carpetas de prensa con sellos.',
    descriptionEn:
      'Behind-the-scenes unit stills documenting production scale for label press kits, TikTok teasers and social rollouts.',
  },
  {
    id: 'atacama-photo-series',
    title: 'HORIZONTE SALAR // EDITORIAL',
    artistOrClient: 'PRESS KIT ARTISTA [DEMO]',
    kind: 'photo',
    category: 'Fotografía',
    locationRegion: 'Norte',
    year: '2026',
    image: 'media/urban-05.jpg',
    formatTag: 'SERIE EXTERIOR · GRAN FORMATO',
    cameraSpec: '40MM ANAMÓRFICO · ATARDECER',
    credits: {
      direction: 'IAN PRODUCTION',
      dop: 'IAN PRODUCTION',
      colorOrRetouch: 'CONTRASTE CÁLIDO',
    },
    descriptionEs:
      'Fotografía de autor en paisajes extremos de Chile diseñada para elevar el posicionamiento visual de artistas emergentes y consolidados.',
    descriptionEn:
      'Signature photography across extreme Chilean landscapes designed to elevate artist positioning for major campaigns.',
  },
];

export const servicePackages: ServicePackage[] = [
  {
    id: 'pack-videoclip-full',
    index: '[01]',
    nameEs: 'VIDEOCLIP FULL PRODUCTION',
    nameEn: 'FULL MUSIC VIDEO PRODUCTION',
    typeTagEs: 'VIDEO 4K / DIRECCIÓN INTEGRAL',
    typeTagEn: '4K VIDEO / FULL DIRECTION',
    idealForEs: 'Sencillos principales, colaboraciones y lanzamientos con sello.',
    idealForEn: 'Lead singles, featured collaborations and label drops.',
    deliverablesEs: [
      'Guion, tratamiento visual y scouting de hasta 2 locaciones en Chile',
      'Rodaje jornada completa en 4K + estabilizador / óptica cine + iluminación RGB',
      'Montaje narrativo, VFX básicos y Color Grading cinematográfico',
      'Master 16:9 + 2 cortes verticales (Reels / TikTok) + 5 stills de portada',
    ],
    deliverablesEn: [
      'Creative treatment, shot list and scouting up to 2 locations',
      'Full-day 4K cinema shoot with gimbal stabilization & RGB lighting',
      'Full narrative edit, clean VFX and cinema color grading',
      '16:9 Master + 2 vertical cutdowns (Reels/TikTok) + 5 key stills',
    ],
    turnaroundEs: 'ENTREGA EN 10–14 DÍAS HÁBILES',
    turnaroundEn: 'DELIVERY IN 10–14 BUSINESS DAYS',
    priceRef: 'COTIZAR SEGÚN ESCALA',
  },
  {
    id: 'pack-visualizer',
    index: '[02]',
    nameEs: 'VISUALIZER & LIVE SESSION',
    nameEn: 'VISUALIZER & PERFORMANCE',
    typeTagEs: 'RODAJE ÁGIL / ALTO IMPACTO',
    typeTagEn: 'AGILE PERFORMANCE SHOOT',
    idealForEs: 'Tracks de álbum, freestyle sessions, Spotify Canvas y Reels.',
    idealForEn: 'Album tracks, freestyle sessions, Spotify Canvas and Reels.',
    deliverablesEs: [
      'Media jornada de rodaje en estudio o locación urbana',
      'Cámara en mano / gimbal estilo raw 4K o plano secuencia',
      'Color grading + loop optimizado para Spotify Canvas (9:16)',
      'Teaser vertical listo para anunciar el estreno',
    ],
    deliverablesEn: [
      'Half-day shoot in studio or curated urban spot',
      'Dynamic handheld / gimbal 4K capture or continuous one-take',
      'Film grading + dedicated 9:16 Spotify Canvas loop',
      'Vertical launch teaser cutdown',
    ],
    turnaroundEs: 'ENTREGA EN 5–7 DÍAS HÁBILES',
    turnaroundEn: 'DELIVERY IN 5–7 BUSINESS DAYS',
    priceRef: 'DESDE PACK BÁSICO',
  },
  {
    id: 'pack-photo-editorial',
    index: '[03]',
    nameEs: 'SESIÓN FOTOGRÁFICA & COVER ART',
    nameEn: 'EDITORIAL PHOTO & COVER ART',
    typeTagEs: 'FOTOGRAFÍA / DIRECCIÓN DE ARTE',
    typeTagEn: 'STILL PHOTOGRAPHY & ART DIR',
    idealForEs: 'Portadas de singles/EPs, press kits, billboards y lookbooks.',
    idealForEn: 'Single/EP covers, press kits, billboards and lookbooks.',
    deliverablesEs: [
      'Dirección de iluminación (geles RGB, flash duro analógico o luz natural)',
      '15 a 25 fotografías finales con retoque editorial de color y piel',
      'Adaptación exacta para portada 3000×3000px (Spotify / Apple Music)',
      'Selección rápida de previsualización en 24h tras la sesión',
    ],
    deliverablesEn: [
      'Custom lighting setup (RGB gels, hard flash or blue-hour natural light)',
      '15 to 25 final photographs with full editorial retouching',
      'Master 3000×3000px artwork crops for DSP distribution',
      'Quick select preview gallery within 24h',
    ],
    turnaroundEs: 'ENTREGA EN 3–5 DÍAS HÁBILES',
    turnaroundEn: 'DELIVERY IN 3–5 BUSINESS DAYS',
    priceRef: 'SESIONES EN RM Y REGIONES',
  },
  {
    id: 'pack-live-show',
    index: '[04]',
    nameEs: 'COBERTURA SHOW EN VIVO & TOUR',
    nameEn: 'LIVE SHOW & TOUR COVERAGE',
    typeTagEs: 'AFTERMOVIE + FOTOS EXPRESS',
    typeTagEn: 'AFTERMOVIE + EXPRESS STILLS',
    idealForEs: 'Festivales, clubs, lanzamiento en vivo y backstage en gira.',
    idealForEn: 'Festivals, club shows, release parties and tour stops.',
    deliverablesEs: [
      'Registro backstage + escenario en alta sensibilidad nocturna',
      'Aftermovie dinámico de 45–60s sincronizado al beat',
      'Paquete express de 10 fotos editadas en menos de 24 horas',
      'Galería completa en alta resolución para redes y prensa',
    ],
    deliverablesEn: [
      'Backstage + stage-pit coverage engineered for low-light strobes',
      '45–60s beat-synced vertical & horizontal aftermovie',
      'Express drop of 10 edited stills in under 24 hours',
      'Full high-res gallery for social rollout & press',
    ],
    turnaroundEs: 'FOTOS EXPRESS < 24H · REEL 72H',
    turnaroundEn: 'EXPRESS STILLS < 24H · REEL 72H',
    priceRef: 'TARIFA POR FECHA / GIRA',
  },
];
