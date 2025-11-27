import { NextRequest, NextResponse } from 'next/server'
import { SwipeAction } from '@/types'

// In production, this would write to a database
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { restaurant_id, action } = body

    // Validate required fields
    if (!restaurant_id || !action) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate action type
    if (action !== SwipeAction.LIKE && action !== SwipeAction.DISLIKE) {
      return NextResponse.json(
        { error: 'Invalid action type' },
        { status: 400 }
      )
    }

    // Log the swipe action (in production, save to database)
    console.log(`Swipe recorded: ${restaurant_id} - ${action}`)

    // Return success
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Swipe API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
