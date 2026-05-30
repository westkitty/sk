# S'mores Katamari

S'mores Katamari is a local, offline-at-runtime Katamari-inspired 3D game starring Smudge and set in a compressed Duncan / North Cowichan, British Columbia playspace.

The app lives in `smudge-rolls-duncan/`.

## Current State

- Phase 5/6 world expansion is implemented locally: additional Duncan zones, roads, regional collectibles, gravel trails, and landmark district components.
- The current implementation plan is [implementation_plan.md](implementation_plan.md).
- The append-only project ledger is [PROJECT_BIBLE.md](PROJECT_BIBLE.md).
- The app handoff is [smudge-rolls-duncan/PROJECT_HANDOFF.md](smudge-rolls-duncan/PROJECT_HANDOFF.md).

## Run

```bash
cd smudge-rolls-duncan
npm install
npm run dev
```

## Build

```bash
cd smudge-rolls-duncan
npm run build
```

## Verification

Current verification commands:

```bash
cd smudge-rolls-duncan
npm run build
node --test src/game/devMode/devModeTrigger.test.js
```

## OSM Debug Overlay

For offline layout verification and quality assurance, the game features a development-only OpenStreetMap debug overlay. It is fully URL-gated and parameter-clamped.

To enable, append query parameters to the URL:
- `osmDebug=1`: Render compiled wireframe teal building box colliders.
- `osmRoads=1`: Render yellow road network lines.
- `osmFootprints=1`: Render magenta raw building footprints.
- `osmStats=1`: Mounts a floating transparent slate diagnostics DOM panel in the top-right corner.

### Configurable Modifiers:
- `osmLimit=[0-5000]`: Clamps the maximum number of rendered buildings (default `2500`).
- `osmOpacity=[0.05-0.8]`: Adjusts wireframe building box transparency (default `0.25`).
- `osmYOffset=[0.01-2.0]`: Configures visual offset height above the terrain (default `0.15`m).

Example URL:
`http://localhost:5173/?osmDebug=1&osmRoads=1&osmFootprints=1&osmStats=1&osmOpacity=0.3&osmYOffset=0.10`

Diagnostic and analysis reports are compiled to local QA artifacts:
- `/tmp/smores-osm-visual-qa/osm-layout-analysis.txt`
- `/tmp/smores-osm-visual-qa/index.html`

## Planning Rule

Future mechanics should adapt the existing level sections rather than inventing a new map. Every mechanic needs a prepared physical space: lane width, approach route, pickup density, obstacle language, state logic, recovery behavior, and a visual reason to exist.

## Map Data Attributions

Environment layout guides may utilize localized static vector shapes generated from local OpenStreetMap extracts.

- Map data derived from © OpenStreetMap contributors, licensed under the Open Database License (ODbL).
- Runtime connections to third-party tile endpoints or live mapping APIs are strictly prohibited.
