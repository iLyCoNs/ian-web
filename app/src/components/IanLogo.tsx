import { siteConfig } from '../config/siteConfig';

export function IanLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`site-header__logo-svg ${className}`.trim()}
      width="152"
      height="42"
      viewBox="0 0 152 42"
      fill="none"
      role="img"
      aria-label={siteConfig.brand.fullName}
    >
      {/* Fila superior: Monograma IAN + sello circular ° idéntico a PSP° */}
      <text
        x="0.5"
        y="19.5"
        fill="currentColor"
        fontFamily="'Neue Haas Grotesk Display Pro', 'Helvetica Neue', 'Inter', Arial, sans-serif"
        fontWeight="800"
        fontSize="23.5"
        letterSpacing="-1.4"
      >
        {siteConfig.brand.monogram}
      </text>
      <circle cx="42.5" cy="4.4" r="3.1" stroke="currentColor" strokeWidth="1.8" fill="none" />

      {/* Fila inferior: Wordmark PRODUCTION */}
      <text
        x="0.5"
        y="40.5"
        fill="currentColor"
        fontFamily="'Neue Haas Grotesk Display Pro', 'Helvetica Neue', 'Inter', Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-1.25"
      >
        {siteConfig.brand.wordmark}
      </text>
    </svg>
  );
}
