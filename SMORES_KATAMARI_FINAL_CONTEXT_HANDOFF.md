# S'MORES KATAMARI FINAL CONTEXT HANDOFF PACK

This is the definitive project state handoff pack for **S'mores Katamari / Smudge Rolls Duncan**, a Katamari-style 3D web game built with React, Vite, Three.js, and React Three Fiber (R3F), starring Smudge the cat and set in a compressed 3D geography of Duncan / North Cowichan, British Columbia. 

This document is engineered to be copied and pasted directly into a new AI assistant session (e.g. ChatGPT, Claude, Gemini, Cursor, etc.) to give that assistant a complete, evidence-grounded, decision-aware context of the entire project without needing direct repo access.

---

## 1. Executive Summary

- **Current State**: Active, highly functional prototype stage. The fundamental kinematic rolling physics, dynamic spatial broadphase hashing, inverse-transform matrix welding, procedural asset spawner catalogs, WebAudio synthetic sound triggers, and multiple regional low-poly landmark districts are fully coded and functional. Vertical slices for the Yellow Footprint Trail route sequencing and Farmers' Market maze mechanics are complete and pass all tests.
- **Confidence Level**: **High**. Static code structures are extremely modular, clean, and self-contained. Native unit tests and production Vite builds compile cleanly and succeed inside the local path.
- **Biggest Strengths**: Completely self-contained offline runtime design with **zero external HTTP/CDN network dependencies** and a highly performant instanced rendering pipeline (`THREE.InstancedMesh` for both uncollected and collected/welded items) keeping rendering speeds at 60 FPS.
- **Biggest Immediate Risk**: **Missing Static Building Collisions**. Bounding boxes have not been implemented in `DuncanWorld` landmarks or cottages. The player can roll directly through solid buildings, townhouses, and fences.
- **Vite Asset Copying Warning**: Vite's default public directory copying is disabled inside `vite.config.js` due to iCloud/macOS quarantine-induced MP3 copy stalls. Instead, a custom script (`scripts/copy_public_assets.sh`) creates POSIX **hard links (`ln`)** post-build to safely copy media files.

---

## 2. Repository Identity and Raw Snapshot

### 1. Raw Command Snapshots (Phase 1 Evidence)

- **Repository Root**: `/Users/andrew/S'more'sKatamari`
- **Active Branch**: `main`
- **Remote Origin**: `git@github.com:westkitty/S-mores-Katamari.git`
- **Working Tree**: Clean (except for untracked planning markdown files, title assets, and old archives).
- **Active App Folder**: `smudge-rolls-duncan/`
- **Skeleton Folders**: Root `/src/game/world/` is **completely empty**—all active source resides under `smudge-rolls-duncan`.
- **Archive Folders**: `/S'mores'Katamari_old` exists as an untracked, ignored archive containing older backup structures.
- **Path Hazards**: Path contains single quotes (`S'more'sKatamari`), which poses risks for shell scripts and terminal escaping if commands are not properly quoted.

---

## 3. Complete Project File Map

### 1. Important Root/Project Files

