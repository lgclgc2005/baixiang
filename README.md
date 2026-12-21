# 白象食品官方网站改版项目（A Taste of China）

融合东方美食美学、现代品牌叙事、产品探索与规则化风味推荐体验的现代中国面食品牌官方网站。

## 页面架构（8大核心页面 + 新闻详情 + 404）

| 路由 | 页面名称 | 核心内容与交互 |
| --- | --- | --- |
| `/` | 首页 Home | 品牌主视觉 Hero、四大产品系列、风味探索快捷入口、文化/工艺/品牌理念/集团/动态模块 |
| `/products` | 产品探索 Products | 系列与风味筛选、URL 参数同步、产品详情抽屉/底部弹窗、图片放大预览、包装占位说明 |
| `/culture` | 中国面文化 Culture | 可交互中国面风味地域示意地图（北方、西北、四川、江南）与地域面食文化档案 |
| `/discover` | 风味探索 Flavor Discovery | 口味 / 口感 / 场景三步选择 + 本地规则推荐引擎实时排序与匹配理由 |
| `/craft` | 原料与工艺 Craft | 原料之源、面体之艺、汤料之味、品质之道四章纵向视觉叙事 |
| `/about` | 品牌故事 About | 品牌理念、“味汤面料艺”五维匠心与结构化发展脉络 |
| `/group` | 集团实力 Group | 现代制造园区视觉、核心能力矩阵、可配置企业信息占位与商务合作意向演示表单 |
| `/news` | 品牌动态 News | 分类筛选、置顶推荐、分页加载更多 |
| `/news/:slug` | 动态详情 | 独立阅读排版、上下篇导航、相关推荐 |
| `*` | 404 | 友好错误引导页 |

## 技术栈与目录结构

- React 19 + TypeScript + Vite + Tailwind CSS v4
- React Router v7 + Framer Motion + Lucide Icons
- 全部业务内容数据驱动，与页面组件分离：
  - `src/data/`：`products.json`、`culture.json`、`brandHistory.json`、`companyProfile.json`、`news.json`、`navigation.json`
  - `src/services/contentService.ts`：统一数据访问层，后续可无缝替换为后端 API
  - `src/engines/flavorRecommendationEngine.ts`：第一阶段本地规则推荐引擎（已预留第二阶段 AI 推荐扩展接口）
  - `src/utils/mediaAssets.ts`：统一图片资源注册表

## 运行与构建

```bash
npm install
npm run dev
npm run build
npm run lint
```

## 待接入官方真实素材清单（合规声明）

1. **官方品牌 Logo SVG**：请替换 `src/components/BrandLogo.tsx` 中的红色印章占位标志。
2. **官方真实产品包装图**：请在 `src/data/products.json` 的 `packagingImage` 字段填写授权透明底包装图路径（当前严格遵守不以 AI 重绘品牌包装的规定，以占位框明示）。
3. **企业核实数据与联系方式**：请在 `src/data/companyProfile.json` 更新生产基地数量、营收份额、认证编号、客服热线、官方邮箱、总部地址及 ICP 备案号。
4. **品牌历史年份**：请在 `src/data/brandHistory.json` 经企业档案确认后补充精确里程碑年份。
5. **官方新闻稿件**：`src/data/news.json` 当前条目均标注为演示内容，正式上线前请替换为经审核的官方新闻稿与实拍图。
