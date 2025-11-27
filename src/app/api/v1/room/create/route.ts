import { NextRequest, NextResponse } from 'next/server'

// In-memory room storage (in production, use Redis or database)
const rooms = new Map<string, {
  session_id: string
  users: string[]
  meeting_point: {
    type: 'USER_LOCATION' | 'CUSTOM_LOCATION'
    location: string
  }
  vibe: string
  radius_m: number
  budget_cap: number
  created_at: Date
}>()

function generateRoomCode(): string {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { user_loc, radius_m, budget_cap, vibe, meeting_point } = body

    // Validate required fields
    if (!meeting_point) {
      return NextResponse.json(
        { error: 'Meeting point is required' },
        { status: 400 }
      )
    }

    // Generate unique room code
    let roomCode = generateRoomCode()
    while (rooms.has(roomCode)) {
      roomCode = generateRoomCode()
    }

    // Generate session ID
    const sessionId = `ws_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Create room
    rooms.set(roomCode, {
      session_id: sessionId,
      users: [],
      meeting_point,
      vibe: vibe || 'chill',
      radius_m: radius_m || 2000,
      budget_cap: budget_cap || 100,
      created_at: new Date(),
    })

    // Clean up old rooms (older than 1 hour)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
    rooms.forEach((room, code) => {
      if (room.created_at < oneHourAgo) {
        rooms.delete(code)
      }
    })

    return NextResponse.json({
      room_code: roomCode,
      session_id: sessionId,
    }, { status: 201 })
  } catch (error) {
    console.error('Room create API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
