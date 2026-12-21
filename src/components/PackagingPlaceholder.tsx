import React from 'react';
import { Package } from 'lucide-react';

interface PackagingPlaceholderProps {
  series: string;
  productName: string;
  note?: string;
  compact?: boolean;
}

/**
 * Intentionally avoids AI-generated fake brand logos/packaging.
 * Displays an honest editorial frame until official packaging photography is integrated.
 */
export const PackagingPlaceholder: React.FC<PackagingPlaceholderProps> = ({
  series,
  productName,
  note = '官方包装素材待接入',
  compact = false,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center border border-dashed border-[#C49A56]/60 bg-[#F5EFE3] text-center ${
        compact ? 'px-4 py-5' : 'px-6 py-10'
      }`}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-sm border border-[#B72D25]/25 bg-[#FAF7F1] text-[#B72D25]">
        <Package className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-editorial text-sm font-medium text-[#493324]">{series}</p>
      <p className="mt-1 text-xs text-[#26231F]/80">{productName}</p>
      <p className="mt-2.5 max-w-[200px] text-[11px] leading-relaxed text-[#726152]">
        {note}
      </p>
    </div>
  );
};
