# S'mores Katamari Repository Audit — Expanded Static Architecture, Security, Integrity, and Roadmap Review

**Repository:** `westkitty/S-mores-Katamari`  
**Branch audited:** `main`  
**Audit mode:** Static analysis only  
**Execution constraint:** No code execution, no dependency installation, no build, no runtime inspection  
**Primary app path:** `smudge-rolls-duncan/`

---

## 0. Executive Summary

`S-mores-Katamari` is a browser-based, offline-at-runtime, Katamari-inspired 3D game built with Vite, React, React Three Fiber, and Three.js. The root package is a thin workspace wrapper that delegates `dev`, `build`, `preview`, and `smoke` scripts into `smudge-rolls-duncan/`. Evidence: root `package.json` defines only prefixed scripts into `smudge-rolls-duncan` and marks the workspace private. fileciteturn2file0L3-L13

The implementation is coherent and playable in structure: React mounts a single `Game` component; `Game` owns mutable gameplay refs; React Three Fiber drives a frame loop; collectibles are generated deterministically; a spatial hash broadphase supports collection; a kinematic player model handles movement and growth; local audio is synthesized or played from bundled asset paths. Evidence: entry flow in `main.jsx`, `App.jsx`, and `Game.jsx`; physics and collection modules; audio module. fileciteturn5file0L3-L12 fileciteturn6file0L3-L7 fileciteturn7file0L27-L45 fileciteturn8file0L33-L74 fileciteturn9file0L17-L55 fileciteturn14file0L14-L44

The primary risk is not classic web-app compromise. There is no inspected backend, database, authentication system, form submission, remote API call, or server-side secret path. The highest-priority risks are repository hygiene and data exposure: the public source includes a private-residence anchor with coordinates, and the package lockfile contains internal registry hostnames. Evidence: `mapLayout.js` private-residence anchor and `package-lock.json` internal resolved URLs. fileciteturn23file0L11-L15 fileciteturn20file0L24-L27

The architecture is currently suitable for a prototype or first-playable game. It is not yet hardened as a long-lived production project. The debt is visible: no lint script, no formal test script, no continuous integration workflow found at `.github/workflows/ci.yml`, only one inspected unit test, hidden dev-mode trigger present in production UI, development server binds to all interfaces by default, and core simulation state is mutable ref state rather than a serializable model. Evidence: package scripts, missing workflow fetch, dev-mode files, `Game.jsx` refs, and `TitleScreen.jsx` hidden trigger. fileciteturn3file0L9-L14 fileciteturn17file0L3-L28 fileciteturn18file0L3-L22 fileciteturn19file0L32-L47 fileciteturn7file0L27-L45

---

## 1. Audit Methodology and Evidence Boundary

### 1.1 Static-only scope

This audit is based on direct file retrieval and repository metadata. No `npm install`, `npm run build`, `npm test`, local clone, dependency audit, browser preview, or runtime behavior validation was performed.

### 1.2 Files directly inspected

Inspected evidence includes:

- Root `package.json`
- Root `README.md`
- `implementation_plan.md`
- `smudge-rolls-duncan/package.json`
- `smudge-rolls-duncan/package-lock.json`
- `smudge-rolls-duncan/index.html`
- `smudge-rolls-duncan/vite.config.js`
- `smudge-rolls-duncan/scripts/copy_public_assets.sh`
- `smudge-rolls-duncan/PROJECT_HANDOFF.md`
- `src/main.jsx`
- `src/App.jsx`
- `src/game/Game.jsx`
- `src/game/constants.js`
- `src/game/audio/audioEngine.js`
- `src/game/devMode/devModeTrigger.js`
- `src/game/devMode/devModeTrigger.test.js`
- `src/game/player/controls.js`
- `src/game/player/Katamari.jsx`
- `src/game/player/Smudge.jsx`
- `src/game/player/cameraRig.js`
- `src/game/player/FreeFlyCamera.jsx`
- `src/game/ui/TitleScreen.jsx`
- `src/game/ui/HUD.jsx`
- `src/game/ui/TouchControls.jsx`
- `src/game/physics/kinematicPhysics.js`
- `src/game/physics/collectionSystem.js`
- `src/game/physics/spatialHash.js`
- `src/game/world/mapLayout.js`
- `src/game/world/marketLayout.js`
- `src/game/world/routeLayout.js`
- `src/game/world/routeProgress.js`
- `src/game/world/RouteMarkers.jsx`
- `src/game/world/MovingTraffic.jsx`
- `src/game/world/proceduralTextures.js`
- `src/game/world/items/itemGenerator.js`
- `src/game/world/items/itemCatalog.js`
- `src/game/world/items/CollectibleInstances.jsx`

