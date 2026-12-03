export function FullScreenIcon({ size = '1.15em' }: { size?: string }) {
  return (
    <svg
      width={size}
      height="1em"
      viewBox="0 0 18 15"
      fill="none"
      aria-hidden="true"
      style={{ verticalAlign: 'middle' }}
    >
      <path d="M0 4H18V15H0V4Z" fill="currentColor" />
      <path d="M1 2H17V3H1V2Z" fill="currentColor" />
      <path d="M2 0H16V1H2V0Z" fill="currentColor" />
    </svg>
  );
}

export function GalleryGridIcon({ size = '1.55em' }: { size?: string }) {
  return (
    <svg
      width={size}
      height="1em"
      viewBox="0 0 18 11"
      fill="none"
      aria-hidden="true"
      style={{ verticalAlign: '-0.1em' }}
    >
      <g fill="currentColor">
        <rect x="0" y="0" width="5" height="3" />
        <rect x="6.5" y="0" width="5" height="3" />
        <rect x="13" y="0" width="5" height="3" />
        <rect x="0" y="4" width="5" height="3" />
        <rect x="6.5" y="4" width="5" height="3" />
        <rect x="13" y="4" width="5" height="3" />
        <rect x="0" y="8" width="5" height="3" />
        <rect x="6.5" y="8" width="5" height="3" />
        <rect x="13" y="8" width="5" height="3" />
      </g>
    </svg>
  );
}

export function ExpandTileIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M19 6H26V13" stroke="currentColor" strokeWidth="1.75" />
      <path d="M26 6L18 14" stroke="currentColor" strokeWidth="1.75" />
      <path d="M13 26H6V19" stroke="currentColor" strokeWidth="1.75" />
      <path d="M6 26L14 18" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}
