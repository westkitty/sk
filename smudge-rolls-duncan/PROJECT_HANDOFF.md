# PROJECT_HANDOFF: Smudge Rolls Duncan

## Status

The project is a complete Vite + React + Three.js game project ready for local continuation in Codex, Cursor, Cline, Google Antigravity, or another engineering agent.

Smoke-tested command:

```bash
npm run build
```

Result: success.

Current local preview command:

```bash
npm run preview -- --port 4173
```

## Architecture

### Entry points

- `src/main.jsx`: React root setup.
- `src/App.jsx`: mounts the game.
- `src/game/Game.jsx`: top-level game shell, Canvas, mutable game refs, frame loop, HUD state updates, collection triggers, world bounds, audio events.
- `src/game/ui/TitleScreen.jsx`: full-screen title/menu layer using the local title-card asset. Adventure starts the level with Enter/click, Collection is present but disabled, Options exposes touch and audio settings, and Extras is intentionally omitted.
- `src/game/ui/TouchControls.jsx`: optional touch joystick enabled from Options.
- `src/game/world/MovingTraffic.jsx`: simple moving car routes; cars can be collected when the Katamari reaches the parked-car collection threshold.
- `src/game/world/proceduralTextures.js`: generated grass, dry grass, asphalt, and sidewalk textures for local offline runtime depth.
- `vite.config.js`: Vite build config. Public asset copying is disabled here because the iCloud Drive checkout stalled during Vite's built-in public copy.
- `scripts/copy_public_assets.sh`: post-build public asset linking into `dist/`. It uses hard links to avoid iCloud/quarantine stalls on large local media files.

### Physics

- `src/game/physics/kinematicPhysics.js`
  - Creates player state.
  - Applies manual velocity accumulation from input.
  - Applies friction and speed limits.
  - Updates Katamari position.
  - Rotates the ball with arc-length-based quaternion rotation.
- `src/game/physics/spatialHash.js`
  - Lightweight grid broadphase for collectible lookup.
- `src/game/physics/collectionSystem.js`
  - Uses current Katamari radius and item size thresholds.
  - Queries broadphase cells around the ball.
  - Converts collected object world transforms into Katamari-local matrices using Three.js `Matrix4` math.
  - Stores local matrices on item data so collected objects weld visually to the rotating Katamari.
  - Recalculates growth from consumed volume.

### World generation

- `src/game/world/mapLayout.js`
  - Seed, compressed playable layout, zone bounds, roads, landmark positions, and researched real-world anchors.
- `src/game/world/DuncanWorld.jsx`
  - Ground, roads, parking lots, and landmark components.
- `src/game/world/landmarks/*`
  - Procedural low-poly models for Stoneridge townhouses, Cowichan Community Centre, E&N station, Duncan Garage, abstract totems, trees, and Mount Tzouhalem backdrop.
- `src/game/world/items/itemGenerator.js`
  - Seeded 500+ item generation.
- `src/game/world/items/itemCatalog.js`
  - Item definitions, radii, volumes, colors, collection ratios, and reusable geometry/material factories.
- `src/game/world/items/CollectibleInstances.jsx`
  - Instanced rendering of uncollected items.
  - Instanced rendering of welded collected items as children of the Katamari root.

### Player

- `src/game/player/Katamari.jsx`
  - Rolling sphere and welded objects.
- `src/game/player/Smudge.jsx`
  - Procedural cat model using primitives.
  - Cream body, grey-blue face/ears/paws/tail, blue eyes, whiskers.
  - Smudge remains grounded and follows behind the ball along the reverse heading.
- `src/game/player/controls.js`
  - WASD and arrow key input.
- `src/game/player/cameraRig.js`
  - Smooth third-person camera follow.

### Audio

- `src/game/audio/audioEngine.js`
  - Runtime WebAudio synthesis for collect pop, larger thunk, ambient wind, and occasional Smudge chirp.
  - Local MP3 soundtrack playlist startup after the first movement key, with automatic track advance.
  - Runtime music/effects volume and mute settings controlled from Options.
