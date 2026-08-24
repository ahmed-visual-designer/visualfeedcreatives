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
  name: string
  description?: string
  is_public: boolean
  public_slug?: string
  items?: BoardItem[]
  created_at: string
  updated_at: string
}
