# PROJECT_BIBLE: S'mores Katamari

Append-only project ledger. Do not rewrite prior entries.

## 2026-05-21 - Bible Initialized

- Workspace root: `/Users/andrew/Library/Mobile Documents/com~apple~CloudDocs/Projects/S'mores'Katamari`
- App root: `/Users/andrew/Library/Mobile Documents/com~apple~CloudDocs/Projects/S'mores'Katamari/smudge-rolls-duncan`
- Git status at initialization: no `.git` repository found in the workspace root or app root.
- Existing handoff files read before this ledger was created: `smudge-rolls-duncan/README.md`, `smudge-rolls-duncan/PROJECT_HANDOFF.md`.
- Soundtrack integration and build work had already been completed before this Bible instruction was received.
- Rule from user: use this Bible after every significant step and edit it additively only.

## 2026-05-21 - Repository Packaging Scope

- Verified target GitHub repository exists: `westkitty/S-mores-Katamari` at `https://github.com/westkitty/S-mores-Katamari`.
- GitHub CLI authentication is available for account `westkitty`.
- Added root `.gitignore` to exclude `.DS_Store`, `node_modules/`, `dist/`, and the original sibling `game soundtracks/` staging folder.
- Rationale: committed runtime soundtrack assets live under `smudge-rolls-duncan/public/assets/audio/music/`; committing the sibling staging folder would duplicate soundtrack files and add non-runtime clutter.

## 2026-05-21 - Git Initialized

- Ran `git init -b main` at the workspace root.
- Added remote `origin` as `https://github.com/westkitty/S-mores-Katamari.git`.
- Initial untracked set after init: `.gitignore`, `PROJECT_BIBLE.md`, `smudge-rolls-duncan/`.
- No commit existed before this step.

## 2026-05-21 - Files Staged

- Ran `git add .` from the workspace root.
- Confirmed ignored paths remain excluded: `.DS_Store`, `game soundtracks/`, `smudge-rolls-duncan/dist/`, and `smudge-rolls-duncan/node_modules/`.
- Staged source includes the React/Three game, docs, generated local audio effects, eight runtime soundtrack MP3 files under `smudge-rolls-duncan/public/assets/audio/music/`, and the build-copy helper script.
- Root `PROJECT_BIBLE.md` was updated after staging and must be re-staged before commit.

## 2026-05-21 - Initial Commit Created

- Created initial root commit: `bd0c6fc Initial S'mores Katamari game build`.
- Commit included 57 files and 5,441 inserted lines.
- Commit includes the playable app source, runtime soundtrack assets, docs, root `.gitignore`, and this append-only Bible.
- This entry was appended after the initial commit and will be included by amending the commit before any push.

## 2026-05-21 - Commit Hash Correction After Amend

- Previous Bible entry records pre-amend commit `bd0c6fc`.
- After amending to include the post-commit Bible entry, the current commit became `df4ccc3 Initial S'mores Katamari game build`.
- This correction is additive; the prior line is intentionally left untouched.

## 2026-05-21 - Final Pre-Push Commit Note

- Amending a commit changes its hash, so the previous hash entries are historical pre-amend markers, not immutable final identifiers.
- Final commit identity for any handoff must be verified with `git log -1 --oneline` after amendments stop.
- Next step: push branch `main` to `origin`.

## 2026-05-21 - Initial Push Completed

- Pushed branch `main` to `origin` at `https://github.com/westkitty/S-mores-Katamari.git`.
- Push output reported: `[new branch] main -> main`.
- Local branch `main` is now tracking `origin/main`.
- Pre-push game-build commit was `9358ad4 Initial S'mores Katamari game build`.
- This entry records the completed remote publication step and will be committed as an additive Bible follow-up.

## 2026-05-21 - UI/Title Revision Discovery

- User requested the in-game top HUD box be removed because it blocks gameplay visibility.
- User requested Enter-to-start level flow and title-page use of the dropped title-card asset.
- Found one new title-card candidate: `smudge-rolls-duncan/17cbaf05-6b1b-4642-8bc6-1f988c6ad1c9.png`.
- Title-card content includes Adventure, Collection, Options, Extras, and `Press Start`; implementation scope for this pass: Adventure starts play, Collection is present but not built out, Options exposes touch/audio settings, Extras is removed.
- User also requested more visual depth through textures/procedural texture work and simple moving world objects such as cars.

## 2026-05-21 - Title Asset Staged For Runtime

- Moved dropped title-card image from `smudge-rolls-duncan/17cbaf05-6b1b-4642-8bc6-1f988c6ad1c9.png` to `smudge-rolls-duncan/public/assets/title/smores-title-card.png`.
- Cleared extended attributes on the runtime title image with `xattr -c` to avoid the iCloud/quarantine copy stalls observed with MP3 assets.
- The title card will be used as full-screen menu art; source root will not keep the random UUID filename.

## 2026-05-21 - Source Attribute Cleanup

- Several existing source files still had macOS quarantine attributes, causing simple reads to hang in this iCloud Drive checkout.
- Ran recursive `xattr -cr` on source/docs/package files before code edits.
- This mirrors the prior MP3 copy issue and prevents local tooling from blocking on ordinary reads.

## 2026-05-21 - Title/Menu, Touch Controls, Materials, Traffic Implemented

- Replaced gameplay HUD/control-card flow with a full-screen title/menu overlay driven by `src/game/ui/TitleScreen.jsx`.
- Title screen uses `/assets/title/smores-title-card.png`, animated sparkle elements, and a short CSS Smudge/ball roll-out when Adventure starts.
- Adventure starts the game via click or Enter; Collection is visible but disabled for this pass; Options exposes touch controls, mute, music volume, and effects volume; Extras is not implemented.
- Gameplay view no longer renders the top HUD box or bottom instruction card, preserving visibility while playing.
- Added optional touch movement through `src/game/ui/TouchControls.jsx` and extended keyboard input state with `touchX/touchZ`.
- Added runtime audio option support in `AudioEngine.setOptions()`.
- Added procedural grass/asphalt/sidewalk CanvasTexture materials via `src/game/world/proceduralTextures.js`.
- Added simple moving traffic via `src/game/world/MovingTraffic.jsx`; cars move on road paths and can be collected once the Katamari is large enough.