- `scripts/generate_audio_assets.py`
  - Generates redistributable local WAV files in `public/assets/audio/` for continuity and optional future use.

## Research basis

The map and landmark data were checked against web sources during creation, including:

- Guinness World Records: largest hockey stick dimensions and construction facts.
  - https://www.guinnessworldrecords.com/world-records/largest-hockey-stick
- VancouverIsland.com: hockey stick removal date, Cowichan Community Centre address, and historical notes.
  - https://vancouverisland.com/things-to-do-and-see/attractions/worlds-largest-hockey-stick-puck/
- Cowichan Capitals: hockey stick on the east side of the Cowichan Community Centre.
  - https://www.cowichancapitals.com/cowichan-community-centre
- HistoricPlaces.ca: former Canadian Pacific / E&N Duncan Train Station architecture.
  - https://www.historicplaces.ca/en/rep-reg/place-lieu.aspx?id=15463&pid=0
- Cowichan Valley Museum: historic 1912 E&N station, Charles Hoey Park context.
  - https://cvmuseum.ca/
- Duncan Garage Cafe history: 330 Duncan Street and garage origin/history.
  - https://duncangaragecafe.ca/pages/garage-history
- City of Duncan Totems Tour: over 40 totems, interpretive signs, copyright/respect policy.
  - https://duncan.ca/visitors/totems-tour/
- BC Parks and Wild Coast Publishing: Mount Tzuhalem ecological reserve, Garry oak, Douglas-fir, arbutus, wildflower meadows.
  - https://bcparks.ca/mount-tzuhalem-ecological-reserve/
  - https://www.wildcoast.ca/pages/explore-cowichan-mount-tzuhalem
- OpenStreetMap Wiki: approximate Duncan center coordinate.
  - https://wiki.openstreetmap.org/wiki/Duncan
- Redfin and postal-code lookup pages for 6030 Stoneridge Road townhouse/postal-code context.
  - https://www.redfin.ca/bc/north-cowichan/6030-Stoneridge-Rd-V9L-0B1/home/155355302
  - https://can.youbianku.com/postcode/V9L_0B1

User-supplied research PDFs and the Smudge reference sheet were also used as local source material.

## Known limitations

- The map is intentionally compressed and stylized, not GIS-accurate. Exact parcel geometry for the private Stoneridge Road address was not copied.
- The hockey stick was removed in 2024 in the real world, but the game includes it because the requested gameplay centers on iconic Duncan objects.
- Totem poles are represented as respectful abstract cedar columns with geometric color bands. The project does not copy named poles, carver-specific designs, sacred figures, or protected imagery.
- Smudge is procedural rather than a scanned or downloaded cat mesh. This avoids unclear model licensing and keeps runtime fully offline.
- There is no character controller collision against every building wall. The physics target is Katamari-style movement and collectible collision, using lightweight broadphase logic.
- `npm install` reported two moderate transitive dependency advisories during setup. The build succeeds. A future dependency hygiene pass can update packages and verify the advisories are not runtime-relevant.

## Suggested next work

The next major pass is defined in root `implementation_plan.md`.

Required first playable order:

1. Yellow Footprint Trail.
2. Farmers' Market Tent Maze.
3. Cowichan Valley Museum / Duncan Train Station archive mode.
4. Totem Resonance Nodes with protected-landmark rules.
5. Station Street Mural Alley.

Design constraint: adapt the existing Duncan sections. Do not invent a new town layout. Each mechanic needs section-specific lane width, approach angle, pickup density, obstacle language, local state progression, and recovery behavior.

Secondary backlog after the first playable scope:

1. Charles Hoey Park Garden Rings.
2. Friendship Square / Hiiye'yutul' mutable plaza states.
3. Kenneth / Station Street shopfront bounceables.
4. BC Forest Discovery Centre rail loop.
5. Ghost of the Giant Hockey Stick quest.
6. Optional gamepad input, pause/settings refinements, particle bursts, and Playwright smoke tests.