### 1.3 Repository API limitations observed

Direct code search returned no results for broad queries. The audit therefore used direct path retrieval for known files and explicit file fetches. A fetch for `.github/workflows/ci.yml` returned not found. That is evidence that this specific conventional workflow file does not exist, not proof that no workflow file exists under another name.

---

## 2. Repository Purpose and Intended Scope

### 2.1 Primary objective

The repository implements a local, offline-at-runtime, low-poly 3D Katamari-style game starring Smudge and set in a compressed Duncan / North Cowichan playspace. Evidence: root README states the game purpose and app directory. fileciteturn4file0L3-L8

The app package description repeats this goal: “Offline-capable Katamari-style Three.js game starring Smudge rolling through Duncan and North Cowichan, BC.” fileciteturn3file0L3-L9

### 2.2 Current state

The README states that “Phase 5/6 world expansion” is implemented locally, including additional Duncan zones, roads, regional collectibles, gravel trails, and landmark district components. fileciteturn4file0L9-L15

The handoff states that the project is a complete Vite + React + Three.js game project ready for local continuation in engineering agents and records a prior successful `npm run build` smoke test. This audit did not independently rerun that command. fileciteturn24file0L5-L15

### 2.3 Intended gameplay loop

The inspected code implements this loop:

1. Title screen loads.
2. Player starts adventure.
3. Game renders a 3D world.
4. Player controls a Katamari ball.
5. The ball collects eligible objects based on size threshold.
6. Collected objects weld to the Katamari.
7. Player radius grows from accumulated volume.
8. HUD updates size, count, zone, tier, last collected item, and soundtrack state.
9. Victory triggers when diameter, collected count, and iconic-item requirements are met.

Evidence:
- Title/start state in `Game.jsx`. fileciteturn7file0L35-L59
- Collection mechanics in `collectionSystem.js`. fileciteturn9file0L17-L55
- HUD fields in `HUD.jsx`. fileciteturn33file0L5-L40
- Victory condition constants in `constants.js`. fileciteturn28file0L36-L40

---

## 3. Architecture

### 3.1 High-level architecture

```text
Browser
└── index.html
    └── src/main.jsx
        └── App.jsx
            └── Game.jsx
                ├── TitleScreen / Options
                ├── HUD
                ├── TouchControls
                └── React Three Fiber Canvas
                    ├── GameScene frame loop
                    ├── DuncanWorld
                    ├── RouteMarkers
                    ├── MovingTraffic
                    ├── CollectibleInstances
                    ├── Katamari
                    ├── Smudge
                    ├── CameraRig
                    └── FreeFlyCamera in dev mode
```

`index.html` loads `/src/main.jsx`; `main.jsx` renders `App`; `App` renders `Game`. fileciteturn22file0L11-L15 fileciteturn5file0L3-L12 fileciteturn6file0L3-L7

`Game.jsx` imports the primary UI, world, physics, player, control, route, item, and audio modules. fileciteturn7file0L3-L25

### 3.2 State architecture

The game uses React state for visible UI state and refs for simulation state:

- `itemsRef` stores generated collectible objects.
- `playerRef` stores mutable player physics state.
- `spatialHashRef` stores broadphase state.
- `inputRef` stores mutable input state.
- `audioRef` stores the audio engine.
- React state stores `version`, `music`, `hud`, `screen`, `options`, and `devMode`.

Evidence: `Game.jsx` initializes these refs and state values. fileciteturn7file0L27-L40

This design is common for frame-loop games in React because physics updates cannot rely on normal React render cadence. The cost is that simulation state is not fully serializable and not easily replayable. The implementation plan already states future local progression states should be serializable in the simulation layer. fileciteturn25file0L135-L147

### 3.3 Rendering architecture

The app renders a Three.js scene through React Three Fiber. The `Canvas` includes background color, fog, hemisphere lighting, directional lighting, shadow settings, camera parameters, and `GameScene`. fileciteturn7file0L70-L92

Collectibles are rendered as instanced meshes grouped by `meshKey`; collected items can also be rendered as welded objects inside the Katamari root. fileciteturn27file0L14-L34

Instanced rendering is a correct performance-oriented pattern for many repeated collectible props. The current implementation disables frustum culling on each instanced mesh, trading correctness and simplicity for extra rendering work. fileciteturn27file0L64-L65

### 3.4 Physics architecture

