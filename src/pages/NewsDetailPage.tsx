import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { contentService } from '../services/contentService';
import { usePageMeta } from '../hooks/usePageMeta';
import { SmartImage } from '../components/SmartImage';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const allArticles = useMemo(() => contentService.getNewsArticles(), []);

  const currentIndex = allArticles.findIndex((a) => a.slug === slug);
  const article = currentIndex >= 0 ? allArticles[currentIndex] : undefined;

  usePageMeta({
    title: article ? article.title : '文章未找到',
    description: article ? article.summary : '您访问的品牌动态文章不存在或已下线。',
    path: slug ? `/news/${slug}` : '/news',
  });

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="font-en-editorial text-xs tracking-[0.2em] text-[#B72D25]">NOT FOUND</p>
        <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#493324]">
          未找到该篇品牌动态
        </h1>
        <p className="mt-3 text-sm text-[#726152]">
          该文章可能已被移除或链接地址有误，请返回列表浏览其他动态。
        </p>
        <Link
          to="/news"
          className="mt-7 inline-flex min-h-[46px] items-center gap-2 bg-[#B72D25] px-6 text-sm font-medium text-[#FAF7F1] hover:bg-[#93221B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>返回品牌动态</span>
        </Link>
      </section>
    );
  }

  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;
  const relatedArticles = allArticles.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <Link
        to="/news"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-[#726152] transition-colors hover:text-[#B72D25]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>返回品牌动态</span>
      </Link>

      <header className="mt-5">
        <p className="text-xs text-[#726152] tabular-nums">
          <span className="font-medium text-[#B72D25]">{article.category}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{article.sourceLabel}</span>
        </p>
        <h1 className="mt-3 font-editorial text-3xl font-semibold leading-[1.3] text-[#493324] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-base leading-[1.8] text-[#726152]">{article.summary}</p>
      </header>

      <div className="mt-8">
        <SmartImage
          src={article.coverImage}
          alt={article.coverAlt}
          priority
          containerClassName="aspect-[16/9] w-full"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mx-auto mt-10 max-w-2xl space-y-6 text-[16px] leading-[1.95] text-[#26231F]">
        {article.content.map((paragraph, idx) => (
          <p key={idx} className={idx === 0 && article.isDemoContent ? 'border border-[#DFD2BA] bg-[#FAF7F1] p-4 text-xs leading-relaxed text-[#726152]' : ''}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="上下篇动态导航"
        className="mt-14 grid gap-4 border-y border-[#DFD2BA] py-6 sm:grid-cols-2"
      >
        <div>
          {prevArticle && (
            <Link
              to={`/news/${prevArticle.slug}`}
              className="group block text-left"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#726152]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>上一篇</span>
              </span>
              <p className="mt-1 font-editorial text-base font-medium text-[#493324] group-hover:text-[#B72D25]">
                {prevArticle.title}
              </p>
            </Link>
          )}
        </div>
        <div className="sm:text-right">
          {nextArticle && (
            <Link
              to={`/news/${nextArticle.slug}`}
              className="group block"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#726152]">
                <span>下一篇</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-1 font-editorial text-base font-medium text-[#493324] group-hover:text-[#B72D25]">
                {nextArticle.title}
              </p>
            </Link>
          )}
        </div>
      </nav>

      {/* Related Stories */}
      <section className="mt-12">
        <h2 className="font-editorial text-xl font-semibold text-[#493324]">相关推荐</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {relatedArticles.map((item) => (
            <Link
              key={item.id}
              to={`/news/${item.slug}`}
              className="group border border-[#DFD2BA] bg-[#FAF7F1] p-5 transition-colors hover:border-[#B72D25]"
            >
              <p className="text-xs text-[#726152] tabular-nums">
                <span className="text-[#B72D25]">{item.category}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{item.date}</span>
              </p>
              <h3 className="mt-2 font-editorial text-base font-semibold leading-snug text-[#493324] group-hover:text-[#B72D25]">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
};
