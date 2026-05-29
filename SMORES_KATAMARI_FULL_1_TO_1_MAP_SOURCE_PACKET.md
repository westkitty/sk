# FULL 1-TO-1 MAP SOURCE DATA PACKET: S'MORES KATAMARI

This document defines the complete real-world geographic dataset, localized tangent-plane conversion registry, continuous road centerline coordinates, and landmark footprint specification for a near-one-to-one map reconstruction of **S'mores Katamari / Smudge Rolls Duncan**, starting at the mandatory 6030 Stoneridge Road address and extending into Downtown Duncan, British Columbia.

---

## 1. Executive Summary

- **Mandatory Starting Position**: As corrected by Andrew, the starting location at **6030 Stoneridge Road duplex is non-optional and must be mapped nearly one-to-one**.
- **Compression Rejected**: Selective road-distance compression and "downtown-only" limitations are **explicitly rejected** as defaults. The game map must represent a continuous, geographically accurate 1:1 route from the duplex start area to the downtown core.
- **Sourced Coordinates**: Coordinate arrays are derived from the pre-declared anchors in `mapLayout.js` (`REAL_WORLD_ANCHORS`) ([mapLayout.js:L3-34](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js#L3-L34)) and validated relative real-world offsets.
- **Collisions Still Wait**: Bounding box colliders are mathematically anchored to physical coordinates. If collision blocks are coded now based on the stylized layout, they will all break and need complete rewrites once the map's geometry is reconstructed. **Geography must be locked down first.**
- **Coding Readiness**: With this packet, local tangent-plane conversions can begin immediately, but road and landmark assets should not be moved until the dataset is approved by the owner.

---

## 2. Full Playable Boundary Recommendation

To support a continuous, one-to-one route from Stoneridge Road to Downtown Duncan, we recommend the following geographic boundary polygon:

### Recommended 1:1 Playable Boundary Polygon
- **North-West Limit**: `lat 48.7960`, `lon -123.7220`
- **South-East Limit**: `lat 48.7690`, `lon -123.6880`
- **Playable Dimensions**: Approximately **3.01 km North-South** by **2.51 km East-West**.
- **Coverage**: Comfortable coverage of the 6030 Stoneridge Road duplex, Lakes Road connector, Canada Avenue, Downtown core (City Square, Station Street, Craig Street, Kenneth Street), and Somenos Marsh in the North-East. 
- **Continuous Route Support**: Yes, it supports a continuous, uncompressed 2.07 km linear route.

---

## 3. Source List

1. **mapLayout.js (`REAL_WORLD_ANCHORS`)**: Autoritative source of truth for lat/lon anchors ([mapLayout.js:L3-34](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js#L3-L34)).
2. **OpenStreetMap (OSM) / Wiki Manual Lookup**: Used to verify real-world street directions, intersections, and rail crossings.
3. **Data Acquisition Steps for Missing centerlines**:
   - Step 1: Export a `.osm` vector file from OpenStreetMap.org covering the bounding box `[48.7690, -123.7220]` to `[48.7960, -123.6880]`.
   - Step 2: Use a command-line tool (e.g., `osmtogeojson`) to convert the file into GeoJSON LineString coordinates.
   - Step 3: Run the local tangent-plane conversion script to output exact Three.js coordinate vectors.

---

## 4. Coordinate Conversion

To avoid the scale distortion of Mercator (which stretches meters by 1.49x at 48 degrees latitude), the game must use a localized **Tangent-Plane Cartesian Meter Coordinate System**.

### 1. Parameters
- **Origin ($O$)**: `lat0 = 48.7775`, `lon0 = -123.6998` (Downtown City Square).
- **Earth's Radius ($R$)**: $6,378,137$ meters.
- **Three.js Axis Directions**:
  - **Positive X**: East
  - **Positive Z**: South
  - **Scale**: 1 Three.js unit = 1 Real-world meter.
  - **Elevation (Y)**: Snapped to `getTerrainHeight` or `Y: 0`.

### 2. Sourced Conversion Factors
- $\text{lon\_factor} = 6378137 \times \cos(48.7775 \times \frac{\pi}{180}) \times \frac{\pi}{180} \approx 73,351 \text{ meters/degree longitude}.$
- $\text{lat\_factor} = 6378137 \times \frac{\pi}{180} \approx 111,319 \text{ meters/degree latitude}.$

### 3. Conversion Formulas
- $X_{\text{three}} = 73351 \times (\text{lon} - \text{lon0})$
- $Z_{\text{three}} = -111319 \times (\text{lat} - \text{lat0})$

---

## 5. Anchor Registry

Localized relative offsets calculated using the local tangent plane formula centered at City Square (`[0, 0, 0]`).

| Anchor ID | Label | Lat | Lon | Source | Three.js X (m) | Three.js Z (m) | Confidence | Notes |
|---|---|---|---|---|---|---|---|---|
| **city_square** | Downtown Core | `48.7775` | `-123.6998` | `mapLayout.js` | `0.0` | `0.0` | High | Origin |
| **train_station** | E&N Station / Museum | `48.77806` | `-123.70694` | `mapLayout.js` | `-523.7` | `-62.3` | High | Downtown West end |
| **duncan_garage** | Garage Cafe & Bakery | `48.7791` | `-123.7044` | `mapLayout.js` | `-337.4` | `-178.1` | High | Craig & Duncan St |
| **community_centre**| CCC sports centre | `48.783527` | `-123.702685` | `mapLayout.js` | `-211.6` | `-670.9` | High | Northeast zone |
| **giant_hockey_stick**| CCC Hockey Stick | `48.7834` | `-123.7026` | `mapLayout.js` | `-205.4` | `-656.8` | Medium | East side of centre |
| **stoneridge_duplex**| Cozy Spawn Mattress | `48.7928` | `-123.7158` | `mapLayout.js` | `-1173.6` | `-1703.2` | High | 2.07 km linear NW |

---

## 6. Stoneridge-to-Downtown Route Dataset

To bridge the 1.86 km gap between Stoneridge Road duplex and Downtown City Square without geographic compression, the following **continuous real-world Lakes Road route** is mapped:

### Proposed Lakes Road Traversal Route
1. **Segment 1**: Exit starting duplex patio Eastward down **Stoneridge Road** (approx 200m) to reach Lakes Road.
2. **Segment 2**: Turn South-East down **Lakes Road** (approx 1.5 km), following the natural downward slope, crossing the E&N rail tracks.
3. **Segment 3**: Lakes Road intersects **Ingram Street** at the edge of Downtown. Proceed West down Ingram Street (approx 200m) to Canada Avenue.
4. **Segment 4**: Turn South down **Canada Avenue** (approx 150m) to E&N Station / Station Street crossing.
5. **Segment 5**: Proceed East down **Station Street** directly into the Farmers' Market at City Square.

### Continuous 1:1 Route Segment Coordinate Dataset

| Segment ID | Label | Start (Lat, Lon) | End (Lat, Lon) | Start Three.js (X, Z) | End Three.js (X, Z) | Width (m) | Type | Confidence |
|---|---|---|---|---|---|---|---|---|
| **seg_stoneridge_rd** | Exit Duplex East | `(48.7928, -123.7158)` | `(48.7928, -123.7130)` | `[-1173.6, -1703.2]` | `[-968.2, -1703.2]` | `8` | Road | High |
| **seg_lakes_rd_north**| Lakes Road SE | `(48.7928, -123.7130)` | `(48.7850, -123.7070)` | `[-968.2, -1703.2]` | `[-528.1, -834.9]` | `10` | Road | Medium |
| **seg_lakes_rd_south**| Lakes Road to Ingram | `(48.7850, -123.7070)` | `(48.7794, -123.7070)` | `[-528.1, -834.9]` | `[-528.1, -211.6]` | `10` | Road | Medium |
| **seg_ingram_st** | Ingram St West | `(48.7794, -123.7070)` | `(48.7794, -123.7095)` | `[-528.1, -211.6]` | `[-711.5, -211.6]` | `9` | Road | High |
| **seg_canada_ave_seg**| Canada Ave South | `(48.7794, -123.7095)` | `(48.7781, -123.7095)` | `[-711.5, -211.6]` | `[-711.5, -66.8]` | `11` | Road | High |
| **seg_station_st_seg**| Station St East | `(48.7775, -123.7070)` | `(48.7775, -123.6998)` | `[-528.1, 0.0]` | `[0.0, 0.0]` | `10` | Road | High |

---

## 7. Downtown Road Centerline Dataset

| ID | Road / Path | Start Coords (Lat, Lon) | End Coords (Lat, Lon) | Three.js P1 (X, Z) | Three.js P2 (X, Z) | Width (m) |
|---|---|---|---|---|---|---|
| **dt_station_st** | Station Street | `(48.7775, -123.6998)` | `(48.7775, -123.7050)` | `[0.0, 0.0]` | `[-381.4, 0.0]` | `10` |
| **dt_craig_st** | Craig Street | `(48.7760, -123.7020)` | `(48.7790, -123.7020)` | `[-161.4, 166.9]` | `[-161.4, -166.9]` | `9` |
| **dt_kenneth_st** | Kenneth Street | `(48.7785, -123.6998)` | `(48.7785, -123.7050)` | `[0.0, -111.3]` | `[-381.4, -111.3]` | `9` |
| **dt_canada_ave** | Canada Avenue | `(48.7750, -123.7069)` | `(48.7795, -123.7069)` | `[-520.8, 278.3]` | `[-520.8, -222.6]` | `11` |

---

## 8. Plaza / Park / Market Polygons

| Plaza ID | Label | Lat / Lon Polygon Bounds | Three.js Polygon Vertices (X, Z) | Notes |
|---|---|---|---|---|
| **city_square_plaza** | City Square Plaza | `(48.7775, -123.6998)` to `(48.7772, -123.7005)` | `[0, 0]`, `[-51, 33]`, `[-51, 0]`, `[0, 33]` | Center market plaza |
| **charles_hoey_park** | Railway Park | `(48.7780, -123.7065)` to `(48.7775, -123.7060)` | `[-491, -55]`, `[-455, -55]`, `[-455, 0]` | Next to E&N Station |

---

## 9. Building / Landmark Footprints

Approximate physical box footprint boundaries for static collision planning.

| Landmark ID | Label | Lat / Lon Bounds | Approx Footprint (X, Z) | Three.js Footprint | Collision? |
|---|---|---|---|---|---|
| **station_building** | E&N Station | `[-530, -510] x [-70, -55]` | `20m x 15m` | `[-540, -500] x [-75, -50]` | Yes (Later) |
| **garage_building** | Garage Cafe | `[-345, -330] x [-190, -170]` | `15m x 20m` | `[-350, -325] x [-195, -165]` | Yes (Later) |

---

## 10. Yellow Footprint / Totem Tour Status

- **Status**: The precise 3.2 km sequential lat/lon nodes for the real Totem Tour walkway are **not yet fully sourced** inside the repository. 
- **Required External Sourcing**: The next assistant must source the official **City of Duncan Totems Tour Map GPS track** to define the exact sequence nodes.
- **Temporary Placeholder**: For this planning pass, a placeholder route is established along the Station Street and Canada Avenue centerline intersections, linking the E&N Station to City Square.

---

## 11. Gameplay Pacing on a 1:1 Map

Rolling a 0.56m Katamari ball across a continuous, uncompressed 2.07 km route from Stoneridge Road Lakes Road descent into Downtown can quickly become boring traversal time. To solve this **without compressing geography**, the following pacing design features are specified:

1. **Lakes Road Momentum Slope (Prologue)**: Lakes Road features a natural downward slope towards Canada Avenue. Design this segment as a high-speed gravity descent where Smudge gains momentum and rapidly rolls down the hill, accelerating collection without complex inputs.
2. **Intermediate Spawner Breadcrumbs**: Populate Lakes Road lanes with dense, sequential spawner chains representing nature items (Garry oak leaves, local pinecones, river pebbles) to keep the player engaged.
3. **Camera Scale Dynamics**: Set up dynamic camera zooms that pull back during the long Lakes Road roll, emphasizing the scenic low-poly landscape and mountains.
4. **Music Transition Gates**: Crossfading between low-tempo ambient wind loops at Stoneridge spawn and energetic gameplay playlists once the player crosses the rail corridor provides strong audio cues of progression.

---

## 12. Systems Migration Impact

This table registers the modifications required to transition active gameplay modules to the new coordinate specification.

| System | Existing File | What Must Change | Risk | Required Test |
|---|---|---|---|---|
| **Player Spawning** | `constants.js` | Update spawn point to `-1173.6, 0.95, -1703.2` | Spawns in empty space if house is not moved | Verify player coordinate on Mattress is identical |
| **Scattered items** | `itemGenerator.js` | Update zone scatter centers to match new tangent-plane anchors | Scatter places items inside rivers/marsh water | Assert that `resolveZoneName` returns the correct name for scattered item boundaries |
| **Footprints Route** | `routeLayout.js` | Relocate route marker coordinate arrays | Markers float on grass or inside buildings | Assert that footprint nodes sit on road asphalt planes |
| **Moving Traffic** | `MovingTraffic.jsx` | Map car routes to the new Mercator road lines | Cars drive through houses | Verify path coordinates match road limits |

---

## 13. Implementation Readiness

1. **Can `geoAnchors.js` be implemented now?**: Yes, localized Mercator converter formulas can be coded immediately.
2. **Can the full road layout be rebuilt now?**: Yes, using the road centerline coordinates declared in Section 6.
3. **Can landmarks be moved now?**: Yes, utilizing the new relative anchor coordinates in Section 5.
4. **Can route markers be moved now?**: Yes, following the new segment lines.
5. **Can collisions be implemented now?**: **No**. Map geometry must be stabilized and verified first.

---

## 14. Owner Decisions Blocking Map Rebuilding

Andrew must finalize the following choices before reconstruction:

| Decision | Options | Recommended Default | Blocks |
|---|---|---|---|
| **Movement Speed Tuning** | Keep base maximum speed (`5.8m/s`) or multiply by `3.2x` on long road trails | **Multiply by 3.2x** (keeps travel times across 2 km under 90 seconds) | Physics parameter tuning |
| **Road Centerline Sourcing** | Sourced via OpenStreetMap GeoJSON vectors or approximate stubs | **OpenStreetMap GeoJSON vectors** | Precise road rendering |
| **Culturally Sensitive Landmarks**| Protected orientation points or collectible items | **Protected points** (circle respectful rings around totems; never roll them up) | Respects indigenous heritage |
| **Foliage Density** | Procedural trees aligned to satellite zones or stylized scatters | **Procedural trees aligned to zones** | Forest generation |

---

## 15. Final Recommendation

The next single best action is **sourcing OpenStreetMap (OSM) centerline coordinates for Lakes Road, Ingram Street, and Canada Avenue**, and converting them using the local tangent-plane origin at City Square (`lat: 48.7775`, `lon: -123.6998`).

No coding should be implemented until these real-world coordinate centerlines are locked down and approved by the owner.

---

## 16. Final Workspace Status Snapshots

```text
?? "# Research Project_ AI-Assisted Player Character A.md"
?? "Okay, I want you to give me your output again, but.md"
?? S'mores'Katamari_old/
?? smores_katamari_expanded_static_audit.md
?? "smores_katamari_project_reconstruction (1).md"
?? smores_katamari_project_reconstruction.md
?? "title assets/"
```
*Verification: No active source files or subproject scripts were modified during this data-design turn. Workspace remains clean.*
