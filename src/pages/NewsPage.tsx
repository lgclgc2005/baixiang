import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { contentService } from '../services/contentService';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';

const categories = ['全部', '品牌动态', '产品上新', '品牌活动', '企业资讯'] as const;
const PAGE_SIZE = 4;

export const NewsPage: React.FC = () => {
  usePageMeta({
    title: '品牌动态｜白象新鲜事',
    description:
      '浏览白象食品品牌动态、产品上新、品牌活动与企业资讯栏目（当前版本使用明确标记的演示内容）。',
    path: '/news',
  });

  const articles = useMemo(() => contentService.getNewsArticles(), []);
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const filteredArticles = useMemo(() => {
    if (activeCategory === '全部') return articles;
    return articles.filter((a) => a.category === activeCategory);
  }, [articles, activeCategory]);

  const featured = filteredArticles[0];
  const restArticles = filteredArticles.slice(1, visibleCount);
  const hasMore = filteredArticles.length > visibleCount;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <SectionTitle
          as="h1"
          kicker="LATEST STORIES & NEWS"
          title="白象新鲜事"
          description="探索品牌故事、产品风味笔记与企业资讯。当前文章均为明确标注的演示内容，正式上线前请替换为官方审核新闻稿。"
        />

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap border px-4 text-sm transition-colors ${
                activeCategory === cat
                  ? 'border-[#B72D25] bg-[#B72D25] font-medium text-[#FAF7F1]'
                  : 'border-[#DFD2BA] bg-[#FAF7F1] text-[#493324] hover:border-[#B72D25]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured + Editorial Feed */}
      <section className="border-t border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {filteredArticles.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-xl text-[#493324]">当前分类暂无内容</p>
              <button
                type="button"
                onClick={() => handleCategoryChange('全部')}
                className="mt-4 min-h-[44px] bg-[#493324] px-6 text-sm text-[#FAF7F1] hover:bg-[#B72D25]"
              >
                查看全部动态
              </button>
            </div>
          ) : (
            <>
              {/* Featured Top Story */}
              {featured && (
                <article className="group grid items-stretch gap-6 border border-[#DFD2BA] bg-[#F5EFE3] lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <Link to={`/news/${featured.slug}`} className="block h-full">
                      <SmartImage
                        src={featured.coverImage}
                        alt={featured.coverAlt}
                        priority
                        containerClassName="aspect-[16/10] h-full w-full"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                    <p className="text-xs text-[#726152] tabular-nums">
                      <span className="font-medium text-[#B72D25]">{featured.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{featured.date}</span>
                      {featured.isDemoContent && (
                        <>
                          <span className="mx-2" aria-hidden="true">·</span>
                          <span>演示内容</span>
                        </>
                      )}
                    </p>
                    <h2 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#493324] sm:text-3xl">
                      <Link
                        to={`/news/${featured.slug}`}
                        className="transition-colors hover:text-[#B72D25]"
                      >
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="mt-4 text-sm leading-[1.85] text-[#726152]">
                      {featured.summary}
                    </p>
                    <Link
                      to={`/news/${featured.slug}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#B72D25] hover:text-[#93221B]"
                    >
                      <span>阅读详情</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )}

              {/* Remaining Articles Grid */}
              {restArticles.length > 0 && (
                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                  {restArticles.map((article) => (
                    <article
                      key={article.id}
                      className="group flex flex-col border border-[#DFD2BA] bg-[#F5EFE3]/70"
                    >
                      <Link to={`/news/${article.slug}`} className="block">
                        <SmartImage
                          src={article.coverImage}
                          alt={article.coverAlt}
                          containerClassName="aspect-[16/10] w-full"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-5">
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
                        <h3 className="mt-2 font-editorial text-lg font-semibold leading-snug text-[#493324]">
                          <Link
                            to={`/news/${article.slug}`}
                            className="transition-colors hover:text-[#B72D25]"
                          >
                            {article.title}
                          </Link>
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#726152]">
                          {article.summary}
                        </p>
                        <Link
                          to={`/news/${article.slug}`}
                          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#493324] group-hover:text-[#B72D25]"
                        >
                          <span>阅读全文</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Load More */}
              {hasMore && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex min-h-[46px] items-center justify-center border border-[#493324] bg-transparent px-8 text-sm font-medium text-[#493324] transition-colors hover:bg-[#493324] hover:text-[#FAF7F1]"
                  >
                    查看更多动态
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};
