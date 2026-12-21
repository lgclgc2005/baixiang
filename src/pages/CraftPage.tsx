import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { contentService } from '../services/contentService';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';
import { MotionReveal } from '../components/MotionReveal';

export const CraftPage: React.FC = () => {
  usePageMeta({
    title: '原料与工艺｜从一粒麦子，到一碗好面',
    description:
      '走进原料之源、面体之艺、汤料之味与品质之道四大篇章，了解一碗好面背后的匠心流程与品质意识。',
    path: '/craft',
  });

  const stages = useMemo(() => contentService.getCraftStages(), []);

  return (
    <div>
      {/* Atmospheric Opener */}
      <section className="border-b border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-5">
            <SectionTitle
              as="h1"
              kicker="FROM WHEAT TO NOODLES"
              title="从一粒麦子，到一碗好面"
              description="好味道，始于对每一个细节的认真。以纵向叙事走进原料、面体、汤料与品质管理的四个关键篇章。"
            />
          </div>
          <div className="lg:col-span-7">
            <SmartImage
              src={MEDIA_ASSETS.wheatCraftHands.src}
              alt={MEDIA_ASSETS.wheatCraftHands.alt}
              priority
              containerClassName="aspect-[16/10] w-full"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Four Vertical Craft Chapters */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="space-y-16 lg:space-y-24">
          {stages.map((stage, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <MotionReveal key={stage.index}>
                <article className="grid items-center gap-8 border-b border-[#DFD2BA] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <SmartImage
                      src={stage.image}
                      alt={stage.imageAlt}
                      containerClassName="aspect-[4/3] w-full lg:aspect-[16/10]"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-en-editorial text-4xl font-semibold text-[#C49A56] tabular-nums sm:text-5xl">
                        {stage.index}
                      </span>
                      <span className="font-en-editorial text-xs tracking-[0.18em] text-[#726152]">
                        {stage.englishTitle}
                      </span>
                    </div>
                    <h2 className="mt-3 font-editorial text-2xl font-semibold text-[#493324] sm:text-3xl">
                      {stage.title}
                    </h2>
                    <p className="mt-3 font-editorial text-base leading-relaxed text-[#493324]/90">
                      {stage.summary}
                    </p>
                    <p className="mt-4 text-sm leading-[1.9] text-[#726152]">
                      {stage.detail}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        <p className="mt-12 border-t border-[#DFD2BA] pt-6 text-xs leading-relaxed text-[#726152]">
          说明：本页面呈现面食制作理念与核心流程框架，未虚构具体检测数值、专利技术参数或未经核实的认证编号；如需披露专项工艺数据，请在官方资料核验后统一配置。
        </p>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#DFD2BA] bg-[#E9D9BD]/50">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:py-20">
          <h2 className="font-editorial text-2xl font-semibold text-[#493324] sm:text-3xl">
            一碗中国面，倾注自然与匠心
          </h2>
          <Link
            to="/products"
            className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#B72D25] px-7 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
          >
            <span>探索白象产品</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