The player is a kinematic object, not a rigid-body physics simulation. Movement is manual velocity accumulation, speed capping, damping, terrain height snapping, and quaternion rolling. Evidence: `stepKinematicPlayer()` and `rollBallQuaternion()`. fileciteturn8file0L33-L69

The player radius is derived from volume with the sphere-volume inverse formula. fileciteturn8file0L71-L74

World bounds are enforced by clamping X/Z and reflecting velocity weakly when bounds are hit. fileciteturn7file0L184-L196

### 3.5 Collection architecture

Static collection path:

1. Query spatial hash around the player.
2. Skip already collected items.
3. Apply size threshold.
4. Check horizontal and vertical distance.
5. Compute local matrix for welded rendering.
6. Mark item collected.
7. Increment count and volume.
8. Update radius.
9. Rebuild spatial hash.
10. Update win state.

Evidence: `collectNearbyItems()`, `canCollect()`, `weldItemToKatamari()`, and `updateWinState()`. fileciteturn9file0L17-L55 fileciteturn9file0L71-L94

Dynamic collection path is separate for moving cars. `MovingTraffic.jsx` constructs a moving car item at collision time, uses `collectDynamicItem()`, marks the route car as collected, pushes the collected item into `itemsRef.current`, and calls `onCollect`. fileciteturn26file0L42-L62

### 3.6 World architecture

World layout is centralized in `mapLayout.js`: seed, real-world anchors, bounds, zones, roads, landmarks, totem route points, tree bands, zone resolution, and terrain height. fileciteturn23file0L3-L43 fileciteturn23file0L45-L120 fileciteturn23file0L122-L216

Item generation is deterministic via `MAP_SEED`. `createSeededRng()` uses a small deterministic pseudo-random generator; `generateCollectibles()` scatters typed items across zones. fileciteturn11file0L7-L20 fileciteturn11file0L43-L87

The item catalog defines item name, tier, mesh key, radius, volume, color, collection ratio, and iconic flags. fileciteturn12file0L7-L53

### 3.7 Audio architecture

Audio is browser-local. `AudioEngine` creates an `AudioContext`, synthesizes wind and effects, and plays local MP3 soundtrack files. fileciteturn14file0L3-L12 fileciteturn14file0L14-L44

The soundtrack starts after user input unlocks audio. `startGame()` sets `inputRef.current.audioUnlocked = true`, calls `audioRef.current?.ensure()`, and moves to playing state. fileciteturn7file0L55-L59

### 3.8 Input architecture

Keyboard input maps WASD and arrow keys to movement booleans. It sets `audioUnlocked` and prevents default browser behavior for mapped keys. fileciteturn13file0L5-L43

Touch controls are optional and emit normalized touch vectors through `setTouchVector()`. They use pointer capture, pointer movement, pointer release, and a decay animation on release. fileciteturn34file0L21-L87

Dev free-fly camera captures keyboard/mouse while enabled and exits on Escape. fileciteturn32file0L21-L93

---

## 4. Functional Execution Flow

### 4.1 Boot

- Browser loads `index.html`.
- `index.html` loads `/src/main.jsx`.
- `main.jsx` renders `App`.
- `App` renders `Game`.

Evidence: fileciteturn22file0L11-L15 fileciteturn5file0L3-L12 fileciteturn6file0L3-L7

### 4.2 Game initialization

`Game` calls `generateCollectibles()` inside `useMemo()`, stores results in `itemsRef`, creates player state with `createPlayerState()`, creates a `SpatialHash`, creates keyboard input ref, and initializes audio on mount. fileciteturn7file0L27-L45

`createPlayerState()` initializes position, heading, radius, volume, quaternion, counts, iconic ID set, zone name, last-collected value, and victory flag. fileciteturn8file0L11-L30

### 4.3 Title and start

`TitleScreen` renders title art, menu buttons, options, and a hidden dev trigger. Adventure begins through button click or Enter. fileciteturn19file0L38-L63

`beginStart()` guards against duplicate launch, sets `launching`, and delays `onStart` with `window.setTimeout(onStart, 780)`. fileciteturn19file0L26-L30

### 4.4 Frame loop

Each frame in `GameScene`:

- Returns early if dev mode is active.
- Reads movement vector.
- Steps the kinematic player.
- Constrains world bounds.
- Resolves zone name.
- Updates route progress.
- Collects nearby items.
- Updates render version if collection occurred.
- Updates HUD roughly every 0.08 seconds.
- Ensures audio after unlock.

Evidence: fileciteturn7file0L126-L159

### 4.5 Collection and growth

`collectNearbyItems()` queries the spatial hash, filters by collectability, distance, and vertical reach, then welds and mutates state. fileciteturn9file0L17-L55

