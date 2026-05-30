# APPROVED MAP IMPLEMENTATION SPECIFICATION: S'MORES KATAMARI

This document defines the technical implementation-ready coordinate layout plan, playable boundaries, landmark anchors, and progression route datasets for rebuilding the game map based on Andrew's approved visual gameplay layout.

---

## 1. Executive Summary

- **Gameplay Area Locked**: The visual layout and scope of the playable map are **officially locked**. The approved play area starts at Smudge's House / 6030 Stoneridge Road and extends through North Cowichan, Somenos Fields, Cowichan Community Centre, and Downtown Duncan.
- **Alternatives Rejected**: "Downtown-only" and "selective road compression" alternatives are **explicitly rejected**. The map will be reconstructed nearly one-to-one based on the approved geographic boundaries.
- **Collisions Still Wait**: Bounding box colliders are mathematically anchored to physical coordinates. If collision blocks are coded now based on the stylized layout, they will all break and need complete rewrites once the map's geometry is reconstructed. **Map geometry must be stabilized and verified first.**

---

## 2. Approved Map Interpretation

The approved visual gameplay map defines a highly structured spatiotemporal progression path divided into three color-coded route systems:

### 1. The Blue Route (Residential / Nature Escape)
- **Visual Path**: Begins at **Smudge's House (6030 Stoneridge Road duplex)**, traverses Stoneridge Road, and descends South-Eastward down the **Cowichan Valley Trail (gravel trail)**.
- **Gameplay Role**: Early-game onboarding. The player rolls a $0.56\text{m}$ Katamari, gathering tiny nature items (Garry oak leaves, local pinecones, pebbles) along open wilderness paths.

### 2. The Orange Route (Civic / Athletic Hub)
- **Visual Path**: Loops around **École Mount Prevost**, **Evans Park fields**, **Duncan Sportsplex track**, and the **Cowichan Community Centre (CCC)** featuring the giant hockey stick and puck.
- **Gameplay Role**: Mid-game scaling. The player collects athletic clutter, hurdles, soccer goals, and gym benches, scaling the Katamari past $2.5\text{m}$ to prepare for the city.

### 3. The Pink Route (High-Density Downtown)
- **Visual Path**: High-density downtown street grid circling **Station Street**, **Craig Street**, **Kenneth Street**, **Canada Avenue**, **Charles Hoey Park**, and the **Farmers' Market** plaza core.
- **Gameplay Role**: Late-game chaos. The player rolls up store signs, cafe tables, parking lot barrier curbs, and eventually moving vehicles to reach the target victory scale ($9.2\text{m}$).

---

## 3. Map Scope Lock

Every feature pre-declared in Andrew's visual layout is officially locked into the active reconstruction pipeline.

| Feature | Included? | Evidence from Approved Map | Implementation Note |
|---|---|---|---|
| **Smudge's House duplex** | **Yes** (Mandatory) | Starting spawn anchor | Snaps player mattress spawn at `[-1173.6, 0.95, -1703.2]` |
| **Stoneridge Road** | **Yes** | Connection spine | Road vectors run East to intersect Lakes Road |
| **Cowichan Valley Trail** | **Yes** | Gravel trail segment | Rendered with `gravelMaterial` (no lane lines or curbs) |
| **Somenos Fields / Evans**| **Yes** | Mid-level spawner zone | Renders green grassy fields with sports goals |
| **Cowichan Community Centre**| **Yes** | Landmark CCC coordinates | Renders physical low-poly CCC assembly walls |
| **Giant Hockey Stick** | **Yes** | Iconic CCC spawner anchor | Placed East of CCC at `[-205.4, 8.2, -656.8]` |
| **Downtown Duncan** | **Yes** | Core high-density grid | High-contrast brick sidewalk segments |
| **Cowichan River** | **Yes** | Southern boundary | Recessed muddy bed sloping down to `Y: -1.6` |

---

## 4. Coordinate System & Georeferencing

The reconstruction utilizes a **Tangent-Plane Cartesian Meter Coordinate System** centered at Downtown City Square.

### 1. Conversion Parameters
- **Origin ($O$)**: `lat0 = 48.7775`, `lon0 = -123.6998` (Downtown City Square).
- **Earth's Radius ($R$)**: $6,378,137$ meters.
- **Scale**: 1 Three.js unit = 1 Real-world meter.
- **X/Z Directions**: Positive X = East, Positive Z = South.

### 2. Sourced Conversion Factors
- $\text{lon\_factor} = 6378137 \times \cos(48.7775 \times \frac{\pi}{180}) \times \frac{\pi}{180} \approx 73,351 \text{ meters/degree longitude}.$
- $\text{lat\_factor} = 6378137 \times \frac{\pi}{180} \approx 111,319 \text{ meters/degree latitude}.$

### 3. Georeferencing the Approved Image
To georeference the visual approved map image against real satellite coordinates:
1. Locate the **E&N Train Station** pixel coordinate on the image and bind it to Cartesian point `[-523.7, 0, -62.3]`.
2. Locate the **6030 Stoneridge Road** pixel coordinate and bind it to `[-1173.6, 0, -1703.2]`.
3. Apply a linear affine transformation (rotation, scaling, translation) to project all intervening roads and paths directly into the Cartesian meter plane.

---

## 5. Image-to-Game Layout Extraction Plan

