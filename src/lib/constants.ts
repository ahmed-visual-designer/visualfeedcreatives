import { BehanceSortOption, PlatformRegion } from './types'

const HTTPS = 'https://'
const buildUrl = (host: string, path = '') => `${HTTPS}${host}${path}`

export const SOCIAL_LINKS = {
  portfolio: buildUrl('ahmed-hany-portfolio-seven.vercel.app'),
  instagram: buildUrl('www.instagram.com', '/ahmed_visual_designer/'),
  behance: buildUrl('www.behance.net', '/ahmedhanydesign'),
  youtube: buildUrl('www.youtube.com', '/@AhmedVisual_Designer'),
  tiktok: buildUrl('www.tiktok.com', '/@ahmed_visual_designer'),
  linkedin: buildUrl('www.linkedin.com', '/in/ahmedhanydesign/'),
  whatsapp: buildUrl('wa.me', '/201062666981'),
} as const

export const BEHANCE_FIELD_MAP: Record<string, string> = {
  advertising: 'advertising',
  branding: 'branding',
  '3d': '3d+art',
  posters: 'graphic+design',
}

export const BEHANCE_SORT_OPTIONS: { value: BehanceSortOption; label: string; shortLabel: string }[] = [
  { value: 'appreciations', label: 'Most Appreciated', shortLabel: 'Appreciated' },
  { value: 'views', label: 'Most Viewed', shortLabel: 'Viewed' },
  { value: 'recommended', label: 'Recommended', shortLabel: 'Top' },
]

export const REGION_TABS: { value: PlatformRegion; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'global', label: 'Global' },
  { value: 'china', label: '🇨🇳 China' },
  { value: 'japan', label: '🇯🇵 Japan' },
  { value: 'korea', label: '🇰🇷 Korea' },
  { value: 'usa-uk', label: '🇺🇸🇬🇧 USA & UK' },
  { value: 'europe', label: '🇪🇺 Europe' },
  { value: 'cinema-ads', label: '🎬 Cinema & Ads' },
]

const EDITORIAL_NOISE_WORDS = [
  'social media', 'key visual', 'brand identity', 'visual identity', 'brand guidelines',
  'white background', 'on white', 'background removal', 'cut out', 'cutout', 'isolated',
  'instagram', 'facebook', 'tiktok', 'carousel', 'story', 'stories', 'post', 'posts',
  'mockup', 'mockups', 'psd', 'template', 'templates', 'flyer', 'flyers', 'banner', 'banners',
  'billboard', 'billboards', 'discount', 'sale', 'offer', 'promo', 'campaign', 'commercial',
  'advertising', 'ads', 'ad', 'arabic', 'egypt', 'egyptian', 'png', 'transparent', 'vector',
  '4k', '8k', 'hd', 'high resolution', 'realistic', 'photo manipulation', 'manipulation',
  'design', 'designs', 'graphic', 'graphics', 'logo', 'logos', 'poster', 'posters',
  'ui', 'ux', 'dashboard', 'website', 'landing page', 'interface', 'stationery',
]

const ARABIC_TO_VISUAL_EN: Array<[RegExp, string]> = [
  [/قهو[ةه]|نسكافيه|كافيه|اسبريسو/gi, 'coffee'],
  [/برجر|همبرجر|ساندوتش|مطعم|أكل|اكل|طعام/gi, 'food'],
  [/عطر|برفيوم|بارفان/gi, 'perfume'],
  [/موض[ةه]|ملابس|أزياء|ازياء|تيشيرت|جاكيت/gi, 'fashion'],
  [/عربي[ةه]|سيار[ةه]/gi, 'car'],
  [/عقار|عقارات|بيت|فيلا|شقة|معمار/gi, 'architecture'],
  [/دكتور|طب|مستشف|صحة|علاج|تمريض/gi, 'healthcare'],
  [/تجميل|بشر[ةه]|مكياج|كريم/gi, 'cosmetics'],
  [/رياض[ةه]|جيم|كورة|تمرين|لياق[ةه]/gi, 'sport'],
  [/تكنولوجيا|ذكاء اصطناعي|تطبيق|موبايل/gi, 'technology'],
  [/سفر|سياح[ةه]|فندق|مصيف/gi, 'travel'],
  [/تعليم|كورسات|طالب|مذاكر[ةه]|كتاب/gi, 'education'],
  [/موسيقى|سماع[ةه]|أغني[ةه]|جرامافون/gi, 'music'],
  [/كرسي|أثاث|اثاث|ديكور|غرف[ةه]/gi, 'furniture'],
  [/شاي|عصير|مشروب|بيبسي|كولا/gi, 'beverage'],
  [/ساع[ةه]|مجوهرات|ذهب|فخم/gi, 'luxury'],
  [/شغل|مكتب|ضغط|زحم[ةه]|موظف/gi, 'minimal office'],
  [/تعبان|مرهق|مضغوط|إرهاق/gi, 'surreal portrait'],
  [/سعيد|فرحان|بهج[ةه]|مود/gi, 'colorful art'],
]

