import React from 'react';
import { MapPin } from 'lucide-react';
import type { CultureRegion } from '../types';

interface ChinaFlavorMapProps {
  regions: CultureRegion[];
  activeRegionId: string;
  onSelect: (regionId: string) => void;
}

/**
 * Stylized editorial silhouette map of China strictly for cultural noodle flavor exploration.
 * Intentionally does NOT represent sales or distribution coverage.
 */
export const ChinaFlavorMap: React.FC<ChinaFlavorMapProps> = ({
  regions,
  activeRegionId,
  onSelect,
}) => {
  return (
    <div className="relative mx-auto w-full max-w-xl select-none">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DFD2BA] bg-[#FAF7F1]/80 p-4 sm:p-6">
        {/* Stylized contour SVG of China geography */}
        <svg
          viewBox="0 0 100 80"
          className="h-full w-full"
          role="img"
          aria-label="中国面风味地域文化示意地图"
        >
          <path
            d="M16,32 L24,25 L35,23 L45,19 L55,21 L63,14 L74,10 L83,16 L88,26 L80,31 L77,37 L83,45 L86,54 L82,63 L74,69 L65,71 L56,73 L46,71 L38,67 L28,63 L19,56 L11,46 L12,38 Z"
            fill="#E9D9BD"
            fillOpacity="0.65"
            stroke="#C49A56"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
          {/* Subtle illustrative latitude/longitude hairlines */}
          <line x1="15" y1="40" x2="88" y2="40" stroke="#C49A56" strokeOpacity="0.22" strokeDasharray="1.5 2" strokeWidth="0.4" />
          <line x1="50" y1="15" x2="50" y2="75" stroke="#C49A56" strokeOpacity="0.22" strokeDasharray="1.5 2" strokeWidth="0.4" />
          {/* Delicate connecting arcs between cultural zones */}
          <path
            d="M66,38 Q55,34 43,44 Q42,56 48,64 Q61,68 73,61"
            fill="none"
            stroke="#493324"
            strokeOpacity="0.22"
            strokeWidth="0.45"
            strokeDasharray="1.2 1.6"
          />
        </svg>

        {/* Interactive HTML pins for crisp touch targets and accessibility */}
        {regions.map((region) => {
          const isActive = region.id === activeRegionId;
          return (
            <button
              key={region.id}
              type="button"
              onClick={() => onSelect(region.id)}
              aria-pressed={isActive}
              aria-label={`探索${region.name}`}
              style={{ left: `${region.mapX}%`, top: `${region.mapY}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            >
              <span
                className={`flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'scale-105 bg-[#B72D25] text-[#FAF7F1] shadow-md'
                    : 'border border-[#C49A56]/70 bg-[#FAF7F1]/95 text-[#493324] hover:border-[#B72D25] hover:text-[#B72D25]'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{region.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-center text-xs text-[#726152]">
        点击地域节点浏览对应面食文化 · 示意地图仅用于饮食文化探索
      </p>
    </div>
  );
};
