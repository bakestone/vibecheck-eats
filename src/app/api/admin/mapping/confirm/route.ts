import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { mapping_id, action, corrected_tag } = body

    // Validate required fields
    if (!mapping_id || !action) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate action type
    if (!['confirm', 'correct', 'ignore'].includes(action)) {
      return NextResponse.json(
        { error: 'Invalid action type' },
        { status: 400 }
      )
    }

    // If correcting, require corrected_tag
    if (action === 'correct' && !corrected_tag) {
      return NextResponse.json(
        { error: 'Corrected tag is required for correction action' },
        { status: 400 }
      )
    }

    // In production, update the mapping in database
    console.log(`Mapping ${mapping_id}: ${action}`, corrected_tag || '')

    return NextResponse.json({
      success: true,
      mapping_id,
      action,
      corrected_tag: corrected_tag || null,
    })
  } catch (error) {
    console.error('Mapping confirm API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
