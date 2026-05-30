# Standardized OpenStreetMap Visual QA Workflow

This document provides a repeatable local quality assurance workflow to visually verify the alignment between the acquired real-world OpenStreetMap overlays and the manually authored Duncan gameplay playspace.

---

## 📸 Overhead Bookmark Specifications

For maximum map-reading accuracy and visual auditing, 6 overhead "from above" camera bookmarked teleports are wired directly to Digit keys in DevMode:

1. **`01-spawn-overhead.png`** (Hotkey: `1`)
   * **Location**: Stoneridge starting townhouse cul-de-sac.
   * **Vantage**: Elevated looking down on the starting player driveway.
2. **`02-downtown-overhead.png`** (Hotkey: `2`)
   * **Location**: Craig Street / Kenneth Street center crossroads.
   * **Vantage**: Elevated overview of the main business core.
3. **`03-station-overhead.png`** (Hotkey: `3`)
   * **Location**: E&N Historical Railway Station.
   * **Vantage**: High-angle shot auditing the museum platform.
4. **`04-market-overhead.png`** (Hotkey: `4`)
   * **Location**: Duncan Garage Cafe / Farmers Market square.
   * **Vantage**: Overhead view of james street strip and market square.
5. **`05-landmark-overhead.png`** (Hotkey: `5`)
   * **Location**: Giant Hockey Stick and Puck.
   * **Vantage**: Audit view centered on the community centre sportsplex.
6. **`06-osm-overview-overhead.png`** (Hotkey: `6`)
   * **Location**: Extreme high aerial overview.
   * **Vantage**: Looking down at the entire valley playspace to verify alignment boundaries.

---

## 🛠️ Step-by-Step QA Capture Process

1. Start the local server:
   ```bash
   cd smudge-rolls-duncan
   npm run dev
   ```
2. Open the browser with visual diagnostics overlays active:
   ```
   http://localhost:5173/?osmDebug=1&osmRoads=1&osmFootprints=1&osmStats=1
   ```
3. Enter **DevMode** (e.g. trigger the clicking secret sequence on the Title screen).
4. Tap Digit hotkeys **`1` through `6`** sequentially.
5. For each teleport jump, capture an overhead screenshot matching the exact naming convention above.
6. Store all visual screenshots locally under:
   `/tmp/smores-osm-stage4/`

---

## ⚠️ Important Cautions & Commit Rules

* **Reference Only**: OSM lines are development references. Do not promote them to authoritative kinematic colliders.
* **Keep Clean Working Tree**: Do not commit any captured screenshot `.png` files under `/tmp/` to the repository. They must remain temporary local QA artifacts.
* **Non-destructive Calibration**: If overlay rotation or offset needs adjustment, use URL parameter tuning:
  * `?osmOffsetX=5.0&osmOffsetZ=-2.5&osmScale=1.05&osmRotateDeg=-4.2`
  * Never manually edit the parsed static coordinate array in `osmDuncanLayout.js`.
