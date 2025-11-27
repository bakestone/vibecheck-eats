// ============ Core Enums ============
export enum VibeType {
  CHILL = 'chill',
  HYPE = 'hype',
  EMO = 'emo',
  HUNGRY = 'hungry',
}

export enum SwipeAction {
  LIKE = 'like',
  DISLIKE = 'dislike',
}

// ============ DTOs ============
export interface RestaurantCard {
  id: string
  name: string
  distance_m: number
  tags: string[]
  rating: number
  price: number
  image_url: string
  match_score: number
  match_reason: string
  has_deal?: boolean
  photos?: string[]
  review_summary?: string[]
  address?: string
  open_status?: 'open' | 'closed' | 'closing_soon'
  phone?: string
  location: {
    lat: number
    lng: number
  }
}

export interface UserProfile {
  id: string
  dietary_restrictions: string[]
  spice_level: number
  sweet_level: number
  favorite_cuisines: string[]
  disliked_cuisines: string[]
  swipe_count: number
  blacklist: string[]
}

export interface RoomState {
  room_code: string
  session_id: string
  users: string[]
  meeting_point: {
    type: 'USER_LOCATION' | 'CUSTOM_LOCATION'
    location: string
  }
  status: 'waiting' | 'swiping' | 'bingo' | 'top3'
}

export interface WeatherContext {
  temp: number
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'windy'
}

export interface RecommendRequest {
  user_loc: string
  radius_m: number
  budget_cap: number
  vibe: VibeType | null
  category: string | null
  context: {
    weather?: WeatherContext
  }
}

// ============ WebSocket Events ============
export type WSServerEvent = 
  | { event: 'deck'; data: RestaurantCard[] }
  | { event: 'deck_update'; data: RestaurantCard[] }
  | { event: 'bingo'; data: RestaurantCard }
  | { event: 'top3'; data: RestaurantCard[] }
  | { event: 'user_joined'; data: { user_id: string } }
  | { event: 'user_left'; data: { user_id: string } }

export type WSClientEvent = 
  | { event: 'swipe'; data: { restaurant_id: string; action: SwipeAction } }

// ============ Error Codes ============
export type ErrorCode = 
  | 'LOCATION_DENIED'
  | 'ZERO_STATE'
  | 'SERVICE_UNAVAILABLE'
  | 'ROOM_NOT_FOUND'

export interface APIError {
  errorCode: ErrorCode
  message: string
}
