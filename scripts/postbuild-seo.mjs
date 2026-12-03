import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseUrl = 'https://ilycons.github.io/ian-web';

const routes = [
  {
    slug: '',
    title: 'IAN PRODUCTION — Videoclips & Fotografía Urbana en Chile',
    description:
      'Productora audiovisual y estudio de fotografía especializado en el género urbano en Chile. Dirección de videoclips 4K, cover arts, sesiones editoriales, locaciones y agendamientos en Santiago y regiones.',
    priority: '1.0',
  },
  {
    slug: 'portafolio',
    title: 'Portafolio Audiovisual | IAN PRODUCTION — Videoclips y Fotografía Urbana',
    description:
      'Explora el portafolio de videoclips, visualizers y sesiones fotográficas para artistas del género urbano chileno.',
    priority: '0.9',
  },
  {
    slug: 'videoclips',
    title: 'Videoclips Urbanos 4K | IAN PRODUCTION — Dirección y Cinematografía Chile',
    description:
      'Dirección cinematográfica, dirección de fotografía, color grading y realización integral de videoclips urbanos, trap y reggaetón en Chile.',
    priority: '0.9',
  },
  {
    slug: 'fotografia',
    title: 'Fotografía Urbana y Cover Arts | IAN PRODUCTION Chile',
    description:
      'Fotografía editorial para portadas de discos, press kits, sesiones de estudio con geles, shows en vivo y dirección de arte urbano.',
    priority: '0.9',
  },
  {
    slug: 'locaciones',
    title: 'Locaciones y Sets en Chile | IAN PRODUCTION',
    description:
      'Catálogo curado de locaciones cinematográficas en Santiago, Valparaíso, Norte y sets de estudio para videoclips y sesiones urbanas.',
    priority: '0.8',
  },
  {
    slug: 'servicios',
    title: 'Servicios y Packs de Rodaje | IAN PRODUCTION Chile',
    description:
      'Packs profesionales de videoclips, visualizers, sesiones fotográficas y cobertura de shows en vivo con presupuesto en menos de 24 horas.',
    priority: '0.8',
  },
  {
    slug: 'sobre-mi',
    title: 'Sobre IAN PRODUCTION | Filmmaker y Fotógrafo Urbano Chile',
    description:
      'Conoce la visión, equipamiento cinematográfico y trayectoria de IAN PRODUCTION en la escena musical urbana chilena.',
    priority: '0.7',
  },
  {
    slug: 'agendar',
    title: 'Agendar Rodaje o Sesión | IAN PRODUCTION Chile',
    description:
      'Reserva fecha para tu próximo videoclip, visualizer o sesión fotográfica urbana en Chile. Cotización directa y rápida.',
    priority: '0.9',
  },
  {
    slug: 'contacto',
    title: 'Contacto Directo | IAN PRODUCTION — Santiago, Chile',
    description:
      'Contacta directamente a IAN PRODUCTION por WhatsApp, correo electrónico o redes sociales para producir tu próximo lanzamiento.',
    priority: '0.8',
  },
];

const indexHtmlPath = path.join(rootDir, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  throw new Error('Root index.html not found after Vite build.');
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

function buildRouteHtml(html, route) {
  const canonical = route.slug ? `${baseUrl}/${route.slug}/` : `${baseUrl}/`;
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${route.description}" />`
    );

  return out;
}

for (const route of routes) {
  const rendered = buildRouteHtml(baseHtml, route);
  if (!route.slug) {
    fs.writeFileSync(indexHtmlPath, rendered, 'utf8');
  } else {
    const dir = path.join(rootDir, route.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), rendered, 'utf8');
  }
}

// 404 fallback that boots the SPA cleanly on unknown subpaths
fs.writeFileSync(path.join(rootDir, '404.html'), baseHtml, 'utf8');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const loc = r.slug ? `${baseUrl}/${r.slug}/` : `${baseUrl}/`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemap, 'utf8');

// Verify all generated HTML routes and referenced /ian-web/ assets exist on disk
let verifyOk = true;
for (const route of routes) {
  const htmlFile = route.slug
    ? path.join(rootDir, route.slug, 'index.html')
    : indexHtmlPath;
  if (!fs.existsSync(htmlFile)) {
    console.error('Missing route HTML:', htmlFile);
    verifyOk = false;
    continue;
  }
  const content = fs.readFileSync(htmlFile, 'utf8');
  const matches = [...content.matchAll(/(?:src|href)="\/ian-web\/([^"]+)"/g)];
  for (const m of matches) {
    const assetTarget = path.join(rootDir, m[1]);
    if (!fs.existsSync(assetTarget)) {
      console.error('Broken asset reference in', route.slug || '/', ':', m[1]);
      verifyOk = false;
    }
  }
}

if (!verifyOk) {
  process.exit(1);
}

console.log(`SEO postbuild complete: ${routes.length} routes + 404.html + sitemap.xml verified.`);
