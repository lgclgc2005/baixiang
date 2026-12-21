import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Home, Layers, Map, Newspaper } from 'lucide-react';
import { contentService } from '../services/contentService';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  '/': Home,
  '/products': Layers,
  '/discover': Compass,
  '/culture': Map,
  '/news': Newspaper,
};

/**
 * Mobile bottom thumb-zone tab bar (56px height).
 * Combined with 56px mobile header = 112px total sticky height (13.2% of 844px viewport, < 15% cap).
 */
export const MobileTabBar: React.FC = () => {
  const { mobileTabNav } = contentService.getNavigation();

  return (
    <nav
      aria-label="底部快捷导航"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DFD2BA] bg-[#FAF7F1]/95 backdrop-blur-md safe-pb md:hidden"
    >
      <div className="grid h-[56px] grid-cols-5">
        {mobileTabNav.map((item) => {
          const Icon = iconMap[item.path] || Home;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 text-[11px] transition-colors ${
                  isActive ? 'font-medium text-[#B72D25]' : 'text-[#726152]'
                }`
              }
            >
              <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
              <span className="leading-none">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
