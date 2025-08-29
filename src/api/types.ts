export type GifImage = {
  url: string
  width: string
  height: string
  size?: string
  mp4?: string
  webp?: string
}

export type GifImages = {
  original: GifImage
  fixed_width: GifImage
  fixed_height: GifImage
  preview_gif?: GifImage
}

export type GifUser = {
  avatar_url?: string
  banner_url?: string
  profile_url?: string
  username?: string
  display_name?: string
}

export type GifItem = {
  type: string
  id: string
  url: string
  slug: string
  username: string
  source?: string
  title: string
  rating?: string
  import_datetime?: string
  trending_datetime?: string
  images: GifImages
  user?: GifUser
}

export type SearchResult = {
  items: GifItem[]
  totalCount: number
  nextOffset: number
}

