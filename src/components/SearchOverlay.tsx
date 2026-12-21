import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { contentService } from '../services/contentService';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const products = useMemo(() => contentService.getProducts(), []);
  const news = useMemo(() => contentService.getNewsArticles(), []);
  const regions = useMemo(() => contentService.getCultureRegions(), []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!trimmed) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.productName.toLowerCase().includes(trimmed) ||
        p.series.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.flavorTags.some((t) => t.toLowerCase().includes(trimmed))
    );
  }, [products, trimmed]);

  const matchedNews = useMemo(() => {
    if (!trimmed) return news.slice(0, 2);
    return news.filter(
      (n) =>
        n.title.toLowerCase().includes(trimmed) ||
        n.summary.toLowerCase().includes(trimmed) ||
        n.category.toLowerCase().includes(trimmed)
    );
  }, [news, trimmed]);

  const matchedRegions = useMemo(() => {
    if (!trimmed) return [];
    return regions.filter(
      (r) =>
        r.name.toLowerCase().includes(trimmed) ||
        r.description.toLowerCase().includes(trimmed) ||
        r.characteristics.some((c) => c.toLowerCase().includes(trimmed))
    );
  }, [regions, trimmed]);

  const noResults =
    trimmed.length > 0 &&
    matchedProducts.length === 0 &&
    matchedNews.length === 0 &&
    matchedRegions.length === 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="站内搜索"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#26231F]/65 px-4 pt-12 backdrop-blur-sm sm:pt-20"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl overflow-hidden border border-[#DFD2BA] bg-[#FAF7F1] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#DFD2BA] px-4 py-3.5 sm:px-6">
              <Search className="h-5 w-5 shrink-0 text-[#726152]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索产品系列、风味标签、地域面文化或动态…"
                className="w-full bg-transparent text-[15px] text-[#26231F] placeholder:text-[#726152]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭搜索"
                className="flex h-10 w-10 shrink-0 items-center justify-center text-[#726152] transition-colors hover:text-[#493324]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto px-4 py-5 sm:px-6">
              {noResults ? (
                <div className="py-10 text-center">
                  <p className="font-editorial text-lg text-[#493324]">暂未找到与“{query}”相关的内容</p>
                  <p className="mt-2 text-sm text-[#726152]">试试搜索“汤好喝”“大辣娇”“骨汤”或“四川”。</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {matchedProducts.length > 0 && (
                    <div>
                      <p className="mb-3 text-xs font-medium tracking-[0.12em] text-[#726152]">
                        {trimmed ? '匹配产品' : '推荐探索系列'}
                      </p>
                      <ul className="divide-y divide-[#E9D9BD]/70">
                        {matchedProducts.map((item) => (
                          <li key={item.productId}>
                            <Link
                              to={`/products?series=${item.seriesId}&product=${item.productId}`}
                              onClick={onClose}
                              className="group flex items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[#B72D25]"
                            >
                              <div>
                                <p className="font-editorial text-[15px] font-medium text-[#493324] group-hover:text-[#B72D25]">
                                  {item.productName}
                                </p>
                                <p className="mt-0.5 text-xs text-[#726152]">
                                  {item.series} · {item.category}
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[#C49A56] transition-transform group-hover:translate-x-1" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchedRegions.length > 0 && (
                    <div>
                      <p className="mb-3 text-xs font-medium tracking-[0.12em] text-[#726152]">中国面文化</p>
                      <ul className="divide-y divide-[#E9D9BD]/70">
                        {matchedRegions.map((region) => (
                          <li key={region.id}>
                            <Link
                              to={`/culture?region=${region.id}`}
                              onClick={onClose}
                              className="group flex items-center justify-between gap-4 py-3"
                            >
                              <div>
                                <p className="font-editorial text-[15px] font-medium text-[#493324] group-hover:text-[#B72D25]">
                                  {region.name}
                                </p>
                                <p className="mt-0.5 text-xs text-[#726152]">{region.tagline}</p>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[#C49A56] transition-transform group-hover:translate-x-1" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchedNews.length > 0 && (
                    <div>
                      <p className="mb-3 text-xs font-medium tracking-[0.12em] text-[#726152]">品牌动态</p>
                      <ul className="divide-y divide-[#E9D9BD]/70">
                        {matchedNews.map((article) => (
                          <li key={article.id}>
                            <Link
                              to={`/news/${article.slug}`}
                              onClick={onClose}
                              className="group flex items-center justify-between gap-4 py-3"
                            >
                              <div>
                                <p className="font-editorial text-[15px] font-medium text-[#493324] group-hover:text-[#B72D25]">
                                  {article.title}
                                </p>
                                <p className="mt-0.5 text-xs text-[#726152]">
                                  {article.category} · {article.date}
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[#C49A56] transition-transform group-hover:translate-x-1" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
