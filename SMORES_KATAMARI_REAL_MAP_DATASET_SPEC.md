# REAL-WORLD MAP DATASET SPECIFICATION: S'MORES KATAMARI

This document defines a complete geographic data-design specification, map boundary polygon, localized tangent-plane coordinate converter, and landmark dataset registry for a near-one-to-one geographic reconstruction of the **S'mores Katamari / Smudge Rolls Duncan** 3D game.

---

## 1. Executive Summary

- **Status of Previous Plan**: The previous `SMORES_KATAMARI_SATELLITE_MAP_RECONSTRUCTION_PLAN.md` is **insufficient for a strict 1:1 map**, as it relied on "selective road compression" to bridge Stoneridge Road and Downtown. For a true satellite-aligned layout, all compression must be explicitly audited, and coordinates must map directly to real-world meters.
- **Collisions Still Wait**: Bounding box colliders are mathematically anchored to physical coordinates. If collision blocks are coded now based on the stylized layout, they will all break and need complete rewrites once the map's geometry is reconstructed. **Geography must be locked down first.**
- **Map Compression Status**: Standard distance compression is **blocked** pending Andrew's explicit design choice. This document outlines both strict 1:1 scaling and compression scenarios to facilitate that choice.

---

## 2. Source Status

- **Available Internal Sources**: The localized latitude and longitude anchors pre-declared in `mapLayout.js` (`REAL_WORLD_ANCHORS`) serve as the source of truth for calculations ([mapLayout.js:L3-34](file:///Users/andrew/S'more'sKatamari/smudge-rolls-duncan/src/game/world/mapLayout.js#L3-L34)).
- **External Web/OSM Sourcing Task List**: Since direct web indexing is not enabled in this read-only pass, the following data must be sourced by the project owner or via an external pipeline:
  1. OpenStreetMap (OSM) `.osm` or GeoJSON vectors for Downtown road centerlines.
  2. Building footprint polygons for E&N Station and Cowichan Community Centre.
  3. Real-world width profiles for Canada Avenue and James Street.
  4. Precise latitude and longitude arrays for the real Yellow Footprint / Totem Tour trail.

---

## 3. Required Real-World Source Data

This table registers the exact datasets required to compile the one-to-one physical game world.

| Data Needed | Source Type | Why Needed | Required Precision | Blocking? |
|---|---|---|---|---|
| **Playable boundary polygon** | GeoJSON Polygon | Establishes the coordinate clip area | $\pm$ 10 meters | Yes |
| **Road centerlines** | OSM LineStrings | Draws roads and paths automatically | $\pm$ 1 meter | Yes |
| **Landmark coordinates** | GeoJSON Points | Anchors building models | $\pm$ 0.5 meters | Yes |
| **Building footprints** | GeoJSON Polygons | Renders realistic building masses | $\pm$ 0.5 meters | No (can use box stubs) |
| **Yellow Footprint Trail** | GPS Track / GPX | Places footprint route markers | $\pm$ 0.5 meters | Yes |
| **Farmers' Market polygon** | GeoJSON Polygon | Sets up market maze area | $\pm$ 1 meter | Yes |

---

## 4. Proposed Playable Boundary

To support a true one-to-one map, we recommend the following geographic boundary polygon:

### Initial One-to-One Map Boundary
- **North-West Limit**: `lat 48.7950`, `lon -123.7200`
- **South-East Limit**: `lat 48.7700`, `lon -123.6900`
- **Boundary dimensions**: Approximately **2.78 km North-South** by **2.21 km East-West**.
- **Reason for Boundary Choice**: This bounding box comfortably covers the starting townhouse block at 6030 Stoneridge Road in the far North-West and Downtown City Square in the South-East, allowing a fully continuous path.
- **Stoneridge Road Fit**: Yes, 6030 Stoneridge Road fits inside this bounding box without compression. However, the physical distance between Stoneridge and Downtown City Square is **1.86 km**, which means the player will have to roll across nearly 2 km of roads to reach the city.

---

## 5. One-to-One vs Compression Decision Matrix

| Option | Pros | Cons | Gameplay Impact | Technical Impact | Recommendation |
|---|---|---|---|---|---|
| **Strict 1:1 Map** | Maximum realistic immersion | Long traversal times across empty roads | Slow pacing; rolling past fields for 5 minutes | Huge terrain geometries; higher memory consumption | **Not recommended** unless travel speed scale is multiplied by 5x |
| **Downtown-Only 1:1 Map** | Highly dense spawner placement; high FPS | Loses the cozy starting townhouse experience | Player spawns directly in downtown | Small, fast compiling terrain footprint | **Recommended default** for a clean, tightly scoped playable demo |
| **Compressed Duplex Approach** | Preserves starting duplex; keeps traversal fast | Road between Stoneridge and Canada Ave is compressed | Instant progression from duplex to city | Requires manual coordinate mapping inside road segment arrays | **Strongly recommended** if the starting duplex must remain in play |

---

## 6. Recommended Coordinate System

To eliminate the massive scale stretching of Web Mercator (EPSG:3857) at 48 degrees latitude, we define a localized **Tangent-Plane Cartesian Meter Coordinate System** centered at Downtown City Square.

### 1. Mathematical Formulas
- **Origin ($O$)**: `lat0 = 48.7775`, `lon0 = -123.6998` (City Square / Station Street intersection).
- **Earth's Radius ($R$)**: $6,378,137$ meters.
- **Local Scale Adjustment**:
  - $\text{lon\_factor} = R \times \cos(\text{lat0} \times \frac{\pi}{180}) \times \frac{\pi}{180} \approx 73,351 \text{ meters per degree longitude}.$
  - $\text{lat\_factor} = R \times \frac{\pi}{180} \approx 111,319 \text{ meters per degree latitude}.$
- **Conversion Equations**:
  - $X_{\text{three}} = \text{lon\_factor} \times (\text{lon} - \text{lon0})$
  - $Z_{\text{three}} = -\text{lat\_factor} \times (\text{lat} - \text{lat0})$ (Three.js Z increases Southward)
  - $Y_{\text{three}} = \text{elevation (m)} \text{ or } 0$
  
This formula represents physical distances in **exact meters** with zero projection distortion, making R3F physics and scaling math extremely reliable.

---

## 7. Real Anchor Registry Draft

Calculated offsets centered at City Square (`[0, 0, 0]`) using the local tangent plane formula.

| Anchor ID | Label | Lat | Lon | Three.js X (m) | Three.js Z (m) | Confidence | Notes |
|---|---|---|---|---|---|---|---|
| **city_square** | Downtown Core | `48.7775` | `-123.6998` | `0.0` | `0.0` | High | Origin anchor |
| **train_station** | E&N Station / Museum | `48.77806` | `-123.70694` | `-523.7` | `-62.3` | High | Downtown West end |
| **duncan_garage** | Garage Cafe & Bakery | `48.7791` | `-123.7044` | `-337.4` | `-178.1` | High | Craig & Duncan St |
| **community_centre**| CCC sports centre | `48.783527` | `-123.702685` | `-211.6` | `-670.9` | High | Northeast boundary |
| **giant_hockey_stick**| CCC Hockey Stick | `48.7834` | `-123.7026` | `-205.4` | `-656.8` | Medium | East side of centre |
| **stoneridge_duplex**| Cozy Bedroom Spawner | `48.7928` | `-123.7158` | `-1173.6` | `-1703.2` | High | 1.86 km NW distance |

*Rupture Analysis: Comparing `train_station` true coordinate `[-523.7, 0, -62.3]` against current stylized spawner coordinate `[-42, 0, -57]` reveals that the E&N station shifts Westward by **481.7 meters** in the true one-to-one map, completely breaking stylized routes.*

---

## 8. Road Skeleton Dataset Draft

| Road / Path ID | Type | Point 1 (Lat, Lon) | Point 2 (Lat, Lon) | Three.js P1 (X, Z) | Three.js P2 (X, Z) | Width (m) |
|---|---|---|---|---|---|---|
| **station_street_core** | Road | `(48.7775, -123.700)` | `(48.7775, -123.705)` | `[-14.7, 0]` | `[-381.4, 0]` | `10` |
| **canada_avenue_core** | Road | `(48.7781, -123.707)` | `(48.7750, -123.707)` | `[-528.1, -66.8]` | `[-528.1, 278.3]` | `11` |
| **gravel_river_trail** | Trail | `(48.7700, -123.700)` | `(48.7700, -123.710)` | `[0.0, 834.9]` | `[-733.5, 834.9]` | `5` |

---

## 9. Landmark Footprint Dataset Draft

Approximate physical box footprint boundaries for collision planning.

| Landmark ID | Label | Lat / Lon Bounds | Approx Footprint (X, Z) | Three.js Footprint | Collision? |
|---|---|---|---|---|---|
| **station_building** | E&N Station | `[-530, -510] x [-70, -55]` | `20m x 15m` | `[-540, -500] x [-75, -50]` | Yes (Later) |
| **garage_building** | Garage Cafe | `[-345, -330] x [-190, -170]` | `15m x 20m` | `[-350, -325] x [-195, -165]` | Yes (Later) |

---

## 10. Yellow Footprint Route and Farmers' Market Requirements

### 1. Yellow Footprint Trail GPS Sourcing
Because the real Totem Tour trail utilizes a specific 3.2 km sequential walk through downtown, the following external GPS data is required to make the trail one-to-one:
- A raw GPX track of the **City of Duncan Totem Tour Walkway** to convert each point into Three.js coordinates using our tangent-plane equations.
- *Notes*: Place footprint markers every 4 meters on the real pavement paths.

### 2. Farmers' Market Location
In the real world, the **Duncan Farmers' Market** takes place inside City Square and along adjacent street sections of Craig Street and Station Street.
- **True spawner target**: Center `[0, 0, 0]`.
- **Maze adaptation**: Tents and tables must be generated procedurally inside the true boundaries of the City Square plaza, keeping the main corridors open for Katamari traversal.

---

## 11. Systems Migration Impact

This table registers the modifications required to transition active gameplay modules to the new coordinate specification.

| System | Existing File | What Must Change | Risk | Required Test |
|---|---|---|---|---|
| **Starting Spawn** | `constants.js` | Update spawn point to `-1173.6, 0.95, -1703.2` | Spawns in empty space if house is not moved | Verify player coordinate on Mattress is identical |
| **Scattered items** | `itemGenerator.js` | Update zone scatter centers to match new tangent-plane anchors | Scatter places items inside rivers/marsh water | Assert that `resolveZoneName` returns the correct name for scattered item boundaries |
| **Footprints Route** | `routeLayout.js` | Relocate route marker coordinate arrays | Markers float on grass or inside buildings | Assert that footprint nodes sit on road asphalt planes |
| **Moving Traffic** | `MovingTraffic.jsx` | Map car routes to the new Mercator road lines | Cars drive through houses | Verify path coordinates match road limits |

---

## 12. Implementation Roadmap After Dataset Approval

```mermaid
graph TD
    A[Approve Boundaries] --> B[Approve 1:1 vs Compression]
    B --> C[Create geoAnchors.js Module]
    C --> D[Establish Anchor Registry]
    D --> E[Rebuild Road Skeleton]
    E --> F[Place Landmark Meshes]
    F --> G[Move Route Footprints]
    G --> H[Move Farmers' Market]
    H --> I[Move Spawner Zones]
    I --> J[Validate Runtime Pacing]
    J --> K[Implement Bounding Colliders]
```

---

## 13. Owner Decisions Blocking Map Rebuilding

Before any map geometry reconstruction can begin, Andrew must finalize the following decisions:

| Decision | Options | Recommended Default | Blocks |
|---|---|---|---|
| **Playable Map Scale** | Downtown-Only 1:1, Full 1:1 Area, or Selective Road Compression | **Selective Road Compression** (retains Stoneridge starting house while compressing boring travel paths to 320m) | Road network geometry rebuilding |
| **Starting House Spawn** | Retain Stoneridge starting house spawn or start directly downtown | **Retain Stoneridge** (keeps duplex interior gameplay active) | Initial spawn coordinate settings |
| **Landmark Accuracy** | Use exact GIS footprint polygons or simplified bounding box stubs | **Simplified box stubs** (keeps compilation fast and low-poly visual clean) | Collision bounding boxes design |
| **Foliage Preservation** | Re-scatter procedural trees to true zones or keep current stylized counts | **Re-scatter to true zones** (e.g. Douglas-firs clustered around Community Centre) | Forest spawner generation |

---

## 14. Immediate Next Action

The immediate next action is **sourcing OpenStreetMap (OSM) centerline coordinates for Station Street, Craig Street, Kenneth Street, and Canada Avenue**, and aligning them with the local tangent-plane converter origin at City Square (`lat: 48.7775`, `lon: -123.6998`).

No code should be implemented until these real-world coordinate centerlines are locked down and approved by the owner.

---

## 15. Final Workspace Status Snapshots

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
