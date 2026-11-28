# Happy Birthday — a scrolling photo album

Vite + React + TypeScript. Motion (`motion/react`) for scroll-driven animation, Lenis for smooth scrolling, Geist / Geist Mono for type.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ — upload anywhere (Netlify, Vercel, GitHub Pages)
```

## Make it yours

Everything you'd want to change is in **`src/content.ts`**:

- `names.to` — her name (currently `my love`)
- `letter` — the letter near the end. Rewrite it in your own words; wrap a word in `*stars*` to tint it pink.
- `chapters` — titles, captions, and which photos appear in each section.

## Photos

`public/photos/` holds web-sized WebP copies (two sizes each) and `src/photos.json` is the list.
To rebuild them from the originals:

```bash
node scripts/optimize-photos.mjs /path/to/original/photos
```

`scripts/excluded.json` lists photos that are left out (anything she isn't in).

## Sections

1. Hero — card stack fans out as you scroll
2. In uniform — horizontal film strip
3. Lanyards — small photo zooms to full screen
4. Sunday — polaroids drop onto a pile
5. The lake — burst shots played as stop-motion in a viewfinder
6. The trees — parallax collage
7. Hand in hand — cinema-style stop-motion with subtitles
8. Class of 2026 — grid with wipe reveals
9. Yearbook — columns sliding in opposite directions
10. Letter — reveals word by word
11. Finale marquee + "the whole roll" contact sheet (tap any photo to open it)