The win condition requires:

- Diameter at least `9.2`
- At least `260` collected items
- At least one iconic item from `landmark_hockey_stick`, `landmark_hockey_puck`, or `landmark_duncan_garage_sign`

Evidence: fileciteturn28file0L36-L40

---

## 5. Security Audit

## 5.1 Risk register

| ID | Severity | Category | Finding | Evidence | Required action |
|---|---:|---|---|---|---|
| SEC-001 | High | Privacy/data exposure | Public source contains a private-residence label and coordinates. | `stoneridgeRoad` has label and lat/lon. fileciteturn23file0L11-L15 | Remove exact address and coordinates; replace with generalized fictionalized anchor. |
| SEC-002 | High | Supply-chain hygiene | Public lockfile contains internal OpenAI package registry hostnames. | `resolved` URLs point to `packages.applied-caas-gateway1.internal.api.openai.org`. fileciteturn20file0L24-L27 | Regenerate lockfile against public npm registry. |
| SEC-003 | Medium | Local network exposure | `dev` and `preview` bind to all interfaces through `--host 0.0.0.0`. | Package scripts. fileciteturn3file0L9-L13 | Make localhost default; add explicit LAN scripts. |
| SEC-004 | Medium | Hidden production control | Hidden dev star trigger enables dev mode after five clicks in three seconds. | `TitleScreen.jsx` + `devModeTrigger.js`. fileciteturn19file0L32-L47 fileciteturn18file0L3-L22 | Gate with `import.meta.env.DEV` or explicit build flag. |
| SEC-005 | Medium | Build integrity | Public asset copy script removes destination files then hard-links from `public` to `dist`. | `copy_public_assets.sh`. fileciteturn16file0L18-L24 | Use atomic copy/link fallback with safe temp files. |
| SEC-006 | Low | Browser hardening | `index.html` has no Content Security Policy. | `index.html` metadata only. fileciteturn22file0L3-L15 | Add deployment-level CSP headers before public hosting. |
| SEC-007 | Low | Audio promise handling | `AudioContext.resume()` is not caught. | `AudioEngine.ensure()`. fileciteturn14file0L30-L43 | Catch resume rejection and update audio state. |

## 5.2 Hardcoded secrets

No inspected source file contains hardcoded API keys, authentication tokens, passwords, database URLs, OAuth credentials, third-party service keys, or backend service endpoints.

This does not prove the full repository contains no secrets because repository-wide search indexing did not return usable results. It does establish that no secrets were found in the inspected manifests, source entry points, gameplay modules, Vite config, HTML, known scripts, and lockfile excerpts.

## 5.3 Dependency posture

The app depends on modern but not latest-by-definition JavaScript packages. Static findings:

- React `18.3.1`
- React DOM `18.3.1`
- Three `0.170.0`
- React Three Fiber `8.18.0`
- Drei `9.122.0`
- Vite `5.4.11`
- Vite React plugin `4.3.4`

Evidence: fileciteturn3file0L15-L25

The handoff records that `npm install` previously reported two moderate transitive dependency advisories. This audit did not run `npm audit`, so it cannot verify current advisory IDs or exploitability. fileciteturn24file0L121-L129

## 5.4 Browser attack surface

The inspected code does not expose user input into dangerous HTML sinks such as `dangerouslySetInnerHTML`. UI values are rendered as React text or inline styles controlled by internal numeric state. Evidence examples: HUD renders strings and numbers from game state; meter width is computed from bounded progress. fileciteturn33file0L5-L40

The app does load local image/audio assets through static asset paths. Evidence: title card path and soundtrack paths. fileciteturn19file0L38-L47 fileciteturn14file0L3-L12

## 5.5 Privacy and cultural integrity

The project has an explicit protected-landmark doctrine in the implementation plan: protected cultural landmarks are not collectible, destructible, generic obstacles, power-ups, loot containers, or slapstick collision sources. fileciteturn25file0L148-L160

That doctrine is not yet enforced at the collection-system level. Current `canCollect()` only checks radius threshold against item radius and collection ratio. fileciteturn9file0L71-L74

This is a future integrity risk: once protected anchors become actual objects, policy must move from planning text into code-level metadata and collection rejection.

---

## 6. Stability and Correctness Audit

## 6.1 Player physics

Strengths:

- Movement delta is capped with `PHYSICS.MAX_DELTA`, reducing instability after frame stalls. fileciteturn8file0L33-L35
- Player radius is derived from volume rather than linearly inflated. fileciteturn8file0L71-L74
- Terrain height is reapplied after movement and radius changes. fileciteturn8file0L52-L56 fileciteturn8file0L71-L74

