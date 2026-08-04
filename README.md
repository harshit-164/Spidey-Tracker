# Spidey Web Tracker

A responsive, fan-made retro tracker console built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and an optional Google Maps JavaScript integration. It uses the supplied pixel assets to create an animated intro, map screen, event log, and Web Watch trailer modal.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The app works without configuration: it starts in the local interactive fallback-map mode.

## Google Maps

Copy `.env.example` to `.env.local` and add:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_javascript_api_key
# Optional, recommended for AdvancedMarkerElement support
NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID=your_map_id
```

With only an API key, the map uses compatible image markers. With both values, it uses Advanced Markers. If loading fails, the interface automatically returns to the local tracker map without crashing.

## Content and assets

- `data/events.ts` owns the current illustrative location records. They are deliberately not live or verified reports.
- `data/locations.ts` stores the default NYC map location and global bounds.
- `lib/api.ts` is the async data boundary to replace when integrating Marvel, TMDb, YouTube, Google Places, Ticketmaster/Eventbrite, or an admin API.
- `public/assets` contains copies of the user-provided source assets. The original `Spidey-Tracker-assets` directory remains untouched.
- `Refrence-Images` contains visual source material and is not loaded by the runtime app.

The public interface intentionally omits supplied studio, sponsor, film-title, and billing art. The content is identified as a fan-made UI demo, and the default trailer opens within a privacy-enhanced YouTube embed.

## Quality checks

```bash
npm run lint
npm test
npm run build
```

Test coverage includes local API normalization/filtering, marker assets and selection, fallback-map behavior, timeline actions, and trailer modal keyboard dismissal.
# Spidey-Tracker
