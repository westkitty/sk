# S'mores'Katamari Audit Understanding Pack

**Generated for:** Andrew Dolby  
**Purpose:** Source-ready Markdown understanding of the Antigravity total project audit package.  
**Date:** 2026-05-29  
**Primary input inspected:** `smores-katamari-total-project-audit.zip` and `smores-katamari-total-project-audit.html`  
**Status:** Use this as an AI source / handoff document, not as a substitute for fresh repo validation.

---

## 1. Bottom Line

The current S'mores'Katamari project is not dead, not imaginary, and not merely a pile of concept notes. It is an active Vite + React + Three.js / React Three Fiber web game prototype with working title flow, procedural world rendering, kinematic Katamari movement, collectible generation, spatial hashing, collection/welding logic, audio, route progression, and an isolated Map Lab mode.

The audit package also exposes the real current wall: the project has accumulated multiple overlapping map systems and documentation generations, while the active gameplay still lacks static building/wall collision. The next move should not be more broad auditing. The next move should be surgical: restore the project ledger, resolve version/source contradictions, then implement and test static collider handling.

The audit itself is useful, but it contains some overclaims and filler. Treat the raw source snapshots, command logs, and manifest as evidence. Treat dashboard prose as interpretation. Treat the “Fifteen Recommended Next Moves” table in the HTML as mostly junk because it contains placeholder rows like “Move 1 / Implement step to verify or polish 1.”

---

## 2. Source Material Actually Inspected

From the uploaded zip package:

- `manifest.json`
- `smores-katamari-total-project-audit.html`
- `raw-command-output/node_-v.log`
- `raw-command-output/npm_-v.log`
- `raw-command-output/npm_run_build.log`
- `raw-command-output/node_--test_find_src_-name_'_.test.js'_-print.log`
- `raw-command-output/git_diff_--check.log`
- `source-snapshots/*`
- `screenshots/map_lab_current.png`
- `screenshots/normal_gameplay_current.png`
- `screenshots/dev_view_01.png` through `dev_view_24.png`

Separate uploaded/source files already present in the conversation context were also considered as background continuity:

- `PROJECT_BIBLE.md`
- `deep_project_understanding_audit.md`
- `project_state_audit.md`
- `SMORES_KATAMARI_FINAL_CONTEXT_HANDOFF.md`

Important limitation: this analysis inspects the audit artifact and source snapshots included inside it. It does **not** directly inspect the live Git repository on Andrew's machine. Any future coding agent must verify the live repo before editing.

---

## 3. Repository Identity From the Audit Package

| Field | Current audit finding | Confidence | Notes |
|---|---:|---:|---|
| Project name | `S'mores'Katamari / Smudge Rolls Duncan` | High | Both names still appear. User-facing current name should be S'mores'Katamari. |
| Workspace path | `/Users/andrew/Smores_Katamari` | High | This is the cleaned path without apostrophe hazards. |
| Active app folder | `/Users/andrew/Smores_Katamari/smudge-rolls-duncan` | High | Active source lives here. |
| Git branch | `main` | High | Manifest reports `main`. |
| Remote | `git@github.com:westkitty/S-mores-Katamari` | High | SSH remote. |
| HEAD | `e103663 Improve Map Lab visual verification` | High | Last commit in audit manifest. |
| Audit mode | read-only / zero mutation | Medium | Claimed by audit dashboard; command logs support non-editing behavior except build/dist generation. |
| Root `PROJECT_BIBLE.md` | 1 byte / effectively wiped | High | Manifest inventory reports size 1 and SHA of a newline-like file. Historical ledger exists in `source-snapshots/smudge-rolls-duncan_tmp_bible_prev.md`. |

---

## 4. Active Tech Stack and Build Reality

### Declared subproject dependencies

From `source-snapshots/smudge-rolls-duncan_package.json`:

- React `18.3.1`
- React DOM `18.3.1`
- Three.js `0.170.0`
- `@react-three/fiber` `8.18.0`
- `@react-three/drei` `9.122.0`
- `@vitejs/plugin-react` `4.3.4`
- Vite `5.4.11` declared in `devDependencies`

### Build command

Root scripts forward into the app folder:

