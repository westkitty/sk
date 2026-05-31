# Gemini Map Rebuild Architecture Request - S'mores Katamari

## 1. Project identity

- S'mores Katamari / Smudge Rolls Duncan.
- React / Vite / Three.js / React Three Fiber web game.
- Local/offline runtime.
- Canonical repo normally lives at `/Users/andrew/Smores_Katamari`.

## 2. Why this snapshot exists

- This snapshot is being pushed to `westkitty/sk` so Gemini can review the current project state and advise on the map rebuild.
- The canonical repo remains `westkitty/S-mores-Katamari`.
- The alternate repo is only a temporary review/snapshot target.

## 3. Current architectural decision

- Original hand-placed procedural map/layout is deprecated as active gameplay truth.
- Accurate wireframe/OpenStreetMap (OSM)-derived map foundation should become the new map basis.
- Old world placements should not be preserved as default gameplay.
- Systems should be salvaged and rewired into the new map.

## 4. Systems worth salvaging

- Kinematic movement.
- Collection/welding.
- Spatial hash.
- Item catalog/generator patterns.
- Route progression logic.
- Head-up display (HUD)/state.
- Dev camera/bookmarks.
- Debug/test application programming interface (API).
- Static collision resolver.
- Build/test pipeline.

## 5. Systems/layouts likely needing retirement or rebuild

- Old roads.
- Old terrain/geography placements.
- Old landmark placements.
- Old route marker coordinates.
- Old Farmers' Market placement.
- Old static collider coordinates.
- Old interior-house gameplay start.

## 6. Smudge house requirement

- Smudge's house remains the canonical Stoneridge home anchor.
- Do not misread this as "Cinderella's house"; that was voice-to-text error.
- Do not remove Smudge's house from canon.
- The actual playable game should start on the street outside Smudge's house.
- Use a lightweight cutscene/prologue for inside-house moment: Smudge approaches ball, ball rolls out, gameplay begins outside on the street.

## 7. Questions for Gemini

Please answer:

- What is the best staged architecture for making the OSM/wireframe map the playable map foundation?
- How should roads, building footprints, colliders, collectibles, and routes be generated from the wireframe/OSM source?
- What should be data-driven versus hand-authored?
- How should Smudge's house anchor be represented if exact parcel/footprint data is incomplete or privacy-sensitive?
- How should we migrate gameplay systems without preserving the old layout?
- What is the safest first implementation slice?
- What should be explicitly avoided?
- What tests and visual quality assurance (QA) should be required?

## 8. Important constraints

- Preserve local/offline runtime.
- Preserve hard-link public asset build pipeline.
- Do not add runtime network dependencies.
- Do not add external tiles/assets.
- Do not touch audio/music.
- Do not stage `incoming_assets/` or `smudge_model/`.
- Do not resurrect failed `CanonicalGameplayOverlay`/visual-map abstraction stack.
- Do not claim visual correctness without screenshot evidence.

## 9. Current verification command expectations

- `node --test $(find src -name "*.test.js" -print)`
- `npm run build`
- `git diff --check`

## 10. Desired Gemini output

- A critical architectural plan, not code.
- A staged migration plan.
- Risks and failure modes.
- Recommended first implementation prompt for Codex.
- Clear distinction between salvaged systems and retired map/layout content.
