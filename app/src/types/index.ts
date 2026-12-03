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
  locationRegion: 'Santiago' | 'Valparaíso' | 'Norte' | 'Estudio';
  year: string;
  image: string;
  /**
   * Cuando tengas tus archivos reales MP4 o enlaces de YouTube/Vimeo:
   * - Pon una ruta local (ej: 'media/clip-01.mp4') en `videoUrl`, O
   * - Pon la URL embed en `embedUrl` (ej: 'https://www.youtube.com/embed/ID_VIDEO')
   */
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
