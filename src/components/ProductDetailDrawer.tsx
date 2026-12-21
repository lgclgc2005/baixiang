import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import type { ProductItem } from '../types';
import { PackagingPlaceholder } from './PackagingPlaceholder';
import { SmartImage } from './SmartImage';

interface ProductDetailDrawerProps {
  product: ProductItem | null;
  onClose: () => void;
  onZoomImage: (img: { src: string; alt: string; caption?: string }) => void;
}

export const ProductDetailDrawer: React.FC<ProductDetailDrawerProps> = ({
  product,
  onClose,
  onZoomImage,
}) => {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={product.productName}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end justify-end bg-[#26231F]/65 backdrop-blur-sm md:items-stretch"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[90vh] w-full flex-col overflow-hidden bg-[#FAF7F1] md:max-h-none md:w-full md:max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile bottom-sheet pull handle */}
            <div aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-[#DFD2BA] md:hidden" />

            <div className="flex items-center justify-between border-b border-[#DFD2BA] px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs text-[#B72D25]">
                  {product.series} · {product.category}
                </p>
                <h2 className="mt-0.5 font-editorial text-xl font-semibold text-[#493324]">
                  {product.productName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭产品详情"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-[#726152] transition-colors hover:text-[#493324]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Food photo with zoom */}
              <div className="relative">
                <SmartImage
                  src={product.foodImage}
                  alt={product.foodImageAlt}
                  containerClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: product.foodImage,
                      alt: product.foodImageAlt,
                      caption: `${product.productName} · 风味意象参考`,
                    })
                  }
                  aria-label="放大查看成品图"
                  className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center bg-[#26231F]/70 text-[#FAF7F1] backdrop-blur-sm transition-colors hover:bg-[#B72D25]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-xs text-[#726152]">
                风味意象摄影参考 · 点击右下角按钮可放大预览
              </p>

              {/* Packaging slot */}
              <div className="mt-6">
                <h3 className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-[#726152]">
                  官方产品包装
                </h3>
                {product.packagingImage ? (
                  <img
                    src={product.packagingImage}
                    alt={`${product.productName}官方包装`}
                    className="w-full object-contain border border-[#DFD2BA] bg-white p-4"
                  />
                ) : (
                  <PackagingPlaceholder
                    series={product.series}
                    productName={product.productName}
                    note={product.packagingNote}
                    compact
                  />
                )}
              </div>

              {/* Description & Metadata */}
              <div className="mt-6 space-y-4">
                <p className="text-[15px] leading-[1.8] text-[#26231F]">
                  {product.description}
                </p>

                <p className="text-xs text-[#726152]">
                  风味特征：{product.flavorTags.join(' · ')}
                </p>
                <p className="text-xs text-[#726152]">
                  推荐场景：{product.sceneTags.join(' · ')}
                </p>
              </div>

              {/* Detail list separated cleanly by hairlines */}
              <dl className="mt-7 divide-y divide-[#E9D9BD] border-t border-b border-[#E9D9BD] text-sm">
                <div className="py-3.5">
                  <dt className="text-xs text-[#726152]">汤底方向</dt>
                  <dd className="mt-1 text-[#493324]">{product.productDetail.brothNote}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#726152]">面体口感</dt>
                  <dd className="mt-1 text-[#493324]">{product.productDetail.noodleNote}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#726152]">佐餐建议</dt>
                  <dd className="mt-1 text-[#493324]">{product.productDetail.servingSuggestion}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#726152]">规格与营养说明</dt>
                  <dd className="mt-1 text-[#726152]">{product.productDetail.specStatus}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[#DFD2BA] bg-[#F5EFE3] px-5 py-4 sm:flex-row sm:px-7">
              <Link
                to="/discover"
                onClick={onClose}
                className="flex min-h-[44px] flex-1 items-center justify-center border border-[#493324] text-sm font-medium text-[#493324] transition-colors hover:bg-[#493324] hover:text-[#FAF7F1]"
              >
                去风味探索对比
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 bg-[#B72D25] text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
              >
                <span>返回产品列表</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