const EDITORIAL_SITES = new Set([
  'designboom', 'slanted', 'visualjournal', 'mindsparkle', 'itsnicethat',
  'creativeboom', 'bpando', 'thedieline', 'spoontamago', 'io3000',
  'sankou', 'awwwards', 'gdweb', 'designjungle', 'theinspiration', 'pixiv',
])

const CINEMA_SITES = new Set(['frameset', 'filmgrab', 'shotdeck'])
const AD_SITES = new Set(['adsoftheworld', 'dandad'])

function translateArabicIfNeeded(input: string): string {
  if (!/[\u0600-\u06FF]/.test(input)) return input
  const matched: string[] = []
  for (const [regex, en] of ARABIC_TO_VISUAL_EN) {
    if (regex.test(input)) matched.push(en)
  }
  return matched.length > 0 ? matched.slice(0, 2).join(' ') : 'visual art'
}

export function adaptQueryForPlatform(platformId: string, rawQuery?: string): string {
  if (!rawQuery?.trim()) return ''
  const trimmed = rawQuery.trim()

  if (CINEMA_SITES.has(platformId)) {
    let cleaned = translateArabicIfNeeded(trimmed)
    for (const term of EDITORIAL_NOISE_WORDS) {
      cleaned = cleaned.replace(new RegExp(`\\b${term.replace(/[/\-]/g, '\\$&')}\\b`, 'gi'), '')
    }
    cleaned = cleaned.replace(/\b(packaging|package|box|pouch|bottle|container|branding|identity)\b/gi, '')
    cleaned = cleaned.replace(/[\/_\-]+/g, ' ').replace(/\s+/g, ' ').trim()
    const words = cleaned.split(' ').filter(Boolean)
    return words.slice(0, 3).join(' ') || trimmed
  }

  if (EDITORIAL_SITES.has(platformId)) {
    let cleaned = translateArabicIfNeeded(trimmed)
    for (const term of EDITORIAL_NOISE_WORDS) {
      cleaned = cleaned.replace(new RegExp(`\\b${term.replace(/[/\-]/g, '\\$&')}\\b`, 'gi'), '')
    }
    cleaned = cleaned.replace(/[\/_\-]+/g, ' ').replace(/\s+/g, ' ').trim()
    const words = cleaned.split(' ').filter((w) => w.length > 1)
    if (words.length === 0) return 'editorial design'
    return words.slice(0, 2).join(' ')
  }

  if (AD_SITES.has(platformId)) {
    let cleaned = translateArabicIfNeeded(trimmed)
      .replace(/\b(mockup|mockups|box|pouch|container|ui|ux|vector|identity|psd|png)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
    const words = cleaned.split(' ').filter(Boolean)
    return words.slice(0, 3).join(' ') || trimmed
  }

  return trimmed
}

export interface SearchUrlOptions {
  behanceSort?: BehanceSortOption
  category?: string
  useBehanceField?: boolean
}

export interface PlatformDefinition {
  id: string
  name: string
  tag: string
  region: Exclude<PlatformRegion, 'all' | 'custom'>
  regionBadge: string
  color: string
  homeUrl: string
  supportsSearch: boolean
  searchUrl: (keyword?: string, options?: SearchUrlOptions) => string
  detectDomain: string
}

export const PLATFORMS: PlatformDefinition[] = [
  // ── GLOBAL CORE ──
  {
    id: 'behance',
    name: 'Behance',
    tag: 'Case Studies & Identity',
    region: 'global',
    regionBadge: 'Global',
    color: '#1769FF',
    homeUrl: buildUrl('www.behance.net', '/search/projects?sort=appreciations'),
    supportsSearch: true,
    searchUrl: (keyword?: string, options?: SearchUrlOptions) => {
      const sort = options?.behanceSort || 'appreciations'
      const field = options?.useBehanceField !== false && options?.category
        ? BEHANCE_FIELD_MAP[options.category]
        : undefined
      const q = keyword?.trim()
      if (!q) {
        return field
          ? buildUrl('www.behance.net', `/search/projects?sort=${sort}&field=${field}`)
          : buildUrl('www.behance.net', `/search/projects?sort=${sort}`)
      }
      const fieldParam = field ? `&field=${field}` : ''
      return buildUrl('www.behance.net', `/search/projects?search=${encodeURIComponent(q)}&sort=${sort}${fieldParam}`)
    },
    detectDomain: 'behance.net',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    tag: 'Moods & Layouts',
    region: 'global',
    regionBadge: 'Global',
    color: '#E60023',
    homeUrl: buildUrl('www.pinterest.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('www.pinterest.com', `/search/pins/?q=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('www.pinterest.com'),
    detectDomain: 'pinterest.com',
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    tag: 'Art Direction Clusters',
    region: 'global',
    regionBadge: 'Global',
    color: '#7C3AED',
    homeUrl: buildUrl('cosmos.so', '/discover'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('cosmos.so', `/search?q=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('cosmos.so', '/discover'),
    detectDomain: 'cosmos.so',
  },
  {
    id: 'savee',
    name: 'Savee',
    tag: 'Curated Visuals',
    region: 'global',
    regionBadge: 'Global',
    color: '#2563EB',
    homeUrl: buildUrl('savee.it', '/explore'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('savee.it', `/search/?q=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('savee.it', '/explore'),
    detectDomain: 'savee.it',
  },
  {
    id: 'lummi',
    name: 'Lummi AI',
    tag: 'AI Stock & 3D',
    region: 'global',
    regionBadge: 'Global',
    color: '#FD4900',
    homeUrl: buildUrl('www.lummi.ai'),
    supportsSearch: true,
    searchUrl: (keyword?: string, options?: SearchUrlOptions) => {
      const q = keyword?.trim()
      if (!q) return buildUrl('www.lummi.ai')
      const section = options?.category === '3d' ? '3d' : 'photo'
      return buildUrl('www.lummi.ai', `/s/${section}/${encodeURIComponent(q)}`)
    },
    detectDomain: 'lummi.ai',
  },
  {
    id: 'shutterstock',
    name: 'Shutterstock',
    tag: 'Stock & Cutouts',
    region: 'global',
    regionBadge: 'Global',
    color: '#EE2222',
    homeUrl: buildUrl('www.shutterstock.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('www.shutterstock.com', `/search/${encodeURIComponent(keyword.trim())}`)
        : buildUrl('www.shutterstock.com'),
    detectDomain: 'shutterstock.com',
  },
  {
    id: 'yandex',
    name: 'Yandex Images',
    tag: 'Deep Visual Search',
    region: 'global',
    regionBadge: 'Global',
    color: '#FC3F1D',
    homeUrl: buildUrl('yandex.com', '/images/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('yandex.com', `/images/search?text=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('yandex.com', '/images/'),
    detectDomain: 'yandex.com',
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    tag: 'Digital, 3D & UI',
    region: 'global',
    regionBadge: 'Global',
    color: '#EA4C89',
    homeUrl: buildUrl('dribbble.com', '/shots'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('dribbble.com', `/search/${encodeURIComponent(keyword.trim())}`)
        : buildUrl('dribbble.com', '/shots'),
    detectDomain: 'dribbble.com',
  },
  {
    id: 'theinspiration',
    name: 'Inspiration Grid',
    tag: 'Editorial Art Direction',
    region: 'global',
    regionBadge: 'Global',
    color: '#EC4899',
    homeUrl: buildUrl('theinspirationgrid.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('theinspiration', keyword)
        ? buildUrl('theinspirationgrid.com', `/?s=${encodeURIComponent(adaptQueryForPlatform('theinspiration', keyword))}`)
        : buildUrl('theinspirationgrid.com'),
    detectDomain: 'theinspirationgrid.com',
  },

  // ── CHINA 🇨🇳 ──
  {
    id: 'huaban',
    name: 'Huaban (花瓣)',
    tag: 'China Visual Pinboard',
    region: 'china',
    regionBadge: '🇨🇳 China',
    color: '#E11D48',
    homeUrl: buildUrl('huaban.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('huaban.com', `/search?q=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('huaban.com'),
    detectDomain: 'huaban.com',
  },
  {
    id: 'zcool',
    name: 'ZCOOL (站酷)',
    tag: 'Key Visuals, 3D & Ads',
    region: 'china',
    regionBadge: '🇨🇳 China',
    color: '#F59E0B',
    homeUrl: buildUrl('www.zcool.com.cn'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('www.zcool.com.cn', `/search/content?word=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('www.zcool.com.cn'),
    detectDomain: 'zcool.com.cn',
  },
  {
    id: 'uichina',
    name: 'UI China (UI中国)',
    tag: 'Digital & Visual Design',
    region: 'china',
    regionBadge: '🇨🇳 China',
    color: '#2563EB',
    homeUrl: buildUrl('s.ui.cn', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('s.ui.cn', `/index.html?keywords=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('s.ui.cn', '/'),
    detectDomain: 'ui.cn',
  },

  // ── JAPAN 🇯🇵 ──
  {
    id: 'sankou',
    name: 'SANKOU!',
    tag: 'Japanese Web & Graphic',
    region: 'japan',
    regionBadge: '🇯🇵 Japan',
    color: '#0F766E',
    homeUrl: buildUrl('sankoudesign.com', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('sankou', keyword)
        ? buildUrl('sankoudesign.com', `/?s=${encodeURIComponent(adaptQueryForPlatform('sankou', keyword))}`)
        : buildUrl('sankoudesign.com', '/'),
    detectDomain: 'sankoudesign.com',
  },
  {
    id: 'pixiv',
    name: 'pixivision',
    tag: 'Japanese Art & Concept',
    region: 'japan',
    regionBadge: '🇯🇵 Japan',
    color: '#0096FA',
    homeUrl: buildUrl('www.pixivision.net', '/en/c/illustration'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('pixiv', keyword)
        ? buildUrl('www.pixivision.net', `/en/s/?q=${encodeURIComponent(adaptQueryForPlatform('pixiv', keyword))}`)
        : buildUrl('www.pixivision.net', '/en/c/illustration'),
    detectDomain: 'pixivision.net',
  },
  {
    id: 'io3000',
    name: 'I/O 3000',
    tag: 'Tokyo Design Archive',
    region: 'japan',
    regionBadge: '🇯🇵 Japan',
    color: '#1E293B',
    homeUrl: buildUrl('io3000.com', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('io3000', keyword)
        ? buildUrl('io3000.com', `/?s=${encodeURIComponent(adaptQueryForPlatform('io3000', keyword))}`)
        : buildUrl('io3000.com', '/'),
    detectDomain: 'io3000.com',
  },
  {
    id: 'spoontamago',
    name: 'Spoon & Tamago',
    tag: 'Japanese Art & Craft',
    region: 'japan',
    regionBadge: '🇯🇵 Japan',
    color: '#DC2626',
    homeUrl: buildUrl('www.spoon-tamago.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('spoontamago', keyword)
        ? buildUrl('www.spoon-tamago.com', `/?s=${encodeURIComponent(adaptQueryForPlatform('spoontamago', keyword))}`)
        : buildUrl('www.spoon-tamago.com'),
    detectDomain: 'spoon-tamago.com',
  },

  // ── KOREA 🇰🇷 ──
  {
    id: 'notefolio',
    name: 'Notefolio (노트폴리오)',
    tag: 'Korea Creative Hub',
    region: 'korea',
    regionBadge: '🇰🇷 Korea',
    color: '#059669',
    homeUrl: buildUrl('notefolio.net', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      keyword?.trim()
        ? buildUrl('notefolio.net', `/search?q=${encodeURIComponent(keyword.trim())}`)
        : buildUrl('notefolio.net', '/'),
    detectDomain: 'notefolio.net',
  },
  {
    id: 'gdweb',
    name: 'GDWEB',
    tag: 'Korean Digital Awards',
    region: 'korea',
    regionBadge: '🇰🇷 Korea',
    color: '#00227C',
    homeUrl: buildUrl('www.gdweb.co.kr'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('gdweb', keyword)
        ? buildUrl('www.gdweb.co.kr', `/sub/search.asp?strSearch=${encodeURIComponent(adaptQueryForPlatform('gdweb', keyword))}`)
        : buildUrl('www.gdweb.co.kr'),
    detectDomain: 'gdweb.co.kr',
  },
  {
    id: 'designjungle',
    name: 'Design Jungle',
    tag: 'Seoul Design Trends',
    region: 'korea',
    regionBadge: '🇰🇷 Korea',
    color: '#16A34A',
    homeUrl: buildUrl('www.jungle.co.kr', '/gallery'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('designjungle', keyword)
        ? buildUrl('www.jungle.co.kr', `/search?q=${encodeURIComponent(adaptQueryForPlatform('designjungle', keyword))}`)
        : buildUrl('www.jungle.co.kr', '/gallery'),
    detectDomain: 'jungle.co.kr',
  },

  // ── USA & UK 🇺🇸🇬🇧 ──
  {
    id: 'thedieline',
    name: 'The Dieline',
    tag: 'Packaging & Branding',
    region: 'usa-uk',
    regionBadge: '🇺🇸 USA',
    color: '#EA580C',
    homeUrl: buildUrl('thedieline.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('thedieline', keyword)
        ? buildUrl('thedieline.com', `/?s=${encodeURIComponent(adaptQueryForPlatform('thedieline', keyword))}`)
        : buildUrl('thedieline.com'),
    detectDomain: 'thedieline.com',
  },
  {
    id: 'itsnicethat',
    name: "It's Nice That",
    tag: 'UK Visual Culture',
    region: 'usa-uk',
    regionBadge: '🇬🇧 UK',
    color: '#E11D48',
    homeUrl: buildUrl('www.itsnicethat.com', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('itsnicethat', keyword)
        ? buildUrl('www.itsnicethat.com', `/search?q=${encodeURIComponent(adaptQueryForPlatform('itsnicethat', keyword))}`)
        : buildUrl('www.itsnicethat.com', '/'),
    detectDomain: 'itsnicethat.com',
  },
  {
    id: 'creativeboom',
    name: 'Creative Boom',
    tag: 'Art & Graphic Design',
    region: 'usa-uk',
    regionBadge: '🇬🇧 UK',
    color: '#9333EA',
    homeUrl: buildUrl('www.creativeboom.com', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('creativeboom', keyword)
        ? buildUrl('www.creativeboom.com', `/search/?q=${encodeURIComponent(adaptQueryForPlatform('creativeboom', keyword))}`)
        : buildUrl('www.creativeboom.com', '/'),
    detectDomain: 'creativeboom.com',
  },
  {
    id: 'bpando',
    name: 'BP&O',
    tag: 'Brand & Packaging Review',
    region: 'usa-uk',
    regionBadge: '🇬🇧 UK',
    color: '#334155',
    homeUrl: buildUrl('bpando.org'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('bpando', keyword)
        ? buildUrl('bpando.org', `/?s=${encodeURIComponent(adaptQueryForPlatform('bpando', keyword))}`)
        : buildUrl('bpando.org'),
    detectDomain: 'bpando.org',
  },

  // ── EUROPE 🇪🇺 ──
  {
    id: 'awwwards',
    name: 'Awwwards',
    tag: 'Interactive & Web Art',
    region: 'europe',
    regionBadge: '🇪🇺 Europe',
    color: '#18181B',
    homeUrl: buildUrl('www.awwwards.com', '/websites/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('awwwards', keyword)
        ? buildUrl('www.awwwards.com', `/websites/?text=${encodeURIComponent(adaptQueryForPlatform('awwwards', keyword))}`)
        : buildUrl('www.awwwards.com', '/websites/'),
    detectDomain: 'awwwards.com',
  },
  {
    id: 'mindsparkle',
    name: 'Mindsparkle Mag',
    tag: 'Design & Photography',
    region: 'europe',
    regionBadge: '🇪🇺 Europe',
    color: '#4F46E5',
    homeUrl: buildUrl('mindsparklemag.com', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('mindsparkle', keyword)
        ? buildUrl('mindsparklemag.com', `/?s=${encodeURIComponent(adaptQueryForPlatform('mindsparkle', keyword))}`)
        : buildUrl('mindsparklemag.com', '/'),
    detectDomain: 'mindsparklemag.com',
  },
  {
    id: 'slanted',
    name: 'Slanted',
    tag: 'Typography & Posters',
    region: 'europe',
    regionBadge: '🇩🇪 Germany',
    color: '#0284C7',
    homeUrl: buildUrl('www.slanted.de', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('slanted', keyword)
        ? buildUrl('www.slanted.de', `/?s=${encodeURIComponent(adaptQueryForPlatform('slanted', keyword))}`)
        : buildUrl('www.slanted.de', '/'),
    detectDomain: 'slanted.de',
  },
  {
    id: 'visualjournal',
    name: 'Visual Journal',
    tag: 'Italian Branding & Print',
    region: 'europe',
    regionBadge: '🇮🇹 Italy',
    color: '#B45309',
    homeUrl: buildUrl('visualjournal.it', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('visualjournal', keyword)
        ? buildUrl('visualjournal.it', `/?s=${encodeURIComponent(adaptQueryForPlatform('visualjournal', keyword))}`)
        : buildUrl('visualjournal.it', '/'),
    detectDomain: 'visualjournal.it',
  },
  {
    id: 'designboom',
    name: 'designboom',
    tag: 'Art, Product & Visuals',
    region: 'europe',
    regionBadge: '🇮🇹 Italy',
    color: '#0F172A',
    homeUrl: buildUrl('www.designboom.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) =>
      adaptQueryForPlatform('designboom', keyword)
        ? buildUrl('www.designboom.com', `/search-result/?q=${encodeURIComponent(adaptQueryForPlatform('designboom', keyword))}`)
        : buildUrl('www.designboom.com'),
    detectDomain: 'designboom.com',
  },

  // ── CINEMA & ADS 🎬 ──
  {
    id: 'frameset',
    name: 'Frameset',
    tag: 'Cinema Frames & Light',
    region: 'cinema-ads',
    regionBadge: '🎬 Cinema',
    color: '#10B981',
    homeUrl: buildUrl('frameset.app', '/search'),
    supportsSearch: true,
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('frameset', keyword)
      return q
        ? buildUrl('frameset.app', `/search?q=${encodeURIComponent(q)}`)
        : buildUrl('frameset.app', '/search')
    },
    detectDomain: 'frameset.app',
  },
  {
    id: 'filmgrab',
    name: 'Film Grab',
    tag: '35mm Film Stills',
    region: 'cinema-ads',
    regionBadge: '🇬🇧 Cinema',
    color: '#F59E0B',
    homeUrl: buildUrl('film-grab.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('filmgrab', keyword)
      return q
        ? buildUrl('film-grab.com', `/?s=${encodeURIComponent(q)}`)
        : buildUrl('film-grab.com')
    },
    detectDomain: 'film-grab.com',
  },
  {
    id: 'shotdeck',
    name: 'ShotDeck',
    tag: 'Film Lighting & Color',
    region: 'cinema-ads',
    regionBadge: '🇺🇸 Cinema',
    color: '#0EA5E9',
    homeUrl: buildUrl('community.shotdeck.com', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('shotdeck', keyword)
      return q
        ? buildUrl('community.shotdeck.com', `/?s=${encodeURIComponent(q)}`)
        : buildUrl('community.shotdeck.com', '/')
    },
    detectDomain: 'shotdeck.com',
  },
  {
    id: 'adsoftheworld',
    name: 'Ads of the World',
    tag: 'Global Ad Archive',
    region: 'cinema-ads',
    regionBadge: '📢 Ads',
    color: '#F97316',
    homeUrl: buildUrl('www.adsoftheworld.com'),
    supportsSearch: true,
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('adsoftheworld', keyword)
      return q
        ? buildUrl('www.adsoftheworld.com', `/search?search_api_fulltext=${encodeURIComponent(q)}`)
        : buildUrl('www.adsoftheworld.com')
    },
    detectDomain: 'adsoftheworld.com',
  },
  {
    id: 'dandad',
    name: 'D&AD',
    tag: 'Awarded Campaigns',
    region: 'cinema-ads',
    regionBadge: '🇬🇧 Ads',
    color: '#CA8A04',
    homeUrl: buildUrl('www.dandad.org', '/'),
    supportsSearch: true,
    searchUrl: (keyword?: string) => {
      const q = adaptQueryForPlatform('dandad', keyword)
      return q
        ? buildUrl('www.dandad.org', `/search/?q=${encodeURIComponent(q)}`)
        : buildUrl('www.dandad.org', '/')
    },
    detectDomain: 'dandad.org',
  },
  {
    id: 'graphis',
    name: 'Graphis',
    tag: 'Awarded Posters & Ads',
    region: 'cinema-ads',
    regionBadge: '🇺🇸 Posters',
    color: '#6366F1',
    homeUrl: buildUrl('www.graphis.com'),
    supportsSearch: false,
    searchUrl: () => buildUrl('www.graphis.com', '/search/'),
    detectDomain: 'graphis.com',
  },
]

export const CREATIVE_CATEGORIES = [
  { value: 'social', label: '📱 Social Media' },
  { value: 'posters', label: '🖼️ Posters & Print' },
  { value: 'branding', label: '📦 Packaging & Identity' },
  { value: '3d', label: '🔮 3D Visuals' },
  { value: 'advertising', label: '📢 Advertising' },
]

export const INDUSTRIES = [
  { value: 'food', label: 'Food & Beverage' },
  { value: 'fashion', label: 'Fashion & Apparel' },
  { value: 'tech', label: 'Technology & SaaS' },
  { value: 'beauty', label: 'Beauty & Cosmetics' },
  { value: 'luxury', label: 'Luxury & Lifestyle' },
  { value: 'education', label: 'Education' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'finance', label: 'Finance & Banking' },
  { value: 'health', label: 'Health & Wellness' },
  { value: 'travel', label: 'Travel & Hospitality' },
  { value: 'sports', label: 'Sports & Fitness' },
  { value: 'gaming', label: 'Gaming & Entertainment' },
]

export const DESIGN_STYLES = [
  { value: 'pop-art', label: '💥 Pop Art' },
  { value: 'cinematic', label: '🎬 Cinematic' },
  { value: 'high-fashion', label: '💄 High Fashion' },
  { value: 'surrealism', label: '🌌 Surrealism' },
  { value: 'minimalism', label: '✨ Minimalism' },
  { value: 'cyberpunk', label: '⚡ Cyberpunk' },
  { value: 'monochromatic', label: '🖤 Monochromatic' },
  { value: 'hyper-realism', label: '🔍 Hyper-realism' },
  { value: 'concept-art', label: '🎨 Concept Art' },
]

export const TARGET_AUDIENCES = [
  { value: 'gen-z', label: 'Gen Z (18–26)' },
  { value: 'millennials', label: 'Millennials (27–42)' },
  { value: 'students', label: 'Students & Youth' },
  { value: 'corporate', label: 'Corporate & B2B' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'mass-market', label: 'Mass Consumer' },
  { value: 'parents', label: 'Families & Parents' },
]

export const SENSE_FEELINGS = [
  { value: 'mood-shift', label: '🌈 Mood Shift', arabic: 'تغيير المود' },
  { value: 'craving', label: '🔥 Craving', arabic: 'الشهية والإغراء' },
  { value: 'joy', label: '🎈 Joy & Play', arabic: 'المرح' },
  { value: 'calm', label: '🕊️ Calm', arabic: 'الهدوء' },
  { value: 'nostalgia', label: '📼 Nostalgia', arabic: 'الحنين' },
  { value: 'boldness', label: '⚡ Boldness', arabic: 'القوة والجرأة' },
  { value: 'luxury', label: '👑 Luxury', arabic: 'الفخامة' },
  { value: 'energy', label: '🚀 Energy', arabic: 'الطاقة' },
  { value: 'urgency', label: '⏳ Urgency', arabic: 'الاستعجال' },
  { value: 'mystery', label: '🌑 Mystery', arabic: 'الغموض' },
  { value: 'overwhelmed', label: '🌀 Chaos', arabic: 'الضغط والزحمة' },
  { value: 'trust', label: '🛡️ Trust', arabic: 'الثقة' },
]

export interface ShutterstockVaultCategory {
  id: 'angles' | 'monochrome' | 'metaphors' | 'cutouts'
  label: string
  arabicHint: string
  keywords: string[]
}

export const SHUTTERSTOCK_VAULT_CATEGORIES: ShutterstockVaultCategory[] = [
  {
    id: 'angles',
    label: 'Camera Angles',
    arabicHint: 'زوايا الكاميرا والمنظور',
    keywords: [
      'low angle view studio',
      'worm eye view portrait',
      'high angle looking down',
      'bird eye view flat lay',
      'wide angle fisheye portrait',
      'dutch angle dramatic',
      'isometric minimal room',
      'macro close up texture',
      'pov hands holding',
    ],
  },
  {
    id: 'monochrome',
    label: 'Monochrome Sets',
    arabicHint: 'غرف ومشاهد لون واحد',
    keywords: [
      'monochrome minimal room',
      'viva magenta monochrome interior',
      'monochromatic studio portrait',
      'single color aesthetic 3d',
      'pastel minimal set design',
      'duotone neon portrait',
    ],
  },
  {
    id: 'metaphors',
    label: 'Visual Metaphors',
    arabicHint: 'استعارات بصرية وأفكار إعلانية',
    keywords: [
      'multitasking man',
      'multiple arms businessman',
      'drowning in paperwork',
      'breaking through paper wall',
      'levitating objects studio',
      'giant hand miniature person',
      'head in clouds surreal',
      'gravity defying studio',
      'exploding ingredients isolated',
      'floating coffee splash',
    ],
  },
  {
    id: 'cutouts',
    label: 'Cutouts & Lighting',
    arabicHint: 'عناصر معزولة وإضاءة استوديو',
    keywords: [
      'isolated on white background cutout',
      'dramatic rim light dark background',
      'hard sunlight shadow studio',
      'colored backdrop copy space',
      'expressive shocked portrait studio',
      'chiaroscuro portrait',
    ],
  },
]

export type ContributorSpecialty =
  | 'all'
  | 'surreal'
  | 'models'
  | 'angles'
  | 'cutouts'

export interface ShutterstockContributor {
  name: string
  slug: string
  tag: string
  specialty: Exclude<ContributorSpecialty, 'all'>
}

export const SHUTTERSTOCK_CONTRIBUTORS: ShutterstockContributor[] = [
  { name: 'Master1305', slug: 'Master1305', tag: 'Studio Poses & Dynamic Angles', specialty: 'models' },
  { name: 'Anton Vierietin', slug: 'Lustre+Art', tag: 'Surreal Collages & Bold Concepts', specialty: 'surreal' },
  { name: 'Lubava', slug: 'Lubava', tag: 'Clean Isolated Objects & Cutouts', specialty: 'cutouts' },
  { name: 'alphaspirit.it', slug: 'alphaspirit', tag: 'Surreal Metaphors & Multitasking', specialty: 'surreal' },
  { name: 'Ollyy', slug: 'bowie15', tag: 'Conceptual Advertising & Stories', specialty: 'surreal' },
  { name: 'Nomad_Soul', slug: 'nomadsoul1', tag: 'Humorous & Dramatic Ad Scenarios', specialty: 'models' },
  { name: 'Cookie Studio', slug: 'cookiestudio', tag: 'Studio Emotions & Expressive Models', specialty: 'models' },
  { name: 'Wayhome Studio', slug: 'wayhome', tag: 'Vibrant Color Backdrops & Gen Z', specialty: 'models' },
  { name: 'Dean Drobot', slug: 'DeanDrobot', tag: 'Commercial Ad Models & Copy Space', specialty: 'models' },
  { name: 'Studio Romantic', slug: 'StudioRomantic', tag: 'Low/High Angles & Lifestyle', specialty: 'angles' },
  { name: 'LightField Studios', slug: 'LightField+Studios', tag: 'Top View Flat Lays & Studio Sets', specialty: 'angles' },
  { name: 'Pixel-Shot', slug: 'Pixel-Shot', tag: 'Minimal Interiors & Product Hands', specialty: 'cutouts' },
  { name: 'lassedesignen', slug: 'lassedesignen', tag: 'High-Concept Studio Setups', specialty: 'surreal' },
]

export function getContributorUrl(slug: string, searchTerm?: string): string {
  const clean = searchTerm?.trim()
  if (!clean) return buildUrl('www.shutterstock.com', `/g/${slug}`)
  const contributorName = slug.replace(/\+/g, ' ')
  const querySlug = clean.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/gi, '-').replace(/^-+|-+$/g, '')
  const path = querySlug ? `/search/${encodeURIComponent(querySlug)}` : '/search'
  return buildUrl('www.shutterstock.com', `${path}?contributor=${encodeURIComponent(contributorName)}`)
}

export function getPlatformByDomain(url: string) {
  try {
    const domain = new URL(url).hostname.replace('www.', '')
    return PLATFORMS.find((p) => domain.includes(p.detectDomain))
  } catch {
    return undefined
  }
}
