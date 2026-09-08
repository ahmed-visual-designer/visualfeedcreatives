import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'

// High-Performance In-Memory Cache with 24-hour TTL
interface CacheEntry {
  keywords: string[]
  timestamp: number
}

const CACHE_TTL_MS = 24 * 60 * 60 * 1000 // 24 Hours
const MAX_CACHE_ENTRIES = 500
const keywordsCache = new Map<string, CacheEntry>()

function getCacheKey(query: string, adType: string, industry: string, designStyle: string): string {
  return `${(query || '').toLowerCase().trim()}__${(adType || '').toLowerCase()}__${(industry || '').toLowerCase()}__${(designStyle || '').toLowerCase()}`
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

// Category-Adaptive Heuristic Keyword Generator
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
  const category = (params.adType || '').toLowerCase().trim()
  const industry = (params.industry || '').toLowerCase().trim()
  const style = (params.designStyle || '').trim()

  // Detect core subject in English
  let subject = 'Design'

  if (lower.includes('سوشي') || lower.includes('sushi')) {
    subject = 'Sushi'
  } else if (lower.includes('عطر') || lower.includes('perfume') || lower.includes('fragrance') || industry === 'beauty') {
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
    subject = 'Tech app'
  } else if (lower.includes('سيارة') || lower.includes('سيارات') || lower.includes('car') || industry === 'automotive') {
    subject = 'Automotive'
  } else if (raw) {
    const ascii = raw.replace(/[^\x00-\x7F]/g, '').trim()
    if (ascii) {
      subject = ascii
    }
  }

  let keywords: string[] = []

  // Tailor keywords according to the selected deliverable / category
  if (category === 'packaging') {
    keywords = [
      `${subject} packaging design`,
      `${subject} luxury box mockup`,
      `${subject} packaging branding`,
      `${subject} minimalist container`,
      `${subject} craft label design`,
      `${subject} unboxing experience`,
      `${subject} bottle packaging`,
      `${subject} cosmetic jar mockup`,
      `${subject} pouch packaging design`,
      `${subject} eco friendly packaging`,
      `${subject} premium gift box`,
      `${subject} structural packaging`,
      `${subject} typography label mockup`,
      `${subject} paper bag branding`,
      `${subject} packaging aesthetic`,
      `${subject} product showcase packaging`,
    ]
  } else if (category === 'branding') {
    keywords = [
      `${subject} brand identity`,
      `${subject} visual identity guidelines`,
      `${subject} minimalist logo design`,
      `${subject} typography system`,
      `${subject} corporate branding mockup`,
      `${subject} stationery design`,
      `${subject} brand collateral`,
      `${subject} brand mark concept`,
      `${subject} color palette system`,
      `${subject} modern brand guidelines`,
      `${subject} aesthetic visual identity`,
      `${subject} brand book layout`,
      `${subject} logo typography`,
      `${subject} brand iconography`,
      `${subject} clean branding mockup`,
    ]
  } else if (category === 'posters') {
    keywords = [
      `${subject} graphic poster design`,
      `${subject} swiss typography poster`,
      `${subject} creative print ad`,
      `${subject} billboard mockup`,
      `${subject} editorial poster layout`,
      `${subject} minimalist poster`,
      `${subject} brutalist typography poster`,
      `${subject} advertising poster`,
      `${subject} typography layout poster`,
      `${subject} vintage print poster`,
      `${subject} exhibition poster design`,
      `${subject} ooh billboard design`,
      `${subject} creative wall poster`,
      `${subject} retro aesthetic poster`,
    ]
  } else if (category === 'social') {
    keywords = [
      `${subject} instagram carousel design`,
      `${subject} social media visual feed`,
      `${subject} instagram post aesthetic`,
      `${subject} story template design`,
      `${subject} social campaign ad`,
      `${subject} visual feed layout`,
      `${subject} social branding kit`,
      `${subject} tiktok visual style`,
      `${subject} engagement social post`,
      `${subject} promotional social banner`,
      `${subject} clean instagram layout`,
      `${subject} animated social story`,
    ]
  } else if (category === 'commercial' || category === 'storytelling') {
    keywords = [
      `${subject} cinematic commercial still`,
      `${subject} 35mm film still commercial`,
      `${subject} lighting mood frame`,
      `${subject} television commercial shot`,
      `${subject} cinematic dining table`,
      `${subject} commercial direction frame`,
      `${subject} high end commercial directing`,
      `${subject} anamorphic film still`,
      `${subject} moody commercial lighting`,
      `${subject} documentary style still`,
      `${subject} commercial camera shot`,
      `${subject} narrative commercial scene`,
    ]
  } else if (category === 'digital' || category === 'ui') {
    keywords = [
      `${subject} landing page design`,
      `${subject} mobile app ui design`,
      `${subject} digital design concept`,
      `${subject} clean web interface`,
      `${subject} saas website layout`,
      `${subject} dashboard ui design`,
      `${subject} modern web interactions`,
      `${subject} minimal ui components`,
      `${subject} dark mode web interface`,
      `${subject} mobile app interaction`,
      `${subject} digital visual system`,
    ]
  } else if (category === '3d') {
    keywords = [
      `${subject} 3d render concept`,
      `${subject} surreal 3d illustration`,
      `${subject} abstract 3d composition`,
      `${subject} cgi product render`,
      `${subject} octane render aesthetic`,
      `${subject} liquid 3d art`,
      `${subject} glossy 3d design`,
      `${subject} clay render minimalism`,
      `${subject} futuristic 3d visual`,
      `${subject} isometric 3d scene`,
    ]
  } else if (category === 'typography') {
    keywords = [
      `${subject} typography layout`,
      `${subject} editorial typography design`,
      `${subject} expressive typography`,
      `${subject} experimental type design`,
      `${subject} swiss typography poster`,
      `${subject} serif font branding`,
      `${subject} custom lettering design`,
      `${subject} modern typography grid`,
      `${subject} bold headline typography`,
    ]
  } else {
    // Standard balanced mix across ads, design, and commercial
    keywords = [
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
      `${subject} aesthetic visual`,
      `${subject} lookbook`,
      `${subject} art direction`,
    ]
  }

  // Inject Design Style if chosen
  if (style) {
    keywords.unshift(`${style} ${subject} ${category && category !== 'all' ? category : 'design'}`)
    keywords.unshift(`${style} ${subject} visual`)
  }

  return Array.from(new Set(keywords)).slice(0, 20)
}