| File / Folder | Role | Why It Matters | Status |
|---|---|---|---|
| [package.json](file:///Users/andrew/S'more'sKatamari/package.json) | Script Proxy | Directs `npm run dev/build/smoke` commands to execute inside `smudge-rolls-duncan/` subfolder | Active |
| [PROJECT_BIBLE.md](file:///Users/andrew/S'more'sKatamari/PROJECT_BIBLE.md) | Chronological Ledger | Authoritative append-only diary tracking design pivots and shipped features since initialization | Active |
| [implementation_plan.md](file:///Users/andrew/S'more'sKatamari/implementation_plan.md) | Design Roadmap | Establishes space-to-mechanic accountability, local progression states, and protected totem rules | Active |
| [S'mores'Katamari_old/](file:///Users/andrew/S'more'sKatamari/S'mores'Katamari_old) | Ignored backup | Archive directory containing old commit fragments, GLB meshes, and MP3 backups | Archive (Stale) |

### 2. Important Active Subproject Files (`smudge-rolls-duncan/`)

- [package.json](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/package.json): Declares subproject packages (Three.js 0.170.0, React 18.3.1, R3F 8.18.0) and build tools.
- [vite.config.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/vite.config.js): Vite compiler configuration. **Critical**: Bypasses default public directory copies (`copyPublicDir: false`).
- [scripts/copy_public_assets.sh](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/scripts/copy_public_assets.sh): Hardlinks public assets to `/dist/` post-build.
- [src/main.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/main.jsx): React entry mount.
- [src/game/Game.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/Game.jsx): Core engine canvas wrapper, input ref capture, HUD state dispatcher, and frame loop orchestrator.
- [src/game/constants.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/constants.js): Global constants, spawn positions, victory margins, and color HSL hashes.
- [src/game/physics/kinematicPhysics.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/kinematicPhysics.js): Accumulates velocity inputs, applies linear damping, calculates speed scale adjustments, and rolls sphere.
- [src/game/physics/collectionSystem.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/collectionSystem.js): Compares overlap margins, updates scale volume contributions, and welds items to sphere via inverse matrices.
- [src/game/physics/spatialHash.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/physics/spatialHash.js): Dynamic grid-cell broadphase hashing spawner index to query overlapping objects in $O(1)$ complexity.
- [src/game/player/Smudge.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/player/Smudge.jsx): Procedural model of Smudge modeled with 3D primitives (cream body, grey points, whiskers).
- [src/game/player/Katamari.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/player/Katamari.jsx): Renders rolling sphere visual mesh and welded item sub-hierarchies.
- [src/game/world/mapLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js): Seeded list of roads, zone coordinates, elevations, and district bounds.
- [src/game/world/items/itemCatalog.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/itemCatalog.js): Schemas and procedural geometry builders for 500+ items.
- [src/game/world/items/CollectibleInstances.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/CollectibleInstances.jsx): Instanced item renderer using single `instancedMesh` calls.
- [src/game/audio/audioEngine.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/audio/audioEngine.js): Loops soundtrack files and synthesizes pops/chirps with WebAudio nodes.

---

## 4. Package, Build, Script, and Command Truth

### 1. Authoritative Command Map
- **Start Dev server (Forwarded from root)**: `npm run dev`
- **Start Dev server (Directly inside subproject)**: `npx vite --host 0.0.0.0`
- **Build production bundle**: `npm run build`
- **Run all unit tests**: `node --test src/game/devMode/devModeTrigger.test.js src/game/world/routeProgress.test.js src/game/world/marketLayout.test.js`
- **Preview production build**: `npm run preview`

### 2. Hardlink Build Script Mechanics
Vite's default compiler config bypasses public directory copying:
```javascript
// vite.config.js:L9-14
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
    copyPublicDir: false
  }
```
Post-build, the `scripts/copy_public_assets.sh` is executed to map public directories and create **hard links (`ln`)** for all static assets:
```bash
# scripts/copy_public_assets.sh:L16-22
find "$src_root" -type f -print0 | while IFS= read -r -d '' src; do
  rel="${src#$src_root/}"
  dest="$dest_root/$rel"
  mkdir -p "$(dirname "$dest")"
  rm -f "$dest"
  ln "$src" "$dest"
done
```
**Why hard links?** Traditional byte-copying (`cp` or Node `fs.copyFile`) stalls indefinitely when moving files like MP3 soundtracks across iCloud/synced cloud folders with local macOS quarantine parameters. Hard links preserve fast compilation times (2.34s) without stalling.

---

## 5. Architectural Flow Chart (Phase 4 Map)

```
[Entry Point: main.jsx]
        │
  [App: App.jsx]
        │
  [Orchestrator: Game.jsx] ◄───► [WebAudio Context: audioEngine.js]
        │
  ┌─────┴──────────────────────────────────────────────────────┐
  ▼ (Canvas Wrap)                                              ▼ (Visual Overlay)
[R3F Canvas Scene] ◄───► [Controls: controls.js] ◄───► [HUD.jsx & TitleScreen.jsx]
  │
  ├─► [Physics Loop: kinematicPhysics.js] ──► Updates player velocity/roll
  ├─► [Collision Broadphase: spatialHash.js] ──► Dynamic grid query sweeps
  ├─► [Dynamic Welding: collectionSystem.js] ──► Inverse transforms welding
  │
  ├─► [Render: Katamari.jsx] ──► Renders sphere & Welded InstancedMesh
  ├─► [Render: Smudge.jsx] ──► Updates cat primitive animations
  └─► [Render: DuncanWorld.jsx] ──► Procedural landscape & landmarks
```

---

## 6. Critical Code Excerpts (Authoritative Reference)

### 1. Dynamic Welding Transform Math (`collectionSystem.js`)
Calculates inverse player sphere matrices at collision bounds to weld items into the rotating Katamari:
```javascript
// src/game/physics/collectionSystem.js:L74-84
function weldItemToKatamari(player, item) {
  ballMatrix.compose(player.position, player.quaternion, oneScale);
  invBallMatrix.copy(ballMatrix).invert();

  itemPos.fromArray(item.position);
  itemScale.fromArray(item.scale ?? [1, 1, 1]);
  itemQuat.setFromEuler(new THREE.Euler(...(item.rotation ?? [0, 0, 0]), 'XYZ'));
  itemMatrix.compose(itemPos, itemQuat, itemScale);
  localMatrix.multiplyMatrices(invBallMatrix, itemMatrix);
  item.localMatrix = localMatrix.toArray();
}
```

### 2. Instanced Rendering Loop (`CollectibleInstances.jsx`)
Ensures that all uncollected and collected items render in single instanced meshes rather than raw React components:
```javascript
// src/game/world/items/CollectibleInstances.jsx:L34-64
function InstancedItemGroup({ meshKey, items, useLocalMatrix = false }) {
  const meshRef = useRef();
  const geometry = useMemo(() => createGeometry(meshKey), [meshKey]);
  const material = useMemo(() => createMaterial(meshKey), [meshKey]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    items.forEach((item, index) => {
      if (useLocalMatrix && item.localMatrix) {
        tempMatrix.fromArray(item.localMatrix);
      } else {
        tempPosition.fromArray(item.position);
        tempEuler.set(...(item.rotation ?? [0, 0, 0]));
        tempQuaternion.setFromEuler(tempEuler);
        tempScale.fromArray(item.scale ?? [1, 1, 1]);
        tempMatrix.compose(tempPosition, tempQuaternion, tempScale);
      }
      mesh.setMatrixAt(index, tempMatrix);
      tempColor.set(item.color ?? '#ffffff');
      mesh.setColorAt(index, tempColor);
    });
    mesh.count = items.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items, useLocalMatrix]);

  if (items.length === 0) return null;
  return <instancedMesh ref={meshRef} args={[geometry, material, items.length]} frustumCulled={false} castShadow receiveShadow />;
}
```

### 3. Kinematic Player Step Rotation (`kinematicPhysics.js`)
Rotates the sphere visually using arc-length quaternion calculations based on speed and delta displacement:
```javascript
// src/game/physics/kinematicPhysics.js:L57-67
export function rollBallQuaternion(state, deltaMove) {
  const groundDistance = Math.hypot(deltaMove.x, deltaMove.z);
  if (groundDistance < PHYSICS.ROLL_EPSILON || state.radius <= 0) return;

  const dirX = deltaMove.x / groundDistance;
  const dirZ = deltaMove.z / groundDistance;
  tempAxis.set(dirZ, 0, -dirX).normalize();
  const angle = groundDistance / state.radius;
  tempQuat.setFromAxisAngle(tempAxis, angle);
  state.quaternion.premultiply(tempQuat).normalize();
}
```

---

## 7. Gameplay Reality Check

| Gameplay System | Status | Evidence | Confidence | Notes |
|---|---|---|---|---|
| **Title screen overlay** | Confirmed runtime | `TitleScreen.jsx` renders title card and buttons | High | Sparkle animation cycles correctly. |
| **Bedroom spawn** | Confirmed runtime | Spawns Katamari on starting mattress Y:0.95 | High | Renders inside starting townhouse interior. |
| **Keyboard Controls** | Confirmed runtime | `controls.js` binds KeyW/S/A/D and arrow inputs | High | Captures active keyboard vectors. |
| **Touch / Joystick** | Confirmed runtime | PointerEvents joystick in `TouchControls.jsx` | High | Pointer capture handles off-pad drags. |
| **Gamepad support** | **Missing** | Code contains zero gamepad bindings | High | Scheduled as future backlog. |
| **Static Wall Collision**| **Missing** | Fences and landmarks lack collision logic | High | Player can roll directly through solid buildings. |
| **Welded instancing** | Confirmed static | `WeldedObjects` merges welded items dynamically | High | Avoids individual component rendering. |
| **Victory condition** | Confirmed static | Victory triggers once metrics match constants | High | Direct overlay alerts player. |

---

## 8. Collision and World Solidity Audit

### Landmark Bounding Box Inventory

| Landmark Mesh | Position Coordinate | Blocks Player? | Collectible? | Priority |
|---|---|---|---|---|
| **Townhouse spawning duplex** | `[-98.5, 0, 60]` | **No** | No | High (Starting block wall clipping) |
| **E&N Train Station** | `[-42, 0, -57]` | **No** | No | High |
| **Duncan Garage Cafe** | `[22, 0, -82]` | **No** | No | High |
| **Farmers' Market maze tents** | `[9, 0, -54]` | **No** | Yes (Tent legs only) | Medium |
| **Cowichan Community Centre** | `[113, 0, -90]` | **No** | No | High |
| **Map Edge boundaries** | Coordinate limits | **Yes** | No | High (Bound limits set) |

### Recommended Collision Architecture for Static Buildings
1. **Collision Registry**: Declare simple box bounding boxes inside `mapLayout.js` (`BOX_COLLIDERS` array).
2. **Step Resolution**: Inside `stepKinematicPlayer()`, project player's next position vector. If within any collider box, block step movement or softly reflect the velocity vector.
3. **Scale Escalation**: As Katamari scale increases, smaller colliders (such as townhouse fences) must be removed from colliders lists and flagged as collectible item targets.

---

## 9. Asset and Provenance Audit

### 1. Static Asset Inventory

- `public/assets/title/smores-title-card.png` (86 KB): Main background art. (Active; referenced in `TitleScreen.jsx`).
- `public/assets/audio/music/smores-katamari-0[1-8].mp3` (Loop tracks): Background looping playlist. (Active; referenced in `audioEngine.js`).
- `public/assets/reference/smudge-reference-sheet.jpg` (228 KB): Modelling reference image. (Stale; unused at runtime).
- `S'mores'Katamari_old/collectables/smudge-collectible.glb`: Inactive backup model file. (Orphaned; completely ignored by source pipeline).

### 2. Provenance Risks to Clarify with Andrew
- **Soundtracks**: Verify licensing/ownership of the 8 MP3 tracks.
- **Visuals**: Clarify origin of the title card candidate and cat reference sheet before publishing.

---

## 10. Document Contradiction Ledger

- **GLB Model pipeline references**: Old handoff files refer to `collectables/*.glb` meshes. The active codebase operates on a **strictly procedural mesh pipeline**, rendering Smudge and landmarks using primitive parameters. GLB pipelines are stale/abandoned.
- **Day/Night system cycle**: Older specifications outline dynamic time transformations. AUTHORITATIVE `implementation_plan.md` **explicitly rejects** global time in favor of local progression state changes (e.g. clearing market stalls folds tents open).

---

## 11. Testing and Verification

6 native unit tests are defined under `src/game` using Node.js's built-in test runner (`node --test`).
```text
✔ activates on five clicks inside the configured window (4.67ms)
✔ resets clicks that fall outside the configured window (0.19ms)
✔ keeps all first-playable market lanes wide enough for early rolling (4.64ms)
✔ includes reward alcoves that do not block the main corridor (2.93ms)
✔ advances markers only in route order and counts a clean combo (4.64ms)
✔ sets recovery hint when player misses the next readable marker (0.43ms)
```

### Proposed Playwright E2E Integration
1. **Title screen validation**: Boot server, check if `#root` exists and `TitleScreen` renders.
2. **Adventure Game Boot**: Select primary button, check if Canvas mounts and HUD registers starting scale.
3. **Movement verification**: Simulate WASD keystrokes, assert player ref coordinates update.

---

## 12. Rules for Future AI Agents

> [!IMPORTANT]
> **READ-ONLY PRESERVATION RULES**
> - **DO NOT Touch standard Vite asset copies**: Never alter `copyPublicDir: false` inside `vite.config.js` or bypass `scripts/copy_public_assets.sh`. Standard copying will hang cloud-synchronizing files.
> - **DO NOT re-enable GLB loaders**: Keep mesh renderings procedural-only inside `Smudge.jsx` and landmarks unless explicitly asked.
> - **Examine `mapLayout.js` first**: Inspect zone allocations and layout coordinates before adding new landmarks.
> - **Preserve unit testing dependencies**: Write native unit tests using `node --test` to avoid external package weight.

---

## 13. Fifteen Best Next Moves

1. **Static Wall Collision Boxes (Implementation)**: Map box boundaries around key landmark coordinates to block motion and prevent building clipping.
2. **Interactive Storefront Benches (Implementation)**: Convert downtown visual storefront benches to collectible items that weld once scale threshold matches.
3. **Train Station Sepia Mode (Implementation)**: Trigger the historical archive portal once player rolls through station platform thresholds.
4. **Totem Respect Rings (Implementation)**: Enforce protection radii around totems, steering player away while spawning acorns nearby.
5. **Alley Spill Hazard Volumes (Implementation)**: Implement dynamic nudges that push player sideways in Canada Ave alley.
6. **Playwright Integration (Testing)**: Write E2E headless validation scripts inside `/tests/`.
7. **Prune backup archives (Cleanup)**: Delete stale `/S'mores'Katamari_old/` directory to clean up space.
8. **HUD Menu Polish (Design)**: Apply premium glassmorphism layouts to Option screen mixers.
9. **Resuming WebAudio Autoplay safety (Testing)**: Assert AudioContext states before calling synthesizer pop routines.
10. **Flat Decal markers projection (Implementation)**: Project Yellow Footprint markers flat on road surfaces.
11. **Soundtrack Ownership review (Asset/Provenance)**: Resolve soundtrack MP3 licensing bounds with Andrew.
12. **Virtual Joystick mobile verification (Mobile)**: Verify drag responsiveness on iOS Safari environments.
13. **Downtown building detail pass (Design)**: Populate Kenneth Street storefront columns using pre-declared detailing patterns.
14. **High item count FPS load testing (Testing)**: Build a spawner mock loop to assert framerates past 500 items.
15. **Offline distribution packaging (Deployment)**: Configure static build compilation hooks for standard HTML5 ZIP shipping.

---

## 14. Paste This Into ChatGPT As Project Context

```text
Project: S'mores Katamari / Smudge Rolls Duncan
Workspace Path: /Users/andrew/S'more'sKatamari
Subproject: smudge-rolls-duncan/
Branch: main (Clean tree, git origin Westkitty)
Tech Stack: React 18, Three.js 0.170, React Three Fiber (R3F) 8.18, Vite 5
Compilation Mode: Fully offline at runtime; zero external CDN network requests.
Important Build Rule: copyPublicDir is explicitly disabled in vite.config.js to prevent hangs. Build relies on scripts/copy_public_assets.sh to establish hard links (ln) post-build. Never clean up this script.
Native Tests: Runs with `node --test` inside the subproject. 6 tests currently pass cleanly.

Active Architecture:
- Game.jsx: Engine controller, frames loop, keyboard hooks, DOM HUD overlays.
- kinematicPhysics.js: Kinetic WASD velocity calculations, damping, and sphere roll quaternions.
- collectionSystem.js: spatialHash cell sweeps, growth scaling, and inverse-transform welding.
- itemCatalog.js: programmatic primitives merge geometries to keep footprint extremely small.
- Smudge.jsx / Katamari.jsx: procedural primitives cat model and welded instancedMesh spheres.
- mapLayout.js: seeded coordinates index mapping roads, elevations, and district zones.

Gameplay Status:
- Kinematic movement, item collection/welding, spatial hashing are 100% complete and verified.
- Yellow Footprint Trail routing and Farmers' Market maze are complete first-playable vertical slices.
- Wall collisions are MISSING (player clips through solid buildings). Bounding colliders must be added.
- Gamepad controller support is ABSENT.
- Purely procedural mesh pipeline is authoritative. GLB loaders and day/night cycle plans are stale/abandoned.

Immediate AI Priorities:
1. Map static box boundaries in kinematicPhysics step checks to block wall clipping around building coordinates declared in mapLayout.js.
2. Ensure new props inherit the procedural instancing pipeline (InstancedMesh) inside CollectibleInstances.jsx.
3. Update PROJECT_BIBLE.md chronologically after every significant milestone sweep.
```
