import type { RouteKey } from '../types';

export function withBase(assetPath: string): string {
  const clean = assetPath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

const ROUTE_SLUGS: Record<RouteKey, string> = {
  home: '',
  portafolio: 'portafolio',
  videoclips: 'videoclips',
  fotografia: 'fotografia',
  locaciones: 'locaciones',
  servicios: 'servicios',
  'sobre-mi': 'sobre-mi',
  agendar: 'agendar',
  contacto: 'contacto',
};

export function routeToUrl(route: RouteKey): string {
  const slug = ROUTE_SLUGS[route];
  if (!slug) {
    return import.meta.env.BASE_URL;
  }
  return `${import.meta.env.BASE_URL}${slug}/`;
}

export function resolveRouteFromLocation(): RouteKey {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  let path = window.location.pathname;
  if (base && path.startsWith(base)) {
    path = path.slice(base.length);
  }
  const clean = path.replace(/^\/+|\/+$/g, '').toLowerCase();

  if (!clean || clean === 'index.html') return 'home';
  if (clean in ROUTE_SLUGS) return clean as RouteKey;

  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash && hash in ROUTE_SLUGS) return hash as RouteKey;

  return 'home';
}
