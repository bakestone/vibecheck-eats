import { NextRequest, NextResponse } from 'next/server'

// This would share the same room storage as create route in production
// For demo purposes, we'll return a mock response

export async function GET(
  request: NextRequest,
  { params }: { params: { room_code: string } }
) {
  try {
    const roomCode = params.room_code

    // Validate room code format
    if (!/^\d{4}$/.test(roomCode)) {
      return NextResponse.json(
        { errorCode: 'ROOM_NOT_FOUND', message: '房间不存在或已解散。' },
        { status: 404 }
      )
    }

    // In production, look up room in database/Redis
    // For demo, return mock session
    const sessionId = `ws_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    return NextResponse.json({
      session_id: sessionId,
    })
  } catch (error) {
    console.error('Room join API error:', error)
    return NextResponse.json(
      { errorCode: 'ROOM_NOT_FOUND', message: '房间不存在或已解散。' },
      { status: 404 }
    )
  }
}
