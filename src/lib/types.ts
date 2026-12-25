export interface BoardItem {
  id: string
  board_id: string
  url: string
  title: string
  description?: string
  image_url: string
  platform: string
  platform_id?: string
  platform_color?: string
  position: number
  created_at: string
}

export interface Board {
  id: string
  user_id?: string
  owner_email?: string
  name: string
  description?: string
  is_public: boolean
  public_slug?: string
  items?: BoardItem[]
  created_at: string
  updated_at: string
}

export type BehanceSortOption = 'appreciations' | 'views' | 'recommended'

export type PlatformRegion =
  | 'all'
  | 'global'
  | 'china'
  | 'japan'
  | 'korea'
  | 'usa-uk'
  | 'europe'
  | 'cinema-ads'
  | 'custom'

export interface CreativePillarGroup {
  id: 'senseMood' | 'styleDirection' | 'crossIndustry' | 'shutterstockAngles'
  title: string
  arabicSubtitle: string
  description: string
  keywords: string[]
}

export interface DetectedBriefInsights {
  detectedThemes: string[]
  inferredSense: string | null
  inferredSenseLabel: string | null
  inferredIndustry: string | null
  inferredIndustryLabel: string | null
  suggestedMetaphor: string
  suggestedAngle: string
  coreSubject: string
}

export interface VisualFeedingResult {
  keywords: string[]
  pillars: CreativePillarGroup[]
  insights: DetectedBriefInsights
  aiBriefPrompt: string
}
