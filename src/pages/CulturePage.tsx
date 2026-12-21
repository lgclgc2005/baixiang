import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { contentService } from '../services/contentService';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';
import { ChinaFlavorMap } from '../components/ChinaFlavorMap';

export const CulturePage: React.FC = () => {
  usePageMeta({
    title: '中国面文化｜一方水土，一味中国面',
    description:
      '探索北方麦香、西北浓郁汤鲜、四川麻辣鲜香与江南清鲜细腻四大地域面食风貌，感受中华饮食文化的多元魅力。',
    path: '/culture',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const regions = useMemo(() => contentService.getCultureRegions(), []);
  const philosophyNote = useMemo(() => contentService.getCulturePhilosophyNote(), []);

  const initialRegionId = searchParams.get('region') || regions[2]?.id || regions[0].id;
  const [activeRegionId, setActiveRegionId] = useState<string>(
    regions.some((r) => r.id === initialRegionId) ? initialRegionId : regions[0].id
  );

  useEffect(() => {
    const paramRegion = searchParams.get('region');
    if (paramRegion && regions.some((r) => r.id === paramRegion)) {
      setActiveRegionId(paramRegion);
    }
  }, [searchParams, regions]);

  const activeRegion = regions.find((r) => r.id === activeRegionId) || regions[0];

  const handleSelectRegion = (id: string) => {
    setActiveRegionId(id);
    const next = new URLSearchParams(searchParams);
    next.set('region', id);
    setSearchParams(next, { replace: true });
  };

  return (
    <div>
      {/* Documentary Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <SectionTitle
          as="h1"
          kicker="A WORLD OF CHINESE NOODLES"
          title="一方水土，一味中国面"
          description="从北方麦香到南方鲜味，中国面食以千姿百态的汤底、面型与火候，记载着大江南北的饮食智慧与生活烟火。"
        />
        <div className="mt-8">
          <SmartImage
            src={MEDIA_ASSETS.heroSoupNoodles.src}
            alt="阳光与麦穗相映的中式汤面"
            priority
            containerClassName="aspect-[16/9] w-full max-h-[460px]"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Interactive Cultural Flavor Map */}
      <section className="border-y border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle
            kicker="REGIONAL FLAVOR MAP"
            title="中国面风味地图"
            description="点击图中地域节点，了解不同风土孕育的面食气质与味觉特征。"
            align="center"
          />

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <ChinaFlavorMap
                regions={regions}
                activeRegionId={activeRegionId}
                onSelect={handleSelectRegion}
              />
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeRegion.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border border-[#DFD2BA] bg-[#F5EFE3]"
                >
                  <SmartImage
                    src={activeRegion.image}
                    alt={activeRegion.imageAlt}
                    containerClassName="aspect-[16/10] w-full"
                    className="h-full w-full object-cover"
                  />
                  <div className="p-6 sm:p-8">
                    <p className="text-xs text-[#B72D25]">
                      {activeRegion.characteristics.join(' · ')}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#493324] sm:text-3xl">
                      {activeRegion.name}
                    </h3>
                    <p className="mt-1 font-editorial text-base text-[#726152]">
                      {activeRegion.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-[1.85] text-[#26231F]">
                      {activeRegion.description}
                    </p>
                    <p className="mt-4 border-t border-[#DFD2BA] pt-3 text-xs text-[#726152]">
                      常见风貌：{activeRegion.representativeStyles}
                    </p>
                    <Link
                      to={`/products?series=${activeRegion.relatedSeriesId}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#B72D25] hover:text-[#93221B]"
                    >
                      <span>探索相近风味系列</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-[#726152]">{philosophyNote}</p>
        </div>
      </section>

      {/* Regional Editorial List */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle kicker="REGIONAL FLAVORS" title="一方风土，百味探源" />
        <div className="mt-8 divide-y divide-[#DFD2BA] border-y border-[#DFD2BA]">
          {regions.map((region) => {
            const isSelected = region.id === activeRegionId;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => handleSelectRegion(region.id)}
                className={`group grid w-full items-center gap-5 py-6 text-left transition-colors sm:grid-cols-12 sm:gap-8 ${
                  isSelected ? 'bg-[#E9D9BD]/30 px-3 sm:px-4' : 'hover:bg-[#FAF7F1]/70 sm:px-4'
                }`}
              >
                <div className="sm:col-span-4 lg:col-span-3">
                  <SmartImage
                    src={region.image}
                    alt={region.imageAlt}
                    containerClassName="aspect-[16/10] w-full"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="sm:col-span-8 lg:col-span-9">
                  <p className="text-xs text-[#B72D25]">
                    {region.characteristics.join(' · ')}
                  </p>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#493324] group-hover:text-[#B72D25] sm:text-2xl">
                    {region.name}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#726152]">
                    {region.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#DFD2BA] bg-[#E9D9BD]/55">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:py-20">
          <h2 className="font-editorial text-2xl font-semibold text-[#493324] sm:text-3xl">
            中国面，不止一种味道。
          </h2>
          <p className="mt-3 text-sm text-[#726152]">
            白象中国面 · 传承中华面食文化
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#B72D25] px-7 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
          >
            <span>探索白象风味面食</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
