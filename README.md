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

## Planning Rule

Future mechanics should adapt the existing level sections rather than inventing a new map. Every mechanic needs a prepared physical space: lane width, approach route, pickup density, obstacle language, state logic, recovery behavior, and a visual reason to exist.

## Map Data Attributions

Environment layout guides may utilize localized static vector shapes generated from local OpenStreetMap extracts.

- Map data derived from © OpenStreetMap contributors, licensed under the Open Database License (ODbL).
- Runtime connections to third-party tile endpoints or live mapping APIs are strictly prohibited.