```bash
npm run build
```

Subproject build script:

```bash
vite build && ./scripts/copy_public_assets.sh
```

### Critical asset-copy rule

`vite.config.js` sets:

```js
copyPublicDir: false
```

That is not accidental. The project relies on `scripts/copy_public_assets.sh`, which creates hard links from `public/` into `dist/` after Vite builds. This avoids macOS/iCloud/quarantine stalls when copying larger public assets, especially MP3 soundtrack files.

Do **not** remove this build behavior casually. Re-enabling normal Vite public copying is one of the easiest ways to recreate the old “wall after wall” failure mode.

### Build/test command logs included in package

| Command/log | Result | Notes |
|---|---:|---|
| `node_-v.log` | `v26.0.0` | Audit runtime Node version. |
| `npm_-v.log` | `11.12.1` | Audit runtime npm version. |
| `npm_run_build.log` | Success | Actual log says `vite v8.0.14`, 640 modules transformed, built in 423ms. |
| `node_--test_find_src_-name_'_.test.js'_-print.log` | 23 pass / 0 fail | Duration 195.20225ms in raw log. |
| `git_diff_--check.log` | Empty success output | No whitespace errors. |

### Important contradiction: Vite version

There is a real version mismatch:

- `package.json` declares Vite `5.4.11`.
- `npm_run_build.log` reports Vite `8.0.14`.

Do not hand-wave this. It probably comes from installed `node_modules` / lockfile state, but the included source snapshots do not include enough package-lock context to prove it. A next agent should inspect `smudge-rolls-duncan/package-lock.json` and run:

```bash
cd /Users/andrew/Smores_Katamari/smudge-rolls-duncan
node -p "require('./package-lock.json').packages['node_modules/vite']?.version"
npm ls vite
```

---

## 5. Current Runtime Architecture

The active app is a single-page React/Three game. The high-level flow is:

```text
index.html
  -> src/main.jsx
    -> src/App.jsx
      -> src/game/Game.jsx
        -> default route: title/gameplay flow
        -> ?mapLab=1 route: isolated Map Lab scene
```

### Main runtime files

| File | Role | Current meaning |
|---|---|---|
| `src/game/Game.jsx` | Main orchestrator | Chooses Map Lab vs normal game; owns title/play screen state; mounts Canvas; wires physics, collection, HUD, audio, route markers, dev mode. |
| `src/game/physics/kinematicPhysics.js` | Player movement | Creates player state, applies input acceleration, damping, max speed, terrain Y, rolling quaternion. Does **not** handle static building collisions. |
| `src/game/physics/collectionSystem.js` | Collection/welding | Detects collectible overlap, updates growth/volume, welds collected items to Katamari via inverse local transform. |
| `src/game/physics/spatialHash.js` | Broadphase | Spatial lookup for nearby collectibles. |
| `src/game/world/mapLayout.js` | Compressed active gameplay world | Defines current compressed world bounds, zones, roads, landmark positions, terrain height, and zone names. |
| `src/game/world/items/itemCatalog.js` | Collectible schema | Large procedural item catalog. |
| `src/game/world/items/itemGenerator.js` | Spawn generation | Produces current collectible population. |
| `src/game/world/items/CollectibleInstances.jsx` | Instanced rendering | Renders uncollected and welded items efficiently via instanced meshes. |
| `src/game/player/Smudge.jsx` | Procedural Smudge | Smudge is procedural primitives, not a loaded GLB. |
| `src/game/player/Katamari.jsx` | Ball and welded items | Renders rolling ball and attached items. |
| `src/game/audio/audioEngine.js` | Audio | Local MP3 soundtrack + synthesized effects. |
| `src/game/maplab/*` | Map Lab | Separate planning/verification scene for map data. |

---

## 6. Current Gameplay State

The game currently supports:

