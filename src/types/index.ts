export type ProductSeriesId = 'tanghaohao' | 'dalajiao' | 'dagumian' | 'zoujiechuanxiang';

export type FlavorFilter = '全部' | '浓郁汤鲜' | '酣畅辣味' | '经典骨汤' | '地方特色';
export type TextureTag = '筋道爽滑' | '浓郁入味' | '清爽不腻' | '丰富配料';
export type SceneTag = '日常一餐' | '夜宵时刻' | '工作间隙' | '想吃点特别的';

export interface ProductItem {
  productId: string;
  productName: string;
  series: string;
  seriesId: ProductSeriesId;
  category: '汤面' | '拌面' | '辣味' | '经典风味';
  description: string;
  packagingImage: string | null;
  packagingNote: string;
  foodImage: string;
  foodImageAlt: string;
  flavorTags: string[];
  textureTags: TextureTag[];
  sceneTags: SceneTag[];
  highlightReason: string;
  productDetail: {
    brothNote: string;
    noodleNote: string;
    servingSuggestion: string;
    specStatus: string;
  };
  available: boolean;
  officialUrl: string;
}

export interface ProductSeriesInfo {
  id: ProductSeriesId;
  name: string;
  subtitle: string;
  englishName: string;
  tagline: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  accentLabel: string;
}

export interface CultureRegion {
  id: string;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  characteristics: string[];
  representativeStyles: string;
  image: string;
  imageAlt: string;
  mapX: number;
  mapY: number;
  relatedSeriesId: ProductSeriesId;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: '品牌动态' | '产品上新' | '品牌活动' | '企业资讯';
  date: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  content: string[];
  isDemoContent: boolean;
  sourceLabel: string;
}

export interface BrandHistoryMilestone {
  year: string;
  title: string;
  description: string;
  verificationNote: string;
}

export interface BrandDimension {
  key: string;
  label: string;
  title: string;
  description: string;
}

export interface CraftStage {
  index: string;
  title: string;
  englishTitle: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface GroupCapability {
  index: string;
  title: string;
  englishTitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CompanyMetricItem {
  value: string;
  label: string;
  note: string;
}

export interface NavigationItem {
  label: string;
  path: string;
  showInDesktopHeader?: boolean;
  showInMobileTab?: boolean;
}

export interface SiteConfig {
  brandName: string;
  brandEnglish: string;
  slogan: string;
  englishSlogan: string;
  contactEmail: string;
  businessEmail: string;
  serviceHotline: string;
  headquarters: string;
  icpRecord: string;
  copyrightText: string;
}

export interface FlavorPreference {
  flavor: Exclude<FlavorFilter, '全部'> | null;
  texture: TextureTag | null;
  scene: SceneTag | null;
}

export interface RecommendationResult {
  product: ProductItem;
  score: number;
  matchedReasons: string[];
}
