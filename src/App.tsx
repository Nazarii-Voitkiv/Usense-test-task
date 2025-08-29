import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './index.css'
import { GiphyClient } from './api/giphy'
import type { GifItem } from './api/types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useInfiniteScroll } from './hooks/useInfiniteScroll'
import { SearchBar } from './components/SearchBar'
import { GifGrid } from './components/GifGrid'
import { GifModal } from './components/GifModal'
import { SettingsModal } from './components/SettingsModal'

type Settings = { provider: 'giphy'; giphyKey: string }

function useGiphy(key?: string) {
  return useMemo(() => {
    if (!key) return null
    try { return new GiphyClient(key) } catch { return null }
  }, [key])
}

export default function App() {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<GifItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)
  const [selected, setSelected] = useState<GifItem | null>(null)
  const [showSettings, setShowSettings] = useState(false)

  const debouncedQ = useDebouncedValue(query, 400)
  const [settings, setSettings] = useLocalStorage<Settings>('gif.settings', {
    provider: 'giphy',
    giphyKey: import.meta.env?.VITE_GIPHY_API_KEY ?? '',
  })
  const giphy = useGiphy(settings.giphyKey)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)

  const canSearch = !!giphy

  useEffect(() => {
    const envKey = import.meta.env?.VITE_GIPHY_API_KEY
    if (!settings.giphyKey && envKey) {
      setSettings({ ...settings, giphyKey: envKey })
    }
  }, [settings, setSettings])

  const load = useCallback(async (reset = false) => {
    if (!giphy) return
    setLoading(true)
    setError(null)
    try {
      const LIMIT = 24
      const nextOffset = reset ? 0 : offsetRef.current
      const res = debouncedQ
        ? await giphy.search(debouncedQ, LIMIT, nextOffset)
        : await giphy.trending(LIMIT, nextOffset)
      setItems((prev) => (reset ? res.items : [...prev, ...res.items]))
      offsetRef.current = res.nextOffset
      setHasMore(res.items.length > 0)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [giphy, debouncedQ])

  useEffect(() => {
    if (giphy) {
      setItems([])
      offsetRef.current = 0
      void load(true)
    }
  }, [giphy, load])

  useEffect(() => {
    if (!giphy) return
    offsetRef.current = 0
    void load(true)
  }, [debouncedQ, giphy, load])

  useInfiniteScroll(sentinelRef, () => {
    if (!loading && hasMore && canSearch) load(false)
  }, { enabled: !!items.length })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        const input = document.querySelector<HTMLInputElement>('.searchInput')
        input?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div>
      <header className="appHeader">
        <div />
        <div className="actions">
          <button className="iconBtn" onClick={() => setShowSettings(true)}>Settings</button>
          <a className="iconBtn" href="https://developers.giphy.com/" target="_blank" rel="noreferrer">Get API Key</a>
        </div>
      </header>
      <main className="container">
        {!canSearch && (
          <div className="notice" role="alert" style={{ marginBottom: 14 }}>
            No GIPHY API key. Set it in Settings or in .env as VITE_GIPHY_API_KEY.
          </div>
        )}
        <SearchBar value={query} onChange={setQuery} onSubmit={() => load(true)} loading={loading} />
        <div className="toolbar">
          <div className="muted">{debouncedQ ? `Query: “${debouncedQ}”` : 'Trending GIFs'}</div>
          <div className="muted">{items.length} results</div>
        </div>

        {error && <div className="notice" role="alert">{error}</div>}
        {!error && <GifGrid items={items} onSelect={setSelected} ref={sentinelRef} />}
        {loading && <div className="center muted">Loading…</div>}
        {!loading && !items.length && canSearch && <div className="center muted">No results found</div>}
      </main>
      {selected && <GifModal gif={selected} onClose={() => setSelected(null)} />}
      {showSettings && (
        <SettingsModal initial={settings} onClose={() => setShowSettings(false)} onSave={(s) => { setSettings(s); setShowSettings(false) }} />
      )}
    </div>
  )
}