- Title screen with local title art.
- Adventure start flow.
- Options for audio/touch controls.
- Keyboard movement using WASD / arrow keys.
- Optional pointer-based touch joystick.
- Procedural Smudge model pushing the ball.
- Kinematic rolling ball movement with visual quaternion rotation.
- Terrain height adjustment for compressed map terrain.
- World-boundary clamping through `constrainToWorld()` in `Game.jsx`.
- Collectible generation and welding.
- Instanced rendering for collectible performance.
- HUD with diameter, item count, tier, zone, last rolled item, soundtrack state.
- Moving traffic system, based on imports and rendering in `Game.jsx`.
- Yellow Footprint route progression, based on route state and marker imports in `Game.jsx`.
- Dev/free-fly camera mode.
- Isolated `?mapLab=1` planning mode.
- `?approvedMapPreview=1` preview state wiring in `Game.jsx`.

The gameplay does **not** currently support:

- Static wall/building collision.
- Gamepad controls.
- A fully implemented Train Station archive mode in the provided active snapshots.
- A safe, settled 1:1 real-map gameplay conversion. The 1:1 geometry is scaffolded / previewed / labbed, not fully adopted as the live game map.

---

## 7. The Main Blocker: Missing Static Collision

The audit is correct on the core blocker.

`kinematicPhysics.js` only moves the player and updates the rolling quaternion. It does not query static building bounds. `Game.jsx` clamps the player only to the outer `WORLD_BOUNDS` rectangle through `constrainToWorld()`.

Current movement path:

```text
useFrame()
  -> getMoveVector()
  -> stepKinematicPlayer(player, input, dt)
  -> constrainToWorld(player)
  -> resolveZoneName()
  -> route progress
  -> collectNearbyItems()
```

There is no step equivalent to:

```text
resolveStaticCollisions(player, STATIC_COLLIDERS)
```

Therefore the Katamari can pass through buildings, houses, fences, cafe blocks, and landmarks unless those objects happen to be collectibles handled by the collection system. This is the correct next engineering target.

### Best implementation shape

Use simple axis-aligned bounding boxes first. Do not import a full physics engine.

Recommended minimal implementation:

1. Add a static collision registry to `mapLayout.js` or a new `staticColliders.js`.
2. Register colliders for key landmarks using existing compressed-world coordinates first:
   - Stoneridge / Smudge house block.
   - Train Station.
   - Duncan Garage.
   - Cowichan Community Centre.
   - Major market/tent blocking masses if desired.
3. Add pure helper functions:
   - `getColliderBounds(collider)`
   - `circleIntersectsAabb2D(position, radius, bounds)`
   - `resolveCircleAabbPushout(position, radius, bounds)`
4. Call collision resolution after `stepKinematicPlayer()` and before route/collection checks.
5. Add native `node --test` tests for collision resolution.
6. Keep the system data-driven and cheap.

Do **not** start by wiring the 1:1 `APPROVED_LANDMARK_FOOTPRINTS` into live movement unless the current gameplay is being intentionally migrated from the compressed coordinate world to the 1:1 map. That is a separate architectural decision.

---

## 8. Map Systems: What Exists and What Is Confusing Everyone

There are at least three map-related layers now:

### A. Current compressed gameplay map

Source: `src/game/world/mapLayout.js`

This is the active playable game space. It uses small world bounds:

```js
WORLD_BOUNDS = {
  minX: -170,
  maxX: 165,
  minZ: -145,
  maxZ: 115
}
```

This is where the actual player currently rolls.

### B. Approved 1:1 map scaffolds

Sources mentioned/inferred:

- `geoAnchors.js`
- `approvedMapLayout.js`
- `approvedMapGeometry.js`
- `ApprovedMapPreview.jsx`
- related tests

These define or test georeferenced real-world anchors and planned route geometry. Several segments are explicitly placeholders and require verification. This system is not the same as the compressed gameplay map.

### C. Map Lab mode

Sources:

- `src/game/maplab/MapLabScene.jsx`
- `src/game/maplab/MapLabCamera.jsx`
- `src/game/maplab/MapLabHud.jsx`
- `src/game/maplab/mapLabData.js`
- `src/game/maplab/mapLabRenderers.jsx`

This is an isolated planning/verification scene reachable with:

```text
/?mapLab=1
```

It does not mount normal gameplay world systems. It uses Overpass-derived and placeholder geometry with source metadata.

### Important Map Lab caution