## 2026-05-21 - Build Copy Strategy Adjusted

- Build initially stalled again while copying MP3 data from `public/assets/audio/music/` into `dist/`.
- `com.apple.macl` extended attributes remain on the downloaded MP3 files even after ordinary `xattr -c`, and byte-copy tools can still block in this iCloud path.
- Updated `scripts/copy_public_assets.sh` to hard-link public files into `dist/` after Vite builds instead of reading and rewriting the asset bytes.
- Rationale: `dist/` is generated output on the same filesystem; hard links preserve normal served file paths without duplicating or re-reading large quarantined media.

## 2026-05-21 - Build Verification After UI Revision

- Production build completed after title/menu, touch-control, procedural-material, and moving-traffic changes.
- Verified `dist/assets/audio/music/` contains 8 soundtrack files.
- Verified `dist/assets/title/smores-title-card.png` exists and is linked into the build output.
- Build command used for the successful run: `node node_modules/esbuild/bin/esbuild --version && rm -rf dist && node node_modules/vite/bin/vite.js build && ./scripts/copy_public_assets.sh` from the app root.
- System Node/Vite sometimes stalls on iCloud-backed files; the successful build completed after waiting for Vite transform to finish and using hard links for public assets.

## 2026-05-21 - Title Overlay Polish

- Browser screenshot showed the custom `Press Enter to Start` prompt collided with the artwork's built-in bottom `Press Start` text.
- Browser screenshot also showed the objective copy overlapping the artwork's lower-right credits area.
- Moved the Enter prompt and objective text into the left title-menu panel so the title art stays readable and Extras remains covered by the custom three-button menu.

## 2026-05-21 - Browser Verification After UI Revision

- Served built `dist/` via `python3 -m http.server 4173 -d dist` because Vite preview intermittently hangs in this iCloud-backed checkout.
- Browser verification confirmed the title screen renders with the title-card image and interactive Adventure, Collection, and Options menu entries.
- Browser verification confirmed Extras is absent from the interactive menu.
- Browser verification confirmed pressing Enter starts gameplay.
- Browser verification confirmed gameplay canvas renders with no `.hud` and no `.controls-card` visible.
- Browser verification confirmed Options exposes touch controls and audio settings, and enabling touch controls displays `.touch-pad` after starting.
- Updated README, project handoff, asset manifest, and smoke test notes to reflect the UI/title/material/traffic changes.

## 2026-05-21 - Commit Scope Check

- Pre-commit status showed two untracked GLB files under `collectables/`: `smudge-collectible.glb` and `bryan-plaid-collectible.glb`.
- User explicitly said not to worry about the Collection section this turn, so those GLB files are left unstaged and untouched.
- Confirmed Git is not tracking `smudge-rolls-duncan/dist/` or `smudge-rolls-duncan/node_modules/`.

## 2026-05-21 - UI Revision Commit Pushed

- Committed UI/title/material/traffic revision as `5a3051b Revise title flow and gameplay visibility`.
- Pushed commit to `origin/main` at `westkitty/S-mores-Katamari`.
- Commit intentionally excluded untracked `collectables/*.glb` files because Collection work was out of scope for this turn.
- Latest verified runtime behavior before commit: title screen renders, Extras absent from interactive menu, Enter starts gameplay, gameplay HUD/control card absent, touch controls appear when enabled, and production build passes.

## 2026-05-21 - Branch Alignment and Redundant Files Audit

- Discovered branch `origin/codex/hidden-dev-mode` containing the secret transparent click-the-star dev mode triggers, `FreeFlyCamera.jsx`, and title options menu.
- Successfully merged branch `origin/codex/hidden-dev-mode` into `main` cleanly without conflicts.
- Confirmed the 8 parallel background soundtrack MP3s in `public/assets/audio/music` play and cycle seamlessly.
- Confirmed full kinematic rolling physics with inertia and momentum are active in `kinematicPhysics.js`.
- Identified that duplicate React 19 files were added at the root level in error during a previous turn's context history reset.
- Outlined a plan in `implementation_plan.md` to remove these duplicate root-level boilerplate files and establish `smudge-rolls-duncan` as the master code directory.

## 2026-05-21 - Phase 2 Initialized: Smudge's House Interior Recovery & Planning

- Recovered the high-fidelity detailed geometries for `SmudgesHouse.jsx` and the coordinate logic of `GameScene.jsx` from the historical git commit `030338a`.
- Analyzed and calculated the precise placement coordinates: positioning `SmudgesHouse` at `[-98.5, 0, 60]` puts the starting brick fireplace hearth exactly at the player starting coordinates `[-105, 0.4, 58]` in the Stoneridge residential zone.
- Drafted Phase 2 plan in `implementation_plan.md` and `task.md` outlining the integration strategy, filtering overlapping generic townhouses in `Townhouses.jsx`, and configuring start positions in `constants.js` to spawn the player inside the fireplace hearth next to the yellow shag rug.

## 2026-05-21 - Phase 2 Execution: Smudge's House Interior & Starting Items Placed

- Created the custom high-fidelity townhouse duplex building `SmudgesHouse.jsx` with detailed golden hardwood floors, fireplace hearth spawn pad, ceramic kitchen tiles, curved granite breakfast bar, vaulted cedar rafter beams, and backyard lawn/wooden fences.
- Modified `Townhouses.jsx` to render the custom `SmudgesHouse` at `[-98.5, 0, 60]` and cleanly omitted overlapping generic townhouse units at indices `2, 3, and 4` in rows `z = 76` and `z = 43` to open up the residential spawn slot.
- Adjusted player starting coordinates in `constants.js` to `[-105, 0.4, 58]`, successfully spawning the Katamari on top of the shag rug right in front of the brick hearth fireplace.
- Injected specific starting items (toy blocks, coffee cups, takeout containers, oak leaves, and pinecones) scattered throughout the living room rug, kitchen floor, curved bar, and wooden patio deck to provide instant, responsive play targets at spawn.
- Ran production build `npm run build` and verified it compiles perfectly in 1.81 seconds with zero warnings or errors.
- Verified background Vite dev server successfully processes live changes and performs Hot Module Replacement (HMR).

