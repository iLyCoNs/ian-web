interface SbdEmblemProps {
  size?: number;
  className?: string;
}

/**
 * Emblema vectorial SBD inspirado en el avatar oficial de @shotbydolcee:
 * personaje con gorra y hoodie rojo sosteniendo cámara DSLR negra con marca SBD en el lente.
 */
export function SbdEmblem({ size = 40, className = '' }: SbdEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label="ShotByDolcee SBD Emblem"
    >
      <defs>
        <clipPath id="sbd-circle-clip">
          <circle cx="60" cy="60" r="56" />
        </clipPath>
        <linearGradient id="sbd-ring-grad" x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff004d" />
          <stop offset="55%" stopColor="#ff2c7d" />
          <stop offset="100%" stopColor="#3ffbbf" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="58" fill="#0c0e0e" stroke="url(#sbd-ring-grad)" strokeWidth="2.5" />

      <g clipPath="url(#sbd-circle-clip)">
        {/* Hoodie rojo / hombros */}
        <path
          d="M16 120 C18 82, 34 72, 60 72 C86 72, 102 82, 104 120 Z"
          fill="#c8102e"
          stroke="#0c0e0e"
          strokeWidth="3"
        />
        {/* Cuello y sombra de capucha */}
        <path
          d="M32 82 C42 74, 78 74, 88 82 L82 104 L38 104 Z"
          fill="#8f081e"
        />

        {/* Rostro & gorra roja hacia atrás */}
        <path
          d="M40 34 C40 20, 82 20, 82 36 L82 54 C82 64, 72 72, 60 72 C48 72, 40 64, 40 54 Z"
          fill="#e7b698"
          stroke="#0c0e0e"
          strokeWidth="2.6"
        />
        {/* Gorra roja */}
        <path
          d="M34 36 C36 18, 84 18, 84 35 L34 36 Z"
          fill="#d91636"
          stroke="#0c0e0e"
          strokeWidth="2.6"
        />
        <path
          d="M22 36 L44 33 L42 40 L22 40 C19 40, 19 36, 22 36 Z"
          fill="#a80d26"
          stroke="#0c0e0e"
          strokeWidth="2.2"
        />
        {/* Ojo entrecerrado mirando al visor */}
        <path d="M67 44 Q73 41 78 44" stroke="#0c0e0e" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M46 43 Q51 39 57 42" stroke="#0c0e0e" strokeWidth="2.4" strokeLinecap="round" />

        {/* Cuerpo de cámara DSLR negra */}
        <rect
          x="26"
          y="46"
          width="68"
          height="46"
          rx="8"
          fill="#16181c"
          stroke="#050607"
          strokeWidth="3"
        />
        <path
          d="M42 46 L48 38 L72 38 L78 46 Z"
          fill="#22252b"
          stroke="#050607"
          strokeWidth="2.5"
        />

        {/* Manos sosteniendo la cámara */}
        <rect x="21" y="56" width="14" height="32" rx="6" fill="#e7b698" stroke="#0c0e0e" strokeWidth="2.5" />
        <rect x="85" y="56" width="14" height="32" rx="6" fill="#e7b698" stroke="#0c0e0e" strokeWidth="2.5" />
        <path d="M24 66 H32 M24 73 H32 M88 66 H96 M88 73 H96" stroke="#0c0e0e" strokeWidth="1.6" strokeLinecap="round" />

        {/* Lente principal + letras SBD */}
        <circle cx="60" cy="71" r="21" fill="#090a0c" stroke="#3a3f47" strokeWidth="2.5" />
        <circle cx="60" cy="71" r="16.5" fill="#111318" stroke="#ff004d" strokeWidth="1.2" strokeOpacity="0.65" />
        <text
          x="60"
          y="75.5"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="'Inter', Arial Black, sans-serif"
          fontWeight="900"
          fontSize="12.5"
          letterSpacing="-0.5"
        >
          SBD
        </text>
      </g>
    </svg>
  );
}
