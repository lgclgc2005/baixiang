/**
 * Unified media asset registry.
 * Food photography assets are high-resolution editorial visuals with zero fake logos or packaging.
 * Official product packaging slots are kept null until verified brand PNGs are supplied.
 */
export const MEDIA_ASSETS = {
  heroSoupNoodles: {
    src: '/src/assets/images/hero_soup_noodles_1797841457481.jpg',
    alt: '热气腾腾的陶瓷碗中式高汤面，木筷挑起筋道面条，配麦穗与亚麻餐布',
  },
  spicyChiliNoodles: {
    src: '/src/assets/images/spicy_chili_noodles_1797841459536.jpg',
    alt: '川湘风味红油辣面，色泽红亮，配花生碎与葱花，木筷挑起面条',
  },
  boneBrothNoodles: {
    src: '/src/assets/images/bone_broth_noodles_1797841458191.jpg',
    alt: '醇白慢熬大骨汤面，配软糯溏心蛋、时蔬与肉片，晨光暖调呈现',
  },
  regionalNoodlesFeast: {
    src: '/src/assets/images/regional_noodles_feast_1797841458805.jpg',
    alt: '四碗不同风味的中国地域面食同桌陈列，展现南北面食美学',
  },
  wheatCraftHands: {
    src: '/src/assets/images/wheat_craft_hands_1797841460202.jpg',
    alt: '匠人双手捧起细腻麦粉，身旁是饱满麦穗与沐浴阳光的麦田',
  },
  modernFoodFacility: {
    src: '/src/assets/images/modern_food_facility_1797841459600.jpg',
    alt: '整洁现代的食品制造园区外观，绿树环绕、光线通透',
  },
} as const;
