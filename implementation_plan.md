# S'mores Katamari Implementation Plan

## Section Adaptation Overview

This design pass adapts the existing Duncan / North Cowichan level sections. It does not invent a new town layout. The current map already has Stoneridge, transition roads, downtown, the Cowichan Community Centre, the E&N station, Somenos Marsh, Cowichan River, sportsplex, McAdam Park, and Charles Hoey Railway Park sections.

The next implementation phase should make each mechanic accountable to physical space. A mechanic is not "placed" until the section has lane width, approach angle, pickup density, obstacle language, state logic, recovery behavior, and a visual reason to exist. Cool clutter without spatial support is just noise. The cat deserves better, apparently.

There is no day/night cycle. All progression is local: sections change through route completion, object clearing, resonance pulses, archive activation, size tiers, and quest progress.

## Section-by-Section Mechanic Fit

### 1. Yellow Footprint Trail

- Section purpose: First readable route through the existing downtown geometry.
- Mechanics assigned to it: Glowing footprint arrows, sequence combo chains, optional shortcut branches, guided-chaos bonus paths, early pickup teaching, missed-step recovery.
- Required spatial shape: A main S-curve route should begin near the Stoneridge-to-downtown transition and lead through Station Street toward the market/station area. Footprints should sit every 5-7 meters on straight sections and every 3-4 meters before turns. Branches should peel off at shallow angles, not hard 90-degree cuts.
- Pickup placement rules: Place tiny pickups just inside the footprint line, never directly on top of footprint markers. Combo pickups should form readable beads along the route edge so the player learns that following the line creates value.
- Obstacle placement rules: Use low clutter outside the footprint line as soft edge pressure. Do not place hard blockers between consecutive footprints. Recovery pickups should sit just past missed turns.
- Player approach path: Player exits the starting residential route, sees the first yellow footprint cluster framed by open road, then follows footprints into denser downtown geometry.
- State changes over time: Completed footprint sequences dim to a warm glow. Missed branches can remain bright until collected. Hidden bonus branches reveal after a clean combo chain.
- Failure/confusion risks: Footprints that look decorative, arrows hidden under pickups, branches that imply required progression, or recovery points that look like punishment.
- Implementation notes: Add a `RouteMarkerSystem` fed by route definitions in `mapLayout.js` or a new `routeLayout.js`. Track local sequence state in simulation data, not renderer-only refs. Render markers as non-colliding visual meshes.

### 2. Farmers' Market Tent Maze

- Section purpose: Early-game pickup density and navigation training.
- Mechanics assigned to it: Soft tent gates, produce-table corridors, reward dead ends, destructible small clutter, route changes after stall clearing.
- Required spatial shape: Place the market in the existing downtown plaza/street block near Station Street, using 2.8-3.5 meter lanes for early Katamari sizes. Tents should form a loose maze with two main corridors and three short reward alcoves.
- Pickup placement rules: Produce, muffins, crates, cups, and folded signs should be clustered by table identity. Small pickups sit at corridor edges; slightly larger crates appear behind soft tent gates after enough small items are collected.
- Obstacle placement rules: Tent legs and table lines define boundaries. Boundaries must use stable visual language: tent roofs and table edges are blockers, loose crates and signs are pickups or movable clutter.
- Player approach path: The Yellow Footprint Trail should deliver the player to the widest market entrance first. The player sees pickup clusters before seeing dead ends.
- State changes over time: Cleared stalls fold open, tables vanish or lower, crates spill into new pickup clusters, and a late-section lane opens back toward Friendship Square.
- Failure/confusion risks: Lanes too narrow for growth, pickup and boundary props sharing the same silhouette, dead ends without reward, route changes that happen off-camera.
- Implementation notes: Add a `FarmersMarket.jsx` landmark/section component. Use a small market state machine: `fresh`, `firstStallsCleared`, `foldedOpen`, `lateLaneOpen`. Market props should reference collectible catalog entries where possible.

### 3. Cowichan Valley Museum / Duncan Train Station Portal

