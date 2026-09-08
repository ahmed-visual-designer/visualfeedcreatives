export function adaptQueryForPlatform(platformId: string, rawQuery?: string): string {
  if (!rawQuery?.trim()) return ''
  const trimmed = rawQuery.trim()

  // For Cinematic / Film Frame platforms: Frameset & Film Grab
  // Cinematography engines index scenes, subjects, and camera work, NOT ad/packaging formats
  if (platformId === 'frameset' || platformId === 'filmgrab') {
    const multiWordPhrases = [
      'ui/ux', 'ui / ux', 'brand identity', 'visual identity', 'social media', '3d design', 'print ad',
      'brand guidelines', 'logo design', 'packaging design', 'box mockup', 'takeout packaging',
    ]

    const singleWords = [
      'ads', 'ad', 'advertising', 'commercial', 'commercials',
      'poster', 'posters', 'billboard', 'billboards', 'banner', 'banners', 'flyer', 'flyers',
      'packaging', 'package', 'packages', 'box', 'boxes', 'mockup', 'mockups', 'bottle', 'bottles', 'container', 'containers', 'pouch',
      'branding', 'identity', 'guidelines', 'logo', 'logos', 'stationery', 'collateral',
      'ui', 'ux', 'website', 'landing page', 'dashboard', 'interface',
      'social', 'instagram', 'carousel', 'feed', 'post', 'posts', 'story', 'stories',
      'typography', 'vector', 'graphic', 'graphics', 'design', 'designs', 'lookbook',
    ]

    let cleaned = trimmed
    for (const phrase of multiWordPhrases) {
      cleaned = cleaned.replace(new RegExp(`\\b${phrase.replace('/', '\\/')}\\b`, 'gi'), '')
    }
    for (const word of singleWords) {
      cleaned = cleaned.replace(new RegExp(`\\b${word}\\b`, 'gi'), '')
    }

    cleaned = cleaned.replace(/[\/\-_]/g, ' ').replace(/\s+/g, ' ').trim()
    return cleaned || trimmed
  }

  // For Advertising Campaign platform: Ads of the World
  if (platformId === 'adsoftheworld') {
    const cleaned = trimmed.replace(/\b(mockup|mockups|box|pouch|container|ui|ux|vector|identity)\b/gi, '').replace(/\s+/g, ' ').trim()
    return cleaned || trimmed
  }

  return trimmed
}