## 2026-05-21 - Phase 3 Execution: 3D Geography, Cozy Bed Start, Dev Mode Alignment & Sunken Marsh Collectibles

- Mounted the custom, low-poly 3D `Geography.jsx` (valley floor, Mount Prevost & Mount Tzouhalem peaks, sloped gravel Cowichan River channel, and Somenos Marsh basin) inside `DuncanWorld.jsx`.
- Replaced the old, flat `Ground` and `MountainBackdrop` meshes with the new 3D geography.
- Mounted the newly designed, stylized building components (`CommunityCentre.jsx`, `DowntownBuildings.jsx`, and `TransitionCottages.jsx`) in their exact thematic coordinates inside `DuncanWorld.jsx` in the correct layered rendering order.
- Set the main starting spawn point in `constants.js` (`PLAYER.START_POSITION`) to Smudge's bed mattress at coordinates `[-103, 0.95, 65.5]`, placing Smudge and the Katamari resting perfectly on the bed at level start.
- Snapped the Developer Mode camera (`FreeFlyCamera.jsx`) to `[-103, 7.8, 71.5]` looking down at `[-103, 0.95, 65.5]` to ensure immediate alignment right over the bedroom interior when entering Dev Mode.
- Created actual collectible items (cups, toy blocks, river pebbles, waterlogged pinecones, decaying oak leaves, and silt-covered cones) on the muddy floor of Somenos Marsh (`Y: -1.38`). The Katamari can seamlessly roll down into the `Y: -1.5` deep basin and catch these submerged items underwater.
- Successfully verified the entire code compiles cleanly, running `npm run build` with zero errors or warnings.

## 2026-05-21 - Phase 4 & 5 Polish & Polish Sweep Completed

- Re-imported and rendered the glassmorphic HUD panel in `Game.jsx`, displaying real-time rolling metrics, collection ratios, and dynamic zone tracking (e.g., "Somenos Marsh Basin", "6030 Stoneridge Road") without blocking gameplay canvas center-screen view.
- Refactored `TouchControls.jsx` to completely eliminate touch event latency and ghost touches by utilizing a unified modern `PointerEvents` setup (`onPointerDown`, `onPointerMove`, `onPointerUp`, `onPointerCancel`).
- Added robust Pointer Capture in the joystick handlers (`setPointerCapture`/`releasePointerCapture`), guaranteeing that drag gestures are preserved perfectly even when user fingers or mouse cursors slide far beyond the bounds of the joystick container.
- Eliminated state closure stales and React scheduling lags in the joystick loop by replacing standard React state variables in coordinate updates with highly responsive synchronous references (`activeRef`, `coordRef`), while retaining the premium high-speed inertia decay loop via `requestAnimationFrame`.
- Resolved dynamic item matrix welding bugs in `collectionSystem.js` by calculating inverse world matrices dynamically on execution bounds, ensuring moving vehicles weld smoothly to the spinning Katamari sphere.
- Swept the procedural character rendering file `Smudge.jsx` and patched a latent geometry offset defect. The paws were locally offset in Z-space by `9.5cm` due to a historical copy-paste mistake, causing them to float completely detached from the leg pivots. Center-aligned the paws to the legs with a premium, natural `1.2cm` forward-facing toe protrusion.
- Confirmed unit tests in `devModeTrigger.test.js` pass successfully. Verified that production bundles build flawlessly via `npm run build` in 1.87 seconds with zero warnings or errors.

## 2026-05-21 - Phase 5 & 6: World Data Expansion & Landmark Districts Completed

- Expanded the procedural game map coordinates under `ZONES` in `mapLayout.js` by registering 4 new playable zones: École Mount Prevost & Evans Park fields (`somenosFields`), Duncan Sportsplex track (`sportsplex`), McAdam Park & River Trails (`mcAdamPark`), and Charles Hoey Railway Park (`railwayPark`).
- Expanded the central roadway network in `mapLayout.js` with 8 new road vectors (`skinner_road`, `cvt_west`, `cvt_north`, `somenos_road`, `sherman_road`, `craig_street`, `highway_1`, `sportsplex_access`, and `mcadam_trail`).
- Scattered 14 new custom regional items representing loop progression (school buses, goals, hurdles, driftwood, train cars, cabooses, baggage carts, etc.) within `itemGenerator.js` across the 4 newly registered geographical zones.
- Designed and built 5 new rich, high-performance low-poly landmark components under `src/game/world/landmarks/` (`EcoleMountPrevost.jsx`, `EvansPark.jsx`, `DuncanSportsplex.jsx`, `McAdamPark.jsx`, `RailwayPark.jsx`).
- Introduced a premium custom procedural `'gravel'` texture (`drawGravel`) in `proceduralTextures.js` to represent nature trails.
- Refactored `RoadNetwork` in `DuncanWorld.jsx` to apply `gravelMaterial` and dynamically omit curbs/concrete sidewalks/lane stripes when rendering wilderness or river hiking trails.
- Mounted all 5 new district landmarks inside the main game environment (`DuncanWorld.jsx`).
- Verified starting position `[-103, 0.95, 65.5]` on Smudge's starting bed mattress and Dev Mode fly camera snap at `[-103, 7.8, 71.5]` looking down at `[-103, 0.95, 65.5]` remain perfectly aligned.
- Successfully ran the production build (`npm run build`) which compiled cleanly in 2.05 seconds with zero compiler errors or warnings.

## 2026-05-21 - Mechanic-to-Space Implementation Plan Rebuilt

