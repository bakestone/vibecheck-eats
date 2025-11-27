import { NextRequest, NextResponse } from 'next/server'

// Mock pending mappings for review
const pendingMappings = [
  {
    id: 'map_001',
    original_tag: '新疆菜',
    suggested_internal_tag: 'Xinjiang',
    confidence_score: 0.82,
    created_at: '2024-01-15T10:30:00Z',
  },
  {
    id: 'map_002',
    original_tag: '私房菜',
    suggested_internal_tag: 'PrivateKitchen',
    confidence_score: 0.75,
    created_at: '2024-01-15T11:00:00Z',
  },
  {
    id: 'map_003',
    original_tag: '网红店',
    suggested_internal_tag: 'Trending',
    confidence_score: 0.88,
    created_at: '2024-01-15T12:00:00Z',
  },
]

export async function GET() {
  return NextResponse.json({
    pending: pendingMappings,
    total: pendingMappings.length,
  })
}
