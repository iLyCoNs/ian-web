export type RouteKey =
  | 'home'
  | 'portafolio'
  | 'videoclips'
  | 'fotografia'
  | 'locaciones'
  | 'servicios'
  | 'sobre-mi'
  | 'agendar'
  | 'contacto';

export type LanguageCode = 'es' | 'en';

export type MediaKind = 'video' | 'photo';

export interface PortfolioItem {
  id: string;
  title: string;
  artistOrClient: string;
  kind: MediaKind;
  category: 'Videoclips' | 'Fotografía' | 'Locaciones';
  locationRegion: 'Puerto Montt' | 'Santiago' | 'Valparaíso' | 'Estudio' | 'Sur de Chile';
  year: string;
  /** Imagen local garantizada (usada también por el shader Three.js sin CORS) */
  image: string;
  /** Miniatura externa oficial (ej. i.ytimg.com) con fallback automático a `image` */
  thumbnailUrl?: string;
  /** Enlace oficial del post/reel en Instagram o video en YouTube */
  externalPostUrl?: string;
  videoUrl?: string;
  embedUrl?: string;
  duration?: string;
  formatTag: string;
  cameraSpec: string;
  credits: {
    direction: string;
    dop: string;
    colorOrRetouch: string;
  };
  descriptionEs: string;
  descriptionEn: string;
}

export interface ServicePackage {
  id: string;
  index: string;
  nameEs: string;
  nameEn: string;
  typeTagEs: string;
  typeTagEn: string;
  idealForEs: string;
  idealForEn: string;
  deliverablesEs: string[];
  deliverablesEn: string[];
  turnaroundEs: string;
  turnaroundEn: string;
  priceRef: string;
}