Weaknesses:

- There is no general collision controller for building walls. This is acknowledged in the handoff. fileciteturn24file0L121-L128
- World bounds are simple clamps, not collision surfaces. fileciteturn7file0L184-L196
- Terrain height is manually segmented, so new terrain features can introduce edge discontinuities. fileciteturn23file0L185-L216

## 6.2 Collection correctness

Strengths:

- Broadphase narrows candidates with a spatial hash. fileciteturn10file0L41-L53
- Collection checks horizontal and vertical reach before collecting. fileciteturn9file0L27-L35
- Welded items preserve local matrices for visual attachment. fileciteturn9file0L76-L86

Weaknesses:

- Static collection and dynamic traffic collection are separate logic paths. Static items use `collectNearbyItems()` and moving cars use `collectDynamicItem()`. fileciteturn9file0L17-L55 fileciteturn26file0L42-L62
- Rebuilding the full spatial hash after any collection is simple but wasteful. fileciteturn9file0L48-L51
- The collection system does not enforce `protected`, `collectible`, or `destructible` metadata because such metadata is not present in the inspected catalog entries. Catalog entries currently define gameplay data such as tier, mesh key, radius, volume, color, collect ratio, and iconic flag. fileciteturn12file0L7-L53

## 6.3 Route progress

Route state uses a mutable object containing `activeMarkerIndex`, `completedMarkerIds`, combo count, recovery marker, and completion flag. fileciteturn35file0L3-L11

The route progress algorithm is direct and deterministic: if player distance to active marker is within activation radius, mark complete and advance; otherwise set recovery marker if player is outside recovery radius. fileciteturn35file0L13-L39

Route rendering consumes status and displays active, completed, recovery, future, and bonus marker materials. fileciteturn36file0L75-L88

Weakness: `completedMarkerIds` is a `Set`, which is not directly JSON-serializable. The implementation plan calls for serializable simulation state. fileciteturn25file0L135-L147

## 6.4 UI and accessibility

Strengths:

- HUD has `aria-label="Game status"`. fileciteturn33file0L5-L10
- Options dialog uses `role="dialog"` and `aria-label="Options"`. fileciteturn19file0L62-L64
- Touch control has `aria-label="Touch movement control"`. fileciteturn34file0L89-L94

Weaknesses:

- The hidden dev trigger is an invisible button with `aria-hidden="true"` and `tabIndex={-1}`. That is appropriate for hiding it from assistive tech, but it is still an interactive production element unless gated. fileciteturn19file0L41-L47
- Title screen keydown effect has no dependency array, so it registers and unregisters every render. React cleanup prevents permanent accumulation, but the pattern is noisy. fileciteturn19file0L11-L24
- No inspected pause menu, remappable controls, reduced-motion mode, or keyboard-only options navigation beyond Enter/Escape was found.

## 6.5 Audio behavior

Strengths:

- Audio waits for user interaction through `audioUnlocked` and `ensure()`. fileciteturn7file0L55-L59
- Failed `music.play()` is caught and music state is updated. fileciteturn14file0L69-L72
- Audio engine disposes music, wind source, and context. fileciteturn14file0L157-L173

Weaknesses:

- `context.resume()` is invoked without catch handling. fileciteturn14file0L30-L43
- `source.stop()` in `dispose()` can throw if stop state is unexpected in some WebAudio edge cases; no guard is present. fileciteturn14file0L164-L166

---

## 7. Build, Packaging, and Deployment Audit

## 7.1 Package scripts

Root package delegates to app package. fileciteturn2file0L8-L13

App package defines:

- `dev`: `vite --host 0.0.0.0`
- `build`: `vite build && ./scripts/copy_public_assets.sh`
- `preview`: `vite preview --host 0.0.0.0`
- `smoke`: `npm run build`

Evidence: fileciteturn3file0L9-L14

Missing scripts:

- `test`
- `lint`
- `format`
- `typecheck`
- `audit`
- `validate:assets`
- `validate:content`
- `build:ci`

## 7.2 Vite config

Vite config uses React plugin, port 5173, ES2020 build target, chunk-size warning limit of 1200, and `copyPublicDir: false`. fileciteturn15file0L6-L15

The handoff explains public asset copying is disabled because an iCloud Drive checkout stalled during Vite's built-in public copy. fileciteturn24file0L23-L35

This is valid as a local workaround. It is not ideal as a permanent public build strategy.

## 7.3 Asset copy script

`copy_public_assets.sh`:

