# S'MORES KATAMARI SATELLITE MAP RECONSTRUCTION PLAN

This document provides a highly detailed, evidence-grounded geographic analysis, map fidelity audit, and concrete coordinate reconstruction blueprint for aligning the **S'mores Katamari / Smudge Rolls Duncan** 3D game level with a real-world satellite/geographic map of Duncan and North Cowichan, British Columbia.

---

## 1. Executive Summary

- **Current State**: The in-game environment coordinates declared in `mapLayout.js` form a **thematically stylized and highly compressed layout**, rather than a geographically accurate one-to-one replica. Key landmarks—such as the Cowichan Community Centre (`[113, 0, -90]`), E&N train station (`[-42, 0, -57]`), and the residential spawn townhouse duplex (`[-98.5, 0, 60]`)—are positioned based on gameplay pacing and layout flow. 
- **The Reconstruction Mission**: To transform this stylized map into a **geographically grounded, near one-to-one map representation** using a real satellite coordinate system, without breaking active gameplay components.
- **Why Collisions Must Wait**: Bounding box colliders are mathematically anchored to physical coordinates. If collision blocks are coded now based on the stylized layout, they will all break and need complete rewrites once the map's geometry is reconstructed. **Map stability must precede static collision box placement.**
- **Recommendation**: Discard manual coordinate styling. Adopt a unified Mercator (EPSG:3857) local projection centered at City Square (`[0, 0, 0]`) to translate real latitudes/longitudes directly into Three.js units, while selectively cropping or compressing distance vectors to keep Smudge's rolls highly engaging.

---

## 2. Why Collisions Should Wait Until Map Reconstruction is Planned

Implementing static collision boxes is a time-intensive process requiring pixel-perfect bounds alignments. 
1. **Coordinate Rupture**: If we code collision meshes around the current stylized E&N station (`[-42, 0, -57]`) or the Duplex (`[-98.5, 0, 60]`), all of these coordinates will immediately break when these assets are moved to their true satellite positions.
2. **Spatiotemporal Snags**: A change in road layouts alters entry approach angles and lane widths. A collision volume that is safe in a wide stylized road could easily create a game-blocking collision trap in a narrower, geographically accurate street block.
3. **Double Work Prevention**: Engineering static collisions is a **downstream phase**. Stable geography is the **upstream dependency**. We must lock down the physical layout before locking down its constraints.

---

## 3. Current Map Source-of-Truth Files
- [mapLayout.js](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js): Authoritative source of bounds, road segments, zone size dimensions, and landmark placement arrays.
- [DuncanWorld.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/DuncanWorld.jsx): Parent environment manager that mounts landmarks, roads, and foliage.
- [Geography.jsx](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/landmarks/Geography.jsx): Renders 3D valley floors, Somenos Marsh Basins, and Cowichan River channel heights.

---

## 4. Current Map Dependency Audit

Rebuilding the coordinates in `mapLayout.js` will immediately cascade across the following active subsystems:

