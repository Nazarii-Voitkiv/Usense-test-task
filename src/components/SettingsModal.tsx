import { useState } from 'react'

type Settings = {
  provider: 'giphy'
  giphyKey: string
}

type Props = {
  initial: Settings
  onClose: () => void
  onSave: (s: Settings) => void
}

export function SettingsModal({ initial, onClose, onSave }: Props) {
  const [p, setP] = useState<Settings>(initial)
  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Settings">
        <div className="modalHeader">
          <div style={{ fontWeight: 800 }}>Settings</div>
          <div>
            <button className="pill" onClick={() => onSave(p)}>Save</button>
            <button className="pill danger" onClick={onClose} style={{ marginLeft: 8 }}>Close</button>
          </div>
        </div>
        <div className="settingsForm">
          <div className="notice">GIPHY requires an API key. Add it below or via .env as VITE_GIPHY_API_KEY. Get a key at developers.giphy.com</div>
          <label>
            <div className="muted" style={{ marginBottom: 6 }}>Provider</div>
            <select className="input" value={p.provider} onChange={(e) => setP({ ...p, provider: e.target.value as Settings['provider'] })}>
              <option value="giphy">GIPHY</option>
            </select>
          </label>
          <label>
            <div className="muted" style={{ marginBottom: 6 }}>GIPHY API Key</div>
            <input className="input" value={p.giphyKey} onChange={(e) => setP({ ...p, giphyKey: e.target.value })} placeholder="your_key" />
          </label>
        </div>
      </div>
    </div>
  )
}