- Uses `set -euo pipefail`.
- Exits if `public` directory does not exist.
- Creates matching directories in `dist`.
- For each public file, removes existing destination and hard-links source to destination.

Evidence: fileciteturn16file0L3-L24

Risk facts:

- Hard links fail across devices.
- `rm -f "$dest"` occurs before link creation.
- The script does not fall back to copy.
- The script assumes POSIX shell environment and executable bit availability.

## 7.4 CI/CD

A direct fetch for `.github/workflows/ci.yml` returned not found during inspection. The repository therefore lacks that conventional CI entry point. This does not prove no workflow exists under another filename.

Given the package scripts lack `test`, `lint`, and `audit`, CI would currently need custom commands or new scripts.

---

## 8. Dependency and Supply Chain Audit

## 8.1 Dependency declaration quality

Versions are pinned exact in `package.json`, not loose ranges. That improves reproducibility. fileciteturn3file0L15-L25

The lockfile uses lockfileVersion 3 and includes integrity hashes. fileciteturn20file0L3-L8 fileciteturn20file0L24-L29

## 8.2 Supply-chain red flags

The lockfile contains internal package registry URLs. That is a concrete supply-chain portability and information disclosure issue. fileciteturn20file0L24-L27

The handoff records known moderate advisories during setup. fileciteturn24file0L121-L129

## 8.3 Required dependency governance

Add:

```json
{
  "scripts": {
    "audit": "npm audit --audit-level=moderate",
    "audit:prod": "npm audit --omit=dev --audit-level=moderate",
    "deps:outdated": "npm outdated"
  }
}
```

Also add a rule: lockfile must not contain `internal`, `localhost`, private registry hostnames, or organization-specific artifact hosts before public commit.

---

## 9. Data Integrity and Content Governance

## 9.1 Real-world anchors

The project uses real-world places and approximate coordinates. Some are public landmarks: Cowichan Community Centre, Duncan Train Station, Duncan Garage, Mount Tzouhalem, and downtown Duncan. fileciteturn23file0L5-L35

The Stoneridge Road entry is different because it is explicitly a private-residence anchor. fileciteturn23file0L11-L15

Required policy:

- Public landmarks may use public coordinates when gameplay requires them.
- Private residences must be generalized, fictionalized, or removed.
- Zone labels must not include exact residential addresses.
- Documentation must state that any residential geography is stylized and non-identifying.

## 9.2 Protected cultural landmarks

The project already has the right planning doctrine. The missing piece is enforcement. Implementation must add:

```js
{
  collectible: false,
  destructible: false,
  protected: true,
  culturalAnchor: true
}
```

Collection code must reject these before radius checks:

```js
if (item.protected || item.collectible === false || item.destructible === false) return false;
```

The implementation plan explicitly requires metadata-based rejection rather than scale thresholds alone. fileciteturn25file0L148-L160

## 9.3 Generated content invariants

The generator should be tested for:

- Unique IDs.
- Every `type` exists in `ITEM_DEFINITIONS`.
- Every `meshKey` has a geometry branch.
- Every item has finite position, radius, and volume.
- Required iconic IDs exist.
- No protected landmark appears in collectible item arrays.
- Items are inside world bounds unless deliberately exempt.
- Win condition is reachable from generated content.

Evidence for current generator and catalog structure: fileciteturn11file0L18-L40 fileciteturn12file0L7-L53

---

## 10. Performance Audit

## 10.1 Strengths

- Instancing is used for collectible rendering. fileciteturn27file0L14-L34
- Geometry and material factories cache by mesh key. fileciteturn12file0L55-L71
- Spatial hash reduces collection candidate checks. fileciteturn10file0L41-L53
- Procedural textures are cached by kind. fileciteturn39file0L5-L26

## 10.2 Bottlenecks

### PERF-001: Full spatial hash rebuild after any static collection

When any item is collected, `spatialHash.build(items)` clears and reinserts all uncollected items. fileciteturn9file0L48-L51 fileciteturn10file0L34-L39

Remediation: store each item’s hash key and remove only collected item references from buckets, or rebuild once per frame after all collection mutations.

### PERF-002: Instanced meshes disable frustum culling

`frustumCulled={false}` is set on collectible instanced meshes. fileciteturn27file0L64-L65

Remediation: partition collectible groups by zone and enable culling per region.

### PERF-003: Procedural textures use non-seeded `Math.random()`

Procedural textures are cached after creation, but their visual output differs between sessions because drawing functions use `Math.random()`. fileciteturn39file0L29-L78

This is not a security risk. It is a reproducibility issue for screenshots, visual tests, and regression comparisons.