- Re-examined the repository state and confirmed local `main` was clean at commit `d332f77 Implement geographic map and mechanic integration`, one commit ahead of `origin/main` before this documentation pass.
- Confirmed the previously referenced `implementation_plan.md` and `task.md` files were absent from the current root despite earlier Bible references.
- Created a new root `implementation_plan.md` based on the corrected design direction: adapt existing level sections rather than inventing a new town layout.
- The plan requires mechanic-to-space accountability for each interactive section: lane width, approach angle, pickup density, obstacle language, local state progression, recovery behavior, and visual purpose.
- The first playable implementation order is now documented as Yellow Footprint Trail, Farmers' Market, Museum / Train Station archive mode, Totem Resonance, and Mural Alley.
- The plan explicitly rejects a day/night cycle and instead uses local state changes from route completion, market clearing, archive mode, resonance pulses, size tiers, and quest progression.
- Protected cultural anchors are documented as non-collectible, non-destructible, non-obstacle, non-power-up, and non-loot-container landmarks used only for respectful orientation or reveal behavior.
- Replaced the stale root Vite README with project-specific run/build/planning guidance and updated `smudge-rolls-duncan/PROJECT_HANDOFF.md` so suggested next work points to the rebuilt implementation plan.

## 2026-05-21 - Satellite Reference Detail Pass: Station Street Placemaking Cluster

- Added `EnvironmentalDetails.jsx` and mounted it in `DuncanWorld.jsx` as a dedicated world-detail layer for satellite/reference-inspired geometry.
- Filled the existing Station Street / downtown area with public-space detail drawn from Duncan Station Street placemaking references: brick crosswalk strips, pavement mural marks, nature play boulders and water feature, public washroom, covered stage, food pods, bulletin board, covered bike parking, bike staples, bollards, waste/recycling bins, streetlights, rain swale, and street trees.
- This pass adapts the existing downtown section rather than replacing its road/facade layout.

## 2026-05-21 - Satellite Reference Detail Pass: Train Station Tourist Hub Cluster

- Added detail around the existing E&N Duncan Train Station / Cowichan Valley Museum area inside `EnvironmentalDetails.jsx`.
- New station-hub geometry includes a platform arch, totem-tour map stands, tourist information kiosk, suitcase stacks, platform lanterns, rail signs, and garden path spurs.
- Rationale: reference material identifies the station as the museum/tourist information and totem-walk starting point, so the game station now reads as a civic hub instead of only a building beside tracks.

## 2026-05-21 - Satellite Reference Detail Pass: Sportsplex Cluster

- Added Sportsplex satellite-fill detail inside `EnvironmentalDetails.jsx` around the existing running-track landmark.
- New geometry includes two striped parking lots, a lacrosse box, visible fitness-path rings, playground pocket, outdoor fitness stations, and field light towers.
- Rationale: CVRD reference material describes the Sportsplex as a larger multi-use facility with track, cushioned path, fitness equipment, fields, lacrosse box, lighting, parking, playground, and nature walk; this makes the in-game Sportsplex read less like a lone oval.

## 2026-05-21 - Satellite Reference Detail Pass: River and Forest Edge Cluster

- Added McAdam/Cowichan River edge detail and a compressed BC Forest Discovery Centre side-diorama inside `EnvironmentalDetails.jsx`.
- New river detail includes drift logs, trail signs, dog-park style gate, and a gravel trail spur near the existing McAdam Park route.
- New forest-discovery detail includes a miniature rail loop, small train, log deck, forestry-machine silhouette, and trailhead board to echo the area's open-air forestry museum and railway identity without adding a separate level.

## 2026-05-21 - Satellite Reference Detail Pass: Somenos Marsh Habitat Cluster

- Added Somenos Marsh habitat detail inside `EnvironmentalDetails.jsx` around the existing lowered marsh basin.
- New geometry includes two boardwalk runs, reed patches, marsh birds, and an observation blind.
- Rationale: the game already supported rolling into the marsh basin and collecting sunken items; this pass gives the wetland visible habitat structure and readable edges.

## 2026-05-21 - Next Moves After Satellite Reference Detail Pass

- Next implementation moves should turn the new environmental detail into intentional gameplay lanes, starting with the Yellow Footprint Trail through downtown, then Farmers' Market density and Station archive-mode transformation.
- Keep the new `EnvironmentalDetails.jsx` layer as visual/place scaffolding unless a later mechanic needs a prop to become collectible, movable, or stateful.
- Before adding more broad world detail, run a visual pass through Developer Mode to check sightlines, prop density, and collision readability around downtown, the station, Sportsplex, McAdam/River edge, and Somenos Marsh.

## 2026-05-21 - Yellow Footprint Trail State Slice

- Added tested route progress helpers in `routeProgress.js` with ordered marker activation, combo counting, completion state, and missed-marker recovery hints.
- Added `routeProgress.test.js` and confirmed the test first failed because the route progress module did not exist, then passed after implementation.

## 2026-05-21 - Yellow Footprint Trail Rendered Through Downtown

- Added `routeLayout.js` with a Yellow Footprint Trail route from the Stoneridge/transition approach through the station-facing downtown corridor, plaza entry, mural read, shopfront middle, market mouth, and return sightline.
- Added `RouteMarkers.jsx` to render non-colliding glowing paw/arrow markers with active, completed, future, recovery, and bonus-branch visual states.
- Wired route progress into `Game.jsx` so player proximity advances markers during normal play, dims completed route steps, and unlocks the first guided-chaos alley branch after the station-street crossing.
- Verified `node --test src/game/world/routeProgress.test.js src/game/devMode/devModeTrigger.test.js`, `npm run build`, and `git diff --check` all pass.

## 2026-05-21 - Farmers' Market First Playable Slice

- Added `marketLayout.js` and `marketLayout.test.js` to lock the first-playable market shape: lanes stay at or above `2.8m`, with three reward alcoves tied to named corridors.
- Added `FarmersMarket.jsx` and mounted it in `DuncanWorld.jsx`, creating a visible Station Street market maze with lane guides, soft tent gates, folded tents, table corridors, and reward pockets.
- Added collectible market clutter types (`produce_crate`, `market_muffin`, `flower_bucket`) and placed them deliberately along table rows, lane edges, and reward alcoves via `itemGenerator.js`.
- Verified `node --test src/game/world/marketLayout.test.js src/game/world/routeProgress.test.js src/game/devMode/devModeTrigger.test.js`, `npm run build`, and `git diff --check` all pass.

