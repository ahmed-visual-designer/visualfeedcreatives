import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'

// High-Performance In-Memory Cache with 24-hour TTL to protect Gemini API limits
interface CacheEntry {
  keywords: string[]
  timestamp: number
}

const CACHE_TTL_MS = 24 * 60 * 60 * 1000 // 24 Hours
const MAX_CACHE_ENTRIES = 500
const keywordsCache = new Map<string, CacheEntry>()

function getCacheKey(query: string, industry: string, designStyle: string): string {
  return `${query.toLowerCase().trim()}__${(industry || '').toLowerCase()}__${(designStyle || '').toLowerCase()}`
}

function getFromCache(key: string): string[] | null {
  const entry = keywordsCache.get(key)
  if (!entry) return null
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    keywordsCache.delete(key)
    return null
  }
  return entry.keywords
}

function setInCache(key: string, keywords: string[]): void {
  if (keywordsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = keywordsCache.keys().next().value
    if (oldestKey) keywordsCache.delete(oldestKey)
  }
  keywordsCache.set(key, { keywords, timestamp: Date.now() })
}

// Dynamic heuristic keyword generator: generates 16-20 clean keywords
function generateHeuristicKeywords(params: {
  query?: string
  adType?: string
  industry?: string
  designStyle?: string
  targetAudience?: string
  targetPlatform?: string
}): string[] {
  const raw = (params.query || '').trim()
  const lower = raw.toLowerCase()
  const industry = (params.industry || '').toLowerCase()
  const style = (params.designStyle || '').trim()

  // Detect core product/subject in English
  let subject = 'Product'

  if (lower.includes('عطر') || lower.includes('perfume') || lower.includes('fragrance') || industry === 'beauty') {
    subject = 'Perfume'
  } else if (lower.includes('برجر') || lower.includes('burger')) {
    subject = 'Burger'
  } else if (lower.includes('مطعم') || lower.includes('food') || lower.includes('أكل') || industry === 'food') {
    subject = 'Food'
  } else if (lower.includes('كافيه') || lower.includes('قهوة') || lower.includes('cafe') || lower.includes('coffee')) {
    subject = 'Coffee'
  } else if (lower.includes('عباي') || lower.includes('أزياء') || lower.includes('ملابس') || lower.includes('fashion') || industry === 'fashion') {
    subject = 'Fashion'
  } else if (lower.includes('عقار') || lower.includes('فيلا') || lower.includes('real estate') || industry === 'real-estate') {
    subject = 'Real estate'
  } else if (lower.includes('تعليم') || lower.includes('مدرس') || lower.includes('school') || lower.includes('education') || industry === 'education') {
    subject = 'Education'
  } else if (lower.includes('تطبيق') || lower.includes('app') || lower.includes('tech') || lower.includes('software') || industry === 'tech') {
    subject = 'App'
  } else if (raw) {
    const ascii = raw.replace(/[^\x00-\x7F]/g, '').trim()
    if (ascii) {
      subject = ascii
    }
  }

  const baseKeywords = [
    `${subject} ads`,
    `${subject} poster`,
    `${subject} design`,
    `${subject} commercial`,
    `${subject} packaging`,
    `${subject} branding`,
    `${subject} campaign`,
    `${subject} visual identity`,
    `${subject} billboard`,
    `${subject} social media`,
    `${subject} typography`,
    `${subject} photography`,
    `${subject} 3D design`,
    `${subject} banner`,
    `${subject} creative ad`,
    `${subject} flyer design`,
    `${subject} aesthetic visual`,
    `${subject} lookbook`,
  ]

  if (style) {
    baseKeywords.unshift(`${style} ${subject} poster`)
    baseKeywords.unshift(`${style} ${subject} ads`)
    baseKeywords.unshift(`${style} ${subject} commercial`)
    baseKeywords.unshift(`${style} ${subject} design`)
  }

  return Array.from(new Set(baseKeywords)).slice(0, 20)
}

export async function POST(request: Request) {
  try {
    const { query, adType, industry, designStyle, targetAudience, targetPlatform } = await request.json()

    if (!query && !industry) {
      return NextResponse.json(
        { error: 'Project name or query is required' },
        { status: 400 }
      )
    }

    // Dynamic Heuristic English fallback (instant)
    const fallbackKeywords = generateHeuristicKeywords({
      query,
      adType,
      industry,
      designStyle,
      targetAudience,
      targetPlatform,
    })

    return NextResponse.json({ keywords: fallbackKeywords })
  } catch (error: any) {
    console.error('Error generating keywords:', error)
    return NextResponse.json(
      { keywords: generateHeuristicKeywords({}) },
      { status: 200 }
    )
  }
}