### PERF-004: Route marker materials are module-level and reused

This is good for performance. Route marker materials are created once at module scope. fileciteturn36file0L6-L11

### PERF-005: Smudge and camera allocate mostly module-level temporary vectors

This is good. `Smudge.jsx` and `cameraRig.js` use reusable `THREE.Vector3` objects outside frame functions. fileciteturn30file0L8-L10 fileciteturn31file0L6-L12

---

## 11. Maintainability Audit

## 11.1 Strengths

- File organization is readable: `audio`, `devMode`, `physics`, `player`, `ui`, `world`, and `world/items`.
- Constants are centralized in `constants.js`. fileciteturn28file0L3-L68
- Map layout is centralized in `mapLayout.js`. fileciteturn23file0L3-L216
- Route layout and route progress are separated. fileciteturn37file0L3-L43 fileciteturn35file0L3-L45
- Dev-mode click behavior has its own test. fileciteturn17file0L3-L28

## 11.2 Weaknesses

### MAINT-001: Mutable refs dominate simulation

`Game.jsx` stores core game state in refs. fileciteturn7file0L27-L45

This is performant, but it reduces observability, replayability, save/load support, and deterministic testing.

### MAINT-002: State machines are planned but not implemented

The implementation plan describes market states, archive states, mural states, local progression states, and protected anchor systems. fileciteturn25file0L27-L73 fileciteturn25file0L135-L147

Current code has route progress state but no central progression-state model. fileciteturn35file0L3-L45

### MAINT-003: No formal content validation

Generated content is central to gameplay, but no inspected test validates item definitions, generated IDs, route reachability, or win-condition reachability.

### MAINT-004: Build workaround is encoded as default behavior

The hard-link public-copy script is a local-environment workaround that has become the default build path. fileciteturn24file0L23-L35 fileciteturn16file0L18-L24

### MAINT-005: Documentation and source diverge around future systems

The implementation plan contains mature rules for protected anchors and local progression. The current runtime does not enforce them yet. This is normal during phased development, but it must be tracked as implementation debt.

---

## 12. Test Coverage Audit

## 12.1 Existing inspected test

Only one inspected test file exists: `src/game/devMode/devModeTrigger.test.js`. It tests:

- Activation on five clicks inside a configured window.
- Reset behavior when clicks fall outside the configured window.

Evidence: fileciteturn17file0L7-L28

## 12.2 Missing tests

Required tests:

### Unit tests

- `generateCollectibles()` returns deterministic output for a seed.
- Every generated item has a valid definition.
- Every generated item has finite numeric position, radius, volume, and scale.
- All generated IDs are unique.
- Victory iconic IDs are generated.
- `SpatialHash.query()` returns expected buckets for negative and positive coordinates.
- `collectNearbyItems()` rejects protected items.
- `collectNearbyItems()` does not collect above vertical reach.
- `stepKinematicPlayer()` caps delta and speed.
- `routeProgress` advances exactly once per marker.

### Integration tests

- Start game from title.
- Move player forward.
- Collect first item.
- HUD count increments.
- Audio unlock path does not throw.
- Dev mode is absent in production build.
- Touch control sets movement vector and decays to zero.

### Content tests

- No exact private addresses in source.
- No internal registry URLs in lockfile.
- No protected cultural anchors in collectible catalog.
- Every static asset path referenced by source exists under public assets.
- Every `meshKey` has a geometry factory path.

---

## 13. Strategic Roadmap

## 13.1 Priority 0 — Immediate cleanup

These are not optional.

1. Remove private-residence exact address and coordinates from `mapLayout.js`.
2. Regenerate `package-lock.json` against public npm.
3. Split `dev`/`preview` scripts into localhost defaults and explicit LAN variants.
4. Gate dev mode behind development/build flag.
5. Add content guard that fails on private addresses and internal registry URLs.

## 13.2 Priority 1 — Baseline quality gates

