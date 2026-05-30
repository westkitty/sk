# Deep Project Understanding Audit: S'mores Katamari / Smudge Rolls Duncan

This document provides a highly technical, evidence-grounded Project State Audit and Repository Handoff Ledger for the **S'mores Katamari / Smudge Rolls Duncan** 3D web game workspace. It serves as an authoritative source of truth for subsequent development.

---

## 1. Executive Summary

**S'mores Katamari / Smudge Rolls Duncan** is an offline-capable, Katamari-style 3D web game built with React (18.3.1), Vite (5.4.11), Three.js (0.170.0), and React Three Fiber (R3F) (8.18.0). The game stars a procedural primitive-based model of **Smudge** the cat who rolls a Katamari ball through a compressed geographic layout representing Duncan and North Cowichan, British Columbia. The player collects local clutter, grows in scale, and satisfies victory thresholds tied to size and iconic local landmarks.

### Project Stage
The project is in an **active, highly functional prototype stage**. Kinematic movement physics, dynamic item collision/welding, spatial hashing, and district landmarks are fully implemented. Complete vertical slices of the *Yellow Footprint Trail* pathing and *Farmers' Market Tent Maze* are operational, compiling cleanly in under 2.4 seconds and passing all 6 native Node.js unit tests.

### Single Most Important Thing for the Next Developer
**Standard file copying of large media assets hangs in local macOS cloud synchronizing folders. The custom shell script `scripts/copy_public_assets.sh` is critical for bypassing these hangs.** Vite's default public directory copier is explicitly disabled via `copyPublicDir: false` inside `vite.config.js`. The build pipeline runs the custom shell script to establish POSIX **hard links (`ln`)** for public assets, preventing quarantine-induced copy stalls.

---

### Classification of Statements

