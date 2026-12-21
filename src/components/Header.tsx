import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchOverlay } from './SearchOverlay';
import { contentService } from '../services/contentService';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { desktopNav, fullNav } = contentService.getNavigation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-14 border-b border-[#DFD2BA]/80 bg-[#F5EFE3]/95 backdrop-blur-md md:h-[68px]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" aria-label="返回白象食品首页" className="shrink-0">
            <BrandLogo />
          </Link>

          {/* Zone 2: Desktop Primary Nav (5 concise single-line links) */}
          <nav
            aria-label="主导航"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {desktopNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[14px] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'font-medium text-[#B72D25]'
                      : 'text-[#493324]/85 hover:text-[#B72D25]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B72D25]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Action on Desktop, Lightweight Actions on Mobile */}
          <div className="flex items-center gap-1 shrink-0 md:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="打开站内搜索"
              className="flex h-11 w-11 items-center justify-center text-[#493324] transition-colors hover:text-[#B72D25] md:h-10 md:w-10"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <Link
              to="/products"
              className="hidden items-center gap-1.5 bg-[#B72D25] px-4 py-2 text-[13px] font-medium text-[#FAF7F1] whitespace-nowrap shrink-0 transition-colors hover:bg-[#93221B] md:inline-flex"
            >
              <span>探索好面</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center text-[#493324] transition-colors hover:text-[#B72D25] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 top-14 z-50 flex flex-col justify-between overflow-y-auto bg-[#F5EFE3] px-5 py-8 md:hidden"
          >
            <nav aria-label="移动端全站导航" className="divide-y divide-[#DFD2BA]">
              {fullNav.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.25 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[54px] items-center justify-between py-3 font-editorial text-[20px] ${
                        isActive ? 'font-semibold text-[#B72D25]' : 'text-[#493324]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#C49A56]" aria-hidden="true" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-10 border-t border-[#DFD2BA] pt-6">
              <p className="font-en-editorial text-xs tracking-[0.2em] text-[#B72D25]">
                A TASTE OF CHINA.
              </p>
              <p className="mt-1 font-editorial text-base text-[#493324]">
                一碗中国面，让世界爱上中国味。
              </p>
              <Link
                to="/discover"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#B72D25] px-5 text-sm font-medium text-[#FAF7F1] transition-colors active:bg-[#93221B]"
              >
                <span>开始风味探索</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
