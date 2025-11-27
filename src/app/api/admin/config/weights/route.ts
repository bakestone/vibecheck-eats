import { NextRequest, NextResponse } from 'next/server'

// In-memory config storage (in production, use database)
let weightConfig = {
  W_base: 0.30,
  W_context: 0.25,
  W_mood: 0.25,
  W_perso: 0.20,
  updated_at: new Date().toISOString(),
}

export async function GET() {
  return NextResponse.json(weightConfig)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { W_base, W_context, W_mood, W_perso } = body

    // Validate all weights are provided
    if (
      typeof W_base !== 'number' ||
      typeof W_context !== 'number' ||
      typeof W_mood !== 'number' ||
      typeof W_perso !== 'number'
    ) {
      return NextResponse.json(
        { error: 'All weights must be provided as numbers' },
        { status: 400 }
      )
    }

    // Validate weights sum to 1.0
    const total = W_base + W_context + W_mood + W_perso
    if (Math.abs(total - 1.0) > 0.001) {
      return NextResponse.json(
        { error: 'Weights must sum to 1.0' },
        { status: 400 }
      )
    }

    // Update config
    weightConfig = {
      W_base,
      W_context,
      W_mood,
      W_perso,
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      config: weightConfig,
    })
  } catch (error) {
    console.error('Weight config API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
