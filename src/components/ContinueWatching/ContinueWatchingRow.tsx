import { useState, useRef, KeyboardEvent } from 'react'
import type { Title } from '../../data/mockData'
import Tile from './Tile'

interface Props {
  titles: Title[]
}

export default function ContinueWatchingRow({ titles: initialTitles }: Props) {
  const [titles, setTitles] = useState(initialTitles)
  const [removing, setRemoving] = useState<Set<string>>(new Set())
  const tileRefs = useRef<(HTMLDivElement | null)[]>([])
  const rowRef = useRef<HTMLDivElement>(null)

  // TODO: Implement handleRemove
  // 1. Add the id to the `removing` set (triggers fade+collapse animation)
  // 2. After 300ms, filter it out of `titles` and remove from `removing`
  const handleRemove = (id: string) => {
    console.log('TODO: animate remove for', id)
  }

  // TODO: Implement handleKeyDown
  // ArrowRight → focus tileRefs.current[index + 1]
  // ArrowLeft  → focus tileRefs.current[index - 1]
  // Enter      → call handlePlay(titles[index])
  // Delete / Backspace → call handleRemove(titles[index].id)
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
    console.log('TODO: handle key', e.key, 'at index', index)
  }

  const handlePlay = (title: Title) => {
    alert(`Playing: ${title.title}`)
  }

  // TODO: Implement scrollLeft / scrollRight handlers
  // Use rowRef.current?.scrollBy({ left: ±400, behavior: 'smooth' })

  return (
    <div style={{ position: 'relative' }}>
      {/* TODO: Left arrow button — visible only on row hover, scrolls left */}
      {/* TODO: Right arrow button — visible only on row hover, scrolls right */}

      {/* Scrollable row */}
      <div
        ref={rowRef}
        style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          padding: '8px 60px',
          scrollbarWidth: 'none',      // Firefox
        }}
      >
        {titles.map((t, i) => (
          <Tile
            key={t.id}
            title={t}
            index={i}
            isRemoving={removing.has(t.id)}
            tileRef={(el) => { tileRefs.current[i] = el }}
            onRemove={handleRemove}
            onPlay={handlePlay}
            onKeyDown={handleKeyDown}
          />
        ))}
      </div>
    </div>
  )
}