export const PLATFORMS = [
  {
    id: 'yandex',
    name: 'Yandex Images',
    color: '#FC3F1D',
    homeUrl: 'https://yandex.com/images/',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://yandex.com/images/search?text=${encodeURIComponent(keyword.trim())}`
        : 'https://yandex.com/images/',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://yandex.com/images/search?text=${encodeURIComponent(keyword.trim())}`
        : 'https://yandex.com/images/',
    detectDomain: 'yandex.com',
  },
  {
    id: 'behance',
    name: 'Behance',
    color: '#1769FF',
    homeUrl: 'https://www.behance.net/search/projects',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.behance.net/search/projects?search=${encodeURIComponent(keyword.trim())}`
        : 'https://www.behance.net/search/projects',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:behance.net+${encodeURIComponent(keyword.trim())}`
        : 'https://www.behance.net/search/projects',
    detectDomain: 'behance.net',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    color: '#E60023',
    homeUrl: 'https://www.pinterest.com',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(keyword.trim())}`
        : 'https://www.pinterest.com',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:pinterest.com+${encodeURIComponent(keyword.trim())}`
        : 'https://www.pinterest.com',
    detectDomain: 'pinterest.com',
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    color: '#EA4C89',
    homeUrl: 'https://dribbble.com/shots',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://dribbble.com/search/${encodeURIComponent(keyword.trim())}`
        : 'https://dribbble.com/shots',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:dribbble.com+${encodeURIComponent(keyword.trim())}`
        : 'https://dribbble.com/shots',
    detectDomain: 'dribbble.com',
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    color: '#9333EA',
    homeUrl: 'https://cosmos.so/discover',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://cosmos.so/search?q=${encodeURIComponent(keyword.trim())}`
        : 'https://cosmos.so/discover',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:cosmos.so+${encodeURIComponent(keyword.trim())}`
        : 'https://cosmos.so/discover',
    detectDomain: 'cosmos.so',
  },
  {
    id: 'shutterstock',
    name: 'Shutterstock',
    color: '#EE2222',
    homeUrl: 'https://www.shutterstock.com',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.shutterstock.com/search/${encodeURIComponent(keyword.trim())}`
        : 'https://www.shutterstock.com',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:shutterstock.com+${encodeURIComponent(keyword.trim())}`
        : 'https://www.shutterstock.com',
    detectDomain: 'shutterstock.com',
  },
  {
    id: 'frameset',
    name: 'Frameset',
    color: '#10B981',
    homeUrl: 'https://frameset.app/search',
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('frameset', keyword)
      return q
        ? `https://frameset.app/search?q=${encodeURIComponent(q)}`
        : 'https://frameset.app/search'
    },
    noLoginUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('frameset', keyword)
      return q
        ? `https://www.google.com/search?tbm=isch&q=site:frameset.app+${encodeURIComponent(q)}`
        : 'https://frameset.app/search'
    },
    detectDomain: 'frameset.app',
  },
  {
    id: 'savee',
    name: 'Savee',
    color: '#3B82F6',
    homeUrl: 'https://savee.it/explore',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://savee.it/search/?q=${encodeURIComponent(keyword.trim())}`
        : 'https://savee.it/explore',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:savee.it+${encodeURIComponent(keyword.trim())}`
        : 'https://savee.it/explore',
    detectDomain: 'savee.it',
  },
  {
    id: 'adsoftheworld',
    name: 'Ads of the World',
    color: '#F97316',
    homeUrl: 'https://www.adsoftheworld.com',
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('adsoftheworld', keyword)
      return q
        ? `https://www.adsoftheworld.com/search?search_api_fulltext=${encodeURIComponent(q)}`
        : 'https://www.adsoftheworld.com'
    },
    noLoginUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('adsoftheworld', keyword)
      return q
        ? `https://www.google.com/search?tbm=isch&q=site:adsoftheworld.com+${encodeURIComponent(q)}`
        : 'https://www.adsoftheworld.com'
    },
    detectDomain: 'adsoftheworld.com',
  },
  {
    id: 'theinspiration',
    name: 'The Inspiration Grid',
    color: '#EC4899',
    homeUrl: 'https://theinspirationgrid.com',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://theinspirationgrid.com/?s=${encodeURIComponent(keyword.trim())}`
        : 'https://theinspirationgrid.com',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:theinspirationgrid.com+${encodeURIComponent(keyword.trim())}`
        : 'https://theinspirationgrid.com',
    detectDomain: 'theinspirationgrid.com',
  },
  {
    id: 'graphis',
    name: 'Graphis',
    color: '#6366F1',
    homeUrl: 'https://www.graphis.com',
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.graphis.com/search/?q=${encodeURIComponent(keyword.trim())}`
        : 'https://www.graphis.com',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:graphis.com+${encodeURIComponent(keyword.trim())}`
        : 'https://www.graphis.com',
    detectDomain: 'graphis.com',
  },
  {
    id: 'filmgrab',
    name: 'Film Grab',
    color: '#F59E0B',
    homeUrl: 'https://film-grab.com',
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('filmgrab', keyword)
      return q
        ? `https://film-grab.com/?s=${encodeURIComponent(q)}`
        : 'https://film-grab.com'
    },
    noLoginUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('filmgrab', keyword)
      return q
        ? `https://www.google.com/search?tbm=isch&q=site:film-grab.com+${encodeURIComponent(q)}`
        : 'https://film-grab.com'
    },
    detectDomain: 'film-grab.com',
  },
] as const

export type PlatformId = (typeof PLATFORMS)[number]['id']