## 2026-05-29 - geoAnchors Coordinate Conversion Foundation Implemented

- Created the `geoAnchors.js` module implementing a local tangent-plane coordinate conversion system.
- Centered origin coordinates at Downtown City Square `[0, 0, 0]` (lat: `48.7775`, lon: `-123.6998`) with exact scales of 73351 m/deg lon and 111319 m/deg lat.
- Created `geoAnchors.test.js` validating conversion accuracy within a 15cm margin of rounding error for all pre-declared anchors.
- Confirmed that no road, landmark, spawner, or player spawn coordinates have been moved yet.
- Bounding box static wall collisions remain blocked and un-implemented until the map geometry is stabilized.

## 2026-05-29 - approvedMapLayout Approved 1:1 Map Dataset Implemented

- Created the `approvedMapLayout.js` module defining the 1:1 anchor registry, progression routes, and spawner zones.
- Anchors and routes are calculated programmatically using `convertToLocalMeters` to guarantee mathematical consistency.
- Pre-defined the Blue, Orange, and Pink routes; any route segment lacking OSM/GPX data is explicitly flagged as `needsVerification: true` and `sourceStatus: 'placeholder'`.
- Created `approvedMapLayout.test.js` verifying schema validation, conversion tolerances, and placeholder flags.
- Confirmed that the new layout dataset is strictly data-only and has not been wired into active game rendering yet.
- Bounding box static wall collisions remain blocked.

## 2026-05-29 - approvedMapGeometry Approved 1:1 Map Geometry Scaffold Implemented

- Created `approvedMapGeometry.js` defining the full 1:1 playable boundary box corners, road centerlines, progression route polylines, landmark footprints, park polygons, and water shapes programmatically georeferenced through `convertToLocalMeters`.
- Configured routes and centerlines covering the entire continuous Stoneridge Road duplex spawn down Lakes Road descent to Downtown Duncan.
- Route segments lacking OSM data are explicitly marked as `sourceStatus: 'placeholder'` and `needsVerification: true`.
- Created `ApprovedMapPreview.jsx` component visualizing the 1:1 boundary borders, roads, colored progression route trails, and landmark footprints in transparent 3D previews using low-cost React Three Fiber meshes.
- Modified `DuncanWorld.jsx` to receive `showApprovedMapPreview` prop defaulting to `false`, safely gating the 1:1 overlay preview layer from replacing or interfering with active gameplay rendering.
- Created `approvedMapGeometry.test.js` asserting bounds coverage, route structures, and schema consistency.
- Bounding box static wall collisions remain blocked.

## 2026-05-29 - approvedMapGeometry Dev Preview Toggle Implemented

- Added query parameter `?approvedMapPreview=1` support in `Game.jsx` to dynamically initialize preview visibility.
- Exposed a test-only API handle on `window.__smoresTestApi` (containing `setShowApprovedMapPreview` and `showApprovedMapPreview`) for programmatic control during automation or browser console debugging.
- Gated the preview so it defaults to `false` (hidden) during normal gameplay, preserving 100% stable active gameplay behavior.
- Passed `showApprovedMapPreview` state from `GameScene` to `DuncanWorld` to toggle the 1:1 map geometry preview.
- Created unit tests in `approvedMapGeometry.test.js` validating the URL search parameter logic under the Node execution environment.
- Bounding box static wall collisions remain blocked.

## 2026-05-29 - Clean Map Lab Rebuild Scene Started

- Added isolated `?mapLab=1` mode for `S'mores'Katamari Map Lab` before normal gameplay systems are constructed.
- Map Lab renders its own clean planning scene and HUD only; it does not mount `DuncanWorld`, route markers, moving traffic, player, touch controls, collectibles, or item spawners.
- Acquired raw Overpass OpenStreetMap JSON for the approved Stoneridge-to-Downtown bounding box at `src/game/maplab/source/approved-map-overpass.json`.
- Added Map Lab data groups for bounds, blue/orange/pink routes, road/trail skeleton, water, parks, landmark anchors, and zones with `sourceStatus`, `needsVerification`, `sourceNote`, and `gameplayRole` metadata on each group.
- Marked geometry that is not directly traceable to the acquired OpenStreetMap data as placeholder, including Stoneridge house/road and several approved landmark footprints.
- Corrected safe user-facing legacy `Smudge Rolls Duncan` labels to `S'mores'Katamari` in app title/HUD constants and top-level app docs.
- Verified normal gameplay remains the default route and Map Lab browser verification shows the clean lab scene without the old gameplay world.

## 2026-05-29 - Map Lab Visual Verification Screenshots Captured

- Resolved the title-screen screenshot duplicate issue by temporarily lifting automation test APIs to the top-level of `Game.jsx` and integrating coordinate overrides directly inside `FreeFlyCamera.jsx`'s R3F frame loop.
- Executed Playwright screenshot automation script `node scripts/take_20_screenshots.js` which successfully bypassed the Title Screen, triggered Dev Mode, and captured 24 georeferenced landmark viewpoints spanning Stoneridge duplex bedroom, lakes road descent, station platform, sportsplex track, marsh boardwalk, and downtown road networks.
- Compiled all 26 visual assets (Map Lab planning top-down, normal title flow, and the 24 viewpoints) into a portable visual dashboard `maplab_screenshot_review.html` (7.7 MB, fully Base64-encoded).
- Generated a lightweight review companion file `maplab_screenshot_review_shared.html` (31.4 KB) using relative local image references to be shared easily within context-confined chat systems.
- Restored `Game.jsx` and `FreeFlyCamera.jsx` to their clean tracked states to keep the app's functional files pristine.

## 2026-05-29 - Forensic Handoff & Total Project Audit Completed

- Conducted a total project forensic audit of build pipelines, test suites, procedurals, asset provenance, and physics boundaries.
- Confirmed that all 23 unit tests pass cleanly under Node in 414ms, and Vite compiles production client environment in 503ms.
- Confirmed that static building/wall collisions are currently un-implemented (player clips through all landmarks).
- Generated a self-contained total project report and staging package `smores-katamari-total-project-audit.zip` (5.9 MB) and `smores-katamari-total-project-audit.html` (317 KB) detailing workspace identity, raw command outputs, risk registers, contradiction ledgers, and 15 recommended next moves.