The code snapshot supports an isolated Map Lab scene. The test logs support Map Lab data validation. However, the included `screenshots/map_lab_current.png` does **not** visually prove a clean full-map planning scene. It appears zoomed into a huge close-up shape/letter rather than a readable planning map. This could be a screenshot timing/camera/capture issue, but it should not be ignored.

Next agent should run a fresh visual check of:

```text
http://localhost:5173/?mapLab=1
```

and capture a screenshot showing the entire map boundary, routes, HUD, and compass.

---

## 9. Documentation State

### PROJECT_BIBLE problem

The tracked root `PROJECT_BIBLE.md` appears effectively empty in the audit inventory. This is dangerous because the project relies on the Bible as its chronological decision ledger.

The zip contains a historical snapshot at:

```text
source-snapshots/smudge-rolls-duncan_tmp_bible_prev.md
```

That snapshot includes entries through the May 29 Map Lab work. Before new development, restore the Bible properly or explicitly decide how to preserve it.

Recommended restoration approach for a coding agent:

```bash
cd /Users/andrew/Smores_Katamari
cp smudge-rolls-duncan/tmp/bible_prev.md PROJECT_BIBLE.md
# then append a new recovery note explaining why PROJECT_BIBLE.md was restored
```

Only do this after confirming the live file paths and checking `git status`.

### Stale docs / contradictions

Several old documents describe systems that are incomplete, abandoned, or superseded:

- GLB model import pipeline: stale for active gameplay. Current authoritative renderer is procedural primitives.
- Day/night global cycle: stale/rejected in favor of local progression changes.
- Train Station archive mode: design exists in older docs, but not verified in the active provided snapshots.
- Test counts: older docs mention 6 tests; current audit command log shows 23 tests.
- “Workspace is extremely clean / no stale archive folders”: overclaimed. The audit manifest shows untracked `incoming_assets/`, `smudge_model/`, `smudge-rolls-duncan/tmp/`, and several markdown planning packets.

---

## 10. Asset and Provenance Understanding

The active runtime is local/offline and mostly procedural.

### Active local assets

- Title image: `public/assets/title/smores-title-card.png`
- Audio: `public/assets/audio/music/smores-katamari-01.mp3` through `smores-katamari-08.mp3`
- WAV effects under `public/assets/audio/`
- Reference assets under `public/assets/reference/`

### Stale or non-runtime model assets

The audit mentions a `smudge_model/smudge-prototype.glb` and other GLB references, but the active code snapshots do not show GLB loading as the runtime path. Treat GLBs as inactive unless the user explicitly asks to add a GLB pipeline.

### Provenance risks

Before public release, verify:

- License/origin of the 8 MP3 soundtrack files.
- License/origin of title card and reference images.
- Cultural handling of totem-inspired content remains abstract/respectful and does not copy protected/named works.

---

## 11. Screenshot Understanding

The package contains 26 PNG screenshots:

- `normal_gameplay_current.png`: shows the title screen / menu flow and confirms the user-facing title card exists visually.
- `dev_view_01.png` through `dev_view_24.png`: show free-fly/dev inspection views of the current compressed world, including house/interior areas, downtown/station/civic zones, roads, landmarks, and a top-down overview.
- `map_lab_current.png`: does **not** visually confirm the Map Lab claims; it appears as an extreme zoom/crop of a large graphic/shape. Needs recapture.

Do not claim “Map Lab visually verified” from the screenshot alone. Code/tests support the mode; the screenshot is suspect.

---

## 12. What Is Most Likely True

High-confidence current truths:

1. The active app is `smudge-rolls-duncan/`.
2. It is a Vite/React/Three/R3F project.
3. It builds successfully in the audit environment.
4. It passes 23 native Node test assertions in the audit environment.
5. Runtime assets are local/offline.
6. The active visual/game pipeline is procedural, not GLB-driven.
7. Current gameplay is still built around a compressed map coordinate space.
8. New real-map/1:1 scaffolding exists, but it is not safely merged into the live movement world.
9. Static wall collision is missing and should be the next serious implementation task.
10. The project ledger was damaged and should be restored before further work.

---

## 13. What Is Not Safe To Claim Yet

Do not claim these without fresh validation:

