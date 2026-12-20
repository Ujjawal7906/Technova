interface GeometricVisualProps {
  variant?: 'home' | 'contact';
  className?: string;
}

export function GeometricVisual({ variant = 'home', className = '' }: GeometricVisualProps) {
  return (
    <div
      className={`relative w-full aspect-square bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-md sm:p-gutter-lg shadow-sm flex items-center justify-center overflow-hidden ${className}`}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={
          variant === 'home'
            ? 'Abstract geometric composition representing AI, digital creativity, and connected growth'
            : 'Abstract geometric composition representing collaboration and digital communication'
        }
      >
        <circle cx="210" cy="210" r="165" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="210" cy="210" r="115" stroke="#E2E8F0" strokeWidth="1.5" />

        <line x1="210" y1="210" x2="96" y2="108" stroke="#0066FF" strokeWidth="1.5" strokeOpacity="0.35" />
        <line x1="210" y1="210" x2="328" y2="118" stroke="#00C9B1" strokeWidth="1.5" strokeOpacity="0.5" />
        <line x1="210" y1="210" x2="318" y2="316" stroke="#0A224E" strokeWidth="1.5" strokeOpacity="0.25" />
        <line x1="210" y1="210" x2="104" y2="308" stroke="#0066FF" strokeWidth="1.5" strokeOpacity="0.35" />

        {variant === 'home' ? (
          <>
            <g className="technova-float">
              <polygon points="210,118 282,158 210,198 138,158" fill="#00C9B1" />
              <polygon points="130,170 202,210 202,292 130,252" fill="#0A224E" />
              <polygon points="290,170 218,210 218,292 290,252" fill="#0066FF" />
            </g>

            <g transform="translate(66, 78)">
              <rect x="0" y="0" width="56" height="56" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <polygon points="28,14 42,22 28,30 14,22" fill="#00C9B1" />
              <polygon points="14,24 27,31 27,44 14,37" fill="#0A224E" />
              <polygon points="42,24 29,31 29,44 42,37" fill="#0066FF" />
            </g>

            <g transform="translate(298, 86)" className="technova-float-delayed">
              <rect x="0" y="0" width="60" height="60" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <circle cx="30" cy="30" r="14" fill="#E6FAF7" />
              <circle cx="30" cy="30" r="6" fill="#00C9B1" />
            </g>

            <g transform="translate(72, 282)" className="technova-float-delayed">
              <rect x="0" y="0" width="64" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <rect x="14" y="28" width="8" height="12" rx="2" fill="#0A224E" />
              <rect x="28" y="20" width="8" height="20" rx="2" fill="#0066FF" />
              <rect x="42" y="12" width="8" height="28" rx="2" fill="#00C9B1" />
            </g>

            <g transform="translate(286, 286)">
              <rect x="0" y="0" width="64" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <circle cx="22" cy="26" r="8" fill="#EEF4FF" />
              <circle cx="22" cy="26" r="4" fill="#0066FF" />
              <rect x="36" y="20" width="16" height="4" rx="2" fill="#0A224E" />
              <rect x="36" y="28" width="12" height="4" rx="2" fill="#64748B" />
            </g>
          </>
        ) : (
          <>
            <g className="technova-float">
              <polygon points="210,126 274,162 210,198 146,162" fill="#0066FF" />
              <polygon points="138,174 202,210 202,284 138,248" fill="#0A224E" />
              <polygon points="282,174 218,210 218,284 282,248" fill="#00C9B1" />
            </g>

            <g transform="translate(64, 84)">
              <rect x="0" y="0" width="62" height="48" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <rect x="14" y="14" width="34" height="20" rx="4" fill="#EEF4FF" />
              <polyline points="14,16 31,27 48,16" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            <g transform="translate(296, 84)" className="technova-float-delayed">
              <rect x="0" y="0" width="62" height="48" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <circle cx="22" cy="24" r="4" fill="#00C9B1" />
              <circle cx="31" cy="24" r="4" fill="#0066FF" />
              <circle cx="40" cy="24" r="4" fill="#0A224E" />
            </g>

            <g transform="translate(68, 286)" className="technova-float-delayed">
              <rect x="0" y="0" width="60" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <path d="M18 30 L26 36 L42 18" stroke="#006B5D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            <g transform="translate(286, 284)">
              <rect x="0" y="0" width="64" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <rect x="12" y="16" width="24" height="5" rx="2.5" fill="#0A224E" />
              <rect x="12" y="26" width="40" height="5" rx="2.5" fill="#0066FF" fillOpacity="0.35" />
              <rect x="12" y="36" width="28" height="5" rx="2.5" fill="#00C9B1" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
