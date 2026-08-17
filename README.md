# Netflix Continue Watching Row — DayZer0 Template

Starter template for the **"Build Netflix's Continue Watching row"** project at DayZer0.

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — you'll see 8 titles with thumbnails and no hover behaviour yet.

## What you need to build

### 1. `src/components/ContinueWatching/Tile.tsx`
Every `TODO` comment is a specific requirement:
- Progress bar at the bottom of the thumbnail (uses `watchedPercent`)
- ✕ remove button (top-right, visible on hover only)
- Hover overlay: expands 20% wider, shows title + time left + Play button, no layout shift

### 2. `src/components/ContinueWatching/ContinueWatchingRow.tsx`
- `handleRemove`: animate tile out (fade + collapse over 300ms), then splice from state
- `handleKeyDown`: ← → focus, Enter play, Delete/Backspace remove
- Left/right arrow buttons: appear on row hover, scroll the row smoothly

## Tech stack

- React 18 + TypeScript (strict mode)
- Vite 5

## Submitting

Open a PR to `main`. The description must include `Closes #N` for every GitHub issue. Raj reviews automatically.
