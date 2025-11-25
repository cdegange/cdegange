# Mapping Around

Mapping Around is a React + Vite starter that helps athletes design running, cycling, or walking routes with Mapbox. Drop waypoints to draw a polyline, measure distance with Turf.js, and manage the route metadata from the side panel. This codebase was moved out of the `cdegange/cdegange` profile repository into its own dedicated project space.

## Features
- 📍 Click-to-add waypoints with automatic line + point layers.
- 🧭 Distance calculations powered by Turf.js for accurate multi-point routes.
- 🚴 Switchable activity types (running, cycling, walking) and editable route names.
- 🧭 Fit-to-bounds logic keeps the full route in view as you add points.
- ♻️ Undo and clear controls to refine the path.

## Getting started
1. Install dependencies (Node 18+ recommended):
   ```bash
   npm install
   ```
2. Copy the environment template and add your Mapbox token:
   ```bash
   cp .env.example .env
   # then edit .env to set VITE_MAPBOX_TOKEN
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```

## Tech stack
- [React 18](https://react.dev/) with functional components and hooks
- [Vite](https://vitejs.dev/) for fast local builds
- [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/) for vector maps and layers
- [Turf.js](https://turfjs.org/) for distance calculations

## Project structure
```
├── src
│   ├── components      # Map and sidebar UI
│   ├── hooks           # Route state + derived data
│   ├── styles          # Global styling
│   └── types           # Shared TypeScript types
├── public              # Static assets
└── .env.example        # Mapbox token placeholder
```

## Notes
- The map requires a valid Mapbox access token with style/tile permissions. Without it, the UI will render but the map will show a helpful error state.
- Distance is reported in kilometers; tweak the Turf `units` option in `useRoutePlanner` if you prefer miles.