- Section purpose: Landmark hub and local transformation mechanic.
- Mechanics assigned to it: Archive mode trigger, sepia collectible spawns, temporary historical overlays, loop-back routes, platform threshold.
- Required spatial shape: Use the existing E&N station at `LANDMARKS.trainStation.position`. Add a platform arch or threshold at the front platform edge, with a 4-5 meter clear trigger lane and loops that return through the station from downtown and Charles Hoey Railway Park.
- Pickup placement rules: Tickets, lanterns, suitcases, rail signs, paper scraps, and luggage carts should appear outside the station building footprint and off the rail collision strip. Sepia pickups spawn only after archive activation and should sit on platform edges, park paths, and safe rail-adjacent pockets.
- Obstacle placement rules: Rails and platform edges guide movement but should not create snag traps. Luggage carts must be collectible or clear blockers, not ambiguous halfway props.
- Player approach path: The market or downtown route should lead the player toward a visible arch. The player sees the platform threshold before the overlay begins.
- State changes over time: Archive mode applies local sepia materials/overlays, reveals period collectibles, then returns to normal after completion or timeout. Archive completion can leave a few faded paper pickups in Friendship Square.
- Failure/confusion risks: Looking like a separate level, feeling like a global time change, unsafe rail collision placement, unclear return-to-normal condition.
- Implementation notes: Add local section state such as `stationArchiveActive`, `stationArchiveCompleted`, and `stationArchiveExpiresAt`. Keep it serializable. Renderer components should read state and swap local materials/spawn groups.

### 4. Totem Resonance Nodes

- Section purpose: Protected cultural anchors that orient routes and reveal nearby paths without becoming loot.
- Mechanics assigned to it: Respectful approach distance, circular movement path, story pulse reveal, nearby collectible reveals separate from the totem, visual protection language.
- Required spatial shape: Around selected existing `TOTEM_PATH_POINTS`, clear a 3.5-5 meter radius ring. Add a circular or horseshoe route around the protected center. The center must feel intentionally framed, not like a traffic cone.
- Pickup placement rules: Revealed pickups must spawn outside the protection ring. Use petals, paper scraps, muffins, or route hints, not cultural objects. Rewards are nearby town clutter, never the totem or meaning attached to it.
- Obstacle placement rules: Totems should not behave like generic collision obstacles. Use a non-collectible protection volume with gentle steering or soft pushback before contact. No bounce comedy, no damage framing.
- Player approach path: Footprints or plaza sightlines lead players near a node. A calm ring route invites circling without requiring direct contact.
- State changes over time: Completing a respectful loop triggers a story pulse: nearby safe pickups appear, hidden route hints glow, or a blocked route becomes visually clarified.
- Failure/confusion risks: Reward framing that treats the totem as a loot container, collision that feels like normal obstacle contact, collectible-looking totem materials, or UI text that overexplains.
- Implementation notes: Add a `ProtectedAnchorSystem` or `TotemResonanceSystem`. Totem nodes need explicit `protected: true`, `collectible: false`, and `destructible: false` metadata. Collection code must ignore them categorically.

### 5. Station Street Mural Alley

- Section purpose: Visual weirdness and movement-pressure training after the player understands normal rolling.
- Mechanics assigned to it: Animated mural effects, sideways nudges, shadow hazards, pattern waves, safe lanes, risk/reward pickups, post-learning pattern changes.
- Required spatial shape: Use the existing downtown alley scatter near Station Street and Canada Avenue. Entry should be 4-5 meters wide, hazard warning space 6-8 meters long, then a narrow-but-fair pressure lane of 3.5-4.5 meters.
- Pickup placement rules: Small collectibles line the safe lane. Higher-value pickups sit along risk/reward wave edges where the player can intentionally drift, not where hazards randomly shove them.
- Obstacle placement rules: Wall art affects motion visually but is not collectible. Hazards must telegraph direction on the pavement before applying force.
- Player approach path: Enter from downtown after market/station lessons. The player sees animated pavement spill before the first nudge.
- State changes over time: First pass uses slow waves. After clearing, patterns become shorter and reveal new pickups or a shortcut back to the plaza.
- Failure/confusion risks: Invisible force, excessive camera/collision pressure, wall art looking collectible, hazards starting at the entry with no warning.
- Implementation notes: Implement as local trigger volumes plus visual planes. Add `muralHazardState` with `unseen`, `active`, `learned`, and `cleared`.

### 6. Charles Hoey Park Garden Rings

