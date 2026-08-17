import { useState, useRef, KeyboardEvent } from 'react'
import type { Title } from '../../data/mockData'

interface Props {
  title: Title
  index: number
  isRemoving: boolean
  tileRef: (el: HTMLDivElement | null) => void
  onRemove: (id: string) => void
  onPlay: (title: Title) => void
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>, index: number) => void
}

export default function Tile({ title, index, isRemoving, tileRef, onRemove, onPlay, onKeyDown }: Props) {
  const [hovered, setHovered] = useState(false)
  const minutesLeft = Math.round(title.runtimeMinutes * (1 - title.watchedPercent / 100))

  return (
    // TODO: Apply transition styles for remove animation (opacity, width collapse over 300ms)
    <div
      ref={tileRef}
      tabIndex={0}
      style={{
        position: 'relative',
        width: 200,
        flexShrink: 0,
        cursor: 'pointer',
        outline: 'none',
        // TODO: Apply isRemoving styles — opacity: 0, width: 0, overflow: hidden, transition
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => onKeyDown(e, index)}
      aria-label={`${title.title}, ${minutesLeft} minutes left`}
    >
      {/* Thumbnail */}
      <img
        src={title.thumbnail}
        alt={title.title}
        style={{ width: '100%', display: 'block', borderRadius: 4 }}
        draggable={false}
      />

      {/* Progress bar */}
      {/* TODO: Render a red progress bar at the bottom of the thumbnail.
           Use title.watchedPercent (0–100) to set the width.
           Bar should be 3px tall, positioned at the very bottom of the image. */}

      {/* Remove (✕) button */}
      {/* TODO: Render a ✕ button in the top-right corner (position: absolute).
           Show it only when hovered.
           On click: call onRemove(title.id). Stop event propagation so the tile doesn't also "play". */}

      {/* Hover overlay — expanded info card */}
      {/* TODO: When `hovered` is true, render an absolutely-positioned overlay that:
           - Overlaps the tile from the left edge (left: 0) and extends 20% wider (width: 120%)
           - Has a dark background (#181818) with a slight drop shadow
           - Shows: title name (bold), `${minutesLeft} min left`, a Play button
           - The overlay must NOT push neighbouring tiles — use position: absolute + z-index: 10
           - Add a smooth CSS transition on width/opacity */}
    </div>
  )
}
