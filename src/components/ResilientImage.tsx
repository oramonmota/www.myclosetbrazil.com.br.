import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'My Closet Brazil',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#f9eff0] via-white to-[#e3b9bb]/60 p-6 text-center ${className}`}
      >
        <BrandMark className="mb-3 h-16 w-16 rounded-xl border border-[#ecd3d5]" />
        <p className="font-display text-lg font-semibold text-[#361f21]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#6b4c4f]">Acervo Editorial</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
