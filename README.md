# IAN PRODUCTION × @shotbydolcee — Plataforma Web (Videoclips & Fotografía Urbana en Chile)

Plataforma audiovisual y portafolio oficial de **IAN PRODUCTION / ShotByDolcee** (`@shotbydolcee`, CEO `@nene.dolcee`), con base en **Puerto Montt, Región de Los Lagos** y cobertura en todo Chile. Integra las sesiones reales de **A.V.N. SESSION**, videoclips en YouTube, series fotográficas urbanas y sistema interactivo de agendamientos.

Sitio público en GitHub Pages: `https://ilycons.github.io/ian-web/`

---

## Cómo actualizar textos, contacto, fotos y videos

Toda la personalización está centralizada en dos archivos dentro de `app/src/`:

### 1. Datos de contacto, WhatsApp, correos y redes sociales
Edita [`app/src/config/siteConfig.ts`](app/src/config/siteConfig.ts):
- `brand.directorName`: Nombre o alias del director.
- `contact.primaryEmail` y `contact.bookingEmail`: Correos reales de cotizaciones.
- `contact.whatsappNumber` y `contact.whatsappDisplay`: Número de WhatsApp real en formato internacional (ej: `'56912345678'`).
- `contact.bookingWebhookUrl` *(opcional)*: Endpoint de Formspree / Make / n8n / API propia si quieres registrar reservas además de WhatsApp.
- `socials`: URLs y `@handles` de Instagram, YouTube, TikTok y Vimeo.
- `featuredCredits`: Nombres de artistas o sellos discográficos reales.

### 2. Fotos, portadas y videos reales
1. Copia tus fotografías o videos `.mp4` dentro de `app/public/media/`.
2. Edita [`app/src/data/portfolio.ts`](app/src/data/portfolio.ts):
   - Cambia `image` por la ruta de tu imagen (ej: `'media/mi-foto-01.jpg'`).
   - En proyectos de video (`kind: 'video'`), agrega `embedUrl` (YouTube/Vimeo embed, ej: `'https://www.youtube.com/embed/ID'`) o `videoUrl` (archivo `.mp4` en `app/public/media/`).
   - Actualiza `title`, `artistOrClient`, `locationRegion`, `cameraSpec` y `credits`.

---

## Desarrollo y publicación

```bash
pnpm install
pnpm dev      # Servidor local en http://localhost:5173/
pnpm build    # Compila, genera rutas SEO HTTP 200, sitemap.xml y actualiza raíz para GitHub Pages
```

> Nota: `vite.config.ts` compila el código fuente de `app/` directamente hacia la raíz del repositorio (`index.html`, `assets/`, `media/`, rutas SEO y `sitemap.xml`) para que `main` funcione de inmediato en GitHub Pages (`/ian-web/`).
