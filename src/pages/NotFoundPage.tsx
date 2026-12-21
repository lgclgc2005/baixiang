import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta({
    title: '页面未找到 (404)',
    description: '您访问的页面不存在，返回白象食品官网首页继续探索中国面风味。',
  });

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-en-editorial text-sm tracking-[0.25em] text-[#B72D25]">404</p>
      <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#493324] sm:text-4xl">
        这碗面暂时不在桌上
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#726152]">
        您访问的地址可能已变更或暂不存在，不妨返回首页或继续探索白象产品系列。
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[46px] items-center gap-2 bg-[#B72D25] px-7 text-sm font-medium text-[#FAF7F1] hover:bg-[#93221B]"
        >
          <span>返回首页</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/products"
          className="inline-flex min-h-[46px] items-center border border-[#493324] px-7 text-sm font-medium text-[#493324] hover:bg-[#493324] hover:text-[#FAF7F1]"
        >
          <span>探索产品</span>
        </Link>
      </div>
    </section>
  );
};
