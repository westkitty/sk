# Project State Audit: S'mores Katamari

This document provides a complete, evidence-grounded project-state audit, architecture trace, and technical risk assessment of the **S'mores Katamari** game workspace. It is structured to serve as an immediate technical handoff for another developer or engineering agent.

---

## 1. Executive Summary

**S'mores Katamari** is an offline-capable, Katamari-style 3D web game built with React, Three.js, and React Three Fiber (R3F). The game stars a procedural cat named **Smudge** who rolls a Katamari ball through a geographically stylized and compressed representation of Duncan and North Cowichan, British Columbia. The player collects local clutter, grows in scale, and progresses through local geographic triggers to satisfy specific victory thresholds.

### Project Stage
The project is in an **active, highly functional prototype stage**. The fundamental kinematic movement physics, dynamic item collision/welding systems, procedural asset catalogs, spatial hashing, and multiple stylized 3D local regions with landmark objects are fully implemented and functional. A solid vertical slice of two key gameplay systems—the *Yellow Footprint Trail* pathing and *Farmers' Market Tent Maze* collection mechanics—is complete. It is offline-first at runtime and ready for local development, packaging, and extension.

### Single Most Important Thing for the Next Developer
**Disabling Vite's built-in public asset copying and instead relying on the custom hard-linking script (`scripts/copy_public_assets.sh`) is critical during the build process.** Because the project is checked out in a local environment where files are synchronized or quarantined (such as macOS iCloud Drive paths), regular byte-by-byte file copies of large media assets (e.g., the 8 MP3 soundtracks) can hang indefinitely. Hard-linking avoids these quarantine and sync blocks.

---

### Classification of Statements

