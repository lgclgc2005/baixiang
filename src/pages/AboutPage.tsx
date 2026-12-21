import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { contentService } from '../services/contentService';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';
import { MotionReveal } from '../components/MotionReveal';

export const AboutPage: React.FC = () => {
  usePageMeta({
    title: '品牌故事｜认真做好每一碗面',
    description:
      '了解白象食品的品牌理念、白象中国面战略视角、味汤面料艺五个维度以及品牌发展脉络。',
    path: '/about',
  });

  const dimensions = useMemo(() => contentService.getBrandDimensions(), []);
  const milestones = useMemo(() => contentService.getBrandMilestones(), []);

  return (
    <div>
      {/* Brand Documentary Opener */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <SectionTitle
          as="h1"
          kicker="MADE WITH CARE, ROOTED IN CHINA"
          title="认真做好每一碗面"
          description="一碗面，连接着日常生活，也承载着熟悉的味道与温情。我们希望通过现代食品制造与东方美学表达，让更多人重新认识中国面。"
        />
        <div className="mt-8">
          <SmartImage
            src={MEDIA_ASSETS.regionalNoodlesFeast.src}
            alt="温暖木桌上的四碗中国面食"
            priority
            containerClassName="aspect-[16/9] w-full max-h-[460px]"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Five Dimensions of Baixiang Chinese Noodles */}
      <section className="border-y border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle
            kicker="OUR PHILOSOPHY"
            title="白象中国面 · 五维匠心"
            description="从味型、汤头、面体、配料与工艺五个维度出发，诠释一碗好面的完整风貌。"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {dimensions.map((item, idx) => (
              <MotionReveal key={item.key} delay={idx * 0.05}>
                <div className="flex h-full flex-col border border-[#DFD2BA] bg-[#F5EFE3] p-6">
                  <span className="font-editorial text-4xl font-semibold text-[#B72D25]">
                    {item.label}
                  </span>
                  <h3 className="mt-3 font-editorial text-lg font-semibold text-[#493324]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#726152]">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Journey Timeline */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          kicker="OUR JOURNEY"
          title="匠心行远 · 品牌历程"
          description="以下为结构化品牌发展框架，未经过官方档案核验的具体年份与事件数据均以阶段性标题呈现，不作虚构。"
        />

        <ol className="mt-10 space-y-0 border-t border-[#DFD2BA]">
          {milestones.map((m) => (
            <li
              key={m.title}
              className="grid gap-3 border-b border-[#DFD2BA] py-7 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-3">
                <p className="font-editorial text-xl font-semibold text-[#B72D25]">
                  {m.year}
                </p>
              </div>
              <div className="sm:col-span-9">
                <h3 className="font-editorial text-xl font-semibold text-[#493324]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.85] text-[#26231F]">
                  {m.description}
                </p>
                <p className="mt-2 text-xs text-[#726152]">{m.verificationNote}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Dual Spirit Editorial Cards */}
      <section className="border-t border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle kicker="OUR SPIRIT" title="人间烟火，初心如一" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="border border-[#DFD2BA] bg-[#F5EFE3]">
              <SmartImage
                src={MEDIA_ASSETS.wheatCraftHands.src}
                alt="麦香与匠心手作"
                containerClassName="aspect-[16/10] w-full"
                className="h-full w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-editorial text-xl font-semibold text-[#493324]">
                  踏实专注 · 深耕本味
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#726152]">
                  从麦田到餐桌，始终保持对每一粒小麦、每一口汤头与每一道工序的敬畏与认真。
                </p>
              </div>
            </article>
            <article className="border border-[#DFD2BA] bg-[#F5EFE3]">
              <SmartImage
                src={MEDIA_ASSETS.spicyChiliNoodles.src}
                alt="热辣鲜活的中国面食"
                containerClassName="aspect-[16/10] w-full"
                className="h-full w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-editorial text-xl font-semibold text-[#493324]">
                  传承创新 · 温暖相伴
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#726152]">
                  扎根中国地域饮食特色，持续用当代产品语言与体验方式，让日常一餐更有温度。
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#DFD2BA] bg-[#E9D9BD]/55">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:py-20">
          <h2 className="font-editorial text-2xl font-semibold text-[#493324] sm:text-3xl">
            一碗中国面，让世界爱上中国味
          </h2>
          <Link
            to="/products"
            className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#B72D25] px-7 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
          >
            <span>探索白象好面</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