1. **Playable Bounds Extraction**: Convert the outer edges of the approved map visual boundary into a closed bounding polygon. Enforce map limit checks (`constrainToWorld`) against these boundaries.
2. **Road Centerline Extraction**: Trace road centerlines as continuous point arrays `[x, z]` along the visual street lines. 
3. **Foliage Zones**: Define bounding boxes around forested areas (e.g. Garry oak meadows) to seed instanced tree models programmatically.

---

## 6. Route Dataset Draft

| Route ID | Color | Visible Purpose | Start Cartesian (X, Z) | End Cartesian (X, Z) | Node Sequence | Notes |
|---|---|---|---|---|---|---|
| **rt_blue_residential**| Blue | Nature Escape | `[-1173.6, -1703.2]` | `[-528.1, -834.9]` | Stoneridge Rd $\rightarrow$ Lakes Rd North $\rightarrow$ CVT gravel | Early nature walk |
| **rt_orange_athletic**| Orange | Civic Hub | `[-528.1, -834.9]` | `[-211.6, -670.9]` | Somenos Fields $\rightarrow$ Evans Park $\rightarrow$ Sportsplex access | Mid-game sports gym |
| **rt_pink_downtown** | Pink | Downtown Grid | `[-528.1, 0.0]` | `[0.0, 0.0]` | Canada Ave $\rightarrow$ Station St $\rightarrow$ Craig St plaza loops | High-density final |

---

## 7. Landmark Anchor Dataset Draft

Anchor placements calculated relative to Downtown City Square (`[0, 0, 0]`).

| Landmark ID | Label | lat | lon | Three.js X (m) | Three.js Z (m) |
|---|---|---|---|---|---|
| **city_square** | Downtown Core | `48.7775` | `-123.6998` | `0.0` | `0.0` |
| **train_station** | E&N Station / Museum | `48.77806` | `-123.70694` | `-523.7` | `-62.3` |
| **duncan_garage** | Garage Cafe & Bakery | `48.7791` | `-123.7044` | `-337.4` | `-178.1` |
| **community_centre**| CCC sports centre | `48.783527` | `-123.702685` | `-211.6` | `-670.9` |
| **giant_hockey_stick**| CCC Hockey Stick | `48.7834` | `-123.7026` | `-205.4` | `-656.8` |
| **stoneridge_duplex**| Cozy Spawn Mattress | `48.7928` | `-123.7158` | `-1173.6` | `-1703.2` |

---

## 8. Zone / Biome Dataset Draft

| Zone ID | Label | Cartesian Center | Gameplay Role | Spawner Types |
|---|---|---|---|---|
| **zone_stoneridge** | Stoneridge Duplex | `[-1173.6, -1703.2]` | Spawn & Prologue | Toy blocks, coffee cups, oak leaves |
| **zone_cvt_trails** | Cowichan Valley Trail | `[-750.0, -1200.0]` | Onboarding | Pinecones, driveway gravel pebbles |
| **zone_sportsplex** | Sportsplex & CCC | `[-211.6, -670.9]` | Mid-game scaling | Soccer goals, hurdles, lawnmowers |
| **zone_downtown** | City Center Grid | `[0.0, 0.0]` | Late-game chaos | Store signs, patio chairs, cars |

---

## 9. Systems Migration Impact

Transitioning the game to this specification requires the following file modifications:

| System | Existing File | What Must Change | Risk | Required Test |
|---|---|---|---|---|
| **Player Spawning** | `constants.js` | Update spawn point to `-1173.6, 0.95, -1703.2` | Spawns in empty space if house is not moved | Verify player coordinate on Mattress is identical |
| **Scattered items** | `itemGenerator.js` | Update zone scatter centers to match new tangent-plane anchors | Scatter places items inside rivers/marsh water | Assert that `resolveZoneName` returns the correct name for scattered item boundaries |
| **Footprints Route** | `routeLayout.js` | Relocate route marker coordinate arrays | Markers float on grass or inside buildings | Assert that footprint nodes sit on road asphalt planes |
| **Moving Traffic** | `MovingTraffic.jsx` | Map car routes to the new Mercator road lines | Cars drive through houses | Verify path coordinates match road limits |

---

## 10. What Still Requires Real-World Verification

To finalize the reconstruction coordinates, the project owner or pipeline must acquire:
1. Precise latitude and longitude arrays for the real **Cowichan Valley Trail (CVT) gravel path** connecting Lakes Road to Somenos Fields.
2. The exact real-world boundary polygon vertices for **Evans Park** and the **Duncan Sportsplex running track**.

---

## 11. Implementation Roadmap

```mermaid
graph TD
    A[Approve Extracted Spec] --> B[Create geoAnchors.js Module]
    B --> C[Create Approved Map Anchor Registry]
    C --> D[Create Route Polyline Datasets]
    D --> E[Rebuild Road/World Skeleton]
    E --> F[Move Landmark Meshes]
    F --> G[Move Spawn and House]
    G --> H[Move Spawner Zones]
    H --> I[Validate Playable Traversal]
    I --> J[Implement Bounding Colliders]
```

---

## 12. Recommended Immediate Next Action

The next single best action is **generating the new `geoAnchors.js` module to implement the localized tangent-plane converter formulas** centered at Downtown City Square (`lat: 48.7775`, `lon: -123.6998`).

No landmark or road components should be repositioned until these conversion formulas are fully coded and verified.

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
*Verification: No active source files or subproject scripts were modified during this spec turn. Workspace remains clean.*
