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
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://frameset.app/search?q=${encodeURIComponent(keyword.trim())}`
        : 'https://frameset.app/search',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:frameset.app+${encodeURIComponent(keyword.trim())}`
        : 'https://frameset.app/search',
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
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.adsoftheworld.com/search?search_api_fulltext=${encodeURIComponent(keyword.trim())}`
        : 'https://www.adsoftheworld.com',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:adsoftheworld.com+${encodeURIComponent(keyword.trim())}`
        : 'https://www.adsoftheworld.com',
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
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://film-grab.com/?s=${encodeURIComponent(keyword.trim())}`
        : 'https://film-grab.com',
    noLoginUrl: (keyword?: string) =>
      keyword?.trim()
        ? `https://www.google.com/search?tbm=isch&q=site:film-grab.com+${encodeURIComponent(keyword.trim())}`
        : 'https://film-grab.com',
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

export const AD_TYPES = [
  { value: 'engagement', label: 'Engagement & Social' },
  { value: 'sales', label: 'Sales & Conversion' },
  { value: 'awareness', label: 'Brand Awareness' },
  { value: 'luxury', label: 'Luxury & High-End' },
  { value: 'storytelling', label: 'Storytelling & Film' },
  { value: 'product', label: 'Product Showcase' },
]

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
