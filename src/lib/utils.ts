import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// Format distance
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters}m`
  }
  return `${(meters / 1000).toFixed(1)}km`
}

// Format price
export function formatPrice(price: number): string {
  return `¥${price}/人`
}

// Generate handoff URLs
export function getMapUrl(name: string, lat: number, lng: number): string {
  return `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(name)}`
}

export function getDeliveryUrl(name: string, lat: number, lng: number): string {
  // Meituan web search
  return `https://waimai.meituan.com/search?query=${encodeURIComponent(name)}`
}

export function getTaxiUrl(lat: number, lng: number, name: string): string {
  return `https://ditu.amap.com/search?query=${encodeURIComponent(name)}&city=北京`
}

// Haptic feedback (if supported)
export function triggerHaptic(type: 'light' | 'medium' | 'heavy' = 'light') {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    const patterns = {
      light: [10],
      medium: [20],
      heavy: [30, 10, 30],
    }
    navigator.vibrate(patterns[type])
  }
}

// Generate room code
export function generateRoomCode(): string {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Get vibe emoji
export function getVibeEmoji(vibe: string): string {
  const emojiMap: Record<string, string> = {
    chill: '😌',
    hype: '🔥',
    emo: '🌙',
    hungry: '🤤',
  }
  return emojiMap[vibe] || '✨'
}

// Get vibe label
export function getVibeLabel(vibe: string): string {
  const labelMap: Record<string, string> = {
    chill: '放松一下',
    hype: '嗨起来',
    emo: '有点emo',
    hungry: '饿疯了',
  }
  return labelMap[vibe] || vibe
}

// Get vibe color class
export function getVibeColorClass(vibe: string): string {
  const colorMap: Record<string, string> = {
    chill: 'vibe-gradient-chill',
    hype: 'vibe-gradient-hype',
    emo: 'vibe-gradient-emo',
    hungry: 'vibe-gradient-hungry',
  }
  return colorMap[vibe] || 'vibe-gradient-chill'
}

// Get vibe glow class
export function getVibeGlowClass(vibe: string): string {
  const glowMap: Record<string, string> = {
    chill: 'glow-chill',
    hype: 'glow-hype',
    emo: 'glow-emo',
    hungry: 'glow-hungry',
  }
  return glowMap[vibe] || 'glow-chill'
}
