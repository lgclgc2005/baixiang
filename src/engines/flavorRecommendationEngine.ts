import type { FlavorPreference, ProductItem, RecommendationResult } from '../types';

/**
 * Local rule-based flavor recommendation engine (Phase 1).
 * Structured cleanly so Phase 2 can swap or augment scoring with a server-side AI recommendation endpoint.
 */
export function recommendProducts(
  products: ProductItem[],
  preferences: FlavorPreference
): RecommendationResult[] {
  const { flavor, texture, scene } = preferences;

  const hasAnyPreference = Boolean(flavor || texture || scene);
  if (!hasAnyPreference) {
    return [];
  }

  const results: RecommendationResult[] = products
    .filter((product) => product.available)
    .map((product) => {
      let score = 0;
      const matchedReasons: string[] = [];

      if (flavor && product.flavorTags.includes(flavor)) {
        score += 45;
        matchedReasons.push(`契合「${flavor}」口味偏好`);
      } else if (flavor) {
        // Soft series alignment fallback for nuanced matching
        if (flavor === '浓郁汤鲜' && product.category === '汤面') {
          score += 18;
          matchedReasons.push('同属温润汤面风味方向');
        }
        if (flavor === '酣畅辣味' && (product.seriesId === 'dalajiao' || product.category === '辣味')) {
          score += 22;
          matchedReasons.push('偏辛香热辣风味特征');
        }
        if (flavor === '经典骨汤' && product.seriesId === 'dagumian') {
          score += 22;
          matchedReasons.push('延续经典骨汤风味底色');
        }
        if (flavor === '地方特色' && product.seriesId === 'zoujiechuanxiang') {
          score += 22;
          matchedReasons.push('灵感源自中国地域特色面食');
        }
      }

      if (texture && product.textureTags.includes(texture)) {
        score += 30;
        matchedReasons.push(`符合「${texture}」口感期待`);
      }

      if (scene && product.sceneTags.includes(scene)) {
        score += 25;
        matchedReasons.push(`适合「${scene}」用餐时刻`);
      }

      return {
        product,
        score,
        matchedReasons,
      };
    })
    .filter((item) => item.score >= 25)
    .sort((a, b) => b.score - a.score);

  return results;
}

/**
 * Placeholder interface reserved for Phase 2 AI-powered flavor recommendation API.
 */
export async function fetchAIRecommendationsPlaceholder(
  products: ProductItem[],
  preferences: FlavorPreference
): Promise<RecommendationResult[]> {
  return recommendProducts(products, preferences);
}
