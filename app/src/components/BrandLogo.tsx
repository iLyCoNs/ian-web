import { siteConfig } from '../config/siteConfig';

export function BrandLogo() {
  return (
    <div className="brand-wordmark" aria-label={`${siteConfig.brand.fullName} — ${siteConfig.brand.subtitle}`}>
      <div className="brand-wordmark__top">
        <span>{siteConfig.brand.fullName}</span>
        <span className="brand-wordmark__deg" aria-hidden="true" />
      </div>
      <div className="brand-wordmark__sub">{siteConfig.brand.subtitle}</div>
    </div>
  );
}