## 2026-05-30 - Canonical Workspace Unification Audit

- Confirmed the canonical path is `/Users/andrew/Smores_Katamari`; the old apostrophe path `/Users/andrew/S'more'sKatamari` was inspected as a shell/path hazard and treated as a source of evidence rather than the active workspace.
- Inspected `/Users/andrew/Smores_Katamari_partial_20260521-115707` and found it empty, with no Git history, app source, package files, or recovery material to merge.
- Preserved selected non-runtime evidence from the apostrophe path under `archive/unified-source-evidence/apostrophe-source/`; stale nested runtime snapshots, music/audio, `title assets/`, `incoming_assets/`, and `smudge_model/` were intentionally not staged or merged.
- Verified `recovery/canonical-map-foundation-20260529` exists and rejected it for active runtime because it adds the failed `CanonicalGameplayOverlay`, `collisionResolver.*`, and `smoresMapFoundation.js` visual-map abstraction stack without fresh screenshot proof of player-facing improvement.
- Verified package-lock registry cleanup commits `2b309a05e2173a6d65a3a32a949b53d9930954e4` and `7c8a23e5ab12f532b4975a3b1fedc632ce05b1a3` exist and touch only `smudge-rolls-duncan/package-lock.json`; preserved the cleanup from `recovery/visual-map-foundation-reset-20260530`.
- Confirmed `smudge-rolls-duncan/package-lock.json` now uses public `registry.npmjs.org` URLs and no internal OpenAI Artifactory URLs remain.
- Verified `copyPublicDir: false` remains in `vite.config.js`, the build still invokes `./scripts/copy_public_assets.sh`, and the hard-link script remains executable.
- Validation results: `npm ci --registry=https://registry.npmjs.org` passed, Node tests passed with 23/23, and `npm run build` passed. `npm audit` still fails with two known moderate `esbuild`/Vite advisories requiring a forced Vite change outside the stated dependency range.
- Unresolved: `/tmp/smores-visual-audit/*` screenshots were missing, so no visual improvement claim is made for the rejected failed branch.

## 2026-05-30 - Offline OSM Compiler Pipeline & Debug Layer Completed

