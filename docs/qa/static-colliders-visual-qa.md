# Coordinate QA Report — Static Wall Colliders

**Date**: 2026-05-30
**Branch**: `fix/static-wall-colliders-phase-1`

This document records static coordinate checks for the static wall colliders implemented in S'mores Katamari. It is not browser visual QA and does not include screenshot evidence.

---

## 1. Coordinate Alignment Audit

Every static collider box has been mapped against its visual component mesh coordinates in world space by code inspection.

| Collider ID | Landmark Name | Center | Collider Min [X, Y, Z] | Collider Max [X, Y, Z] | Visual Mesh Boundaries | Alignment Notes |
|---|---|---|---|---|---|---|
| `en_train_station` | E&N Train Station | `[-42, 0, -57]` | `[-47, 0, -62]` | `[-37, 8, -52]` | X: `[-59.5, -24.5]`, Z: `[-66.5, -47.5]` | Sits inside central block; clears Canada Avenue and platform. |
| `duncan_garage_cafe` | Duncan Garage Cafe | `[22, 0, -82]` | `[17, 0, -87]` | `[27, 10, -77]` | X: `[3.4, 40.6]`, Z: `[-91.3, -72.7]` | Positioned inside central mass; prevents storefront clipping. |
| `community_centre_core` | Cowichan Community Centre | `[113, 0, -90]` | `[88, 0, -112]` | `[138, 15, -68]` | Approx. X: `[88, 138]`, Z: `[-112, -68]` | Broad permanent blocker around the visual community centre footprint. |
| `mirrored_twin_duplex` | 6010 Stoneridge Road Duplex | `[-114.5, 0, 60]` | `[-121.5, 0, 52]` | `[-107.5, 8, 68]` | X: `[-121.5, -107.5]`, Z: `[52, 68]` | Coordinate match to visual duplex mesh by source inspection. |

---

## 2. Spawn and Route Safety Audits

- **Spawn Safety**: The player starting position is `[-103, 0.95, 65.5]` (inside Smudge's starting house at 6030 Stoneridge Road). The registry **omits** a solid collider box on the starting house. This ensures the player is never trapped inside their bed or bedroom at level start.
- **Route Clearance**:
  - The E&N Train Station collider keeps Canada Avenue (`X = -24`, width `11`) fully clear for routing.
  - The Duncan Garage Cafe collider leaves lakes/downtown streets clear.
  - The Cowichan Community Centre collider clears surrounding paths and reward alcoves.
  - The mirrored twin duplex is an exterior-only closed block; its collider correctly blocks access without interfering with the cul-de-sac or cvt GRAVEL road.

---

## 3. Visual Debug Layer Behavior

The debug visualizer renders semi-transparent pink wireframe boxes indicating the active static colliders.
- **Dedicated Debug Flag**: It is safely gated behind the `devMode` state, `settings.showStaticColliders` option, or URL search parameter `?showStaticColliders=1`.
- **Default Isolation**: Normal gameplay has the debug layer turned OFF by default, preventing any visual leak or performance impact during ordinary play.

## 4. Browser Visual QA Status

- **Codex browser check**: Captured local in-app browser screenshots from the existing DevMode bookmark locations with `?showStaticColliders=1&debugApi=1&devMode=1&devBookmark=N`.
- **Screenshot evidence**: temporary local files under `/tmp/smores-osm-stage4/`:
  - `/tmp/smores-osm-stage4/01-spawn-overhead.png`
  - `/tmp/smores-osm-stage4/02-downtown-overhead.png`
  - `/tmp/smores-osm-stage4/03-station-overhead.png`
  - `/tmp/smores-osm-stage4/04-market-overhead.png`
  - `/tmp/smores-osm-stage4/05-landmark-overhead.png`
  - `/tmp/smores-osm-stage4/06-osm-overview-overhead.png`
- **Caveat**: screenshots are intentionally not committed. HUD coverage still partially obscures the upper viewport, so this is browser evidence for debug-layer presence and gross placement, not a pixel-perfect collision audit.
