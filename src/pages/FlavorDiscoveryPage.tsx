import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { contentService } from '../services/contentService';
import { recommendProducts } from '../engines/flavorRecommendationEngine';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import type { FlavorFilter, FlavorPreference, ProductItem, SceneTag, TextureTag } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';
import { PackagingPlaceholder } from '../components/PackagingPlaceholder';
import { ProductDetailDrawer } from '../components/ProductDetailDrawer';
import { ImageLightbox } from '../components/ImageLightbox';

const flavorOptions: Exclude<FlavorFilter, '全部'>[] = [
  '浓郁汤鲜',
  '酣畅辣味',
  '经典骨汤',
  '地方特色',
];

const textureOptions: TextureTag[] = [
  '筋道爽滑',
  '浓郁入味',
  '清爽不腻',
  '丰富配料',
];

const sceneOptions: SceneTag[] = [
  '日常一餐',
  '夜宵时刻',
  '工作间隙',
  '想吃点特别的',
];

export const FlavorDiscoveryPage: React.FC = () => {
  usePageMeta({
    title: '风味探索｜今天，想吃什么味道？',
    description:
      '通过口味、口感与用餐场景三步互动，基于本地规则推荐引擎匹配适合你的白象产品系列。',
    path: '/discover',
  });

  const [searchParams] = useSearchParams();
  const products = useMemo(() => contentService.getProducts(), []);

  const queryFlavor = searchParams.get('flavor') as Exclude<FlavorFilter, '全部'> | null;
  const initialFlavor =
    queryFlavor && flavorOptions.includes(queryFlavor) ? queryFlavor : '浓郁汤鲜';

  const [preferences, setPreferences] = useState<FlavorPreference>({
    flavor: initialFlavor,
    texture: '筋道爽滑',
    scene: '日常一餐',
  });
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const recommendations = useMemo(
    () => recommendProducts(products, preferences),
    [products, preferences]
  );

  const resetSelections = () => {
    setPreferences({ flavor: null, texture: null, scene: null });
  };

  return (
    <div>
      {/* Editorial Intro */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionTitle
              as="h1"
              kicker="DISCOVER YOUR FLAVOR"
              title="今天，想吃什么味道？"
              description="告诉我们你的口味、口感与用餐时刻。当前阶段采用本地规则推荐引擎，即时为你匹配产品库中的真实系列方向。"
            />
          </div>
          <div className="lg:col-span-6">
            <SmartImage
              src={MEDIA_ASSETS.heroSoupNoodles.src}
              alt="热气腾腾的中国汤面"
              priority
              containerClassName="aspect-[16/9] w-full"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interactive Split Tasting Workbench */}
      <section className="border-t border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Left: 3-Step Selector */}
          <div className="space-y-8 lg:col-span-6">
            {/* Step 1 */}
            <div className="border border-[#DFD2BA] bg-[#F5EFE3]/70 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#493324]">
                  01. 选择偏好的口味
                </h2>
                <span className="text-xs text-[#726152]">基础风味</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {flavorOptions.map((option) => {
                  const selected = preferences.flavor === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          flavor: prev.flavor === option ? null : option,
                        }))
                      }
                      aria-pressed={selected}
                      className={`flex min-h-[48px] items-center justify-between border px-4 text-left text-sm transition-colors ${
                        selected
                          ? 'border-[#B72D25] bg-[#FAF7F1] font-medium text-[#B72D25]'
                          : 'border-[#DFD2BA] bg-[#FAF7F1] text-[#493324] hover:border-[#C49A56]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-[#B72D25]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="border border-[#DFD2BA] bg-[#F5EFE3]/70 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#493324]">
                  02. 选择喜欢的口感
                </h2>
                <span className="text-xs text-[#726152]">面条质感</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {textureOptions.map((option) => {
                  const selected = preferences.texture === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          texture: prev.texture === option ? null : option,
                        }))
                      }
                      aria-pressed={selected}
                      className={`flex min-h-[48px] items-center justify-between border px-4 text-left text-sm transition-colors ${
                        selected
                          ? 'border-[#B72D25] bg-[#FAF7F1] font-medium text-[#B72D25]'
                          : 'border-[#DFD2BA] bg-[#FAF7F1] text-[#493324] hover:border-[#C49A56]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-[#B72D25]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="border border-[#DFD2BA] bg-[#F5EFE3]/70 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#493324]">
                  03. 选择用餐场景
                </h2>
                <span className="text-xs text-[#726152]">此时此刻</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {sceneOptions.map((option) => {
                  const selected = preferences.scene === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          scene: prev.scene === option ? null : option,
                        }))
                      }
                      aria-pressed={selected}
                      className={`flex min-h-[48px] items-center justify-between border px-4 text-left text-sm transition-colors ${
                        selected
                          ? 'border-[#B72D25] bg-[#FAF7F1] font-medium text-[#B72D25]'
                          : 'border-[#DFD2BA] bg-[#FAF7F1] text-[#493324] hover:border-[#C49A56]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-[#B72D25]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <p className="text-xs text-[#726152]">
                已选：{preferences.flavor || '未选口味'} · {preferences.texture || '未选口感'} · {preferences.scene || '未选场景'}
              </p>
              <button
                type="button"
                onClick={resetSelections}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs font-medium text-[#493324] hover:text-[#B72D25]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>重新选择</span>
              </button>
            </div>
          </div>

          {/* Right: 04. Matching Results */}
          <div className="lg:col-span-6">
            <div className="border border-[#DFD2BA] bg-[#E9D9BD]/40 p-5 sm:p-7">
              <p className="font-en-editorial text-xs font-medium tracking-[0.18em] text-[#B72D25]">
                YOUR MATCH
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#493324]">
                04. 为你推荐的匹配结果
              </h2>

              <AnimatePresence mode="wait">
                {recommendations.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 border border-dashed border-[#C49A56] bg-[#FAF7F1] px-6 py-12 text-center"
                  >
                    <p className="font-editorial text-lg text-[#493324]">
                      请至少选择一项口味、口感或用餐场景
                    </p>
                    <p className="mt-2 text-sm text-[#726152]">
                      也可以直接前往产品探索页面，浏览全部四个核心系列。
                    </p>
                    <Link
                      to="/products"
                      className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 bg-[#493324] px-6 text-sm font-medium text-[#FAF7F1] hover:bg-[#B72D25]"
                    >
                      <span>浏览全部产品</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${preferences.flavor}-${preferences.texture}-${preferences.scene}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 space-y-5"
                  >
                    {recommendations.slice(0, 3).map(({ product, matchedReasons }, idx) => (
                      <article
                        key={product.productId}
                        className={`overflow-hidden border bg-[#FAF7F1] ${
                          idx === 0 ? 'border-[#B72D25]/60' : 'border-[#DFD2BA]'
                        }`}
                      >
                        <div className="grid sm:grid-cols-12">
                          <div className="sm:col-span-5">
                            <SmartImage
                              src={product.foodImage}
                              alt={product.foodImageAlt}
                              containerClassName="aspect-[4/3] h-full w-full"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col justify-between p-5 sm:col-span-7">
                            <div>
                              <p className="text-xs text-[#B72D25]">
                                {idx === 0 ? '首选匹配' : `备选推荐 0${idx + 1}`} · {product.series}
                              </p>
                              <h3 className="mt-1 font-editorial text-xl font-semibold text-[#493324]">
                                {product.productName}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[#726152]">
                                {product.highlightReason}
                              </p>
                              <p className="mt-2.5 text-xs text-[#493324]/80">
                                匹配理由：{matchedReasons.join('；')}
                              </p>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E9D9BD] pt-4">
                              <button
                                type="button"
                                onClick={() => setActiveProduct(product)}
                                className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#B72D25] px-5 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
                              >
                                <span>查看产品</span>
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <span className="text-[11px] text-[#726152]">包装素材待接入</span>
                            </div>
                          </div>
                        </div>

                        {idx === 0 && (
                          <div className="border-t border-[#E9D9BD] bg-[#F5EFE3]/60 px-5 py-3">
                            <PackagingPlaceholder
                              series={product.series}
                              productName={product.productName}
                              note="官方授权包装图待接入（本地规则推荐结果均来自真实产品目录）"
                              compact
                            />
                          </div>
                        )}
                      </article>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="mt-5 text-[11px] leading-relaxed text-[#726152]">
                说明：第一阶段推荐结果由本地规则引擎计算（flavorRecommendationEngine.ts），未虚构任何不存在的产品。第二阶段已预留 AI 智能推荐 API 扩展接口。
              </p>
            </div>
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
