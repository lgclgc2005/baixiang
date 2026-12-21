import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { contentService } from '../services/contentService';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import type { ProductItem, ProductSeriesId } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';
import { PackagingPlaceholder } from '../components/PackagingPlaceholder';
import { ProductDetailDrawer } from '../components/ProductDetailDrawer';
import { ImageLightbox } from '../components/ImageLightbox';

const categoryTabs = ['全部', '汤面', '拌面', '辣味', '经典风味'] as const;

export const ProductsPage: React.FC = () => {
  usePageMeta({
    title: '产品探索｜一碗好面，百种风味',
    description:
      '探索白象食品汤好喝、大辣娇、大骨面、走街串巷四大系列产品，按系列与风味筛选，查看产品风味意象与详情说明。',
    path: '/products',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const seriesList = useMemo(() => contentService.getProductSeries(), []);
  const allProducts = useMemo(() => contentService.getProducts(), []);

  const initialSeries = (searchParams.get('series') as ProductSeriesId | 'all') || 'all';
  const [selectedSeries, setSelectedSeries] = useState<string>(
    seriesList.some((s) => s.id === initialSeries) ? initialSeries : 'all'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  useEffect(() => {
    const paramSeries = searchParams.get('series');
    if (paramSeries && seriesList.some((s) => s.id === paramSeries)) {
      setSelectedSeries(paramSeries);
    }
    const paramProduct = searchParams.get('product');
    if (paramProduct) {
      const found = allProducts.find((p) => p.productId === paramProduct);
      if (found) setActiveProduct(found);
    }
  }, [searchParams, seriesList, allProducts]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesSeries = selectedSeries === 'all' || product.seriesId === selectedSeries;
      const matchesCategory = selectedCategory === '全部' || product.category === selectedCategory;
      return matchesSeries && matchesCategory;
    });
  }, [allProducts, selectedSeries, selectedCategory]);

  const handleSeriesSelect = (seriesId: string) => {
    setSelectedSeries(seriesId);
    const next = new URLSearchParams(searchParams);
    if (seriesId === 'all') {
      next.delete('series');
    } else {
      next.set('series', seriesId);
    }
    next.delete('product');
    setSearchParams(next, { replace: true });
  };

  return (
    <div>
      {/* Editorial Intro Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <SectionTitle
          as="h1"
          kicker="FIND YOUR FAVORITE FLAVOR"
          title="一碗好面，百种风味"
          description="从浓郁汤鲜到酣畅辣味，探索白象代表产品系列。为严格遵循品牌规范，所有官方包装图预留真实素材接入位，不使用AI重绘包装。"
        />

        <div className="mt-8">
          <SmartImage
            src={MEDIA_ASSETS.regionalNoodlesFeast.src}
            alt={MEDIA_ASSETS.regionalNoodlesFeast.alt}
            priority
            containerClassName="aspect-[16/9] w-full max-h-[460px]"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Series Showcase Strips */}
      <section className="border-y border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5">
            {/* Series Filter Tabs */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => handleSeriesSelect('all')}
                className={`min-h-[40px] shrink-0 whitespace-nowrap border px-4 text-sm transition-colors ${
                  selectedSeries === 'all'
                    ? 'border-[#B72D25] bg-[#B72D25] font-medium text-[#FAF7F1]'
                    : 'border-[#DFD2BA] bg-[#F5EFE3] text-[#493324] hover:border-[#B72D25]'
                }`}
              >
                全部系列
              </button>
              {seriesList.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSeriesSelect(s.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap border px-4 text-sm transition-colors ${
                    selectedSeries === s.id
                      ? 'border-[#B72D25] bg-[#B72D25] font-medium text-[#FAF7F1]'
                      : 'border-[#DFD2BA] bg-[#F5EFE3] text-[#493324] hover:border-[#B72D25]'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            {/* Category / Flavor Tabs */}
            <div className="no-scrollbar flex items-center gap-4 overflow-x-auto border-t border-[#E9D9BD] pt-4 text-sm">
              <span className="shrink-0 text-xs text-[#726152]">风味类型：</span>
              {categoryTabs.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative shrink-0 whitespace-nowrap pb-1 transition-colors ${
                    selectedCategory === cat
                      ? 'font-medium text-[#B72D25] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#B72D25]'
                      : 'text-[#726152] hover:text-[#493324]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Series Summary Spotlight when specific series selected */}
          {selectedSeries !== 'all' && (() => {
            const activeSeries = seriesList.find((s) => s.id === selectedSeries);
            if (!activeSeries) return null;
            return (
              <div className="mt-8 grid items-center gap-6 border border-[#DFD2BA] bg-[#F5EFE3] p-5 md:grid-cols-12 md:p-8">
                <div className="md:col-span-7">
                  <p className="font-en-editorial text-xs tracking-[0.18em] text-[#B72D25]">
                    {activeSeries.englishName}
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#493324] sm:text-3xl">
                    {activeSeries.name} · {activeSeries.subtitle}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.8] text-[#726152]">
                    {activeSeries.description}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <SmartImage
                    src={activeSeries.coverImage}
                    alt={activeSeries.coverAlt}
                    containerClassName="aspect-[16/10] w-full"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            );
          })()}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-xl text-[#493324]">当前筛选组合暂无匹配产品</p>
              <p className="mt-2 text-sm text-[#726152]">请尝试切换其他系列或重置筛选条件。</p>
              <button
                type="button"
                onClick={() => {
                  handleSeriesSelect('all');
                  setSelectedCategory('全部');
                }}
                className="mt-5 min-h-[44px] bg-[#493324] px-6 text-sm text-[#FAF7F1] hover:bg-[#B72D25]"
              >
                查看全部产品
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
              {filteredProducts.map((product) => (
                <article
                  key={product.productId}
                  className="group flex flex-col border border-[#DFD2BA] bg-[#F5EFE3]/60 transition-shadow duration-200 hover:shadow-md sm:flex-row"
                >
                  <div className="relative sm:w-[46%] sm:shrink-0">
                    <SmartImage
                      src={product.foodImage}
                      alt={product.foodImageAlt}
                      containerClassName="aspect-[4/3] h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: product.foodImage,
                          alt: product.foodImageAlt,
                          caption: `${product.productName} · 风味意象参考`,
                        })
                      }
                      aria-label={`放大查看${product.productName}图片`}
                      className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center bg-[#26231F]/65 text-[#FAF7F1] backdrop-blur-sm transition-colors hover:bg-[#B72D25]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-xs text-[#B72D25]">
                        {product.series} · {product.category}
                      </p>
                      <h3 className="mt-1.5 font-editorial text-xl font-semibold leading-snug text-[#493324]">
                        {product.productName}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#726152]">
                        {product.description}
                      </p>
                      <p className="mt-3 text-xs text-[#726152]/90">
                        {product.flavorTags.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#DFD2BA] pt-4">
                      <span className="text-[11px] text-[#726152]">包装素材待接入</span>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="inline-flex min-h-[38px] items-center gap-1 text-sm font-medium text-[#B72D25] transition-colors hover:text-[#93221B]"
                      >
                        <span>查看详情</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Transparent Packaging Asset Notice */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 border border-[#DFD2BA] bg-[#FAF7F1] p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-4">
            <PackagingPlaceholder
              series="官方素材槽位"
              productName="真实产品包装图预留区"
              note="请在 src/data/products.json 的 packagingImage 字段接入官方授权透明底包装图"
              compact
            />
          </div>
          <div className="md:col-span-8">
            <h2 className="font-editorial text-xl font-semibold text-[#493324]">
              关于产品包装与规格信息说明
            </h2>
            <p className="mt-2 text-sm leading-[1.8] text-[#726152]">
              为确保品牌形象真实准确，本页面不虚构价格、净含量、配料表或营养成分数值，也不使用AI重绘任何白象包装与商标。所有产品条目均通过结构化JSON管理，后续只需在数据文件中替换官方图片URL与参数即可完整上线。
            </p>
          </div>
        </div>
      </section>

      <ProductDetailDrawer
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onZoomImage={setLightboxImage}
      />
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
};