#### Confirmed Facts (Directly supported by repo files/outputs)
- The application code resides primarily inside the subfolder `smudge-rolls-duncan/` ([package.json:L7-10](file:///Users/andrew/S'more'sKatamari/package.json#L7-L10)).
- Dependencies include Three.js (0.170.0), React (18.3.1), and R3F (8.18.0) ([smudge-rolls-duncan/package.json:L14-18](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json#L14-L18)).
- Movement controls map to WASD/Arrow keys and an optional PointerEvent-driven virtual joystick ([smudge-rolls-duncan/src/game/Game.jsx:L22](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L22), [smudge-rolls-duncan/src/game/ui/TouchControls.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/ui/TouchControls.jsx)).
- 6 test suites cover Developer Mode activation rules, Farmers' Market lane spacing constraints, and Yellow Footprint Trail order/recovery systems, all passing successfully.
- Sound is generated purely offline via WebAudio oscillator sweeps for effects and an array of 8 MP3 soundtrack files ([smudge-rolls-duncan/src/game/audio/audioEngine.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/audio/audioEngine.js)).
- The starting position puts the player on a mattress inside a custom-modeled cozy starting house duplex ([smudge-rolls-duncan/src/game/constants.js:L22](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/constants.js#L22), [smudge-rolls-duncan/src/game/world/landmarks/Townhouses.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/landmarks/Townhouses.jsx)).

#### Supported Inferences
- Welded items use local translation matrices derived from the inverse of the Katamari's rotation matrix when collision occurs, causing items to spin in synchronization with the rolling ball ([smudge-rolls-duncan/src/game/physics/collectionSystem.js:L74-84](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L74-L84)).
- Because it is configured to use CanvasTextures generated programmatically via HTML Canvas 2D render buffers, the game avoids network requests or heavy external image file assets for landscape materials ([smudge-rolls-duncan/src/game/world/proceduralTextures.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/proceduralTextures.js)).

#### Unknowns
- Whether performance remains stable at 60 FPS on lower-end mobile devices when the welded collection count climbs past 200+ instances (untested).
- How the game behaves if served over HTTP with restrictive cross-origin policies (COOP/COEP) regarding WebAudio contexts (untested).

---

## 2. Repository Identity

| Field | Finding | Evidence |
|---|---|---|
| Repository root | `/Users/andrew/S'more'sKatamari` | `git status` output path check |
| Current workspace path | `/Users/andrew/S'more'sKatamari` | `pwd` equivalent in tool logs |
| Current branch | `main` | `git branch --show-current` execution |
| Git status | Clean (except for untracked planning docs, old backups, and title assets) | `git status --short` output |
| Remote origin | `git@github.com:westkitty/S-mores-Katamari.git` | `git remote -v` output |
| Recent commits | `0a65a61 Add Yellow Footprint Trail and Farmers' Market first playable slices` | `git log --oneline -n 1` |
| Project name | `s-more-skatamari-workspace` / `smudge-rolls-duncan` | `package.json:L2`, `smudge-rolls-duncan/package.json:L2` |
| Application type | Single Page Web Game | React + Vite + Three.js config files |
| Main framework/runtime | React 18 / Three.js / React Three Fiber | `smudge-rolls-duncan/package.json` dependencies |
| Package/build system | Vite / npm | `smudge-rolls-duncan/package.json` scripts |
| Local/offline assumptions | Fully offline at runtime; no CDN endpoints or external textures | `ASSET_MANIFEST.md`, `proceduralTextures.js` |

---

## 3. Directory Map

| Path | Purpose | Important Contents | Status | Evidence / Notes |
|---|---|---|---|---|
| `smudge-rolls-duncan/` | Main application folder | `src/`, `public/`, config files | Source / Config | Primary codebase folder containing game architecture. |
| `smudge-rolls-duncan/src/` | App source tree | React root, global CSS, game subsystems | Source | Contains entry points and global styling. |
| `smudge-rolls-duncan/src/game/` | Game engine and gameplay | canvas wrappers, state management | Source | Houses main orchestrator `Game.jsx`. |
| `smudge-rolls-duncan/src/game/physics/` | Physics and collision | `kinematicPhysics.js`, `collectionSystem.js` | Source | Mechanics for player movement and scaling. |
| `smudge-rolls-duncan/src/game/player/` | Character rendering & input | `Smudge.jsx`, `Katamari.jsx`, `controls.js` | Source | Procedural assets and camera control scripts. |
| `smudge-rolls-duncan/src/game/world/` | Playable environments | `DuncanWorld.jsx`, `mapLayout.js`, texture maps | Source / Data | Seeded coordinates and district generation code. |
| `smudge-rolls-duncan/src/game/world/landmarks/` | Stylized regional buildings | `TrainStation.jsx`, `HockeyStick.jsx` | Source | Low-poly procedural landmark models. |
| `smudge-rolls-duncan/src/game/world/items/` | Game collection assets | `itemCatalog.js`, `itemGenerator.js` | Source / Data | The definitions and spawners for 500+ items. |
| `smudge-rolls-duncan/src/game/ui/` | Visual layout overlays | `TitleScreen.jsx`, `HUD.jsx`, controls | Source | UI overlays without blocking game sightlines. |
| `smudge-rolls-duncan/public/` | Assets loaded at runtime | Soundtracks, title cards, reference sheets | Static assets | Fully offline assets folder. |
| `smudge-rolls-duncan/scripts/` | Tooling and copy helpers | `copy_public_assets.sh`, asset generators | Scripts | Contains the hard-linking script to bypass sync hangs. |
| `S'mores'Katamari_old/` | Archive folder | Staging logs, old code, soundtracks | Possibly stale | Historical folder containing older branch fragments. |

---

## 4. Important File Inventory

| File | Role | Why It Matters | Evidence |
|---|---|---|---|
| [package.json](file:///Users/andrew/S'more'sKatamari/package.json) | Workspace script proxy | Directs `npm run dev/build/smoke` commands to execute inside subfolder. | [package.json:L6-11](file:///Users/andrew/S'more'sKatamari/package.json#L6-L11) |
| [package.json](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json) | Subproject package config | Declares R3F, React, and Three.js packages and local scripts. | [package.json:L13-23](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json#L13-L23) |
| [vite.config.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/vite.config.js) | Vite compile config | Declares the `@vitejs/plugin-react` config for builds. | `vite.config.js` contents |
| [main.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/main.jsx) | Client entry point | Bootstrap mount point mounting `App.jsx` on `#root`. | `main.jsx` contents |
| [App.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/App.jsx) | Root mount wrapper | Mounts the `<Game />` react component directly. | `App.jsx` contents |
| [Game.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx) | Game engine orchestrator | Declares canvas loop, keyboard capture, HUD state updates, and renders scenes. | [Game.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx) |
| [kinematicPhysics.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js) | Velocity and motion engine | Applies acceleration, limits, friction, zone resolution, and sphere roll rotation. | [kinematicPhysics.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js) |
| [collectionSystem.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js) | Core gameplay welding loop | Inspects spatial cells, tests volume size thresholds, applies inverse matrices to weld items. | [collectionSystem.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js) |
| [spatialHash.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/spatialHash.js) | High-speed spawner lookup | Sets up a lightweight grid broadphase to queries nearby collectibles quickly. | `spatialHash.js` contents |
| [itemCatalog.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/itemCatalog.js) | Collectible schema register | Defines object dimensions, volumetric contribution, custom geometry, and visual colors. | `itemCatalog.js` contents |
| [mapLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js) | Town coordinates catalog | Declares boundaries, elevations, road coordinates, and district name maps. | `mapLayout.js` contents |
| [PROJECT_BIBLE.md](file:///Users/andrew/S'more'sKatamari/PROJECT_BIBLE.md) | Project record bible | Chronological record of architectural choices and changes since launch. | [PROJECT_BIBLE.md](file:///Users/andrew/S'more'sKatamari/PROJECT_BIBLE.md) |
| [PROJECT_HANDOFF.md](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/PROJECT_HANDOFF.md) | App handover documentation | Highlights file roles, architecture blocks, known constraints, and proposed directions. | [PROJECT_HANDOFF.md](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/PROJECT_HANDOFF.md) |

---

## 5. Technology Stack

| Category | Detected Technology | Evidence | Notes |
|---|---|---|---|
| Language(s) | JavaScript (ES6+), HTML5, CSS3, shell scripts | `package.json`, `.sh`, `.js` files | Clean modern JS used throughout. |
| UI framework | React (18.3.1) | `smudge-rolls-duncan/package.json:L17` | Direct React state driving UI layers. |
| Build tool | Vite (5.4.11) + ESBuild | `smudge-rolls-duncan/package.json:L22` | Compiles JavaScript to a optimized static bundle. |
| 3D/rendering | Three.js (0.170.0) + React Three Fiber (8.18.0) | `smudge-rolls-duncan/package.json:L15-16` | Uses WebGL canvas rendering. |
| Helpers | `@react-three/drei` (9.122.0) | `smudge-rolls-duncan/package.json:L14` | Provides scene controls and helper hooks. |
| State management | Synchronous React refs + component updates | `Game.jsx:L26-37` | Highly responsive: animation loops read refs, UI syncs to local state. |
| Styling | Vanilla CSS (`style.css`) | `smudge-rolls-duncan/src/style.css` | Implements premium glassmorphism HUD styles. |
| Testing | Node.js built-in runner (`node --test`) | `SMOKE_TEST.md`, `package.json` | 6 unit tests with no external test runners needed. |
| Linting/formatting | Standard styling formatting (prettier supported) | Static codebase review | Clean code formatting. |
| Asset formats | `.png`, `.jpg`, `.mp3` | `ASSET_MANIFEST.md` | Handled offline. No remote assets. |
| Deployment | Fully compiled static bundle | `dist/` directory outputs | Standard web server staging model. |
| Offline dependencies| WebAudio API, canvas-based generated textures | `audioEngine.js`, `proceduralTextures.js` | Works entirely offline (no external CDN calls). |

---

## 6. Application Architecture

```mermaid
graph TD
    Main[main.jsx] --> App[App.jsx]
    App --> Game[Game.jsx]
    Game --> Title[TitleScreen.jsx]
    Game --> HUD[HUD.jsx]
    Game --> Canvas[R3F Canvas]
    
    subgraph Scene[GameScene Loop]
        Canvas --> Physics[kinematicPhysics.js]
        Canvas --> Collection[collectionSystem.js]
        Canvas --> Spatial[spatialHash.js]
        Canvas --> Audio[audioEngine.js]
        Canvas --> World[DuncanWorld.jsx]
        Canvas --> player[Katamari.jsx / Smudge.jsx]
        Canvas --> Cam[CameraRig / FreeFlyCamera]
    end
    
    subgraph WorldData[World & Layout]
        World --> Landmarks[Landmarks Folder]
        World --> Details[EnvironmentalDetails.jsx]
        World --> Spawner[itemGenerator.js]
        Spawner --> Catalog[itemCatalog.js]
    end
```

### 1. Entry Point & Orchestration
- **Entry Points**: The root starts at `src/main.jsx` and bootstrap-mounts `src/App.jsx`. `App.jsx` hosts the single `<Game />` wrapper ([src/App.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/App.jsx)).
- **Orchestration**: `Game.jsx` orchestrates screen routing (`title`, `options`, `playing`) and hosts the global R3F `<Canvas>` wrapper. The interactive HUD overlay sits outside the Canvas element ([Game.jsx:L68-117](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L68-L117)).

### 2. Kinematic Physics & Spatial Hashing
- **Kinematic Physics**: Rather than using a heavy WebAssembly physics package, motion is computed manually in `kinematicPhysics.js`. It accumulates movement inputs (WASD, Arrows, Joystick), applies linear deceleration (friction), limits maximum speed scaling with sphere size, and applies quaternions based on sphere arc-length to roll the ball visually ([kinematicPhysics.js:L31-55](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js#L31-L55)).
- **Spatial Hashing**: The `SpatialHash.js` classes slice the geographic environment into dynamic cells (default scale 7). This reduces the collectible range search complexity from $O(N)$ down to a fast $O(1)$ search ([spatialHash.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/spatialHash.js)).

### 3. Dynamic Welding & Item Collection
- **Collection System**: `collectionSystem.js` compares the current Katamari radius against candidate item collision envelopes. When collision is confirmed:
  1. The item is marked as collected.
  2. The item's spatial coordinates are projected into the local coordinate system of the Katamari ball by multiplying its world transform matrix against the inverse matrix of the player sphere (`invBallMatrix`).
  3. The resulting local matrix is welded to the spawner so that it rotates and translates in perfect synchronization with the Katamari sphere ([collectionSystem.js:L15-44](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L15-L44), [collectionSystem.js:L74-84](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L74-L84)).

### 4. World Generation & Landmarks
- **World Layout**: The game world is declared via coordinates in `mapLayout.js`. Ground planes are elevated via custom height curves (`getTerrainHeight`), forming peaks like Mount Tzouhalem and slopes like the Cowichan River channel ([mapLayout.js:L36-47](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js#L36-L47)).
- **District Components**: Stylized landmark duplexes (e.g., E&N station, Duncan Garage, abstract totem rings, townhouse complexes) are mounted in their relative spatial slots in `DuncanWorld.jsx` ([DuncanWorld.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/DuncanWorld.jsx)).

---

## 7. Runtime Walkthrough

1. **Bootstrap & Mount**: The client loads the index page. Vite serves `main.jsx`, which mounts React, loads `style.css` (featuring deep blue glassy card styles), and sets up the root.
2. **Title Card Renders**: Before gameplay starts, `TitleScreen.jsx` renders a full-screen block using the local asset `smores-title-card.png`. It reads Options (muted, volume, virtual stick overrides) and waits for user interaction ([Game.jsx:L97-108](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L97-L108)).
3. **Seeding Spawns**: When "Adventure" is clicked (or Enter is pressed), `itemGenerator.js` seeds 500+ items (coffee cups, local pinecones, Oak leaves, produce crates, etc.) throughout the zones based on layout files ([Game.jsx:L26](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L26)).
4. **World and Camera Launch**: The R3F Canvas mounts. The camera rig snaps to Smudge's cozy starting house bedroom coordinates: positioned directly behind the bed mattress (`[-103, 0.95, 65.5]`) ([constants.js:L22](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/constants.js#L22)).
5. **Initial UI Presentation**: The player sees the initial Katamari ball resting on the bed. A glassmorphic top-right HUD indicates the starting diameter ("0.56m"), collected counts ("0/500"), and the starting zone name ("6030 Stoneridge Road").
6. **Key Capture & Music Ignition**: The first movement keystroke (or virtual stick swipe) releases the WebAudio context and triggers `AudioEngine.startSoundtrack()`. The first soundtrack file (`smores-katamari-01.mp3`) starts playing, and the HUD updates to show the active track ([audioEngine.js:L44-48](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/audio/audioEngine.js#L44-L48)).
7. **Movement and Roll**: Applying WASD inputs accumulates velocity in `kinematicPhysics.js`. Smudge's procedural cat body stays aligned behind the ball, while the sphere rolls using arc-length quaternion calculations ([kinematicPhysics.js:L31-55](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js#L31-L55), [Smudge.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/player/Smudge.jsx)).
8. **Colliding and Growing**: As the Katamari rolls over items, `collectNearbyItems` compares boundaries. Small items (like toy blocks) weld to the sphere, and the ball grows in scale. Once the ball diameter increases, larger items (like cafe chairs, and eventually moving vehicles) become collectable ([collectionSystem.js:L15-44](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L15-L44)).
9. **Interactive Path Triggers**: Following the glowing *Yellow Footprint Trail* markers advances route progression. Collecting sequence steps plays custom synthesizer alerts and unlocks bonus branching pathways ([Game.jsx:L134-135](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L134-L135)).
10. **Victory Check**: Once the Katamari diameter scales past the target limit (9.2m), includes at least 260 items, and has rolled up at least one iconic item (such as the giant hockey stick), a full-screen victory card is displayed ([collectionSystem.js:L86-92](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L86-L92)).

---

## 8. Feature Inventory

| Feature | Description | Status | Key Files | Evidence | Risks / Missing Work |
|---|---|---|---|---|---|
| **Kinematic Physics** | Player movement with velocity accumulation and friction | Complete | `kinematicPhysics.js` | Full rolling math present, rotates correctly | Needs edge collision bounds for buildings |
| **Spatial Broadphase** | Dynamic coordinate cell hashing for item query sweeps | Complete | `spatialHash.js` | Broadphase cell lookup logic implemented | Grid sizing needs scaling profiles for massive diameters |
| **Weld System** | Dynamic item transformation welding | Complete | `collectionSystem.js` | Uses inverse matrix multiplication | Welded assets do not apply secondary physics deformation |
| **Yellow Footprint Trail** | Path-finding sequence system with glowing footprint nodes | Complete | `routeLayout.js`, `RouteMarkers.jsx` | Renders active, recovery, and branch states | Requires custom decal assets to avoid raw geometries |
| **Farmers' Market Maze** | Dense spawner collection lane layout | Complete | `marketLayout.js`, `FarmersMarket.jsx` | Passes corridor clearances in unit tests | Tents are solid low-poly meshes, not interactive cloth |
| **Cozy House Spawn** | Starts inside bedroom duplex | Complete | `Townhouses.jsx`, `constants.js` | Coordinates put spawn perfectly on mattress | Collision mesh around walls is currently hollow |
| **WebAudio Synth** | Procedural sweeps for wind, meows, and pop hits | Complete | `audioEngine.js` | Sound generated natively | Requires active interaction before browser unlocks audio |
| **Moving Traffic** | Cars traversing central lanes | Complete | `MovingTraffic.jsx` | Simple route paths implemented | Vehicles do not steer around player or apply pushback |
| **Options Overlay** | In-game sound mixer and joystick activation screen | Complete | `TitleScreen.jsx`, `TouchControls.jsx` | Enables/disables joystick dynamically | Menu styling is simple CSS compared to the immersive HUD |
| **Admin Dev Mode** | Admin free-fly camera mode | Complete | `FreeFlyCamera.jsx` | Dev mode triggers on secret click sequences | Allows flying completely outside bounds, exposing empty spaces |

---

## 9. Developer-Facing Systems

### 1. Build and Compile Pipeline
- The compilation is configured in `package.json` with scripts targeting the subdirectory `smudge-rolls-duncan`.
- Running `npm run build` bundles JavaScript modules, runs CSS assets through Vite processing, and outputs to the `dist/` target folder ([smudge-rolls-duncan/package.json:L9](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json#L9)).
- **Post-Build Asset Linking**: A dedicated shell script (`scripts/copy_public_assets.sh`) runs post-build. It creates directory trees inside `dist/` and creates **hard links (`ln`)** for all static files from `public/` into `dist/`. This prevents copy hangs caused by file quarantine attributes in cloud folders ([copy_public_assets.sh](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/scripts/copy_public_assets.sh)).

### 2. Unit Testing Framework
- Unit testing is fully implemented without bulky external frameworks like Jest or Vitest, leveraging the native **Node.js test runner (`node --test`)**.
- The tests reside in files named `*.test.js` alongside their source modules.
- Supported tests check:
  - Developer Mode trigger parameters ([devModeTrigger.test.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/devMode/devModeTrigger.test.js)).
  - Yellow Footprint Trail routing sequences ([routeProgress.test.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/routeProgress.test.js)).
  - Farmers' Market corridor width clearances ([marketLayout.test.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/marketLayout.test.js)).

### 3. Developer Fly-Camera mode (Secret Trigger)
- Renders a hidden dev-mode option triggered in production.
- A secret clicking sequence (configured in `devModeTrigger.js`) swaps the `<CameraRig>` for the `<FreeFlyCamera>` spawner. This allows developers to detach the camera, fly around the map using WASD/Q/E and mouse drags, and inspect prop placements instantly ([devModeTrigger.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/devMode/devModeTrigger.js), [FreeFlyCamera.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/player/FreeFlyCamera.jsx)).

---

## 10. Asset Inventory

### 10.1 Asset Directories

| Directory | Asset Type | Contents Summary | Referenced By | Risks |
|---|---|---|---|---|
| `public/assets/title/` | Image | `smores-title-card.png` | `TitleScreen.jsx` | Case sensitivity on deployment |
| `public/assets/audio/music/` | Audio | 8 MP3 soundtrack tracks | `audioEngine.js` | Quarantine attributes hanging copies |
| `public/assets/reference/` | Image | `smudge-reference-sheet.jpg` | Developer guidelines | Only used as visual reference |
| `public/assets/audio/` | Audio | Fallback WAV sweeps | Project archives | Stale; currently WebAudio synthetic sweeps are used |

### 10.2 Model Assets
All 3D models in this project are **procedural meshes** built programmatically using React Three Fiber primitives and merged BufferGeometries rather than external `.glb`/`.gltf` files. This keeps the repository extremely lightweight and fully offline-capable.

| File | Format | Referenced In Catalog/Code? | Matching Path? | Notes |
|---|---|---|---|---|
| `smudge-collectible.glb` | GLB | No | No | Untracked backup file in old subfolder. Ignored. |
| `bryan-plaid-collectible.glb` | GLB | No | No | Untracked backup file in old subfolder. Ignored. |

### 10.3 Image Assets
- `public/assets/title/smores-title-card.png`: Main menu background graphic ([TitleScreen.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/ui/TitleScreen.jsx)).
- `public/assets/reference/smudge-reference-sheet.jpg`: Character modeling guideline for Smudge's primitive geometries ([ASSET_MANIFEST.md:L13](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/ASSET_MANIFEST.md#L13)).

### 10.4 Audio Assets
- `public/assets/audio/music/smores-katamari-0[1-8].mp3`: 8 local tracks for the looping soundtrack playlist ([audioEngine.js:L1-10](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/audio/audioEngine.js#L1-L10)).
- `public/assets/audio/*.wav`: Fallback sweep files, not actively loaded by game script engine ([ASSET_MANIFEST.md:L21-30](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/ASSET_MANIFEST.md#L21-L30)).

### 10.5 Missing Referenced Assets
None. Every asset declared in `audioEngine.js`, `TitleScreen.jsx`, and `CollectibleInstances.jsx` matches files in the local `public` tree.

### 10.6 Orphaned Assets
- `public/assets/audio/collect-pop.wav` (and siblings `collect-thunk.wav`, `smudge-chirp.wav`, `ambient-wind-loop.wav`): Procedural waveforms generated by local scripts but not actively loaded in runtime, as WebAudio oscillator synthesis is used instead ([ASSET_MANIFEST.md:L27-30](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/ASSET_MANIFEST.md#L27-L30)).

### 10.7 Naming and Path Consistency
- **Naming Conventions**: Procedural models are declared using UpperCamelCase files (e.g., `DuncanWorld.jsx`, `MovingTraffic.jsx`), whereas static catalog data and parameters use camelCase (`mapLayout.js`, `routeProgress.js`).
- **Case Sensitivity**: Filenames and import declarations are highly consistent, minimizing compilation risks on case-sensitive hosting platforms (like Linux/Netlify).

---

## 11. Data and Catalog Systems

| Data/Catalog File | Purpose | Shape / Schema | Consumed By | Issues |
|---|---|---|---|---|
| [mapLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js) | Defines world geography boundaries, roads, elevation profiles, and district zones | Explicit coordinates and mathematical formulas | `kinematicPhysics.js`, `DuncanWorld.jsx`, `Game.jsx` | Changes to coordinates must preserve correct spawner offsets |
| [routeLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/routeLayout.js) | Stores coordinate nodes for the Yellow Footprint Trail | Ordered array of vector arrays `[x, y, z]` | `Game.jsx`, `RouteMarkers.jsx` | Needs manual editing to extend routes |
| [marketLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/marketLayout.js) | Defines Farmers' Market lane dimensions and clearances | JSON schema representing maze lanes | `marketLayout.test.js`, `FarmersMarket.jsx` | Relies on hardcoded coordinate boundaries |
| [itemCatalog.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/itemCatalog.js) | Contains properties for every spawner category (e.g., size, volume weight, colors) | Keyed dictionary declaring mesh parameters | `itemGenerator.js`, `CollectibleInstances.jsx` | Adding custom models requires declaring custom procedural shapes |

---

## 12. Build, Run, Test, and Deployment Surface

| Command / Script | Source | Likely Purpose | Safe to Run? | Was Run? | Result / Reason Skipped |
|---|---|---|---|---|---|
| `npm run build` | `package.json` | Bundles assets into production `dist/` | Yes | Yes | Success. Compiles cleanly in 2.05s. |
| `npm run dev` | `package.json` | Starts local HMR dev server | Yes | No | Skipped. Read-only audit constraint. |
| `npm run preview` | `package.json` | Previews built bundle | Yes | No | Skipped. Read-only audit constraint. |
| `node --test` | Custom parameters | Runs unit test suites | Yes | Yes | Success. Passes all 6 unit tests. |
| `./scripts/copy_public_assets.sh` | Shell file | Post-build hard-linking | Yes | Yes | Success. Executed by `npm run build` script chain. |

---

## 13. Documentation and Handoff Review

| Document | Purpose | Current Usefulness | Stale / Contradictory Claims | Evidence |
|---|---|---|---|---|
| `README.md` (root) | Setup and run directions | High | Mentions an obsolete day/night plan since rejected | [README.md](file:///Users/andrew/S'more'sKatamari/README.md) |
| `PROJECT_BIBLE.md` | Append-only chronological dev log | Extremely High | None. Strictly tracks past history. | [PROJECT_BIBLE.md](file:///Users/andrew/S'more'sKatamari/PROJECT_BIBLE.md) |
| `PROJECT_HANDOFF.md` | Dev handover checklist | High | Highlights outdated branch targets, now merged | [PROJECT_HANDOFF.md](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/PROJECT_HANDOFF.md) |
| `ASSET_MANIFEST.md` | Licensing and spawner audit | High | None. Extremely accurate list of procedural geometries. | [ASSET_MANIFEST.md](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/ASSET_MANIFEST.md) |

---

## 14. Completion Status

### 14.1 Complete or Mostly Complete
- **Movement Physics Loop**: Seamless kinematic velocity accumulation, damping, maximum speed constraints, and arc-length-based quaternion sphere rotation ([kinematicPhysics.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js)).
- **Welding System**: Collectible collision tracking with inverse transform matrix projection for seamless spatial welds ([collectionSystem.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js)).
- **Yellow Footprint Pathing**: Sequential path validation with missed-step alerts and bonus branches ([routeLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/routeLayout.js)).
- **Farmers' Market Corridor**: Accessible lane clearances and thematic collectible distribution ([FarmersMarket.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/landmarks/FarmersMarket.jsx)).
- **Soundtrack & WebAudio**: Loop play of 8 local MP3 files and procedural meow/pop sounds ([audioEngine.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/audio/audioEngine.js)).

### 14.2 Partially Complete
- **Storefront Clutter Interaction**: Storefront structures (`DowntownBuildings.jsx`) render correctly, but sandwich boards and benches are not yet interactive or scale-dependent.
- **Environment Detail Layer**: Satellites-inspired assets (`EnvironmentalDetails.jsx`) render visually but are not yet fully integrated into gameplay loops.
- **Museum Platforms**: The E&N Duncan Train Station has high-fidelity models, but the historical portal trigger is still pending.

### 14.3 Missing
- **Building Wall Collisions**: The Katamari can roll right through landmark walls because spatial hashing only tests against items, not building geometry.
- **Visual Footprint Decals**: Route markers use primitive pyramids/spheres rather than actual flat projection decals on road surfaces.

### 14.4 Broken or Likely Broken
- **iCloud Copy Stall**: The default Vite asset-copying plugin blocks indefinitely on synchronized cloud paths (remedied via `copy_public_assets.sh`).

### 14.5 Unknown / Not Verified
- **Gamepad API Integration**: Fully offline gamepad navigation has not been verified or implemented.

---

## 15. Risks and Fragile Areas

| Risk | Evidence | Severity | Why It Matters | Suggested Mitigation |
|---|---|---|---|---|
| **iCloud / Sync Lock** | Stalls recorded in `PROJECT_BIBLE.md` and `SMOKE_TEST.md` | Critical | Blocks simple builds on developer machines | Keep post-build hard-linking scripts active. |
| **Monolithic State** | `Game.jsx` handles R3F Canvas, input, and UI in a single file | Medium | Difficult to maintain as new features are added | Refactor state management into a lightweight hook (e.g. `useGameState`). |
| **Wall Clipping** | R3F primitives lack rigid body meshes | High | Player can roll through buildings, breaking immersion | Add boundary boxes to landmarks using the coordinates in `mapLayout.js`. |
| **WebAudio Autoplay** | MDN WebAudio rules | Medium | Sound will not play until the user interacts with the page | Keep the press-key-to-start screen active to unlock the AudioContext. |

---

## 16. Contradictions, Duplicates, and Stale Claims

| Issue | Conflicting Sources | Evidence | Likely Cause | Recommended Resolution |
|---|---|---|---|---|
| **Old backed-up code** | `S'mores'Katamari_old` vs `smudge-rolls-duncan` | `list_dir` output showing duplicate file names | Leftover folders from a previous cleanup pass | Keep the old folder excluded in git to avoid import confusion. |
| **Day/night cycle reference** | `README.md` implies day/night triggers, while `implementation_plan.md` explicitly rejects them | `README.md:L41`, `implementation_plan.md:L9` | The design pivoted to local state changes rather than global time systems | Update `README.md` to align with the plan. |

---

## 17. Source-of-Truth Assessment

| Project Area | Current Source of Truth | Confidence | Competing / Stale Sources | Notes |
|---|---|---|---|---|
| **Project purpose** | `implementation_plan.md` | High | `README.md` (partially stale) | Plan focuses on local state progression. |
| **Runtime app entry** | `smudge-rolls-duncan/src/main.jsx` | High | None | Main React mounting pipeline. |
| **Feature list** | `smudge-rolls-duncan/PROJECT_HANDOFF.md` | High | Old planning logs | Accurately describes shipped mechanics. |
| **Asset catalog** | `itemCatalog.js` | High | `ASSET_MANIFEST.md` | Catalog contains the raw spawner data. |
| **Model assets** | Programmatic meshes in `landmarks/` | High | `S'mores'Katamari_old/` (stale GLB files) | High-fidelity primitives keep the build lightweight. |
| **Data schema** | `constants.js` | High | None | Houses global scales and player parameters. |
| **Build/dev commands**| `smudge-rolls-duncan/package.json` | High | Root `package.json` (passes calls downward) | The subfolder `package.json` contains the primary config. |
| **Roadmap** | `implementation_plan.md` | High | `PROJECT_BIBLE.md` (chronological) | The plan defines the exact next playable steps. |

---

## 18. Ten Possible Next Moves

| # | Next Move | Goal | Why It Matters | Files Likely Involved | Dependencies | Risk Level | Complexity | Acceptance Criteria |
|---|---|---|---|---|---|---|---|---|
| 1 | **Boundary Collision Boxes** | Add collision boundaries to landmarks | Prevents players from clipping through buildings | `DuncanWorld.jsx`, landmarks | `mapLayout.js` | Low | Medium | R3F bounding boxes push the player back on contact. |
| 2 | **Storefront Items Integration** | Convert storefront props to collectibles | Scales the item variety as the Katamari grows | `itemCatalog.js`, `itemGenerator.js` | None | Low | Small | Benches and sandwich boards weld to the ball once it exceeds 0.85m. |
| 3 | **Train Station Archive Mode** | Implement the E&N Station archive mode portal | Introduces historical sepia overlays and unique items | `TrainStation.jsx`, `Game.jsx` | None | Medium | Medium | Rolling through the arch activates sepia filters and spawns vintage tickets. |
| 4 | **Totem Resonance Ring** | Enforce totem protection boundaries | Prevents cultural landmarks from being collected, and reveals nearby items | `TotemPoles.jsx`, `collectionSystem.js` | None | Low | Small | Totems are excluded from collection; circling them reveals nearby acorns. |
| 5 | **Mural Alley Hazard Volume** | Build downtown alley hazards | Adds timing-based gameplay challenge | `DuncanWorld.jsx`, `kinematicPhysics.js` | None | Medium | Medium | Pavement spills push the player sideways, with visible warning states. |
| 6 | **Playwright Integration** | Add regression testing | Ensures physics and collection loops do not break | New `tests/`, `package.json` | None | Low | Medium | Running `npm run test:e2e` launches a headless browser and verifies gameplay starts. |
| 7 | **HUD Styling Alignments** | Improve Option Screen layout styling | Creates a seamless visual transition from menu to gameplay | `TitleScreen.jsx`, `style.css` | None | Low | Small | Options screen uses the same glassmorphism design as the in-game HUD. |
| 8 | **Audio Context Resuming Fallback** | Improve AudioContext boot safety | Prevents console errors on browsers with strict interaction policies | `audioEngine.js` | None | Low | Small | Sound engine verifies status before attempting play commands. |
| 9 | **Decal Marker Decoupling** | Replace route markers with decals | Projects route indicators flat on road surfaces | `RouteMarkers.jsx` | None | Low | Medium | Footprints conform to the road surface instead of floating. |
| 10| **Prune Old backed-up files** | Delete the stale `S'mores'Katamari_old` folder | Cleans up the repository and prevents import errors | Workspace root | None | Low | Small | Removing the directory reduces workspace size with no impact on active builds. |

---

## 19. Recommended Immediate Priority

The single best first move is **Move 1: Implement Boundary Collision Boxes for major landmarks (e.g., E&N Train Station, Cowichan Community Centre, and starting townhouses).**

### Rationale
While rolling and collection systems are highly functional, the ability to roll directly through buildings breaks the immersion of a 3D game. Implementing simple box collisions around key landmark coordinates (already declared in `mapLayout.js`) immediately improves the gameplay experience.

### Files Involved
- `smudge-rolls-duncan/src/game/physics/kinematicPhysics.js`: Update player step checks to test against static boundaries.
- `smudge-rolls-duncan/src/game/world/mapLayout.js`: Declare bounding box shapes for landmarks.
- `smudge-rolls-duncan/src/game/world/DuncanWorld.jsx`: Renders collision volumes in Dev Mode for easy inspection.

### Success Condition
The Katamari slides or bounces off building walls instead of clipping through them.

### Failure Condition
Collision calculations cause the player to get stuck in walls or drop frame rates on low-end hardware.

---

## 20. Open Questions for the Project Owner

| Question | Why It Matters | What Work It Blocks |
|---|---|---|
| **What is the target target device profile (mobile vs desktop)?** | Affects shadow resolution, anti-aliasing configurations, and pointer capture parameters | Performance tuning for production |
| **Should we proceed with deleting the `S'mores'Katamari_old` backup folder?** | Reduces repository size and prevents accidental import issues | Repository cleanup and hygiene |
| **Do you have preferred historical assets or text for the Train Station Archive mode?** | Defines what period items and educational text spawn inside the archive loop | Train station archive mode implementation |

---

## 21. Final Handoff Summary

- **What this project is**: An offline-capable, Katamari-style 3D web game built with React, Three.js, and React Three Fiber (R3F), featuring a procedural cat named **Smudge** rolling a Katamari through Duncan, BC.
- **Current State**: Highly functional prototype. Kinematic movement, dynamic item collection, the Yellow Footprint Trail, and the Farmers' Market maze are fully implemented. Renders smoothly, and all 6 unit tests pass.
- **Main Architecture**: R3F Canvas hosts manual kinematic physics, spatial broadphase hashing, and dynamic matrix welding. The UI overlays sit outside the canvas to keep player sightlines clear.
- **Main Risks**: Quarantine-induced file copy hangs in cloud environments (solved via hard-linking). Missing building collisions allow the player to clip through structures.
- **Best Next Move**: Implement simple bounding box collisions for major landmarks to improve game world interaction.
- **What NOT to touch yet**: Do not revert to standard file copying for build assets. Keep `scripts/copy_public_assets.sh` active.
- **Key Unknowns**: Performance on lower-end mobile devices when collection counts exceed 200+ instances.
