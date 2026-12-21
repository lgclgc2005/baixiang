import React from 'react';

interface BrandLogoProps {
  className?: string;
  showEnglish?: boolean;
  inverted?: boolean;
}

/**
 * Clean minimal brand seal + wordmark placeholder.
 * Replace with the official Baixiang Food vector logo file under src/assets/logos/ in production.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showEnglish = false,
  inverted = false,
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <span
        aria-hidden="true"
        className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border text-xs font-editorial font-semibold tracking-tighter ${
          inverted
            ? 'border-[#FAF7F1]/50 bg-[#B72D25] text-[#FAF7F1]'
            : 'border-[#B72D25] bg-[#B72D25] text-[#FAF7F1]'
        }`}
      >
        白象
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial text-[19px] font-semibold tracking-[0.06em] ${
            inverted ? 'text-[#FAF7F1]' : 'text-[#493324]'
          }`}
        >
          白象食品
        </span>
        {showEnglish && (
          <span
            className={`mt-0.5 font-en-editorial text-[10px] tracking-[0.2em] ${
              inverted ? 'text-[#FAF7F1]/75' : 'text-[#726152]'
            }`}
          >
            BAIXIANG FOOD
          </span>
        )}
      </span>
    </span>
  );
};