export function getPlatformByDomain(url: string) {
  try {
    const domain = new URL(url).hostname.replace('www.', '')
    return PLATFORMS.find((p) => domain.includes(p.detectDomain))
  } catch {
    return undefined
  }
}

// Deliverable / Category definitions that directly drive targeted keywords
export const CREATIVE_CATEGORIES = [
  { value: 'all', label: '⚡ All Deliverables (Balanced Ads & Design)' },
  { value: 'packaging', label: '📦 Packaging & Unboxing Design' },
  { value: 'branding', label: '🏷️ Branding & Visual Identity' },
  { value: 'posters', label: '🖼️ Posters, Print & Billboard (OOH)' },
  { value: 'social', label: '📱 Social Media & Feed Content' },
  { value: 'commercial', label: '🎬 Commercial & Film Stills' },
  { value: 'advertising', label: '📢 Creative Advertising Campaigns' },
  { value: 'digital', label: '💻 UI / UX & Digital Interfaces' },
  { value: '3d', label: '🔮 3D Concept Art & Renderings' },
  { value: 'typography', label: '✒️ Typography & Editorial Layout' },
]

export const AD_TYPES = CREATIVE_CATEGORIES

export const INDUSTRIES = [
  { value: 'education', label: 'Education & Academics' },
  { value: 'fashion', label: 'Fashion & Apparel' },
  { value: 'tech', label: 'Technology & SaaS' },
  { value: 'food', label: 'Food & Beverage' },
  { value: 'beauty', label: 'Beauty & Cosmetics' },
  { value: 'real-estate', label: 'Real Estate & Living' },
  { value: 'automotive', label: 'Automotive & Mobility' },
  { value: 'finance', label: 'Finance & Banking' },
  { value: 'health', label: 'Health & Wellness' },
  { value: 'travel', label: 'Travel & Hospitality' },
  { value: 'luxury', label: 'Luxury & Lifestyle' },
]

export const DESIGN_STYLES = [
  { value: 'cinematic', label: '🎬 Cinematic & 35mm Film Still' },
  { value: 'editorial-fashion', label: '💄 High-Fashion Editorial & Studio' },
  { value: 'swiss-brutalism', label: '📐 Swiss Brutalism & Bold Typography' },
  { value: 'surreal-3d', label: '🌌 Surrealism & Conceptual 3D' },
  { value: 'minimalist-clean', label: '✨ Minimalist & Clean Whitespace' },
  { value: 'cyberpunk-neon', label: '⚡ Cyberpunk & Neo-Futuristic' },
  { value: 'vintage-retro', label: '📼 70s / 80s Vintage Nostalgia' },
  { value: 'y2k-acid', label: '🎨 Y2K & Acid Graphic Design' },
  { value: 'luxury-baroque', label: '👑 Luxury & Baroque Elegance (Gold / Noir)' },
  { value: 'organic-bauhaus', label: '🌿 Organic Warmth & Earthy Bauhaus' },
  { value: 'pop-art', label: '💥 Pop Art & Neo-Dadaism' },
  { value: 'glassmorphism', label: '💧 Liquid Glassmorphism & Translucent 3D' },
  { value: 'claymorphism', label: '🧸 Soft Claymorphism & Pastel 3D' },
  { value: 'monochrome-noir', label: '🖤 Monochrome Noir & Dramatic Contrast' },
]

export const TARGET_AUDIENCES = [
  { value: 'students', label: 'Students & Youth' },
  { value: 'gen-z', label: 'Gen Z (18–26)' },
  { value: 'millennials', label: 'Millennials (27–42)' },
  { value: 'corporate', label: 'Corporate & B2B' },
  { value: 'luxury', label: 'High Net-Worth / Luxury' },
  { value: 'mass-market', label: 'Mass Consumer' },
  { value: 'parents', label: 'Families & Parents' },
]

export const TARGET_PLATFORMS = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'twitter', label: 'X / Twitter' },
  { value: 'snapchat', label: 'Snapchat' },
  { value: 'poster', label: 'Print / Posters' },
  { value: 'ooh', label: 'Out-of-Home (OOH)' },
]
