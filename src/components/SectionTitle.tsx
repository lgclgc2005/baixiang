import React from 'react';

interface SectionTitleProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  kicker,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {kicker && (
        <p className="mb-2.5 font-en-editorial text-xs font-medium tracking-[0.18em] text-[#B72D25]">
          {kicker}
        </p>
      )}
      <Tag className="font-editorial text-[28px] font-semibold leading-[1.28] tracking-[0.02em] text-[#493324] sm:text-[34px] lg:text-[40px]">
        {title}
      </Tag>
      {description && (
        <p className="mt-3 text-[15px] leading-[1.75] text-[#726152] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
};