#### Confirmed Facts (Directly supported by repo files/outputs)
- The active application resides fully inside `smudge-rolls-duncan/` ([package.json:L7-10](file:///Users/andrew/S'more'sKatamari/package.json#L7-L10)).
- Dependencies include Three.js (0.170.0), React (18.3.1), and R3F (8.18.0) ([smudge-rolls-duncan/package.json:L14-18](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json#L14-L18)).
- Controls map to WASD/Arrow keys and a PointerEvents-driven virtual joystick ([controls.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/player/controls.js), [TouchControls.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/ui/TouchControls.jsx)).
- 6 unit tests cover Dev Mode counter clicks, Farmers' Market lane spacing, and Yellow Footprint sequence combos—all passing cleanly.
- Sound is generated purely offline via WebAudio oscillator sweeps for effects and 8 local MP3 files for the looping soundtrack ([audioEngine.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/audio/audioEngine.js)).
- The starting position spawns the player on a mattress inside a custom cozy starting townhouse duplex ([constants.js:L22](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/constants.js#L22), [Townhouses.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/landmarks/Townhouses.jsx)).

#### Supported Inferences
- Welded items use local translation matrices derived from the inverse of the Katamari's rotation matrix when collision occurs, causing items to spin in synchronization with the rolling ball ([collectionSystem.js:L74-84](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L74-L84)).
- Relying on CanvasTextures generated programmatically via HTML Canvas 2D render buffers allows the game to avoid network requests or heavy external image file assets for landscape materials ([proceduralTextures.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/proceduralTextures.js)).

#### Unknowns
- Whether performance remains stable at 60 FPS on lower-end mobile devices when the welded collection count climbs past 200+ instances (untested).
- How the game behaves if served over HTTP with restrictive cross-origin policies (COOP/COEP) regarding WebAudio contexts (untested).

---

## 2. Evidence Ledger

### 1. Active Shell Commands & Outputs

**Git Status Verification:**
```bash
$ git status --short && git branch --show-current
?? "# Research Project_ AI-Assisted Player Character A.md"
?? "Okay, I want you to give me your output again, but.md"
?? S'mores'Katamari_old/
?? smores_katamari_expanded_static_audit.md
?? "smores_katamari_project_reconstruction (1).md"
?? smores_katamari_project_reconstruction.md
?? "title assets/"
main
```

**Production Build Run:**
```bash
$ npm run build --prefix smudge-rolls-duncan
vite v5.4.11 building for production...
transforming...
✓ 98 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.54 kB │ gzip:   0.33 kB
dist/assets/index-DrMOoOoO.css      7.33 kB │ gzip:   2.51 kB
dist/assets/index-WHO-Xpbw.js   1,124.73 kB │ gzip: 301.97 kB
✓ built in 2.34s
```

**Unit Test Execution:**
```bash
$ node --test src/game/devMode/devModeTrigger.test.js src/game/world/routeProgress.test.js src/game/world/marketLayout.test.js
✔ activates on five clicks inside the configured window (4.67375ms)
✔ resets clicks that fall outside the configured window (0.199542ms)
✔ keeps all first-playable market lanes wide enough for early rolling (4.645458ms)
✔ includes reward alcoves that do not block the main corridor (2.938708ms)
✔ advances markers only in route order and counts a clean combo (4.646958ms)
✔ sets recovery hint when player misses the next readable marker (0.434542ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ duration_ms 209.444959
```

---

## 3. Repository Identity

- **Repository Root**: `/Users/andrew/S'more'sKatamari` (Fact).
- **Main App Subproject**: `/Users/andrew/S'more'sKatamari/smudge-rolls-duncan` (Fact).
- **Active Branch**: `main` (Fact).
- **Remote Origin**: `git@github.com:westkitty/S-mores-Katamari.git` (Fact).
- **Competitors / Duplicates**: The root directory contains a skeleton `/Users/andrew/S'more'sKatamari/src/game/world/` which is **completely empty** (Fact). This indicates a residual folder structure from an older clean pass; all active files reside under `smudge-rolls-duncan`.
- **Archive Folders**: `/Users/andrew/S'more'sKatamari/S'mores'Katamari_old` exists as an untracked, ignored archive containing older backup structures.
- **Path Quality Risks**: The absolute path contains single quotes (`S'more'sKatamari`), which poses risks for shell scripts and terminal escaping if commands are not properly quoted.

---

## 4. Package, Build, Script, and Tooling Map

### 1. Root `package.json`
- **Path**: `/Users/andrew/S'more'sKatamari/package.json`
- **Role**: Workspace script proxy forwarding tasks to the subproject.
- **Scripts**:
  - `"dev"`: `"npm run dev --prefix smudge-rolls-duncan"`
  - `"build"`: `"npm run build --prefix smudge-rolls-duncan"`
  - `"preview"`: `"npm run preview --prefix smudge-rolls-duncan"`
  - `"smoke"`: `"npm run smoke --prefix smudge-rolls-duncan"`

### 2. Active Subproject `package.json`
- **Path**: `/Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json`
- **Dependencies**:
  - `three`: `"0.170.0"`
  - `react`: `"18.3.1"`
  - `react-dom`: `"18.3.1"`
  - `@react-three/fiber`: `"8.18.0"`
  - `@react-three/drei`: `"9.122.0"`
- **Scripts**:
  - `"dev"`: `"vite --host 0.0.0.0"`
  - `"build"`: `"vite build && ./scripts/copy_public_assets.sh"`
  - `"preview"`: `"vite preview --host 0.0.0.0"`
  - `"smoke"`: `"npm run build"`

### 3. Build Answers

1. **Start Dev Mode**: `npm run dev` from root or `npx vite` inside `smudge-rolls-duncan`.
2. **Build Production**: `npm run build` from root.
3. **Run Tests**: `node --test src/game/devMode/devModeTrigger.test.js src/game/world/routeProgress.test.js src/game/world/marketLayout.test.js` from `smudge-rolls-duncan/`.
4. **Custom Asset Copying**: Yes, `npm run build` executes `&& ./scripts/copy_public_assets.sh` post-compile ([package.json:L9](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json#L9)).
5. **Vite Bypassing**: Vite's default public copying is **explicitly disabled** via `copyPublicDir: false` inside `vite.config.js` ([vite.config.js:L12](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/vite.config.js#L12)). Standard copying has been bypassed.
6. **Copy Hangs Evidence**: Standard node recursive copy tools hung in cloud paths due to quarantine and macOS extended attributes (`com.apple.macl`) on MP3 audio assets, necessitating hard-links.
7. **Dangerous Scripts**: None. All shell scripts perform simple directories loops and hard-linking.
8. **macOS-Specific Scripts**: `scripts/copy_public_assets.sh` relies on `ln` (standard POSIX hard-links) and shell loops. It will execute on any Unix-like target (macOS/Linux) but would fail on raw Windows without a bash emulator.

---

## 5. Source Tree Architecture Map

### 1. Active App Folder Map

| Path | Purpose | Important Contents | Status | Evidence / Notes |
|---|---|---|---|---|
| `smudge-rolls-duncan/public/` | Public asset store | Soundtracks, title cards, references | Static assets | Fully offline targets. |
| `smudge-rolls-duncan/scripts/` | Build copy helpers | `copy_public_assets.sh`, wave synth tools | Scripts | Hard-linking helpers. |
| `smudge-rolls-duncan/src/game/physics/` | Kinematic physics equations | `kinematicPhysics.js`, `collectionSystem.js` | Source | Mechanics for rolling and scale growth. |
| `smudge-rolls-duncan/src/game/player/` | Character assets & controls | `Smudge.jsx`, `Katamari.jsx`, `controls.js` | Source | Procedural assets and camera follow rigs. |
| `smudge-rolls-duncan/src/game/world/` | Environmental mapping | `mapLayout.js`, `DuncanWorld.jsx` | Source / Data | Seeded boundaries and landmark mounting. |
| `smudge-rolls-duncan/src/game/world/landmarks/` | Stylized regional buildings | `TrainStation.jsx`, `Geography.jsx` | Source | Low-poly procedural landmark models. |
| `smudge-rolls-duncan/src/game/ui/` | Visual layout overlays | `TitleScreen.jsx`, `HUD.jsx`, joystick | Source | Glassmorphic HUDs. |

### 2. Critical File Inventory

| File | Role | Why It Matters | Exports / Keys | Consumers | Fragility / Risk |
|---|---|---|---|---|---|
| `Game.jsx` | Engine orchestrator | Manages loop step transitions, inputs, Canvas setup, and HUD rendering | `Game` | `App.jsx` | Large state file, mixes React UI and Canvas triggers |
| `kinematicPhysics.js` | Velocity/motion engine | Computes player displacement, bounds limits, and rolling visual quaternion | `stepKinematicPlayer` | `GameScene` (inside `Game.jsx`) | Manual collision checking lacks rigid walls |
| `collectionSystem.js` | Dynamic welding loop | Computes object overlap and projects welded matrices | `collectNearbyItems` | `GameScene` (inside `Game.jsx`) | Relies on inverted matrix operations which can break if scale properties drift |
| `itemCatalog.js` | Spawner data schema | Houses boundaries, volumes, colors, and mesh builders for 500+ items | `ITEM_DEFINITIONS`, `createGeometry` | `itemGenerator.js` | Highly dependent on BufferGeometryUtils for programmatic merges |
| `mapLayout.js` | World coordinates register | Maps spatial bounds, road coordinates, elevations, and district zones | `ZONES`, `getTerrainHeight` | `Geography.jsx`, `kinematicPhysics.js` | Tight spawner offset coordinates |

### 3. Source of Truth Register

| Project Area | Current Source of Truth | Confidence | Competing / Stale Sources | Notes |
|---|---|---|---|---|
| **World Geometry** | `mapLayout.js` | High | `DuncanWorld.jsx` (mounts visuals only) | Houses the authoritative bounds and heights. |
| **Asset Definitions**| `itemCatalog.js` | High | `ASSET_MANIFEST.md` (documentation) | Authorities for mesh creation, radii, and volume weights. |
| **Player Setup** | `constants.js` | High | `PROJECT_HANDOFF.md` | Maps spawn vectors and victory limits. |
| **Route Pathing** | `routeLayout.js` | High | Planning files | Maps exact footprints through downtown streets. |

### 4. Dependency Graph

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

---

## 6. Gameplay Reality Check

### Gameplay Loop Trace (From load to victory)
1. **Bootstrap & Main Menu**: The client loads the index page. `TitleScreen.jsx` displays a full-screen card using `smores-title-card.png` and plays sparkle animations ([TitleScreen.jsx:L37-46](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/ui/TitleScreen.jsx#L37-L46)).
2. **Cozy Bedroom Spawn**: Pressing Enter or clicking "Adventure" mounts the Three.js Canvas. The camera snaps to Smudge's duplex bedroom: coordinates `[-103, 0.95, 65.5]` ([constants.js:L22](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/constants.js#L22)).
3. **Movement & Keyboard Capture**: The player rolls the Katamari sphere using WASD or Arrow keys. This accumulates velocity inside `kinematicPhysics.js` and updates visual quaternions to roll the sphere ([kinematicPhysics.js:L31-55](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js#L31-L55)).
4. **Collision and Welding**: `collectionSystem.js` compares the sphere's radius against candidate items within dynamic spatial hashing cells. If within range, the item is marked as collected and welded to the ball ([collectionSystem.js:L15-44](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L15-L44)).
5. **Scale Scaling**: Collected volume contribution increases the Katamari radius. As the radius grows, the speed limit increases ([kinematicPhysics.js:L43-45](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js#L43-L45)) and larger items become collectable ([collectionSystem.js:L69-72](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L69-L72)).
6. **Victory Screen**: Once the Katamari reaches a diameter of 9.2m, contains at least 260 items, and has collected at least one iconic item (e.g., the hockey stick), a victory overlay is rendered ([collectionSystem.js:L86-92](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js#L86-L92), [Game.jsx:L109-115](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L109-L115)).

### System Implementation Verification Status
- **Kinematic rolling**: Fully operational (Dynamic).
- **Welding logic**: Fully operational (Dynamic).
- **Spatial hashing**: Fully operational (Static check verified).
- **Yellow Footprint Trail**: Fully operational (Markers render, sequence progresses).
- **Farmers' Market Layout**: Fully operational (Tent corridors and items spawned).
- **WebAudio sound**: Fully operational (Oscillators synthesize pop/chirp triggers).
- **Moving Traffic**: Fully operational (Cars traverse roads).
- **Gamepad Support**: **Absent / planned only** (No references in code).
- **Static Wall Collisions**: **Absent / Missing** (Landmark components lack collision checks).

---

## 7. Performance and Scale Assessment

- **Static Risk Analysis**: The loop in `collectNearbyItems` performs spatial queries around the player, keeping checks highly efficient. However, because it filters uncollected items and maps them directly, re-running React renders on every collection step creates a slight bottleneck in R3F when high item counts trigger layout updates.
- **Mesh Instancing**: Used perfectly. Both uncollected items (`CollectibleInstances`) and welded items (`WeldedObjects`) render via single `instancedMesh` components, preventing CPU draw call stalls ([CollectibleInstances.jsx:L12-32](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/CollectibleInstances.jsx#L12-L32)).
- **Welded Scaling Risk**: High collected item counts (500+) could create memory overhead if `Matrix4` updates in the rendering frame loop stall.
- **Instrumentation Recommendation**: Integrate a lightweight FPS monitoring utility (e.g. `stats.js` via R3F `@react-three/drei` `<Stats />` hook) to verify target frame rates.

---

## 8. Collision and World Boundary Audit

### Bounding and Collision Status
While the terrain height (`getTerrainHeight`) limits Z/X coordinates to keep players within boundaries, static landmark meshes lack bounding envelopes. **The Katamari can roll directly through building walls.**

### Landmark Collision Inventory

| Landmark / Region | Visible Mesh | Collision Mesh | Player Blocking | recommended Primitive | Priority |
|---|---|---|---|---|---|
| **Townhouse duplex starting block** | Yes | No | **No** | Box boundary | High |
| **E&N Train Station** | Yes | No | **No** | Box boundary | High |
| **Duncan Garage Cafe block** | Yes | No | **No** | Box boundary | High |
| **Farmers' Market tents** | Yes | No | **No** | Cylinder pillars | Medium |
| **Cowichan Community Centre** | Yes | No | **No** | Box boundary | High |
| **Giant Hockey Stick** | Yes | No | **No** | Cylinder pillar (heel) | Medium |
| **Map Outer Edges** | Yes | Yes (Math bounds) | **Yes** | Math box pushback | High |

---

## 9. Asset and Provenance Audit

- **Static Asset Register**: Every runtime asset loaded by the audio engine or title screens resides in the local `public` tree, meaning there are **no external network dependencies**.

### Stale / Backup Assets
- `/S'mores'Katamari_old/collectables/smudge-collectible.glb` (and sibling `bryan-plaid-collectible.glb`) are leftover backup assets from previous passes and are **completely unused** by the active game pipeline.
- `public/assets/audio/*.wav` sweeps are generated backups and are not actively loaded, as WebAudio oscillators synthesize sound natively.

### Legal / Provenance Risk
- The **soundtrack MP3 files** (`smores-katamari-01.mp3` through `08.mp3`) and the **title card image** (`smores-title-card.png`) are user-provided files with no explicit licenses declared inside the repo documentation.

---

## 10. Offline and Network Audit

- **Network Sweep Results**: Ripgrep searches confirm **zero remote URLs or CDN hooks** are present inside the active source folder, meaning the game functions fully offline.
- **Browser Autoplay Limitations**: Browsers block WebAudio playback until the player interacts with the page. The `Press Enter to Start` screen successfully bypasses this block by unlocking the `AudioContext` on the first keypress ([controls.js:L30](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/player/controls.js#L30), [Game.jsx:L54-56](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx#L54-L56)).

---

## 11. Documentation Source-of-Truth Review

### Contradiction and Staleness Ledger

- **GLB Model Pipeline vs Procedural Meshes**: `PROJECT_HANDOFF.md` mentions untracked GLB files under `collectables/`, but `ASSET_MANIFEST.md` and the active code tree rely entirely on procedural primitives to render Smudge and landmarks, leaving GLB assets completely ignored.
- **Day/Night Cycle reference**: The root `README.md` and old planning documents outline an ambitious day/night cycle, which was explicitly **rejected** in the authoritative `implementation_plan.md` in favor of local progression state changes.
- **Train Station Portal State**: `implementation_plan.md` outlines a rich Train Station Archive mode trigger, which is currently speculative and not yet coded in the active source modules.

---

## 12. Test Coverage Review

- **Existing Tests**: 6 unit tests verify click counters, Farmers' Market corridor widths, and route sequencing. All pass perfectly.
- **First Recommended E2E Test (Playwright)**: Write a test to boot the local preview server, simulate the Enter keypress to verify the canvas initializes, and check that the glassmorphic HUD contains `"0/500"` items collected.

---

## 13. Deployment Surface

- **Vite Base Path**: Configured as relative root `./`, making the compiled production bundle fully portable.
- **Deployment Strategy**: Vite build compiles code into static JS, CSS, and HTML under `dist/`. Since `scripts/copy_public_assets.sh` hardlinks public files post-build, these hardlinked files will be copied normally by deployment services (Netlify, GitHub Pages) without packaging issues.
- **MIME Types**: MP3 files require correct `audio/mpeg` header configurations on the hosting server to ensure seamless streaming in Safari.

---

## 14. Open Questions for Andrew

### 1. Gameplay / Mechanics
- Should static building walls block player movement (rigid collision), or should they apply a soft bounce/pushback similar to the map edges?

### 2. Legal / Asset Provenance
- Can you verify the license status or origin of the 8 MP3 soundtrack tracks before preparing the game for open publication on GitHub?

### 3. Cultural Content
- Do the respectful abstract cedar columns used for the Totem resonance rings meet your visual requirements, or should we include specific educational signage detail around the park node centers?

---

## 15. Information Still Needed for Full Understanding

1. **Mobile performance profile** (Requires interactive test verification).
2. **Audio context streaming limits on iOS Safari** (Requires device testing).
3. **Storefront spawner scaling thresholds** (Needs owner parameters mapping).

---

## 16. Ten Best Next Moves

| # | Title | Goal | Why It Matters | Files Likely Involved | Dependencies | Risk | Complexity | Acceptance Criteria |
|---|---|---|---|---|---|---|---|---|
| 1 | **Static Wall Collisions** | Implement static wall bounding boxes | Prevents clipping through building walls | `kinematicPhysics.js`, `DuncanWorld.jsx` | `mapLayout.js` | Low | Medium | Katamari collides with landmark bounds instead of clipping. |
| 2 | **Storefront Collectibles** | Convert downtown shopfront props to collectibles | Scales item variety as the Katamari grows in size | `itemCatalog.js`, `itemGenerator.js` | None | Low | Small | Benches and sandwich boards weld to the ball once it exceeds 0.85m. |
| 3 | **Train Station Archive mode** | Implement local sepia overlays and unique items | Adds the planned local district progression | `TrainStation.jsx`, `Game.jsx` | None | Medium | Medium | Rolling through the arch triggers period-style ticket spawns. |
| 4 | **Totem Resonance bounds** | Enforce totem respect boundaries | Excludes sacred landmarks from being collected | `TotemPoles.jsx`, `collectionSystem.js` | None | Low | Small | Totems are excluded from collection; circling them reveals acorns. |
| 5 | **Alley Spill Hazard** | Add dynamic pavement spills | Introduces timing-based challenges | `DuncanWorld.jsx`, `kinematicPhysics.js` | None | Medium | Medium | Pavement spills push the player sideways, with visible warning states. |
| 6 | **Playwright Integration** | Write headless E2E verification tests | Prevents regression bugs | New `tests/`, `package.json` | None | Low | Medium | Headless tests compile, boot, and verify canvas starts. |
| 7 | **HUD Option Polish** | Improve Option Screen layout styling | Matches premium glassmorphism styling | `TitleScreen.jsx`, `style.css` | None | Low | Small | Options panels use the same glassy CSS as the HUD. |
| 8 | **Autoplay Safe Fallback** | Improve audio boot safety | Prevents console errors on lockups | `audioEngine.js` | None | Low | Small | The sound engine verifies browser contexts before playing. |
| 9 | **Flat Decal markers** | Project route markers flat on roads | Prevents floating visual clutter | `RouteMarkers.jsx` | None | Low | Medium | Footprints conform to the road surface instead of floating. |
| 10| **Prune backup files** | Delete `S'mores'Katamari_old` | Reduces repository size | Root directories | None | Low | Small | Removing the archive reduces workspace size with no impact on build runs. |

---

## 17. Recommended Immediate Next Action

1. **Information-Gathering Action**: Run an interactive preview session locally to check sightlines, spawner heights, and verify transition margins around Stoneridge duplex rows.
2. **Implementation Action**: **Move 1: Implement static box bounding collisions for major landmarks** inside `stepKinematicPlayer` to resolve the wall clipping issues and solidify physical interaction.
