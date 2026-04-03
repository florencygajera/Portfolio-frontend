# Game Portfolio Frontend

A production-oriented React + Three.js (React Three Fiber) frontend that presents a developer portfolio as a real-time 3D horse-riding game.

## Tech Stack

- React 19 + TypeScript + Vite
- Three.js via `@react-three/fiber` and `@react-three/drei`
- Zustand for game/application state
- REST API integration for race leaderboard

## Run Locally

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `VITE_API_BASE_URL`: backend base URL for leaderboard APIs

Expected backend endpoints:

- `GET /leaderboard`
- `POST /race-results`

## Realistic Horse Setup

Add your realistic horse model at:

- `public/models/horse.glb`

If animation clips are present (`idle`, `walk`, `trot/canter`, `gallop/run`), the horse state will adapt to speed automatically.

## Customize Portfolio Info

Zone and checkpoint reveal content is configured in:

- `src/features/world/zoneContent.ts`

When the player is inside a zone/checkpoint and presses `Enter`, the info panel reveals this content.

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

This frontend is static-output and deploy-ready for:

- Vercel
- Netlify

Set `VITE_API_BASE_URL` in deployment environment variables.

## Architecture

- `src/core/rendering`: Canvas/render setup
- `src/core/logic`: frame-loop systems and deterministic mechanics
- `src/core/state`: centralized game store (Zustand)
- `src/core/api`: REST client + resilient leaderboard fallback
- `src/features/player`: horse avatar and movement representation
- `src/features/camera`: pointer-lock mouse-look + smooth follow camera
- `src/features/world`: arena world zones and lazy-loaded AI zone
- `src/features/hud`: minimal game HUD
- `src/shared`: reusable hooks, utilities, and crash boundaries

## Controls

- `W/A/S/D` or arrow keys: move horse
- `Shift`: sprint
- `Enter` or `E`: interact/reveal zone info
- Click game viewport: lock pointer for mouse camera control