- **Spawners (`itemGenerator.js`)**: Scatter algorithms rely on zone center coordinate boundaries ([itemGenerator.js:L41-84](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/itemGenerator.js#L41-L84)). A change in zone size forces scatters outside boundaries or clusters them into lakes.
- **Yellow Footprint Trail (`routeLayout.js`)**: Marker points sit directly on stylized road vectors ([routeLayout.js:L7-19](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/routeLayout.js#L7-L19)). Rebuilding roads breaks the path flow, leaving footprints floating on grass.
- **Farmers' Market (`marketLayout.js`)**: Table rows and tent meshes are placed at absolute positions near Canada Ave ([marketLayout.js:L3-9](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/marketLayout.js#L3-L9)). Shifting downtown requires rebuilding the market's internal maze layout.
- **Player Spawn (`constants.js`)**: Starting mattress coordinates (`[-103, 0.95, 65.5]`) must align perfectly with the bedroom floor inside `SmudgesHouse.jsx` (`[-98.5, 0, 60]`) ([constants.js:L22](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/constants.js#L22), [itemGenerator.js:L87](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/items/itemGenerator.js#L87)).

---

## 5. Real-World Anchor Audit

The codebase pre-declares several real-world anchor coordinates inside `REAL_WORLD_ANCHORS` ([mapLayout.js:L3-34](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js#L3-L34)). 
- **Downtown Center**: lat `48.7775`, lon `-123.6998`
- **6030 Stoneridge Road**: lat `48.7928`, lon `-123.7158` (Resident anchor)
- **E&N Duncan Train Station**: lat `48.77806`, lon `-123.70694`
- **Cowichan Community Centre**: lat `48.783527`, lon `-123.702685`
- **Duncan Garage Cafe**: lat `48.7791`, lon `-123.7044`

*Note: In the real world, the residential duplex at 6030 Stoneridge Road is located in North Cowichan, approximately **1.86 km North-West** of the historic E&N Train Station. Placing this duplex at its true location without map compression would expand the playable game area past the capabilities of a lightweight Three.js environment, requiring selective path compression.*

---

## 6. Coordinate System Proposal

To achieve a near-one-to-one satellite alignment, we propose a projected coordinate converter based on **Web Mercator (EPSG:3857)**, localized and centered at Downtown Duncan City Square.

### 1. The Local Conversion Origin
- **Coordinate `[0, 0, 0]`**: Fixed at lat `48.7775` (Y), lon `-123.6998` (X). This corresponds to the historical core of Downtown Duncan (City Square / Station Street intersection).
- **Scale factor**: 1 Three.js unit = 1 Real-world meter.
- **Directional Vectors**:
  - **Positive X**: East (towards the Trans-Canada Highway).
  - **Negative X**: West (towards Canada Avenue and E&N rail tracks).
  - **Positive Z**: South (towards Cowichan River trails).
  - **Negative Z**: North (towards Somenos Marsh and Evans Park).
- **Vertical Y Elevation**: Ground level sits at `Y: 0`. Basins (Somenos Marsh mud beds) slope down to `Y: -1.5`, while hills (Mount Prevost) scale upward.

### 2. Manual Geographic Scaling Formula
To map any real coordinate `(lat, lon)` into `[X, Z]` Three.js units, the following Mercator project formula should be executed:
$$\text{lon\_rad} = \text{lon} \times \frac{\pi}{180}, \quad \text{lat\_rad} = \text{lat} \times \frac{\pi}{180}$$
$$R = 6378137 \quad (\text{Earth's radius in meters})$$
$$X_{\text{merc}} = R \times \text{lon\_rad}, \quad Z_{\text{merc}} = R \times \ln\left(\tan\left(\frac{\pi}{4} + \frac{\text{lat\_rad}}{2}\right)\right)$$
To localize this centered at our City Square origin $O$:
$$X_{\text{three}} = X_{\text{merc}} - X_{\text{merc}}(O)$$
$$Z_{\text{three}} = -\left(Z_{\text{merc}} - Z_{\text{merc}}(O)\right) \quad (\text{Three.js Z increases Southward})$$

### 3. Proposed File Restructuring
To keep the layout maintainable, we recommend splitting the monolithic `mapLayout.js` into:
- `src/game/world/geoAnchors.js`: Real-world anchor registrations and Mercator formulas.
- `src/game/world/roadLayout.js`: Active roads and wilderness gravel trails declarations.
- `src/game/world/landmarkLayout.js`: Core coordinate declarations for landmark bounding boxes.
- `src/game/world/spawnZones.js`: Defined bounding areas for item scatter passes.

---

## 7. Map Fidelity Audit

This table compares in-game coordinates against real-world relative geographic alignments.

| Real-World Feature | Current Component | Current In-Game Coordinate | Real-World Relative Position | Accuracy | Problem | Recommendation |
|---|---|---|---|---|---|---|
| **City Square Core** | `DuncanWorld.jsx` | Missing / Symbolic | Center core of Downtown | Missing | Renders as standard road asphalt | Create a dedicated City Square brick plaza at `[0, 0, 0]` |
| **E&N Train Station** | `TrainStation.jsx` | `[-42, 0, -57]` | West of Downtown core | Slightly off | Distance to City Square is too compressed | Shift to true Mercator relative offset (approx 260m West) |
| **Cowichan Community Centre** | `HockeyStick.jsx` | `[113, 0, -90]` | North-East of Downtown | Major displacement | Spawns too close to the main loop | Shift Eastward to true relative Highway vector coordinates |
| **6030 Stoneridge Road Duplex** | `SmudgesHouse.jsx` | `[-98.5, 0, 60]` | 1.86 km North-West | Major displacement | Renders directly next to E&N Station tracks | Retain as starting spawn, but compress the intervening approach road to 320m |
| **Somenos Marsh** | `Geography.jsx` | `[122, 0, -128]` | North of Downtown | Slightly off | Marsh mud basin borders the highway too closely | Shift Northward to rest behind Evans Park fields |
| **Friendship Square** | `DuncanWorld.jsx` | Missing | Corner of Station & Craig Street | Missing | Absent from physical landscape | Mount as a visual brick plaza near Craig Street |
| **Station Street Murals** | `EnvironmentalDetails.jsx` | `[8, 0, -54]` | Downtown alleyway | Symbolic | Renders as simple geometric colors | Replace with high-contrast low-poly decals along brick alley walls |

---

## 8. Systems Affected by Map Reconstruction

| System | Files Affected | Dependency on Current Coordinates? | Risk | Required Update |
|---|---|---|---|---|
| **Player Spawning** | `constants.js` | High | Spawns player in empty space | Align starting vectors with new starting bedroom matrix |
| **Item Scatters** | `itemGenerator.js` | Critical | Scatters props inside rivers or mountains | Re-adjust zone size limits to match new bounds |
| **Footprints Route** | `routeLayout.js` | Critical | Footprints float on grass/water | Relocate marker points to match new Mercator road lines |
| **Moving Traffic** | `MovingTraffic.jsx` | High | Cars drive through buildings | Relocate road coordinate arrays |
| **HUD Zone Indicators** | `mapLayout.js` | Medium | Wrong zone labels display | Re-adjust `resolveZoneName` boundary limits |

---

## 9. Staged Reconstruction Plan

### Phase 1: Define Real Map Boundaries
- **Goal**: Lock in the coordinates of the playable boundaries.
- **Files**: `mapLayout.js`.
- **Data needed**: Boundary latitudes and longitudes from OpenStreetMap.
- **Acceptance criteria**: Authorized map limit vertices are declared.

### Phase 2: Coordinate Origin & Conversion Setup
- **Goal**: Implement the localized Mercator converter equations.
- **Files**: `geoAnchors.js` (new file).
- **Data needed**: Earth's radius and City Square lat/lon anchors.
- **Acceptance criteria**: Converter functions successfully translate coordinate arrays.

### Phase 3: Road & Path Skeleton
- **Goal**: Map real-world roads (Station Street, Craig Street, Canada Avenue) to their true Mercator Z/X paths.
- **Files**: `roadLayout.js`, `DuncanWorld.jsx`.
- **Data needed**: True road widths and vector paths.
- **Acceptance criteria**: Ground layout matches a real satellite street trace.

### Phase 4: Place Anchor Landmarks
- **Goal**: Move landmarks (E&N station, Garage Cafe) to their Mercator relative targets.
- **Files**: `landmarkLayout.js`, `TrainStation.jsx`, `HockeyStick.jsx`.
- **Data needed**: Precise relative distances from City Square.
- **Acceptance criteria**: Landmarks align perfectly with road crossings.

### Phase 5: Rebuild Yellow Footprint Trail
- **Goal**: Map route markers to the new Mercator street lines.
- **Files**: `routeLayout.js`, `RouteMarkers.jsx`.
- **Data needed**: Active coordinates of the real Totem Tour paths.
- **Acceptance criteria**: Footprints sit every 4 meters on new roads.

### Phase 6: Rebuild Farmers' Market
- **Goal**: Mount market tables and soft tents on the new Downtown City Square plaza.
- **Files**: `marketLayout.js`, `FarmersMarket.jsx`.
- **Data needed**: Downtown plaza size limits.
- **Acceptance criteria**: Market corridors maintain the required 2.8m early rolling clearance.

### Phase 7: Rebuild Item Spawners
- **Goal**: Adjust scatter boundaries to match new zone layouts.
- **Files**: `itemGenerator.js`.
- **Data needed**: Adjusted zone boundaries.
- **Acceptance criteria**: Spawning items are distributed safely across dry grass and roads.

### Phase 8: Spawn Position Alignment
- **Goal**: Align player starts with the new duplex bedroom matrix.
- **Files**: `constants.js`, `Townhouses.jsx`.
- **Data needed**: Stoneridge duplex Mercator coordinates.
- **Acceptance criteria**: Spawning places Smudge correctly on the bedroom mattress.

### Phase 9: Camera & Movement Validation
- **Goal**: Validate player camera tracking across the new terrain.
- **Files**: `cameraRig.js`, `kinematicPhysics.js`.
- **Data needed**: Elevation height calculations.
- **Acceptance criteria**: The third-person camera tracks Smudge smoothly at 60 FPS.

### Phase 10: Implement Static Wall Collisions
- **Goal**: Add bounding colliders around stable landmark meshes.
- **Files**: `kinematicPhysics.js`, `mapLayout.js`.
- **Data needed**: Bounding box scales.
- **Acceptance criteria**: The Katamari slides off solid building walls instead of clipping.

---

## 10. Risks and Failure Modes

- **iCloud Build Sync Locks**: Standard node recursive copy tools hung in cloud paths due to quarantine and macOS extended attributes (`com.apple.macl`) on MP3 audio assets, necessitating hard-links. Ensure `copy_public_assets.sh` remains active to bypass copy stalls.
- **Floating Spawners**: Rebuilding ground slopes without updating height calculations in `getTerrainHeight` will cause items to float in the air or spawn beneath the ground.
- **Coordinate Bloating**: Declare coordinates clearly inside specialized layout files instead of mixing them into React rendering code.

---

## 11. Owner Decision Table

| Decision | Options | Recommended Default | Why It Matters |
|---|---|---|---|
| **Stoneridge Road Spawn** | Include 6030 Stoneridge Road or focus only downtown | **Include both** (utilize selective road compression between Stoneridge and Canada Ave) | Preserves starting duplex gameplay |
| **Geographic Precision** | Literal one-to-one map scales or compressed zones | **Selectively compressed** (keeps key landmarks close to prevent boring travel times) | Prevents empty traversal distances |
| **Culturally Sensitive Landmarks**| Protected orientation points or collectible items | **Protected points** (circle respectful rings around totems; never roll them up) | Respects indigenous heritage |
| **Alternate Layout Mode** | Preserve old stylized layout or discard it | **Discard** (keeps bundle size low and code clean) | Reduces repository maintenance weight |

---

## 12. Recommended Immediate Next Action

1. **Engineering Action**: Create the `geoAnchors.js` module to implement localized Mercator coordinate equations.
2. **Design Action**: Finalize whether the 1.86 km gap between Stoneridge Road and the E&N station should be selectively compressed to 320m to preserve rapid gameplay progression.

---

## 13. Final Workspace Status Snapshots

```text
?? "# Research Project_ AI-Assisted Player Character A.md"
?? "Okay, I want you to give me your output again, but.md"
?? S'mores'Katamari_old/
?? smores_katamari_expanded_static_audit.md
?? "smores_katamari_project_reconstruction (1).md"
?? smores_katamari_project_reconstruction.md
?? "title assets/"
```
*Verification: No active source files or subproject scripts were modified during this planning turn. Workspace remains clean.*
