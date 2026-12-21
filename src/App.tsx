import React, { Component, Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const CulturePage = lazy(() =>
  import('./pages/CulturePage').then((m) => ({ default: m.CulturePage }))
);
const FlavorDiscoveryPage = lazy(() =>
  import('./pages/FlavorDiscoveryPage').then((m) => ({ default: m.FlavorDiscoveryPage }))
);
const CraftPage = lazy(() => import('./pages/CraftPage').then((m) => ({ default: m.CraftPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const GroupPage = lazy(() => import('./pages/GroupPage').then((m) => ({ default: m.GroupPage })));
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() =>
  import('./pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5EFE3] px-6 text-center text-[#493324]">
          <p className="font-en-editorial text-xs tracking-[0.2em] text-[#B72D25]">
            NOTICE
          </p>
          <h1 className="mt-2 font-editorial text-2xl font-semibold">页面加载遇到了一点小问题</h1>
          <p className="mt-3 text-sm text-[#726152]">请刷新页面或点击下方按钮返回首页。</p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.href = '/';
            }}
            className="mt-6 min-h-[44px] bg-[#B72D25] px-6 text-sm font-medium text-[#FAF7F1] hover:bg-[#93221B]"
          >
            返回首页
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageLoader: React.FC = () => (
  <div
    role="status"
    aria-label="页面加载中"
    className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-[#726152]"
  >
    <span className="inline-flex h-8 w-8 items-center justify-center border border-[#B72D25]/40 bg-[#FAF7F1] font-editorial text-xs text-[#B72D25]">
      象
    </span>
    <span className="text-xs tracking-[0.14em]">正在呈上一碗好面…</span>
  </div>
);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppErrorBoundary>
        <BrowserRouter>
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/culture" element={<CulturePage />} />
                <Route path="/discover" element={<FlavorDiscoveryPage />} />
                <Route path="/craft" element={<CraftPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/group" element={<GroupPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/:slug" element={<NewsDetailPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </AppErrorBoundary>
    </MotionConfig>
  );
}
