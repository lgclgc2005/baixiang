import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { contentService } from '../services/contentService';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionTitle } from '../components/SectionTitle';
import { SmartImage } from '../components/SmartImage';

export const GroupPage: React.FC = () => {
  usePageMeta({
    title: '集团实力｜现代食品制造，传承中国味道',
    description:
      '了解白象食品产业布局、产品体系、制造品控、研发发展以及可配置的商务合作联系入口。',
    path: '/group',
  });

  const site = useMemo(() => contentService.getSiteConfig(), []);
  const capabilities = useMemo(() => contentService.getGroupCapabilities(), []);
  const metrics = useMemo(() => contentService.getCompanyMetrics(), []);

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', company: '', topic: '渠道与经销合作', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetInquiry = () => {
    setSubmitted(false);
    setFormState({ name: '', company: '', topic: '渠道与经销合作', message: '' });
    setInquiryOpen(false);
  };

  return (
    <div>
      {/* Architectural Industrial Opener */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <SectionTitle
          as="h1"
          kicker="MODERN FOOD MANUFACTURING"
          title="现代食品制造，传承中国味道"
          description="以现代食品制造体系与严谨品控意识，守护中国面的稳定品质与持续创新。"
        />
        <div className="mt-8">
          <SmartImage
            src={MEDIA_ASSETS.modernFoodFacility.src}
            alt={MEDIA_ASSETS.modernFoodFacility.alt}
            priority
            containerClassName="aspect-[16/9] w-full max-h-[460px]"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* 2x2 Manufacturing Capabilities Matrix */}
      <section className="border-y border-[#DFD2BA] bg-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle kicker="MANUFACTURING CAPABILITIES" title="核心制造实力" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
            {capabilities.map((cap) => (
              <article
                key={cap.index}
                className="flex flex-col border border-[#DFD2BA] bg-[#F5EFE3] sm:flex-row"
              >
                <div className="sm:w-[42%] sm:shrink-0">
                  <SmartImage
                    src={cap.image}
                    alt={cap.imageAlt}
                    containerClassName="aspect-[4/3] h-full w-full"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-en-editorial text-2xl font-semibold text-[#C49A56] tabular-nums">
                      {cap.index}
                    </span>
                    <span className="font-en-editorial text-xs tracking-[0.14em] text-[#726152]">
                      {cap.englishTitle}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#493324]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#726152]">
                    {cap.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Configurable Verified Corporate Data Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          kicker="CORPORATE FACTS"
          title="企业信息配置位"
          description="遵循严谨原则，所有未核实的生产基地数量、营收规模、市场份额与认证信息均以占位符标示，可通过 src/data/companyProfile.json 统一配置。"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="border border-[#DFD2BA] bg-[#FAF7F1] p-6"
            >
              <p className="font-editorial text-2xl font-semibold text-[#493324] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#B72D25]">{metric.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#726152]">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Business Partnership Section */}
      <section id="partnership" className="border-t border-[#DFD2BA] bg-[#E9D9BD]/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionTitle
                kicker="PARTNERSHIP"
                title="商务合作与联系"
                description="欢迎渠道经销、供应链协同、品牌联名及媒体沟通伙伴与我们取得联系。正式联系邮箱与热线请以企业官方配置信息为准。"
              />
              <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#726152]">品牌联系邮箱</dt>
                  <dd className="mt-1 font-medium text-[#493324]">{site.contactEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#726152]">商务合作邮箱</dt>
                  <dd className="mt-1 font-medium text-[#493324]">{site.businessEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#726152]">服务热线</dt>
                  <dd className="mt-1 font-medium text-[#493324]">{site.serviceHotline}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#726152]">总部地址</dt>
                  <dd className="mt-1 font-medium text-[#493324]">{site.headquarters}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#B72D25] px-7 text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B] sm:w-auto sm:min-w-[220px]"
              >
                <span>发起商务合作意向</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/news"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#493324] bg-transparent px-7 text-sm font-medium text-[#493324] transition-colors hover:bg-[#493324] hover:text-[#FAF7F1] sm:w-auto sm:min-w-[220px]"
              >
                <span>浏览品牌动态</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Inquiry Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="商务合作意向"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#26231F]/65 p-4 backdrop-blur-sm"
            onClick={resetInquiry}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="w-full max-w-lg border border-[#DFD2BA] bg-[#FAF7F1] p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#493324]">
                    商务合作意向单
                  </h2>
                  <p className="mt-1 text-xs text-[#726152]">
                    演示交互表单：数据仅在本地展示确认状态，不向外部服务器发送。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetInquiry}
                  aria-label="关闭表单"
                  className="flex h-10 w-10 items-center justify-center text-[#726152] hover:text-[#493324]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#B72D25]" aria-hidden="true" />
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-[#493324]">
                    已收到您的演示意向
                  </h3>
                  <p className="mt-2 text-sm text-[#726152]">
                    感谢 {formState.name}（{formState.company || '个人/团队'}）对「{formState.topic}」的关注。正式环境将对接企业商务后台与邮件通知。
                  </p>
                  <button
                    type="button"
                    onClick={resetInquiry}
                    className="mt-6 min-h-[44px] bg-[#493324] px-6 text-sm font-medium text-[#FAF7F1] hover:bg-[#B72D25]"
                  >
                    关闭窗口
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="partner-name" className="block text-xs font-medium text-[#493324]">
                      联系人姓名
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="请输入您的姓名"
                      className="mt-1.5 min-h-[44px] w-full border border-[#DFD2BA] bg-[#F5EFE3] px-3.5 text-sm text-[#26231F] focus:border-[#B72D25] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="partner-company" className="block text-xs font-medium text-[#493324]">
                      公司或机构名称
                    </label>
                    <input
                      id="partner-company"
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="选填"
                      className="mt-1.5 min-h-[44px] w-full border border-[#DFD2BA] bg-[#F5EFE3] px-3.5 text-sm text-[#26231F] focus:border-[#B72D25] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="partner-topic" className="block text-xs font-medium text-[#493324]">
                      合作方向
                    </label>
                    <select
                      id="partner-topic"
                      value={formState.topic}
                      onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full border border-[#DFD2BA] bg-[#F5EFE3] px-3.5 text-sm text-[#26231F] focus:border-[#B72D25] focus:outline-none"
                    >
                      <option>渠道与经销合作</option>
                      <option>供应链与原料协同</option>
                      <option>品牌联名与文化活动</option>
                      <option>媒体沟通与其他</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="partner-message" className="block text-xs font-medium text-[#493324]">
                      合作说明
                    </label>
                    <textarea
                      id="partner-message"
                      rows={3}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="请简述合作意向与沟通需求…"
                      className="mt-1.5 w-full border border-[#DFD2BA] bg-[#F5EFE3] p-3.5 text-sm text-[#26231F] focus:border-[#B72D25] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[48px] w-full bg-[#B72D25] text-sm font-medium text-[#FAF7F1] transition-colors hover:bg-[#93221B]"
                  >
                    提交演示意向
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
