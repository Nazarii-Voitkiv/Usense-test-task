# GIF Search — TypeScript + React + Vite

A polished web app to search GIFs via the GIPHY API. Built in TypeScript with emphasis on clean architecture, UX, and performance.

## Features

- Keyword search + trending when query is empty
- Detail modal: author, rating, dates, dimensions, file size, links
- Copy direct link and download GIF
- Infinite scrolling with lazy loading and skeletons
- API key via Settings UI or `.env`

## Getting Started

1) Install dependencies:

```bash
npm i
```

2) Add a GIPHY API key:

- Via `.env` (based on `.env.example`):

```env
VITE_GIPHY_API_KEY=your_key_here
```

- Or in the UI: use the “Settings” button in the header.

3) Run locally:

```bash
npm run dev
```

4) Build & preview:

```bash
npm run build && npm run preview
```

## Code Structure

- `src/api` — Types and GIPHY client (`GiphyClient`)
- `src/components` — UI components (search, grid, modal)
- `src/hooks` — Utility hooks (debounce, infinite scroll, localStorage)
- `src/utils` — Clipboard and binary download utilities
- `src/styles/global.css` — System dark theme with CSS tokens

## Notes

- The API key persists to `localStorage` only after you enter it or provide it via `.env`.
- If the key is missing, the app shows a clear notice and avoids requests.