Add scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "dev:lan": "vite --host 0.0.0.0",
    "build": "vite build && ./scripts/copy_public_assets.sh",
    "preview": "vite preview",
    "preview:lan": "vite preview --host 0.0.0.0",
    "test": "node --test \"src/**/*.test.js\"",
    "smoke": "npm run build && npm test",
    "audit": "npm audit --audit-level=moderate",
    "validate:content": "node scripts/validate_content.js",
    "validate:assets": "node scripts/validate_assets.js"
  }
}
```

## 13.3 Priority 2 — Simulation hardening

Create a central simulation state module:

```js
{
  player,
  inventory,
  routeProgress,
  localSections: {
    market,
    stationArchive,
    totemResonance,
    muralAlley,
    plaza,
    hockeyStickQuest
  },
  flags,
  metrics
}
```

Convert `Set` fields into arrays or serializable maps at boundaries.

## 13.4 Priority 3 — Protected anchor enforcement

Implement:

- `protected: true`
- `collectible: false`
- `destructible: false`
- `collisionMode: "soft-protect" | "none" | "solid"`
- Collection-system rejection before radius checks.
- Tests proving protected objects cannot be collected.

## 13.5 Priority 4 — Performance scaling

- Partition instanced collectibles by zone.
- Enable culling per zone group.
- Remove static items from spatial hash incrementally.
- Seed procedural texture generation.
- Add frame budget diagnostics in dev mode.

## 13.6 Priority 5 — Product expansion

The implementation plan already defines the correct next content sequence:

1. Yellow Footprint Trail.
2. Farmers' Market Tent Maze.
3. Cowichan Valley Museum / Duncan Train Station archive mode.
4. Totem Resonance Nodes.
5. Station Street Mural Alley.

Evidence: fileciteturn24file0L130-L151 fileciteturn25file0L15-L73

---

## 14. Recommended Issue Backlog

### Issue 1 — Remove public private-residence anchor

**Severity:** High  
**Files:** `src/game/world/mapLayout.js`  
**Acceptance criteria:**

- No exact private address appears in source.
- No private-residence lat/lon appears in source.
- Starting zone uses fictionalized/generalized name.
- Content validation prevents recurrence.

### Issue 2 — Regenerate public lockfile

**Severity:** High  
**Files:** `smudge-rolls-duncan/package-lock.json`  
**Acceptance criteria:**

- No internal registry hostname appears in lockfile.
- `npm ci` works from public npm registry.
- Lockfile integrity hashes remain present.

### Issue 3 — Harden dev and preview scripts

**Severity:** Medium  
**Files:** `smudge-rolls-duncan/package.json`  
**Acceptance criteria:**

- `npm run dev` binds localhost.
- `npm run dev:lan` binds `0.0.0.0`.
- `npm run preview` binds localhost.
- `npm run preview:lan` binds `0.0.0.0`.

### Issue 4 — Gate dev mode

**Severity:** Medium  
**Files:** `TitleScreen.jsx`, `Game.jsx`, `FreeFlyCamera.jsx`  
**Acceptance criteria:**

- Dev trigger is unavailable in production.
- Existing dev trigger test still passes.
- Production build contains no invisible dev trigger.

### Issue 5 — Add content validator

**Severity:** Medium  
**Files:** `scripts/validate_content.js`, package scripts  
**Acceptance criteria:**

- Fails on exact private addresses.
- Fails on internal registry URLs.
- Fails on protected anchors in collectible definitions.
- Fails on missing iconic IDs.

### Issue 6 — Add generated item invariant tests

**Severity:** Medium  
**Files:** `itemGenerator.test.js`, `itemCatalog.test.js`  
**Acceptance criteria:**

- Determinism tested.
- Unique IDs tested.
- Valid mesh keys tested.
- Required iconic IDs tested.
- Finite positions tested.

### Issue 7 — Replace hard-link-only asset copy

**Severity:** Medium  
**Files:** `scripts/copy_public_assets.sh`  
**Acceptance criteria:**

- Hard-link attempted only when possible.
- Copy fallback exists.
- Existing destination not removed until replacement is ready.
- Script passes on cross-device destination.

### Issue 8 — Serialize route and local progression state

**Severity:** Medium  
**Files:** `routeProgress.js`, new simulation state module  
**Acceptance criteria:**

- No runtime-only `Set` leaks into saved/progression state.
- Route state can be serialized/deserialized.
- Tests prove restored route state renders correctly.

---

## 15. Final Technical Judgment

This repository is a functional, organized, and creatively specific browser-game prototype with a strong internal design direction. The code is not chaotic. It has a readable module boundary, deterministic item generation, sensible game-loop structure, and a viable path toward richer mechanics.

It is not yet hardened.

The first hardening pass must remove private location exposure, regenerate the lockfile against a public registry, stop binding dev servers to all interfaces by default, gate dev mode, and add validation scripts. After that, the main engineering work is not “rewrite everything.” The correct move is to formalize simulation state, enforce protected-landmark metadata, add generated-content tests, and scale rendering/spatial indexing only where the current design begins to strain.

The project should keep its current architecture, but stop letting prototype conveniences become permanent infrastructure. Dexter would call this obvious. Dexter would be right.
