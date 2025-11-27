import { RestaurantCard, VibeType } from '@/types'

// Mock restaurant data for development
export const mockRestaurants: RestaurantCard[] = [
  {
    id: 'poi_001',
    name: '老北京涮羊肉',
    distance_m: 850,
    tags: ['火锅', '北京菜', '老字号'],
    rating: 4.7,
    price: 128,
    image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800',
    match_score: 92,
    match_reason: '天冷了，来一顿热气腾腾的涮肉吧',
    has_deal: true,
    photos: [
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    ],
    review_summary: ['肉质新鲜', '环境不错', '服务热情'],
    address: '朝阳区三里屯路19号',
    open_status: 'open',
    phone: '010-12345678',
    location: { lat: 39.9342, lng: 116.4539 },
  },
  {
    id: 'poi_002',
    name: 'COMMUNE 公社咖啡',
    distance_m: 320,
    tags: ['咖啡', '西餐', '下午茶', '氛围感'],
    rating: 4.5,
    price: 68,
    image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800',
    match_score: 88,
    match_reason: 'Chill 模式首选，适合发呆放空',
    has_deal: false,
    photos: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    ],
    review_summary: ['咖啡好喝', '环境超棒', '适合办公'],
    address: '朝阳区工体北路8号',
    open_status: 'open',
    phone: '010-87654321',
    location: { lat: 39.9287, lng: 116.4475 },
  },
  {
    id: 'poi_003',
    name: '串亭居酒屋',
    distance_m: 1200,
    tags: ['日料', '烧烤', '居酒屋', '深夜食堂'],
    rating: 4.8,
    price: 156,
    image_url: 'https://images.unsplash.com/photo-1580442151529-343f2f6e0e27?w=800',
    match_score: 95,
    match_reason: 'Hype 夜晚的完美选择，撸串配啤酒',
    has_deal: true,
    photos: [
      'https://images.unsplash.com/photo-1580442151529-343f2f6e0e27?w=400',
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400',
    ],
    review_summary: ['串烤得好', '清酒种类多', '氛围绝了'],
    address: '朝阳区三里屯太古里北区',
    open_status: 'open',
    phone: '010-11112222',
    location: { lat: 39.9356, lng: 116.4567 },
  },
  {
    id: 'poi_004',
    name: '川味观',
    distance_m: 680,
    tags: ['川菜', '麻辣', '家常菜'],
    rating: 4.4,
    price: 78,
    image_url: 'https://images.unsplash.com/photo-1623689046286-01c1d4b9c4b3?w=800',
    match_score: 85,
    match_reason: '饿了就要吃辣的，过瘾！',
    has_deal: true,
    photos: [
      'https://images.unsplash.com/photo-1623689046286-01c1d4b9c4b3?w=400',
    ],
    review_summary: ['够辣够香', '分量足', '性价比高'],
    address: '朝阳区工人体育场东路',
    open_status: 'open',
    phone: '010-33334444',
    location: { lat: 39.9298, lng: 116.4512 },
  },
  {
    id: 'poi_005',
    name: '深夜食堂·小酒馆',
    distance_m: 950,
    tags: ['日料', '小酒馆', '深夜', '治愈'],
    rating: 4.6,
    price: 98,
    image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
    match_score: 91,
    match_reason: 'Emo 的夜晚，需要一个安静的角落',
    has_deal: false,
    photos: [
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    ],
    review_summary: ['老板很暖', '适合一个人', '深夜治愈'],
    address: '朝阳区三里屯SOHO',
    open_status: 'closing_soon',
    phone: '010-55556666',
    location: { lat: 39.9312, lng: 116.4523 },
  },
  {
    id: 'poi_006',
    name: '胖哥俩肉蟹煲',
    distance_m: 1500,
    tags: ['海鲜', '肉蟹煲', '重口味'],
    rating: 4.3,
    price: 138,
    image_url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
    match_score: 82,
    match_reason: '饿到不行？来一锅肉蟹煲管饱',
    has_deal: true,
    photos: [
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
    ],
    review_summary: ['蟹很肥', '汤底好吃', '要排队'],
    address: '朝阳区朝阳大悦城',
    open_status: 'open',
    phone: '010-77778888',
    location: { lat: 39.9245, lng: 116.4678 },
  },
]

// Get restaurants filtered by vibe
export function getRestaurantsByVibe(vibe: VibeType): RestaurantCard[] {
  const vibeTagMap: Record<VibeType, string[]> = {
    [VibeType.CHILL]: ['咖啡', '下午茶', '氛围感', '治愈', '西餐'],
    [VibeType.HYPE]: ['烧烤', '居酒屋', '火锅', '深夜食堂', '小酒馆'],
    [VibeType.EMO]: ['深夜', '治愈', '小酒馆', '日料', '咖啡'],
    [VibeType.HUNGRY]: ['火锅', '川菜', '麻辣', '海鲜', '家常菜', '肉蟹煲'],
  }

  const targetTags = vibeTagMap[vibe]
  
  return mockRestaurants
    .map(restaurant => {
      const matchingTags = restaurant.tags.filter(tag => targetTags.includes(tag))
      const vibeScore = matchingTags.length * 10
      return {
        ...restaurant,
        match_score: Math.min(100, restaurant.match_score + vibeScore),
      }
    })
    .sort((a, b) => b.match_score - a.match_score)
}

// Categories for category mode
export const categories = [
  { id: 'hotpot', name: '火锅', emoji: '🍲', color: '#EF4444' },
  { id: 'bbq', name: '烧烤', emoji: '🍖', color: '#F97316' },
  { id: 'japanese', name: '日料', emoji: '🍣', color: '#EC4899' },
  { id: 'chinese', name: '中餐', emoji: '🥢', color: '#F59E0B' },
  { id: 'western', name: '西餐', emoji: '🍝', color: '#8B5CF6' },
  { id: 'cafe', name: '咖啡', emoji: '☕', color: '#6366F1' },
  { id: 'fastfood', name: '快餐', emoji: '🍔', color: '#10B981' },
  { id: 'dessert', name: '甜品', emoji: '🍰', color: '#F472B6' },
]

// Dietary restrictions options
export const dietaryOptions = [
  { id: 'cilantro', name: '香菜', emoji: '🌿' },
  { id: 'peanut', name: '花生', emoji: '🥜' },
  { id: 'seafood', name: '海鲜', emoji: '🦐' },
  { id: 'spicy', name: '辣椒', emoji: '🌶️' },
  { id: 'dairy', name: '乳制品', emoji: '🥛' },
  { id: 'gluten', name: '麸质', emoji: '🌾' },
]

// Cuisine options for onboarding
export const cuisineOptions = [
  { id: 'sichuan', name: '川菜', emoji: '🌶️' },
  { id: 'cantonese', name: '粤菜', emoji: '🥡' },
  { id: 'japanese', name: '日料', emoji: '🍱' },
  { id: 'korean', name: '韩餐', emoji: '🍜' },
  { id: 'western', name: '西餐', emoji: '🥩' },
  { id: 'hotpot', name: '火锅', emoji: '🍲' },
  { id: 'bbq', name: '烧烤', emoji: '🍢' },
  { id: 'seafood', name: '海鲜', emoji: '🦞' },
  { id: 'noodles', name: '面食', emoji: '🍝' },
  { id: 'dimsum', name: '点心', emoji: '🥟' },
]
