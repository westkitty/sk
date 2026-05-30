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

## DevMode Camera Bookmarks

For rapid quality assurance mapping, the developer FreeFly camera supports named teleport bookmarks.

When DevMode is active, use keys `1` to `6` to instantly teleport the camera to name landmarks:
- Key `1`: Stoneridge Spawn starting cul-de-sac
- Key `2`: Downtown core crossroads
- Key `3`: Historical Railway Station
- Key `4`: Duncan Garage Cafe / Farmers Market
- Key `5`: Giant Hockey Stick
- Key `6`: Playspace boundary overview (from above)

All visual QA passes require capturing overhead from-above screenshots from each bookmark to `/tmp/smores-osm-stage4/`. Refer to `docs/osm-qa-workflow.md` for details.

## Gameplay Feel Tweaks

The gameplay rolling feel has been tuned dynamically inside semantic physics structures:
- **Responsive Acceleration**: Increased `ACCELERATION` from `10.2` to `12.5` m/s² for immediate key down feedback.
- **Tighter Steering**: Increased `TURN_SMOOTHING` from `12` to `15.5` to steer tightly around corners.
- **Smooth Camera Tracking**: Raised lerp coefficient to `7.2` in `cameraRig.js` to reduce visual lag during dynamic rolling.
- **Forgiving Collection Bounds**: Raised `COLLECTION_RATIO` from `0.82` to `0.92` to dramatically mitigate early-game collision snagging.

## Planning Rule

Future mechanics should adapt the existing level sections rather than inventing a new map. Every mechanic needs a prepared physical space: lane width, approach route, pickup density, obstacle language, state logic, recovery behavior, and a visual reason to exist.

## Map Data Attributions

Environment layout guides may utilize localized static vector shapes generated from local OpenStreetMap extracts.

- Map data derived from © OpenStreetMap contributors, licensed under the Open Database License (ODbL).
- Runtime connections to third-party tile endpoints or live mapping APIs are strictly prohibited.