- Created a new feature branch `feature/offline-osm-compiler-debug-layer` branched from the unification branch `chore/unify-canonical-directory`.
- Installed `fast-xml-parser` as a dev dependency at the root package level to handle XML parsing offline.
- Created [osmDuncanLayout.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/generated/osmDuncanLayout.js) as a safe generated-data stub. This maintains game build and run capabilities when no OpenStreetMap source file has been compiled yet.
- Developed an offline OSM compiler script [compileOsmMap.js](file:///Users/andrew/Smores_Katamari/tools/osm/compileOsmMap.js) written in native ESM to align with the root package `"type": "module"`. The compiler:
  - Exits with exit code `1` and prints a clear warning if the local source extract `tools/osm/downtown_duncan.osm` is absent.
  - Translates OSM nodes relative to origin Craig St / Kenneth St (`lat: 48.7787, lon: -123.7079`) using compression factor `2.5`.
  - Compiles building footprints and allowed road segment waypoints into static dimensions.
  - Automatically appends ODbL copyright attributions to the generated layout script.
- Patched [DuncanWorld.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/DuncanWorld.jsx) to accept a `showOsmDebug` boolean (default `false`), rendering OSM building footprints as wireframe boxes (`meshBasicMaterial color="#00ffcc" wireframe transparent opacity={0.25}`) centered above the ground terrain when active.
- Wired `showOsmDebug = false` as a safe local false-default parameter in [Game.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/Game.jsx) and passed it to the world mount without breaking any existing state props.
- Appended OpenStreetMap attribution to the root `README.md` file.
- Verified that `tools/osm/downtown_duncan.osm` is absent from the workspace. Verified that the compiler gracefully fails with a clean warning, that all 23 unit tests pass successfully under Node, and that the production client builds successfully in 3.67 seconds with zero compiler errors.
- Confirmed that protected local directories `incoming_assets/` and `smudge_model/` remained strictly unstaged and untouched.
- Confirmed that no rejected visual-map branch files or loaders were introduced.

## 2026-05-30 - OpenStreetMap Downtown Duncan Data Compiled

- Obtained a real-world OpenStreetMap XML extract for downtown Duncan, BC using the Overpass API (`overpass-api.de/api/interpreter`).
- Saved the Overpass query QL schema to [downtown_duncan.overpassql](file:///Users/andrew/Smores_Katamari/tools/osm/downtown_duncan.overpassql) using a bounding box centered on Craig St / Kenneth St (`south: 48.7700, west: -123.7250, north: 48.7900, east: -123.6900`).
- Downloaded the verified 6.3 Megabyte [downtown_duncan.osm](file:///Users/andrew/Smores_Katamari/tools/osm/downtown_duncan.osm) extract by mimicking an identified custom HTTP User-Agent.
- Executed the offline compiler script `tools/osm/compileOsmMap.js` from the repository root.
- The compiler successfully processed the XML extract and wrote `1.9M` of parsed static coordinates to [osmDuncanLayout.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/generated/osmDuncanLayout.js):
  - Compiled building footprints: 1,661
  - Compiled road segments: 746
  - Skipped multipolygon building relations: 7
  - Skipped malformed/empty ways: 15
- Verified that `osmDuncanLayout.js` contains a correct metadata block with `generated: true`.
- Ran the production client compiler (`npm run build`) and verified that the bundle builds cleanly with zero warnings or errors.
- Verified that all 23 unit tests pass successfully under Node.
- Confirmed that protected local directories `incoming_assets/` and `smudge_model/` remained strictly untracked, untouched, and unstaged.
- Confirmed that no real-world geometry is promoted to kinematic physics, colliders, or active collision resolvers, keeping the procedural environment authoritative for gameplay.

## 2026-05-30 - Developer OSM Debug Tooling & Dev Camera Upgrades Completed

- Created a new feature branch `feature/osm-debug-tooling-and-dev-camera` Branched from `main`.
- Developed URL-gated Settings Parser [osmDebugSettings.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/debug/osmDebugSettings.js) mapping query parameters (`?osmDebug=1`, `?osmRoads=1`, `?osmFootprints=1`, `?osmStats=1`, clamp options `osmLimit`, `osmOpacity`, `osmYOffset`).
- Added native Node unit tests [osmDebugSettings.test.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/debug/osmDebugSettings.test.js) validating parser and clamping boundaries with 8/8 tests passing.
- Developed a high-performance, single-draw-call visual component [OsmDebugLayer.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/OsmDebugLayer.jsx) using `THREE.BufferGeometry` flat array layouts. Mapped roads to yellow (`#ffcc00`) and footprint paths to magenta (`#ff00ff`) using `settings.yOffset` as `y` coordinates to prevent per-frame recreation.
- Integrated settings and `<OsmDebugLayer>` into [DuncanWorld.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/DuncanWorld.jsx) and [Game.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/Game.jsx).
- Mounted a sleek, glassmorphic floating DOM stats overlay panel at `top-right` under the Dev Mode indicator (not overlapping normal gameplay HUD) when `osmStats=1` displaying parsed counts, clamps, and diagnostic reference warnings.
- Tripled `FreeFlyCamera.jsx` free fly speed using named constant `FREE_FLY_BASE_SPEED = 42` to expedite developer navigation.
- Created analysis script [analyzeOsmLayout.js](file:///Users/andrew/Smores_Katamari/tools/osm/analyzeOsmLayout.js) reporting the top 10 buildings by footprint area (not volume), saving the result to `/tmp/smores-osm-visual-qa/osm-layout-analysis.txt`.
- Created [writeOsmQaReport.js](file:///Users/andrew/Smores_Katamari/tools/osm/writeOsmQaReport.js) rendering a premium HTML diagnostics dashboard at `/tmp/smores-osm-visual-qa/index.html`.
- Verified all 8 parser unit tests and the production client Vite build successfully.

## 2026-05-30 - Developer OSM Calibration, Dev Bookmarks, and Gameplay Feel Upgrades Completed

- Created a new feature branch `feature/osm-calibration-bookmarks-gameplay-pass` branched from `main`.
- Implemented visual background and fog adjustments in [Game.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/Game.jsx) to deep navy twilight color `#1a2436` for high contrast overlay readability.
- Added non-destructive runtime calibration controls by parsing `osmOffsetX`, `osmOffsetZ`, `osmScale`, and `osmRotateDeg` in [osmDebugSettings.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/debug/osmDebugSettings.js) with boundary clamping.
- Extended unit tests in [osmDebugSettings.test.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/debug/osmDebugSettings.test.js) validating calibration settings (9/9 passing).
- Patched [OsmDebugLayer.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/OsmDebugLayer.jsx) to dynamically apply visual transformations to building boxes, road centerlines, and footprint loop meshes inside memoized render blocks without mutating source arrays.
- Created bookmarks module [cameraBookmarks.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/devMode/cameraBookmarks.js) defining 6 named overhead map-reading vantages for rapid QA.
- Integrated bookmark snapped jumps Digit1 through Digit6 into [FreeFlyCamera.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/player/FreeFlyCamera.jsx) with euler state synchronizations, avoiding visual snapping during subsequent mouse drags.
- Added a compact visible DevMode active bookmark indicator row directly inside the top-right overlay stats HUD.
- Created [osm-qa-workflow.md](file:///Users/andrew/Smores_Katamari/docs/osm-qa-workflow.md) standardizing quality assurance workflow rules and from-above screenshot conventions under `/tmp/smores-osm-stage4/`.
- Upgraded HTML visual report compiler [writeOsmQaReport.js](file:///Users/andrew/Smores_Katamari/tools/osm/writeOsmQaReport.js) to dynamically check for local bookmark screenshots on disk, displaying checklist progress and custom calibration offsets.
- Implemented a modest, semantically proved set of gameplay feel tweaks in [constants.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/constants.js) and [cameraRig.js](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/player/cameraRig.js):
  - Responsive acceleration: Increased `ACCELERATION` from `10.2` to `12.5` m/s².
  - Steering control: Increased `TURN_SMOOTHING` from `12` to `15.5`.
  - Tighter camera tracking: Increased lerp coefficient multiplier from `5.8` to `7.2`.
  - Scale collection: Increased `COLLECTION_RATIO` from `0.82` to `0.92` to dramatically mitigate early-game collision snagging and make gathering feel smooth.
- Verified that all 32 unit tests pass successfully under Node, Vite compiles bundle cleanly, and the worktree has only the intended staged changes.
- Confirmed that protected directories `incoming_assets/` and `smudge_model/` remained untracked and unstaged.

## 2026-05-30 - Phase 1 Static Wall Collisions Implemented

- **Branch name**: `fix/static-wall-colliders-phase-1`
- **Summary of static collision implementation**:
  - Implemented centralized static collider registry (`STATIC_COLLIDERS`) in `mapLayout.js` representing the E&N Train Station, Duncan Garage Cafe, Cowichan Community Centre Core, and the closed mirrored twin duplex at 6010 Stoneridge Road.
  - Implemented 2D horizontal X/Z AABB collision resolver (`resolveStaticCollisions`) in `kinematicPhysics.js` using inclusive epsilon-aware containment checks, minimum overlap face pushing, normal vector determination, and inward speed dampening while preserving lateral slide velocity.
  - Centralized colliders support a threshold (`blocksUntilRadius`) to cleanly bypass collision boundaries once the player grows past a landmark size.
  - Integrated `resolveStaticCollisions` directly inside the player movement loop `stepKinematicPlayer` in `kinematicPhysics.js` after proposed movement calculation and before committing position.
  - Passed the actual resolved delta movement (`finalDeltaMove`) to `rollBallQuaternion` to prevent visual rolling when the player is blocked by static walls.
  - Preserved all terrain height and Y-elevation calculation behavior exactly.
  - Created [StaticColliderVisualizer.jsx](file:///Users/andrew/Smores_Katamari/smudge-rolls-duncan/src/game/world/StaticColliderVisualizer.jsx) component rendering semi-transparent pink wireframe boxes for active static colliders.
  - Wired the visualizer in `DuncanWorld.jsx` behind a dedicated debug flag supporting `devMode`, `settings.showStaticColliders`, and `?showStaticColliders=1` URL search parameter. Passed `devMode` down from `Game.jsx` to `DuncanWorld.jsx`.
- **Files changed**:
  - `smudge-rolls-duncan/src/game/Game.jsx`
  - `smudge-rolls-duncan/src/game/physics/gameplayFeel.test.js`
  - `smudge-rolls-duncan/src/game/physics/kinematicPhysics.js`
  - `smudge-rolls-duncan/src/game/world/DuncanWorld.jsx`
  - `smudge-rolls-duncan/src/game/world/mapLayout.js`
- **Files created**:
  - `smudge-rolls-duncan/src/game/world/StaticColliderVisualizer.jsx`
- **Tests run and exact pass/fail result**: All 41/41 unit tests passed under Node in 444ms, including 5 brand new dedicated unit tests asserting boundary slide, embedded-center exit, and radius bypass thresholds using local mock test colliders.
- **Build result**: Successful (`npm run build` compiled cleanly in 4.34s) including the copy public assets script.
- **Skipped items**: Totems, sepia, alley drift, Playwright, audio changes, collectible buildings, and asset pipeline changes were successfully skipped in this pass.
- **Caveats**: The Smudge townhouse starting collider is omitted/deferred to avoid trapping the player in their cozy spawning bed mattress at level start, while a safe solid bounding box collider was added for the closed mirrored twin duplex at 6010 Stoneridge Road.
- **Verification checks**: Checked for OpenAI Artifactory leak (none found), verified `copyPublicDir` remains `false` in `vite.config.js`, and `git diff --check` passes cleanly with no trailing whitespace.
- **Git status**: Verified that protected local directories `incoming_assets/` and `smudge_model/` remained untracked and unstaged, and Vite's copyPublicDir remains false.

## 2026-05-31 - Codex Static Collision Audit Corrections

- Corrected the static collision QA language from visual-proof wording to coordinate-audit wording where the original branch report had no screenshot evidence.
- Captured local in-app browser screenshots from the existing DevMode bookmark locations using `?showStaticColliders=1&debugApi=1&devMode=1&devBookmark=N`; screenshot files were stored under `/tmp/smores-osm-stage4/` and were not committed.
- Fixed downtown sidewalk props that had been placed inside permanent storefront static colliders, then added native Node regression coverage proving all deterministic downtown sidewalk props use known item definitions and remain outside raw static collider bounds.
- Hardened DevMode bookmark automation by accepting numeric key fallback events and adding a debug-only URL bookmark entry path for repeatable QA screenshots.
- Corrected `__smoresTestApi` registration so normal gameplay does not create the global test API by default; debug URLs remain the intended access path.

## 2026-05-30 - Phase 1 Collision Polish & Downtown Playability Improvements

- **Branch name**: `fix/static-wall-colliders-phase-1`
- **Summary of follow-up improvements**:
  - **Strengthened Regression Coverage**: Added 3 new unit and integration tests inside `gameplayFeel.test.js` asserting:
    1. Permanent blockers (`blocksUntilRadius: Infinity`) are never bypassed.
    2. `stepKinematicPlayer` proposed movement is properly clamped and velocity zeroed when running into E&N Train Station bounds.
    3. `stepKinematicPlayer` preserves Y/elevation behavior exactly when colliding with the mirrored duplex on Stoneridge Road.
  - **Extended E2E/EAE Test API**: Hardened `__smoresTestApi` inside `Game.jsx` under active debug params (`debugApi=1`, `osmDebug=1`, `showStaticColliders=1`) exposing minimal E2E automation helpers `teleportPlayer(coords)` (with terrain snapping) and `getPlayerPosition()` that safely clean up on unmount.
  - **Coordinate QA & Storefront Colliders**: Enlarged the `community_centre_core` footprint boundary to X `[88, 138]` and Z `[-112, -68]` and registered 5 downtown storefront colliders in `mapLayout.js` (`downtown_shops_north_west`, `downtown_shops_north_east`, `downtown_shops_south_west`, `downtown_shops_south_east`, and `downtown_shops_canada_east`) while keeping active roads and Farmers' Market lane widths clear by coordinate inspection. Browser visual QA still requires a live screenshot/manual pass.
  - **Sidewalk Collectible Clutter Props**: Populated a deterministic set of sidewalk props (trash bins, benches, bicycles, coffee cups, takeout containers, and traffic cones) around Station Street and Canada Avenue inside `itemGenerator.js` using the existing instanced item catalog without introducing any heavy assets.
  - **Pulsing Route Markers**: Snapped `RouteMarkers.jsx` closer to the road surface (`Y: 0.012`) to reduce "floating footprint" effects, faded the completed markers further, and introduced an R3F clock-driven pulsing micro-animation to the active marker.
- **Files changed**:
  - `smudge-rolls-duncan/src/game/Game.jsx`
  - `smudge-rolls-duncan/src/game/physics/gameplayFeel.test.js`
  - `smudge-rolls-duncan/src/game/world/RouteMarkers.jsx`
  - `smudge-rolls-duncan/src/game/world/mapLayout.js`
  - `smudge-rolls-duncan/src/game/world/items/itemGenerator.js`
- **Files created**:
  - `docs/qa/static-colliders-visual-qa.md`
- **Tests run and exact pass/fail result**: All 44/44 unit tests passed under Node in 452ms.
- **Build result**: Successful (`npm run build` compiled cleanly in 4.89s) including the copy public assets script.
- **Git status**: Verified that protected local directories `incoming_assets/` and `smudge_model/` remained untracked and unstaged, and Vite's copyPublicDir remains false.