- Section purpose: Controlled rolling and looping challenge.
- Mechanics assigned to it: Flower-bed loops, low hedge boundaries, bench/path slalom, complete garden loop challenge, petal-orbit speed aura.
- Required spatial shape: Use the existing Charles Hoey Railway Park footprint near `[-36, 0, -32]`. Add a 12-16 meter loop around garden beds with at least 4 meters of turn clearance for early/mid Katamari sizes.
- Pickup placement rules: Petals and small park clutter sit on the inside edge of the loop. Benches and signs sit outside the apexes as slalom reads.
- Obstacle placement rules: Hedges are soft route boundaries, not hard snag traps. Benches should be collectible only after the relevant size tier.
- Player approach path: Enter from station/archive loop or downtown. The loop start should be marked by flower beds, not UI text.
- State changes over time: Completing a clean loop grants a local petal-orbit speed aura and opens a return path.
- Failure/confusion risks: Loop too tight, hedges snagging, aura feeling like a power-up from protected/civic objects.
- Implementation notes: Later phase. Needs route-completion detection shared with footprint chains.

### 7. Friendship Square / Hiiye'yutul' Pop-Up Plaza

- Section purpose: Mutable civic hub that reflects local progress.
- Mechanics assigned to it: Staged clutter changes from nearby completed sections.
- Required spatial shape: Keep the plaza open enough to read as a hub. Use edges for accumulated clutter and the center for route choice.
- Pickup placement rules: First visit has light clutter. Market completion adds folded tables, crates, and signs. Mural completion adds chalk/pavement art effects. Station archive adds sepia paper scraps and posters. Size tiers unlock larger civic clutter.
- Obstacle placement rules: Plaza changes should never block all exits. New clutter must clarify route history rather than bury navigation.
- Player approach path: Footprints and market exits should both route back here.
- State changes over time: Local staged states, never day/night.
- Failure/confusion risks: Hub becoming junk-drawer clutter, state changes with no visible cause, route exits obscured.
- Implementation notes: Add a plaza state layer keyed from completed mechanics.

### 8. Kenneth / Station Street Shopfront Bounceables

- Section purpose: Mid-size pickup corridors and readable object escalation.
- Mechanics assigned to it: Sandwich boards, cafe chairs, planters, umbrellas, open signs, window displays, awning bounce pads.
- Required spatial shape: Use storefront rows already defined in `DowntownBuildings.jsx`. Maintain 4-6 meter rolling lanes between facades and street clutter. Place bounce pads at shallow angles that recover the player into the lane.
- Pickup placement rules: Arrange storefront clusters by tier: signs and cups first, chairs and planters next, umbrellas and displays later.
- Obstacle placement rules: Awnings bounce, windows do not. Cafe furniture must clearly be loose and collectible.
- Player approach path: Enter after the market teaches small clutter and after the footprint route teaches lane following.
- State changes over time: As Smudge grows, storefront corridors become more collectible and fewer props act as blockers.
- Failure/confusion risks: Bounces that throw players into walls, unmarked tier boundaries, facade props that look collectible too early.
- Implementation notes: Add bounce metadata to selected awning meshes or invisible bounce volumes.

### 9. BC Forest Discovery Centre Rail Loop

- Section purpose: Outer-zone or side-level with large movement patterns and timing pressure.
- Mechanics assigned to it: Moving mini-train, rail crossings, log stacks, signs, cones, marsh birds, forestry-machine silhouettes, safe waiting zones.
- Required spatial shape: Place outside the current central/downtown loop or as an expanded outer section. Rail crossings need 5-7 meter visibility on both sides and waiting pockets beside the track.
- Pickup placement rules: Early outer pickups are cones, signs, loose bark, and tickets. Larger progression adds log stacks and machine silhouettes only when the Katamari can handle them.
- Obstacle placement rules: The mini-train creates timing pressure, not unfair collisions. Crossing signals and rail markings must telegraph train movement.
- Player approach path: Unlock after station archive or size-tier progression.
- State changes over time: Train gates, cleared log paths, and newly reachable large pickups.
- Failure/confusion risks: Train impacts feeling random, crossings too narrow, no waiting space.
- Implementation notes: Later phase. Reuse moving traffic timing patterns with explicit crossing-safe zones.

### 10. Ghost of the Giant Hockey Stick

