import productsData from '../data/products.json';
import cultureData from '../data/culture.json';
import brandHistoryData from '../data/brandHistory.json';
import companyProfileData from '../data/companyProfile.json';
import newsData from '../data/news.json';
import navigationData from '../data/navigation.json';
import type {
  BrandDimension,
  BrandHistoryMilestone,
  CompanyMetricItem,
  CraftStage,
  CultureRegion,
  GroupCapability,
  NavigationItem,
  NewsArticle,
  ProductItem,
  ProductSeriesInfo,
  SiteConfig,
} from '../types';

/**
 * Data access service layer.
 * Currently backed by local structured JSON files.
 * Future backend REST/GraphQL endpoints can replace implementations here without modifying page components.
 */
export const contentService = {
  getProductSeries(): ProductSeriesInfo[] {
    return productsData.series as ProductSeriesInfo[];
  },

  getProducts(): ProductItem[] {
    return productsData.products as ProductItem[];
  },

  getProductById(productId: string): ProductItem | undefined {
    return (productsData.products as ProductItem[]).find((p) => p.productId === productId);
  },

  getCultureRegions(): CultureRegion[] {
    return cultureData.regions as CultureRegion[];
  },

  getCulturePhilosophyNote(): string {
    return cultureData.philosophyNote;
  },

  getBrandDimensions(): BrandDimension[] {
    return brandHistoryData.dimensions as BrandDimension[];
  },

  getBrandMilestones(): BrandHistoryMilestone[] {
    return brandHistoryData.milestones as BrandHistoryMilestone[];
  },

  getCraftStages(): CraftStage[] {
    return brandHistoryData.craftStages as CraftStage[];
  },

  getSiteConfig(): SiteConfig {
    return companyProfileData.site as SiteConfig;
  },

  getGroupCapabilities(): GroupCapability[] {
    return companyProfileData.capabilities as GroupCapability[];
  },

  getCompanyMetrics(): CompanyMetricItem[] {
    return companyProfileData.metrics as CompanyMetricItem[];
  },

  getNewsArticles(): NewsArticle[] {
    return newsData.articles as NewsArticle[];
  },

  getNewsBySlug(slug: string): NewsArticle | undefined {
    return (newsData.articles as NewsArticle[]).find((n) => n.slug === slug);
  },

  getNavigation(): {
    desktopNav: NavigationItem[];
    fullNav: NavigationItem[];
    mobileTabNav: NavigationItem[];
  } {
    return navigationData as {
      desktopNav: NavigationItem[];
      fullNav: NavigationItem[];
      mobileTabNav: NavigationItem[];
    };
  },
};
