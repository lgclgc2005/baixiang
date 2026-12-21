import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { contentService } from '../services/contentService';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { usePageMeta } from '../hooks/usePageMeta';
import { SmartImage } from '../components/SmartImage';
import { SectionTitle } from '../components/SectionTitle';
import { MotionReveal } from '../components/MotionReveal';

export const HomePage: React.FC = () => {
  usePageMeta({
    title: '一碗中国面，让世界爱上中国味',
    description:
      '白象食品官方网站，从一粒麦子的自然生长到一碗热气腾腾的中国面。探索汤好喝、大辣娇、大骨面、走街串巷系列，发现属于你的中国面风味。',
    path: '/',
  });

  const prefersReduced = useReducedMotion();
  const seriesList = contentService.getProductSeries();
  const regions = contentService.getCultureRegions();
  const craftStages = contentService.getCraftStages();
  const dimensions = contentService.getBrandDimensions();
  const news = contentService.getNewsArticles().slice(0, 3);

  return (
    <div>
      {/* A. Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#DFD2BA]/70">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 pb-12 pt-8 sm:px-6 md:pt-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="flex flex-col justify-center lg:col-span-5">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-en-editorial text-xs font-medium tracking-[0.22em] text-[#B72D25]"
            >
              A TASTE OF CHINA.
            </motion.p>
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 font-editorial text-[36px] font-semibold leading-[1.2] tracking-[0.02em] text-[#493324] sm:text-[44px] lg:text-[52px]"
            >
              一碗中国面
              <br />
              让世界爱上中国味
            </motion.h1>
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-md text-[15px] leading-[1.85] text-[#726152] sm:text-base"
            >
              从一粒麦子的自然生长，到一碗热气腾腾的中国面。以现代食品制造与东方饮食美学，呈现大江南北的丰富风味。
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/products"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#B72D25] px-7 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
              >
                <span>探索白象好面</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/discover"
                className="inline-flex min-h-[48px] items-center gap-1.5 border-b border-[#493324]/40 px-1 text-sm font-medium text-[#493324] transition-colors hover:border-[#B72D25] hover:text-[#B72D25]"
              >
                <span>风味探索</span>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SmartImage
              src={MEDIA_ASSETS.heroSoupNoodles.src}
              alt={MEDIA_ASSETS.heroSoupNoodles.alt}
              priority
              containerClassName="aspect-[16/10] w-full lg:h-full lg:min-h-[460px]"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* B. Product Series Exploration */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            kicker="EXPLORE OUR NOODLES"
            title="一碗好面，百种风味"
            description="四大代表系列，覆盖醇厚高汤、酣畅热辣、经典骨汤与地方特色。"
          />
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#493324] transition-colors hover:text-[#B72D25] whitespace-nowrap shrink-0"
          >
            <span>查看全部产品</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile horizontal swipe carousel / Desktop 4-col grid */}
        <div className="no-scrollbar -mx-4 mt-8 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {seriesList.map((series, idx) => (
            <MotionReveal
              key={series.id}
              delay={idx * 0.06}
              className="w-[74vw] shrink-0 sm:w-auto"
            >
              <Link
                to={`/products?series=${series.id}`}
                className="group flex h-full flex-col border border-[#DFD2BA] bg-[#FAF7F1] transition-transform duration-200 hover:-translate-y-1"
              >
                <SmartImage
                  src={series.coverImage}
                  alt={series.coverAlt}
                  containerClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#B72D25]">
                    {series.subtitle} · {series.accentLabel}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#493324] group-hover:text-[#B72D25]">
                    {series.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#726152]">
                    {series.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#493324] group-hover:text-[#B72D25]">
                    <span>进入系列</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* C. Flavor Discovery Interactive Teaser */}
      <section className="border-y border-[#DFD2BA] bg-[#E9D9BD]/50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <SectionTitle
              kicker="FLAVOR DISCOVERY"
              title="今天，想吃什么味道？"
              description="通过口味、口感与用餐场景三个轻量选择，让本地风味推荐引擎为你匹配契合的白象面食方向。"
            />
            <div className="mt-7 flex flex-wrap gap-3">
              {(['浓郁汤鲜', '酣畅辣味', '经典骨汤', '地方特色'] as const).map((flavor) => (
                <Link
                  key={flavor}
                  to={`/discover?flavor=${encodeURIComponent(flavor)}`}
                  className="inline-flex min-h-[44px] items-center border border-[#C49A56]/70 bg-[#FAF7F1] px-4 text-sm text-[#493324] transition-colors hover:border-[#B72D25] hover:bg-[#B72D25] hover:text-[#FAF7F1]"
                >
                  {flavor}
                </Link>
              ))}
            </div>
            <Link
              to="/discover"
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#493324] px-6 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#B72D25]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>开始完整风味测试</span>
            </Link>
          </div>
          <div className="lg:col-span-6">
            <SmartImage
              src={MEDIA_ASSETS.boneBrothNoodles.src}
              alt={MEDIA_ASSETS.boneBrothNoodles.alt}
              containerClassName="aspect-[4/3] w-full"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* D. Culture Feature */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
            <SmartImage
              src={MEDIA_ASSETS.regionalNoodlesFeast.src}
              alt={MEDIA_ASSETS.regionalNoodlesFeast.alt}
              containerClassName="aspect-[16/10] w-full lg:h-full"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
            <SectionTitle
              kicker="CHINESE NOODLE CULTURE"
              title="一方水土，一味中国面"
              description="从北方麦香到西北高汤，从巴蜀麻辣到江南清鲜，每一碗中国面都映照着土地与生活。"
            />
            <ul className="mt-7 divide-y divide-[#DFD2BA] border-y border-[#DFD2BA]">
              {regions.map((region) => (
                <li key={region.id}>
                  <Link
                    to={`/culture?region=${region.id}`}
                    className="group flex min-h-[52px] items-center justify-between py-3 text-sm"
                  >
                    <span className="font-editorial text-[17px] text-[#493324] group-hover:text-[#B72D25]">
                      {region.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#C49A56] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/culture"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#B72D25] hover:underline underline-offset-4"
            >
              <span>走进中国面文化地图</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* E. Craft Preview */}
      <section className="border-t border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionTitle
                kicker="FROM WHEAT TO NOODLES"
                title="从一粒麦子，到一碗好面"
                description="原料之源、面体之艺、汤料之味与品质之道，串联起一碗中国面背后的用心。"
              />
              <ol className="mt-8 space-y-5">
                {craftStages.map((stage) => (
                  <li key={stage.index} className="flex items-baseline gap-4 border-b border-[#E9D9BD] pb-4">
                    <span className="font-en-editorial text-xl font-semibold text-[#C49A56] tabular-nums">
                      {stage.index}
                    </span>
                    <div>
                      <h3 className="font-editorial text-lg font-medium text-[#493324]">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#726152]">{stage.summary}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                to="/craft"
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#493324] hover:text-[#B72D25]"
              >
                <span>查看原料与工艺篇章</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <SmartImage
                src={MEDIA_ASSETS.wheatCraftHands.src}
                alt={MEDIA_ASSETS.wheatCraftHands.alt}
                containerClassName="aspect-[4/3] w-full"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* F. Brand Philosophy Statement */}
      <section className="border-t border-[#DFD2BA] bg-[#F5EFE3]">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-24">
          <SectionTitle
            kicker="OUR PHILOSOPHY"
            title="认真做好每一碗面"
            description="一碗面连接着日常生活，承载着熟悉的中国味道。我们以五个维度，守护每一餐的温润与安心。"
            align="center"
          />
          <div className="mt-10 grid grid-cols-5 gap-2 border-y border-[#DFD2BA] py-7 sm:gap-6">
            {dimensions.map((d) => (
              <div key={d.key} className="text-center">
                <p className="font-editorial text-2xl font-semibold text-[#B72D25] sm:text-3xl">
                  {d.label}
                </p>
                <p className="mt-1 text-[11px] text-[#726152] sm:text-xs">{d.title}</p>
              </div>
            ))}
          </div>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#493324] hover:text-[#B72D25]"
          >
            <span>阅读品牌故事</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* G. Group Strength & Latest News */}
      <section className="border-t border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <SectionTitle
              kicker="GROUP STRENGTH"
              title="现代食品制造，传承中国味道"
              description="依托现代食品园区与规范化品质管理，让中国面风味稳健走进更多家庭与国际视野。"
            />
            <SmartImage
              src={MEDIA_ASSETS.modernFoodFacility.src}
              alt={MEDIA_ASSETS.modernFoodFacility.alt}
              containerClassName="mt-7 aspect-[16/10] w-full"
              className="h-full w-full object-cover"
            />
            <Link
              to="/group"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#493324] hover:text-[#B72D25]"
            >
              <span>了解集团实力与商务合作</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <SectionTitle kicker="LATEST NEWS" title="白象新鲜事" />
              <Link
                to="/news"
                className="text-sm font-medium text-[#493324] hover:text-[#B72D25] whitespace-nowrap shrink-0"
              >
                全部动态 →
              </Link>
            </div>
            <div className="mt-8 divide-y divide-[#E9D9BD] border-t border-[#E9D9BD]">
              {news.map((article) => (
                <article key={article.id} className="py-5">
                  <Link to={`/news/${article.slug}`} className="group block">
                    <p className="text-xs text-[#726152] tabular-nums">
                      <span className="text-[#B72D25]">{article.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      {article.isDemoContent && (
                        <>
                          <span className="mx-2" aria-hidden="true">·</span>
                          <span>演示内容</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-2 font-editorial text-lg font-semibold leading-snug text-[#493324] group-hover:text-[#B72D25] sm:text-xl">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#726152] line-clamp-2">
                      {article.summary}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