- Section purpose: Lost-landmark quest, not normal scenery.
- Mechanics assigned to it: Commemorative fragments, puck splinters, arena posters, hockey tape, bolts, cracked signage, souvenir debris, final spectral mega-stick ramp.
- Required spatial shape: Fragments should be distributed across existing sections: station posters, market souvenir debris, downtown tape/bolts, community centre cracked signage, park commemorative scraps. The final ramp should appear near the Cowichan Community Centre/hockey-stick area as a temporary transformation.
- Pickup placement rules: Only mundane commemorative debris is collectible. The historical/cultural meaning of the lost landmark is not loot.
- Obstacle placement rules: Fragments should be readable as quest debris, not mandatory blockers.
- Player approach path: Quest starts after the player understands local transformations at the station.
- State changes over time: Each fragment creates a small local change where found. Completion summons the spectral mega-stick ramp temporarily.
- Failure/confusion risks: Treating the real landmark loss as throwaway clutter, fragment locations feeling random, ramp appearing without spatial setup.
- Implementation notes: Later phase. Needs quest progression state and temporary ramp renderer.

## Local State Change System

The game should use local progression states instead of global day/night simulation.

- After player clears an area: Market stalls fold open, tables clear, crates spill, and a new lane opens back to the plaza.
- After resonance pulse: Protected totem nodes reveal nearby non-cultural pickups, route hints, or safe path markers outside the protection ring.
- After archive mode: Station platform shifts to sepia overlays, period-styled tickets and posters appear, then the area returns to normal with a few persistent paper scraps.
- After size increase: Shopfront corridors expose larger pickup clusters and convert selected blockers into collectibles.
- After quest progression: Hockey-stick fragments collected across sections cause small local poster/signage changes and eventually summon a temporary spectral ramp.
- After route completion: Yellow footprints dim, shortcut branches unlock, and garden loop success triggers a local petal-orbit speed aura.

Implementation should keep these states serializable in the simulation layer. Renderer components should consume state and choose visible prop groups, material variants, particle effects, and spawn sets.

## Protected Landmark Rules

Protected cultural landmarks are:

- Not collectible.
- Not destructible.
- Not generic obstacles.
- Not power-ups.
- Not loot containers.
- Not sources of slapstick collision.

They may be used only as respectful anchors, reveal points, and orientation landmarks. Nearby collectible reveals must be visibly separate from the protected landmark. The collection system should reject protected anchors by metadata, not by scale thresholds alone.

## First Playable Build Scope

### Yellow Footprint Trail

- Assets needed: Glowing footprint mesh or decal, arrow variants, subtle completion glow.
- Layout changes needed: Route points from transition road into downtown/market/station.
- Systems needed: Route sequence tracker, combo state, branch reveal state, non-colliding marker renderer.
- Acceptance criteria: Player can follow downtown route without UI text; missing a marker has a clear recovery pickup/path; completed markers visibly change.

### Farmers' Market

- Assets needed: Tent roofs/legs, produce tables, crates, muffins, produce clutter, folded-table variants.
- Layout changes needed: Plaza/street block maze with 2.8-3.5 meter early lanes and reward dead ends.
- Systems needed: Market section state, clearable stalls, pickup clusters, route-open events.
- Acceptance criteria: First pass teaches pickup density; clearing stalls changes the route; boundaries and pickups are visually distinct.

### Museum / Train Station

- Assets needed: Platform arch, tickets, lanterns, suitcases, rail signs, luggage carts, sepia overlay materials.
- Layout changes needed: Clear arch trigger lane and loop-back paths through station.
- Systems needed: Archive mode trigger, local overlay state, timed/complete return, archive-only spawns.
- Acceptance criteria: Archive mode reads as local station transformation; no separate level or day/night assumption; player returns naturally through the station loop.

### Totem Resonance

- Assets needed: Protection ring material, subtle pulse visual, safe nearby reveal pickups.
- Layout changes needed: Cleared circular paths around selected existing totem points.
- Systems needed: Protected anchor metadata, resonance loop detector, reveal event, collection exclusion.
- Acceptance criteria: Totems cannot be rolled up, damaged, or treated as loot; circling reveals separate nearby pickups or route hints.

### Mural Alley

- Assets needed: Mural planes, animated pavement spill effects, shadow wave indicators, revealed pickups.
- Layout changes needed: Safe entry, warning zone, pressure lane, exit recovery lane.
- Systems needed: Hazard trigger volumes, directional nudge forces, mural state progression.
- Acceptance criteria: Hazards are visible before they affect motion; small pickups support risk/reward; cleared alley changes pattern or reveals new pickups.

