import { NextRequest, NextResponse } from 'next/server'
import { VibeType, RestaurantCard } from '@/types'

// Mock restaurant data - in production, this would come from a database
const mockRestaurants: RestaurantCard[] = [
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
    address: '朝阳区三里屯路19号',
    open_status: 'open',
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
    address: '朝阳区工体北路8号',
    open_status: 'open',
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
    address: '朝阳区三里屯太古里北区',
    open_status: 'open',
    location: { lat: 39.9356, lng: 116.4567 },
  },
]

// Vibe to tag mapping
const vibeTagMap: Record<VibeType, string[]> = {
  [VibeType.CHILL]: ['咖啡', '下午茶', '氛围感', '治愈', '西餐'],
  [VibeType.HYPE]: ['烧烤', '居酒屋', '火锅', '深夜食堂', '小酒馆'],
  [VibeType.EMO]: ['深夜', '治愈', '小酒馆', '日料', '咖啡'],
  [VibeType.HUNGRY]: ['火锅', '川菜', '麻辣', '海鲜', '家常菜', '肉蟹煲'],
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { user_loc, radius_m, budget_cap, vibe, category, context } = body

    // Validate required fields
    if (!user_loc) {
      return NextResponse.json(
        { errorCode: 'LOCATION_DENIED', message: '无法定位，请手动选择商圈。' },
        { status: 400 }
      )
    }

    // Filter restaurants based on criteria
    let filteredRestaurants = mockRestaurants.filter(r => {
      // Distance filter
      if (r.distance_m > radius_m) return false
      // Budget filter
      if (r.price > budget_cap) return false
      return true
    })

    // Apply vibe scoring if vibe is provided
    if (vibe && vibeTagMap[vibe as VibeType]) {
      const targetTags = vibeTagMap[vibe as VibeType]
      filteredRestaurants = filteredRestaurants.map(r => {
        const matchingTags = r.tags.filter(tag => targetTags.includes(tag))
        const vibeScore = matchingTags.length * 10
        return {
          ...r,
          match_score: Math.min(100, r.match_score + vibeScore),
        }
      })
    }

    // Sort by match score
    filteredRestaurants.sort((a, b) => b.match_score - a.match_score)

    // Handle zero results
    if (filteredRestaurants.length === 0) {
      return NextResponse.json(
        { errorCode: 'ZERO_STATE', message: '这个点，只有便利店还在等你...' },
        { status: 404 }
      )
    }

    return NextResponse.json(filteredRestaurants)
  } catch (error) {
    console.error('Recommend API error:', error)
    return NextResponse.json(
      { errorCode: 'SERVICE_UNAVAILABLE', message: '地图服务开小差了，试试灵感模式？' },
      { status: 503 }
    )
  }
}
