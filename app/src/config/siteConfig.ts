/**
 * ============================================================================
 * CONFIGURACIÓN MAESTRA DE IAN PRODUCTION × SHOTBYDOLCEE
 * ============================================================================
 * Integrado con los canales públicos reales de @shotbydolcee (CEO: @nene.dolcee).
 * Edita este archivo cuando quieras agregar correo propio o número de WhatsApp real.
 * ============================================================================
 */

export interface SocialChannel {
  id: string;
  index: string;
  label: string;
  handle: string;
  url: string;
}

export interface StudioLocationInfo {
  regionLabel: string;
  detail: string;
}

export const siteConfig = {
  brand: {
    monogram: 'IAN',
    wordmark: 'PRODUCTION',
    fullName: 'IAN PRODUCTION',
    collective: 'SHOTBYDOLCEE',
    directorName: 'Ian (ShotByDolcee)',
    ceoHandle: '@nene.dolcee',
    igHandle: '@shotbydolcee',
    roleEs: 'Photography & Visual Production · Artist-Focused Visuals',
    roleEn: 'Photography & Visual Production · Artist-Focused Visuals',
    country: 'Chile',
    city: 'Puerto Montt, Región de Los Lagos — Chile',
    yearFounded: '2026',
  },

  seo: {
    siteUrl: 'https://ilycons.github.io/ian-web',
    ogImage: 'media/urban-01.jpg',
    locale: 'es_CL',
  },

  contact: {
    // Reemplazar cuando tengan correo comercial propio y WhatsApp definitivo
    primaryEmail: 'booking@shotbydolcee.cl',
    bookingEmail: 'booking@shotbydolcee.cl',
    whatsappNumber: '56900000000',
    whatsappDisplay: '+56 9 0000 0000',
    instagramDmUrl: 'https://www.instagram.com/shotbydolcee',
    bookingWebhookUrl: '',
    responseSlaEs: 'BOOKING DIRECTO POR WHATSAPP, CORREO O DM @SHOTBYDOLCEE',
    responseSlaEn: 'DIRECT BOOKING VIA WHATSAPP, EMAIL OR DM @SHOTBYDOLCEE',
  },

  locations: [
    {
      regionLabel: '// PUERTO MONTT, LOS LAGOS',
      detail: 'BASE CENTRAL · A.V.N. SESSION · COSTANERA & SUR DE CHILE',
    },
    {
      regionLabel: '// SANTIAGO & V REGIÓN',
      detail: 'VIDEOCLIPS, ESTUDIOS Y SCOUTING EN RM & VALPARAÍSO',
    },
    {
      regionLabel: '// COBERTURA TODO CHILE',
      detail: 'SHOWS EN VIVO, FESTIVALES, FREESTYLE & GIRAS URBANAS',
    },
  ] as StudioLocationInfo[],

  socials: [
    {
      id: 'instagram',
      index: '[01]',
      label: 'INSTAGRAM // @SHOTBYDOLCEE',
      handle: '@shotbydolcee',
      url: 'https://www.instagram.com/shotbydolcee',
    },
    {
      id: 'youtube',
      index: '[02]',
      label: 'YOUTUBE // @SHOTBYDOLCEE',
      handle: '@shotbydolcee',
      url: 'https://www.youtube.com/@shotbydolcee',
    },
    {
      id: 'tiktok',
      index: '[03]',
      label: 'TIKTOK // @SHOT.BY.DOLCEE',
      handle: '@shot.by.dolcee',
      url: 'https://www.tiktok.com/@shot.by.dolcee',
    },
    {
      id: 'ceo',
      index: '[04]',
      label: 'CEO // @NENE.DOLCEE',
      handle: '@nene.dolcee',
      url: 'https://www.instagram.com/nene.dolcee',
    },
  ] as SocialChannel[],

  // Artistas, sesiones y proyectos reales documentados en @shotbydolcee
  featuredCredits: [
    'A.V.N. SESSION',
    '@moby.og',
    '@theyoungerreaese88',
    'DEVIL KUSH',
    'LASANTAKATALINA',
    'ERVIN',
    'RASLOW',
    'WWWCRIZO',
    'HAINE',
    'BIG YEFF',
    '04MELANCOLIKO',
    'HAMLIT SHORTY',
    '@blackblesess',
    '@tomyydior',
    '@livvngflex8',
    '@wizard_bash',
    'BANDERAP',
    '@danielasotomakeup',
  ],
} as const;

export function buildWhatsappUrl(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