- That Map Lab’s visual camera/capture is correct.
- That the current installed dependency graph matches `package.json` exactly.
- That the live repo has the same contents as the audit snapshot.
- That Station Archive mode exists in the current active code.
- That Bryan/other collaborator validation is relevant here.
- That public release is safe before media/license provenance is resolved.
- That collision can be solved by blindly using 1:1 approved landmarks in the compressed gameplay map.

---

## 14. Recommended Next Move Sequence

### Step 1: Restore and protect the project ledger

Restore `PROJECT_BIBLE.md` from the historical snapshot, append a recovery entry, and commit only that if needed.

Acceptance criteria:

- `PROJECT_BIBLE.md` is no longer empty.
- It contains the historical append-only ledger.
- A new final entry explains the restoration.
- `git diff --check` passes.

### Step 2: Resolve build/version contradiction

Check `package-lock.json`, `npm ls vite`, and current `node_modules` state.

Acceptance criteria:

- Explain why `package.json` says Vite 5.4.11 while build output says Vite 8.0.14.
- Either align the lockfile/package or document the reason not to.

### Step 3: Recapture Map Lab visual proof

Run dev server and screenshot `/?mapLab=1`.

Acceptance criteria:

- Screenshot shows full planning map, not a giant cropped letter/shape.
- HUD visible.
- Bounds/routes/landmarks readable.
- If camera is wrong, fix `MapLabCamera.jsx` or screenshot capture routine.

### Step 4: Implement compressed-world static colliders

Start with current compressed gameplay map, not the 1:1 scaffold.

Acceptance criteria:

- Player cannot roll through Stoneridge house / Train Station / Duncan Garage / Community Centre.
- Collision helpers are pure and tested with `node --test`.
- Player still moves smoothly along roads and valid passages.
- Collection still works.
- No heavy physics dependency added.

### Step 5: Decide map strategy explicitly

There must be a conscious decision between:

- Keep compressed map as playable final and use 1:1 map only as planning reference.
- Gradually migrate gameplay to 1:1 coordinates.
- Use Map Lab to create a new compressed-but-better map.

Right now the project is drifting between these models. That drift is the system-level source of confusion.

---

## 15. Suggested Prompt For Next Coding Agent

Use this only after the live repo is available to the agent:

```text
You are working on the S'mores'Katamari repository at /Users/andrew/Smores_Katamari. Do not edit until you verify the live repo state.

First, run:
- pwd
- git status --short --ignored
- git branch --show-current
- git log --oneline -n 5
- ls -l PROJECT_BIBLE.md smudge-rolls-duncan/tmp/bible_prev.md 2>/dev/null || true
- cd smudge-rolls-duncan && npm ls vite && node --test $(find src -name '*.test.js' -print) && npm run build

Then report findings before editing.

Primary goals, in order:
1. Restore PROJECT_BIBLE.md if it is empty, using smudge-rolls-duncan/tmp/bible_prev.md as the recovery source, and append a recovery note.
2. Explain the Vite version mismatch if package.json declares Vite 5.4.11 but build output uses Vite 8.0.14.
3. Verify /?mapLab=1 visually. If map_lab_current.png-style capture is still zoomed into a giant shape, fix the MapLab camera/capture issue.
4. Implement static collision boxes for the compressed active gameplay map, not the 1:1 map scaffold unless explicitly instructed. Add pure tests. Keep the solution data-driven and lightweight.

Hard constraints:
- Do not re-enable Vite public asset copying. Keep copyPublicDir:false and scripts/copy_public_assets.sh unless there is a verified replacement.
- Do not add a heavy physics engine.
- Do not reintroduce GLB loading as the default asset pipeline.
- Do not overwrite unrelated user changes.
- Do not claim visual success without a screenshot or browser validation.
- Update PROJECT_BIBLE.md additively after significant changes.
```

---

## 16. Operator Notes

This project is not failing because it lacks ideas. It is failing because the source of truth has become unstable: old docs, new map scaffolds, audit dashboards, real code, screenshots, and agent claims are all competing.

The path out is not another grand rebuild. It is boring discipline:

1. Restore the ledger.
2. Verify the live repo.
3. Pick the active map coordinate system.
4. Fix collision.
5. Prove it with tests and screenshots.

That is the road. Annoying, but real.