## Developer Task Packets

### Task 1: Route Marker Foundation

- Goal: Implement Yellow Footprint Trail data, rendering, and combo state.
- Affected section: Downtown route from transition roads to market/station.
- Files or systems likely involved: `src/game/world/mapLayout.js`, new `src/game/world/routeLayout.js`, `src/game/world/RouteMarkers.jsx`, `src/game/Game.jsx`.
- Implementation steps: Define route points; render non-colliding footprint arrows; track sequence and combo completion; dim completed markers; expose branch reveal state.
- Test criteria: Build passes; route markers render; marker state changes after collection/proximity events; missed-route recovery remains visible.
- Risks: Visual clutter, route data mixed too deeply into renderer, branch markers implying mandatory progression.

### Task 2: Farmers' Market Section

- Goal: Add the first dense pickup/navigation-training section.
- Affected section: Downtown plaza/street block.
- Files or systems likely involved: New `FarmersMarket.jsx`, `itemCatalog.js`, `itemGenerator.js`, `mapLayout.js`, local state in `Game.jsx`.
- Implementation steps: Build tent/table maze; add market collectible types; place clusters by corridor; add stall-cleared state; open late lane after enough clearing.
- Test criteria: Early Katamari can pass lanes; pickup/boundary distinction is clear; market state changes visibly after clearing.
- Risks: Snaggy collision, over-dense pickups, unclear route changes.

### Task 3: Station Archive Mode

- Goal: Turn the station into a local transformation hub.
- Affected section: E&N station / Cowichan Valley Museum area.
- Files or systems likely involved: `TrainStation.jsx`, `itemCatalog.js`, `itemGenerator.js`, new station state module, `Game.jsx`.
- Implementation steps: Add arch trigger; add archive state; render sepia overlays and archive-only pickups; return to normal after completion/timeout.
- Test criteria: Archive trigger works locally; sepia spawns do not appear before activation; return-to-normal behavior is reliable.
- Risks: Accidentally acting like a global time mode, unsafe rail prop placement, collision ambiguity.

### Task 4: Protected Totem Resonance

- Goal: Add respectful non-loot interaction around selected abstract totem anchors.
- Affected section: City of Totems route.
- Files or systems likely involved: `TotemPoles.jsx`, `mapLayout.js`, `collectionSystem.js`, new `TotemResonance.jsx`.
- Implementation steps: Mark protected nodes; create cleared ring paths; detect loop/circular approach; pulse reveal nearby pickups; enforce collection exclusion.
- Test criteria: Totems are never collected regardless of size; resonance reveals only separate nearby clutter; collision does not feel like generic obstacle behavior.
- Risks: Reward framing around cultural meaning, metadata bypass in collection code, overexplained UI.

### Task 5: Mural Alley Hazard

- Goal: Add animated movement-pressure section after normal movement is established.
- Affected section: Station Street / Canada Avenue alley.
- Files or systems likely involved: `DowntownBuildings.jsx`, new `MuralAlley.jsx`, physics input/nudge integration, item generation.
- Implementation steps: Add mural/pavement visuals; define warning and active hazard volumes; apply telegraphed sideways nudges; reveal pickups after learned/cleared states.
- Test criteria: Warning appears before force; player has safe entry/exit lanes; risk pickups are reachable but optional.
- Risks: Hidden force feeling unfair, excessive shove strength, art looking collectible.

### Task 6: Documentation and Smoke Coverage

- Goal: Keep implementation traceable.
- Affected section: Project docs and smoke notes.
- Files or systems likely involved: `PROJECT_BIBLE.md`, `PROJECT_HANDOFF.md`, `SMOKE_TEST.md`.
- Implementation steps: Append Bible entries after meaningful milestones; update handoff with new systems; add manual smoke steps for first playable mechanics.
- Test criteria: Build/test commands pass; docs match shipped behavior.
- Risks: Stale docs pretending to be plans. Currently a known species in this repo.

## Final Quality Check

- Every mechanic has a deliberate section.
- No element is treated as random decoration.
- No day/night system is assumed.
- Spaces change through local progression states.
- Protected cultural anchors remain protected.
- Smudge's rolling chaos stays playful and readable.
- Each first-playable feature has assets, layout changes, systems, and acceptance criteria.
