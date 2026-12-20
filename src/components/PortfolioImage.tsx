import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
}

export function PortfolioImage({ src, alt, label, className = '' }: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-light-primary-tint via-light-surface-container-low to-light-secondary-tint flex flex-col items-center justify-center gap-2 text-brand-navy/70 p-4 text-center ${className}`}
      >
        <ImageIcon className="w-8 h-8 text-light-primary/60" aria-hidden="true" />
        <span className="font-label text-label-sm">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
