# Spidey Web Tracker — Agent Guide

## Purpose

This is a fan-made Spider-Man-inspired tracker UI. Its goal is a polished, responsive retro console experience, not an official event or ticketing service. All local event data is illustrative until a verified data source replaces it.

## Design direction

- Preserve the supplied pixel-art language: cyan device bezel, navy screen, scanlines, map grid, chunky buttons, and sparse terminal-like copy.
- Prefer the supplied `public/assets` elements over newly generated artwork. Preserve pixel edges with `image-rendering: pixelated` and do not upscale blurred art.
- Use the console as one spatial system. Avoid generic cards, smooth SaaS controls, white surfaces, or default Google Maps UI.
- Keep studio/sponsor/movie-title/billing assets out of the public UI. Retain the visible fan-made disclaimer.

## Code conventions

- Use App Router, TypeScript, named exports for components, `@/` imports, and client boundaries only for interaction-heavy modules.
- Keep state in `TrackerShell`'s reducer; do not add a global store for the MVP.
- Keep `SpideyEvent` as the shared data contract in `data/events.ts`. New providers must normalize into it through `lib/api.ts`.
- Maps must always fail safely to the local fallback. Never assume `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` exists.
- Preserve keyboard access, focus treatment, reduced-motion support, and mobile layout when changing interaction code.

## Project map

- `app/`: page, metadata, and global console styling.
- `components/`: tracker shell, intro, maps, controls, event log, Web Watch strip, and trailer modal.
- `data/`: illustrative seed events and map defaults.
- `lib/maps.ts`: Google loader, visual map options, marker adapter, and fallback-safe controller.
- `lib/api.ts`: current local async API and future integration seam.
- `public/assets/`: copied user-provided runtime assets.
- `tests/`: Vitest and Testing Library coverage.

## Current MVP behavior

1. The console boots to a web-rope intro. The START TRACKING action runs initialization statuses, then opens the map.
2. The map loads Google Maps only with a valid public key; otherwise it shows an equally interactive local signal map.
3. Filters change timeline and visible map records. Marker or timeline selection opens the inspector; trailer records open Web Watch.
4. GET TICKETS is intentionally an internal upcoming-event discovery action, not a real purchase route. Sound is UI state only.

## Future work

- Replace seed data with a verified server/API layer, retaining `SpideyEvent` normalization and attribution fields.
- Add moderated fan submissions and an authenticated admin workflow.
- Add consent-based approximate proximity, realtime signal updates, a radar meter, and city heatmaps through Supabase/Firebase/WebSockets.
- Add real ticketing links only after a source, destination, and disclosure policy are approved.

Before adding any feature, run lint, tests, and a production build. Verify both no-key fallback behavior and a configured Google Map when credentials are available.
