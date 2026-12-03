/**
 * ============================================================================
 * CONFIGURACIÓN MAESTRA DE IAN PRODUCTION
 * ============================================================================
 * Edita este único archivo cuando tengas los datos reales:
 *  - Nombre o alias del director / estudio
 *  - Correo de contacto y cotizaciones
 *  - Número de WhatsApp (solo dígitos con código país, ej: 56912345678)
 *  - Links oficiales de Instagram, YouTube, TikTok, Vimeo, Spotify, etc.
 *  - URL de formulario/webhook (Formspree, Make, Supabase, etc.) si se agrega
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
    directorName: 'Ian', // Actualizar con nombre completo / alias artístico real
    roleEs: 'Director Audiovisual & Fotógrafo Urbano',
    roleEn: 'Music Video Director & Urban Photographer',
    country: 'Chile',
    city: 'Santiago, Chile',
    yearFounded: '2026',
  },

  seo: {
    siteUrl: 'https://ilycons.github.io/ian-web',
    ogImage: 'media/urban-01.jpg',
    locale: 'es_CL',
  },

  contact: {
    // Reemplazar con los correos oficiales de IAN PRODUCTION
    primaryEmail: 'contacto@ianproduction.cl',
    bookingEmail: 'booking@ianproduction.cl',
    // Formato internacional sin "+" ni espacios para enlaces wa.me/
    whatsappNumber: '56900000000',
    whatsappDisplay: '+56 9 0000 0000',
    // Opcional: pegar URL de Formspree / Make / n8n / API propia para guardar reservas automático
    bookingWebhookUrl: '',
    responseSlaEs: 'RESPUESTA Y PRESUPUESTO EN MENOS DE 24H',
    responseSlaEn: 'BUDGET & SHOOT PLAN WITHIN 24H',
  },

  locations: [
    {
      regionLabel: '// SANTIAGO, CHILE',
      detail: 'ESTUDIO CENTRAL & SCOUTING EN TODA LA REGIÓN METROPOLITANA',
    },
    {
      regionLabel: '// VALPARAÍSO & V REGIÓN',
      detail: 'CERROS, PUERTO, COSTA Y LOCACIONES HISTÓRICAS',
    },
    {
      regionLabel: '// NORTE & SUR DE CHILE',
      detail: 'ATACAMA, DESIERTO, CORDILLERA Y COBERTURA DE GIRAS',
    },
  ] as StudioLocationInfo[],

  socials: [
    {
      id: 'instagram',
      index: '[01]',
      label: 'INSTAGRAM',
      handle: '@ianproduction.cl',
      url: 'https://instagram.com/',
    },
    {
      id: 'youtube',
      index: '[02]',
      label: 'YOUTUBE',
      handle: 'IAN PRODUCTION',
      url: 'https://youtube.com/',
    },
    {
      id: 'tiktok',
      index: '[03]',
      label: 'TIKTOK',
      handle: '@ianproduction.cl',
      url: 'https://tiktok.com/',
    },
    {
      id: 'vimeo',
      index: '[04]',
      label: 'VIMEO / REEL',
      handle: 'ianproduction',
      url: 'https://vimeo.com/',
    },
  ] as SocialChannel[],

  // Placeholder de artistas / sellos con los que trabaja o apunta a trabajar (fácil de editar)
  featuredCredits: [
    'ESCENA URBANA RM',
    'TRAP CHILENO',
    'REGGAETÓN & NEO-PERREO',
    'LIVE SESSIONS',
    'SELLOS INDEPENDIENTES',
    'COVER ART EDITORIAL',
  ],
} as const;

export function buildWhatsappUrl(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
