import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  priority = false,
  onClick,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E9D9BD]/60 to-[#F5EFE3] px-4 py-8 text-center text-[#726152] ${containerClassName}`}
      >
        <UtensilsCrossed className="h-6 w-6 opacity-50" aria-hidden="true" />
        <span className="text-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#E9D9BD]/40 ${containerClassName}`}
      onClick={onClick}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#E9D9BD]/35 transition-opacity duration-300"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
