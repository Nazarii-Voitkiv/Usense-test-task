import type { GifItem } from '../api/types'

type Props = {
  gif: GifItem
  onClick: (gif: GifItem) => void
}

export function GifCard({ gif, onClick }: Props) {
  const img = gif.images.fixed_width || gif.images.original
  return (
    <button className="card" onClick={() => onClick(gif)} aria-label={`View ${gif.title || 'GIF'}`}>
      <div className="cardImg skeleton" style={{ paddingBottom: `${(Number(img.height) / Number(img.width)) * 100 || 70}%` }}>
        <img loading="lazy" src={img.url} alt={gif.title || 'GIF'} />
      </div>
      <div className="cardOverlay">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span className="chip">{(gif.username || gif.user?.display_name || 'Unknown author')}</span>
          <span className="muted" style={{ fontSize: 11 }}>{gif.rating?.toUpperCase() || 'G'}</span>
        </div>
        <div style={{ fontWeight: 700, marginTop: 6, fontSize: 13, lineHeight: 1.2 }}>{gif.title || 'Untitled'}</div>
      </div>
    </button>
  )
}
