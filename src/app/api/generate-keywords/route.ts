import { NextResponse } from 'next/server'
import { generateVisualFeeding } from '@/lib/visualFeedingEngine'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      query = '',
      adType = '',
      industry = '',
      designStyle = '',
      targetAudience = '',
      sense = '',
    } = body || {}

    if (!String(query).trim() && !industry && !sense && !designStyle) {
      return NextResponse.json(
        { error: 'Please enter a campaign brief, keyword, or choose a filter.' },
        { status: 400 }
      )
    }

    const result = generateVisualFeeding({
      query: String(query),
      adType: String(adType),
      industry: String(industry),
      designStyle: String(designStyle),
      targetAudience: String(targetAudience),
      sense: String(sense),
    })

    return NextResponse.json({
      keywords: result.keywords,
      pillars: result.pillars,
      insights: result.insights,
      aiBriefPrompt: result.aiBriefPrompt,
      source: 'visual-feeding-engine-local',
    })
  } catch (error: unknown) {
    console.error('Error in /api/generate-keywords:', error)
    return NextResponse.json(
      { error: 'Failed to analyze brief locally.' },
      { status: 500 }
    )
  }
}
