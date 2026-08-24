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

    // 1. Check in-memory cache first (0ms latency, zero API quota consumed)
    const cacheKey = getCacheKey(query || '', industry || '', designStyle || '')
    const cachedKeywords = getFromCache(cacheKey)
    if (cachedKeywords && cachedKeywords.length >= 12) {
      return NextResponse.json({ keywords: cachedKeywords, cached: true })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey)

      const prompt = `You are an expert visual search strategist for advertising and design platforms (Behance, Pinterest, Savee, Ads of the World, Dribbble, Yandex).

Task:
Extract the primary core product/subject from the user's brief, and generate 16 to 20 SIMPLE, HIGH-PERFORMING, UNIVERSALLY SEARCHABLE English keywords.

User Input:
- Subject / Brief: "${query || 'Not specified'}"
- Industry: "${industry || 'General'}"
- Visual Style / Art Direction: "${designStyle || ''}"

STRICT KEYWORD FORMAT RULES:
1. ALL KEYWORDS MUST BE IN ENGLISH ONLY.
2. Form 16 to 20 keywords using the primary product/service followed by universal visual keywords such as:
   - "[Product] ads"
   - "[Product] poster"
   - "[Product] design"
   - "[Product] commercial"
   - "[Product] packaging"
   - "[Product] branding"
   - "[Product] campaign"
   - "[Product] visual identity"
   - "[Product] billboard"
   - "[Product] social media"
   - "[Product] typography"
   - "[Product] photography"
   - "[Product] 3D design"
   - "[Product] banner"
   - "[Product] creative ad"
   - "[Product] flyer design"
   - If a style is selected, include style-specific combinations like "[Style] [Product] ads", "[Style] [Product] poster", "[Style] [Product] commercial".
3. Keep every keyword very simple and 2 to 3 words maximum so it works seamlessly on all search engines (Pinterest, Behance, Ads of the World, Savee, Frameset, Graphis).
4. Output STRICT JSON format only:
{
  "keywords": [
    "Burger ads",
    "Burger poster",
    "Burger design",
    "Burger commercial",
    "Burger packaging",
    "Burger branding",
    "Burger campaign",
    "Burger visual identity",
    "Burger billboard",
    "Burger social media",
    "Burger typography",
    "Burger photography",
    "Burger 3D design",
    "Burger banner",
    "Burger creative ad",
    "Burger flyer design"
  ]
}`

      const candidateModels = [
        'gemini-3.5-flash-lite',
        'gemini-3.5-flash',
        'gemini-3.6-flash',
        'gemini-flash-latest',
      ]

      for (const modelName of candidateModels) {
        try {
          const model = genAI.getGenerativeModel({
            model: modelName,
            generationConfig: {
              temperature: 0.2,
            },
          })

          const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
          })

          let text = result.response.text().trim()
          
          if (text.startsWith('```')) {
            text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
          }

          const parsed = JSON.parse(text)
          if (parsed.keywords && Array.isArray(parsed.keywords) && parsed.keywords.length > 0) {
            const cleaned: string[] = Array.from(
              new Set(
                parsed.keywords
                  .map((k: string) => String(k).trim())
                  .filter((k: string) => k.length > 0)
              )
            ) as string[]

            if (cleaned.length >= 10) {
              setInCache(cacheKey, cleaned)
              return NextResponse.json({ keywords: cleaned })
            }
          }
        } catch (err: any) {
          console.warn(`Gemini model ${modelName} error:`, err?.message || err)
        }
      }
    }

    // Dynamic Heuristic English fallback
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
  } catch (error: any) {
    console.error('Error generating keywords:', error)
    return NextResponse.json(
      { keywords: generateHeuristicKeywords({}) },
      { status: 200 }
    )
  }
}
