interface TechnovaLogoProps {
  inverted?: boolean;
  className?: string;
}

export function TechnovaLogo({ inverted = false, className = '' }: TechnovaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 shrink-0"
      >
        <polygon points="18,3 31,10.5 18,18 5,10.5" fill="#00C9B1" />
        <polygon points="4,12.5 17,20 17,33 4,25.5" fill={inverted ? '#1E3A6D' : '#0A224E'} />
        <polygon points="32,12.5 19,20 19,33 32,25.5" fill="#0066FF" />
      </svg>
      <span
        className={`font-headline text-[1.25rem] font-extrabold tracking-tight leading-none whitespace-nowrap ${
          inverted ? 'text-dark-on-surface' : 'text-brand-navy'
        }`}
      >
        Technova
      </span>
    </span>
  );
}
