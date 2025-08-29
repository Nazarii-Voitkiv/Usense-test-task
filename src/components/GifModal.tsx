import type { GifItem } from '../api/types'
import { copyText } from '../utils/copy'
import { downloadBinary } from '../utils/download'
import { useState } from 'react'

type Props = {
  gif: GifItem
  onClose: () => void
}

export function GifModal({ gif, onClose }: Props) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const full = gif.images.original

  const handleCopy = async () => {
    const ok = await copyText(full.url)
    setCopied(ok)
    setTimeout(() => setCopied(false), 1200)
  }
  const handleDownload = async () => {
    try {
      setDownloading(true)
      await downloadBinary(full.url, `${(gif.title || 'gif').replace(/[^a-z0-9_-]+/gi, '_')}.gif`)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="GIF Details">
        <div className="modalHeader">
          <div>
            <div style={{ fontWeight: 800 }}>{gif.title || 'Untitled'}</div>
            <div className="muted" style={{ fontSize: 12 }}>{gif.username || gif.user?.display_name || 'Unknown author'}</div>
          </div>
          <div className="modalActions">
            <button className={`pill ${copied ? 'success' : ''}`} onClick={handleCopy}>{copied ? 'Copied!' : 'Copy Link'}</button>
            <button className={`pill`} onClick={handleDownload} disabled={downloading}>{downloading ? 'Downloading…' : 'Download GIF'}</button>
            <button className="pill danger" onClick={onClose}>Close</button>
          </div>
        </div>
        <div className="modalBody">
          <div>
            <div className="card" style={{ borderRadius: 12, overflow: 'hidden' }}>
              <img src={full.url} alt={gif.title || 'GIF'} style={{ width: '100%', display: 'block' }} />
            </div>
          </div>
          <div>
            <dl className="kv">
              <dt>Author</dt><dd>{gif.user?.display_name || gif.username || '—'}</dd>
              <dt>Rating</dt><dd>{gif.rating?.toUpperCase() || 'G'}</dd>
              <dt>Dimensions</dt><dd>{full.width} × {full.height}px</dd>
              {full.size && <><dt>File size</dt><dd>{(Number(full.size) / 1024 / 1024).toFixed(2)} MB</dd></>}
              <dt>Imported</dt><dd>{gif.import_datetime ? new Date(gif.import_datetime).toLocaleString() : '—'}</dd>
              <dt>Trending</dt><dd>{gif.trending_datetime && gif.trending_datetime !== '1970-01-01 00:00:00' ? new Date(gif.trending_datetime).toLocaleString() : '—'}</dd>
              <dt>Link</dt><dd><a href={gif.url} target="_blank" rel="noreferrer">Open on GIPHY</a></dd>
            </dl>
            {gif.user?.profile_url && (
              <div style={{ marginTop: 12 }}>
                <a className="pill" href={gif.user.profile_url} target="_blank" rel="noreferrer">Author profile</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