export async function POST(request: Request) {
  try {
    const { query, adType, industry, designStyle, targetAudience, targetPlatform } = await request.json()

    if (!query && !industry && !adType) {
      return NextResponse.json(
        { error: 'Project name, category, or industry is required' },
        { status: 400 }
      )
    }

    const cacheKey = getCacheKey(query || '', adType || '', industry || '', designStyle || '')
    const cached = getFromCache(cacheKey)
    if (cached && cached.length > 0) {
      return NextResponse.json({ keywords: cached })
    }

    // Try Gemini API if key is present
    const apiKey = process.env.GEMINI_API_KEY
    if (apiKey && !apiKey.includes('your_gemini')) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({ model: 'gemini-3.6-flash' })

        const prompt = `You are a world-class Creative Director and Visual Researcher.
Generate 16-20 high-precision visual research search queries in ENGLISH ONLY for Pinterest, Behance, Frameset, and Dribbble.

Input Parameters:
- Concept / Topic: "${query || ''}"
- Deliverable / Category: "${adType || 'all'}"
- Industry / Niche: "${industry || ''}"
- Visual Style / Art Direction: "${designStyle || ''}"
- Target Platform / Media: "${targetPlatform || ''}"

CRITICAL INSTRUCTIONS:
1. If a Deliverable Category is specified (e.g. "packaging", "branding", "posters", "social", "commercial", "digital", "3d", "typography"):
   - Every single generated keyword MUST be focused strictly on that category! (e.g. If "packaging": only boxes, bottles, containers, labels, mockups; if "branding": brand guidelines, identity, logo systems; if "posters": graphic posters, swiss typography, billboards; if "commercial": cinematic film stills, lighting mood frames).
2. If Deliverable Category is "all" or empty, provide a balanced mix of ads, commercial, design, posters, and packaging.
3. Keep keywords concise (2 to 4 words per keyword).
4. Return ONLY a JSON array of strings: ["keyword 1", "keyword 2", ...]`

        const result = await model.generateContent(prompt)
        const text = result.response.text().trim()

        const jsonMatch = text.match(/\[[\s\S]*\]/)
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0])
          if (Array.isArray(parsed) && parsed.length >= 8) {
            const cleanList = parsed.map((s: string) => String(s).trim()).filter(Boolean).slice(0, 20)
            setInCache(cacheKey, cleanList)
            return NextResponse.json({ keywords: cleanList })
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed or timed out, falling back to heuristic:', geminiErr)
      }
    }

    // Dynamic Category-Adaptive Heuristic fallback
    const fallbackKeywords = generateHeuristicKeywords({
      query,
      adType,
      industry,
      designStyle,
      targetAudience,
      targetPlatform,
    })

    setInCache(cacheKey, fallbackKeywords)
    return NextResponse.json({ keywords: fallbackKeywords })
  } catch (error: unknown) {
    console.error('Error generating keywords:', error)
    return NextResponse.json(
      { keywords: generateHeuristicKeywords({}) },
      { status: 200 }
    )
  }
}
