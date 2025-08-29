import { useEffect, useRef, useState } from 'react'

type Props = {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  loading?: boolean
}

export function SearchBar({ value, onChange, onSubmit, loading }: Props) {
  const [local, setLocal] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => setLocal(value), [value])
  return (
    <form
      className="searchBar"
      onSubmit={(e) => {
        e.preventDefault()
        onChange(local.trim())
        onSubmit()
        inputRef.current?.blur()
      }}
      role="search"
      aria-label="GIF search"
    >
      <div className="searchInputWrap">
        <input
          ref={inputRef}
          className="searchInput"
          placeholder="Search GIFs (e.g., cats, memes, wow)"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          aria-label="Search query"
        />
        
      </div>
      <button className="searchBtn" type="submit" disabled={loading} aria-busy={!!loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  )
}
