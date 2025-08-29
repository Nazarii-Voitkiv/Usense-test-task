import type { GifItem, SearchResult } from './types'

type GiphyGif = GifItem

type GiphySearchResponse = {
  data: GiphyGif[]
  pagination: { total_count: number; count: number; offset: number }
}

const API_BASE = 'https://api.giphy.com/v1/gifs'

export class GiphyClient {
  private key: string
  constructor(key: string) {
    if (!key) throw new Error('GIPHY API key is required')
    this.key = key
  }

  async search(q: string, limit: number, offset: number, signal?: AbortSignal): Promise<SearchResult> {
    const params = new URLSearchParams({ api_key: this.key, q, limit: String(limit), offset: String(offset), rating: 'g', lang: 'en' })
    const res = await fetch(`${API_BASE}/search?${params.toString()}`, { signal })
    if (!res.ok) throw await this.error(res)
    const data = (await res.json()) as GiphySearchResponse
    return { items: data.data, totalCount: data.pagination.total_count, nextOffset: data.pagination.offset + data.pagination.count }
  }

  async trending(limit: number, offset: number, signal?: AbortSignal): Promise<SearchResult> {
    const params = new URLSearchParams({ api_key: this.key, limit: String(limit), offset: String(offset), rating: 'g' })
    const res = await fetch(`${API_BASE}/trending?${params.toString()}`, { signal })
    if (!res.ok) throw await this.error(res)
    const data = (await res.json()) as GiphySearchResponse
    return { items: data.data, totalCount: data.pagination.total_count, nextOffset: data.pagination.offset + data.pagination.count }
  }

  async byId(id: string, signal?: AbortSignal): Promise<GiphyGif> {
    const params = new URLSearchParams({ api_key: this.key })
    const res = await fetch(`${API_BASE}/${id}?${params.toString()}`, { signal })
    if (!res.ok) throw await this.error(res)
    const j = (await res.json()) as { data: GiphyGif }
    return j.data
  }

  private async error(res: Response) {
    let message = `HTTP ${res.status}`
    try {
      const j = await res.json()
      if (j && (j.message || j.meta?.msg)) message = j.message || j.meta?.msg
    } catch (err) { void err }
    return new Error(message)
  }
}
