import { forwardRef } from 'react'
import type { GifItem } from '../api/types'
import { GifCard } from './GifCard'

type Props = {
  items: GifItem[]
  onSelect: (gif: GifItem) => void
}

export const GifGrid = forwardRef<HTMLDivElement, Props>(function GifGrid({ items, onSelect }, ref) {
  return (
    <div className="grid">
      {items.map((g) => (
        <GifCard key={g.id} gif={g} onClick={onSelect} />
      ))}
      <div ref={ref} />
    </div>
  )
})
