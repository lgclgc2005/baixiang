import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { contentService } from '../services/contentService';

export const Footer: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const site = contentService.getSiteConfig();
  const { fullNav } = contentService.getNavigation();
  const seriesList = contentService.getProductSeries();

  return (
    <>
      <footer className="border-t border-[#DFD2BA] bg-[#E9D9BD]/45 text-[#493324]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <Link to="/" aria-label="白象食品首页">
                <BrandLogo showEnglish />
              </Link>
              <p className="mt-4 font-editorial text-lg leading-relaxed text-[#493324]">
                {site.slogan}
              </p>
              <p className="mt-1 font-en-editorial text-xs tracking-[0.2em] text-[#726152]">
                {site.englishSlogan}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-5">
              <div>
                <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#726152]">
                  网站导航
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {fullNav.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="text-[#493324]/85 transition-colors hover:text-[#B72D25]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#726152]">
                  核心系列
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {seriesList.map((series) => (
                    <li key={series.id}>
                      <Link
                        to={`/products?series=${series.id}`}
                        className="text-[#493324]/85 transition-colors hover:text-[#B72D25]"
                      >
                        {series.name} · {series.subtitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#726152]">
                联系与合作
              </h3>
              <dl className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#726152]">
                <div>
                  <dt className="font-medium text-[#493324]">品牌联系</dt>
                  <dd>{site.contactEmail}</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#493324]">商务合作</dt>
                  <dd>
                    <Link
                      to="/group#partnership"
                      className="underline decoration-[#C49A56] underline-offset-4 transition-colors hover:text-[#B72D25]"
                    >
                      查看商务合作入口
                    </Link>
                    <span className="block">{site.businessEmail}</span>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-[#493324]">客服热线</dt>
                  <dd>{site.serviceHotline}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#DFD2BA] pt-6 text-xs text-[#726152] sm:flex-row sm:items-center sm:justify-between">
            <p>{site.copyrightText}</p>
            <div className="flex flex-wrap items-center gap-4">
              <span>{site.icpRecord}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="transition-colors hover:text-[#B72D25]"
              >
                隐私政策说明
              </button>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="隐私政策说明"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#26231F]/65 p-4 backdrop-blur-sm"
            onClick={() => setPrivacyOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="w-full max-w-lg border border-[#DFD2BA] bg-[#FAF7F1] p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#493324]">
                  隐私政策说明
                </h2>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="关闭隐私政策"
                  className="flex h-10 w-10 items-center justify-center text-[#726152] hover:text-[#493324]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#726152]">
                <p>
                  本网站当前为白象食品官方网站改版演示工程，所有产品筛选、风味推荐与站内搜索均在您的浏览器本地运行，不主动收集、上传或存储您的个人身份信息。
                </p>
                <p>
                  正式上线版本将接入经企业法务审核的完整《隐私政策》及《用户服务协议》，明确说明联系方式、COOKIE 使用与数据保护条款。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="mt-6 min-h-[44px] w-full bg-[#493324] px-5 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#B72D25]"
              >
                我已了解
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
