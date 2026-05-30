# S’mores’Katamari — Detailed Project Reconstruction

## 1. What this project is

**S’mores’Katamari** is a browser-based, Katamari-inspired collectible chaos game starring **Smudge**, the legendary S’mores cat.

The game is set in **Duncan, British Columbia**, not as vague background flavor, but as the actual structural identity of the world. Duncan is supposed to be recognizable through places, landmarks, textures, objects, and routes.

The core fantasy:

> Smudge rolls through Duncan, collecting small local objects, growing larger, chaining chaos through recognizable town spaces, and eventually turning real Duncan landmarks into absurd collectible setpieces.

So the project is part:

- web game
- local myth engine
- playable Duncan parody/tribute
- collectible asset pipeline
- Smudge mascot vehicle
- Katamari-style escalation toy

It is not trying to be a faithful Katamari clone. It is trying to borrow the **rolling, accumulating, escalating, playful-object-chaos design language** and reframe it through Smudge and Duncan.

---

## 2. The core game loop

The intended loop appears to be:

1. **Start tiny**  
   Smudge begins at cat-scale or smaller, able to collect minor objects.

2. **Roll over collectible objects**  
   Objects attach to the growing mass.

3. **Grow by collecting**  
   Larger size unlocks larger collectible tiers.

4. **Move through Duncan spaces**  
   Downtown, parks, markets, routes, public art, landmarks.

5. **Escalate absurdly**  
   The player goes from crumbs, café items, flowers, signs, and market objects to benches, totems, shops, vehicles, buildings, hockey-stick-scale nonsense.

6. **Use map/dialogue/tutorial systems**  
   Player-facing map assets and Dexter tutorial/dialogue portraits help guide the player.

7. **Collect local landmark identity**  
   Duncan is not just geometry. It becomes collectible structure.

That is the heart. Keep that sacred. Everything else is implementation debris.

---

## 3. The protagonist: Smudge

Smudge is the main character and mascot.

Known identity:

```text
Smudge = legendary S’mores cat
```

Visual implication:

- cream / marshmallow tones
- chocolate / graham / toasted markings
- cute but game-mascot readable
- stylized enough for a Katamari-like world
- readable at small scale
- iconic, not a generic cat skin

Smudge is not just a playable avatar. Smudge is the brand center.

This means Smudge needs consistent assets:

```text
player model
portrait / icon
title screen treatment
promotional art
possibly collectible/object interaction states
possibly animation states
```

A mistake would be letting every AI generation reinterpret Smudge freely. Smudge needs a visual bible or reference sheet before too much asset generation continues.

---

## 4. The setting: Duncan, British Columbia

The game’s specificity depends on Duncan.

The important Duncan anchors already named include:

```text
downtown Duncan
Totem Tour
yellow footprint route
Cowichan Valley Museum
historic train station
Charles Hoey Park
farmers’ market
Station Street
Craig Street
Kenneth Street
local storefronts
public art
murals
Friendship Square / Hiiye’yutul’
BC Forest Discovery Centre
former world’s largest hockey stick
```

These should become game structures, not trivia.

### Totem Tour / yellow footprints

Could become:

- route chaining mechanic
- breadcrumb trail
- combo path
- navigation guidance
- collectible cultural-route sequence

Important caution: Indigenous cultural objects need care. Totems should not just be goofy trash pickups unless handled respectfully. The yellow footprint route itself is safer as a navigation/gameplay mechanic than treating sacred/public cultural art as random debris.

### Farmers’ market

Strong candidate for early/mid-scale gameplay.

Collectibles:

```text
berries
jars
bread
flowers
market bags
signboards
produce crates
vendor tents
```

Mechanics:

```text
stall collapse
produce chain reaction
market-day crowd pathing
temporary route blockage
```

### Cowichan Valley Museum / train station

Strong candidate for landmark zone.

Collectibles:

```text
tickets
benches
signage
luggage
train-themed props
station objects
```

Mechanics:

```text
historical object collection
route hub
map unlock
```

### Charles Hoey Park

Good early playable zone.

Collectibles:

```text
leaves
picnic objects
park signs
benches
flowers
small public fixtures
```

### Giant hockey stick

This is late-game spectacle.

It should probably not appear early. It is a scale milestone.

Possible use:

```text
final collectible
boss-scale object
environmental gate
absurd victory object
```

---

## 5. Technical shape

The project is intended as a web game using:

```text
Vite
React
Three.js
React Three Fiber
```

Likely architecture:

```text
React app shell
Three.js scene rendered through React Three Fiber
collectible object catalog
local model assets
game state controlling size / collected items / score
map or UI overlay
dialogue/tutorial overlay
```

Known target repo path:

```text
/Users/andrew/Smores_Katamari
```

Known GitHub repo:

```text
https://github.com/westkitty/S-mores-Katamari
```

Known asset folder:

```text
public/assets/models/
```

Known item catalog:

```text
src/data/itemCatalog.ts
```

Known registry:

```text
docs/asset-registry.md
```

Correct runtime asset path pattern:

```ts
model: "/assets/models/object-name.glb"
```

This matters because browser-served Vite public assets are referenced from root-relative paths.

---

## 6. Why iCloud was a problem

The project apparently began here:

```text
/Users/andrew/Library/Mobile Documents/com~apple~CloudDocs/Projects/S'mores'Katamari
```

That is unsafe for active development.

iCloud can interfere with:

```text
node_modules
Vite file watching
Git state
generated model files
large binary assets
temporary build files
sync conflicts
case-sensitive paths
package lockfiles
```

The correct move was to relocate to:

```text
/Users/andrew/Smores_Katamari
```

That is a stable local development root.

The dangerous unresolved question:

```text
Does the iCloud copy contain work that never made it into /Users/andrew/Smores_Katamari or GitHub?
```

That needs verification before deleting or ignoring the iCloud copy.

---

## 7. Asset pipeline

The project needs `.glb` assets.

Target format:

```text
binary glTF 2.0 .glb
```

Style:

```text
low-poly
stylized
readable silhouette
lightweight geometry
small-file web friendly
Y-up
roughly 1 Three.js unit = 1 meter
compatible with Three.js / React Three Fiber
```

Each asset should have:

```text
clean lowercase-kebab-case filename
placed in public/assets/models/
entry in src/data/itemCatalog.ts
entry in docs/asset-registry.md
```

Example:

```text
public/assets/models/market-berry-crate.glb
```

Catalog:

```ts
{
  id: "market-berry-crate",
  name: "Market Berry Crate",
  model: "/assets/models/market-berry-crate.glb",
  scaleTier: "small"
}
```

Registry:

```md
| market-berry-crate | public/assets/models/market-berry-crate.glb | Farmers’ market prop | Complete |
```

The exact schema may differ. The principle stands.

---

## 8. Current asset risk

The largest risk is that generated assets may exist in too many places:

```text
chat downloads
temporary folders
iCloud project
local project
GitHub
public/assets/models
catalog references
asset registry
```

This creates four common failure modes:

### Failure mode 1: model exists but is not in repo

Looks done. Game cannot load it elsewhere.

### Failure mode 2: catalog references a model that does not exist

Runtime breaks or object silently disappears.

### Failure mode 3: filename mismatch

Example:

```text
model file: smudgeCollectible.glb
catalog: /assets/models/smudge-collectible.glb
```

Browser says no. Everyone wastes an hour.

### Failure mode 4: assets generated but never committed

Local works, GitHub does not. Codex or another AI pulls repo and sees nothing.

---

## 9. What we have tried visually

Several visual branches were explored.

### Smudge concept art

Purpose:

```text
define Smudge as player mascot
test title/game screenshot identity
explore Katamari-like tone
```

Risk:

AI image generations can drift. Smudge needs canonical constraints.

### Simulated screenshots

Purpose:

```text
imagine gameplay feel
test camera/framing
show Smudge in-world
explore Duncan-as-game-space
```

Useful for art direction, not implementation.

### Title screens

Purpose:

```text
establish brand identity
game logo mood
Smudge as star
```

Needs later conversion into actual UI/title screen layout.

### Map assets

You asked for player-facing map display assets. The goal seems to be an in-game map object or interface that shows Duncan.

Important correction from prior work:

- no collage
- no grid
- no labels/panels
- standalone images only
- should include Smudge
- should fit the game’s Katamari-like style without copyright copying

This suggests the map may be an in-world collectible/display, not a literal topographic map.

### Dexter dialogue portraits

Dexter is intended as tutorial/dialogue UI.

Purpose:

```text
pop-up dialogue box speaker
subtle expression changes when player advances dialogue
tutorial guidance
possibly dry commentary
```

Best implementation:

```text
static portrait variants
expression swap per dialogue line
small idle bob / blink animation through CSS or sprite frame
no phoneme mapping needed
```

Needed Dexter portrait states might include:

```text
neutral disdain
annoyed
suspicious
instructional
victory unimpressed
warning
confused by player stupidity
map explanation
collectible hint
danger/blocked route
```

This is better than complex animation.

---

## 10. What the game probably needs next as systems

Not art. Systems.

### A. Collectible catalog system

Every collectible needs structured data.

Minimum fields:

```ts
id
name
model
category
sizeTier
pickupRadius
points
zone
description
```

Useful extra fields:

```ts
massContribution
unlockSize
tags
sound
rarity
culturalSensitivity
```

### B. Scale tier system

Katamari games live or die on scale clarity.

Example tiers:

```text
crumb scale
tabletop scale
cat scale
street scale
park scale
vehicle scale
building scale
landmark scale
absurd cosmic Duncan scale
```

Objects need to belong to tiers.

### C. Duncan zone map

The game needs zones.

Possible zones:

```text
Charles Hoey Park
Downtown Streets
Farmers’ Market
Train Station / Museum
Totem Tour Route
Friendship Square
BC Forest Discovery Centre
Hockey Stick Landmark Area
```

Each zone should have:

```text
theme
object list
size range
route connections
special mechanic
visual palette
```

### D. Tutorial/dialogue system

Dexter can deliver:

```text
movement tutorial
collecting tutorial
size threshold tutorial
map tutorial
route hints
zone unlock messages
failure/warning messages
```

Implementation can be simple:

```ts
dialogueId
speaker
portrait
text
triggerCondition
nextDialogueId
```

### E. Map system

Could be:

- static illustrated map
- unlockable zone map
- route overlay
- collectible checklist
- stylized “Smudge sense” map

Do not overbuild this early. A simple zone-select or minimap-like overlay is enough for first version.

---

## 11. How this should be developed

The sane development path is:

### Phase 1: stabilize repo

Verify:

```bash
cd /Users/andrew/Smores_Katamari
pwd
git status
git remote -v
git branch --show-current
```

Then inspect:

```bash
ls
find public/assets/models -maxdepth 1 -type f | sort
ls -la src/data docs
```

Goal:

```text
know what exists
know what is committed
know what is missing
know whether iCloud has newer work
```

### Phase 2: build minimal playable loop

Before making more art:

```text
Smudge placeholder sphere/model
simple rolling movement
collectible placeholder cubes
size growth
score display
one test zone
```

This proves the game exists.

### Phase 3: asset catalog integration

Add a few real `.glb` models and make sure:

```text
models load
catalog resolves paths
objects spawn
objects can be collected
asset registry matches reality
```

### Phase 4: Duncan zone slice

Build one polished vertical slice, probably:

```text
Charles Hoey Park → downtown edge → farmers’ market
```

It should include:

```text
small objects
medium objects
one recognizable landmark/setpiece
Dexter tutorial pop-up
basic map UI
```

### Phase 5: expand asset batches

Only after the pipeline is stable.

Each batch should be themed:

```text
farmers-market-batch
downtown-signage-batch
park-objects-batch
train-station-batch
map-ui-batch
dexter-portraits-batch
```

---

## 12. Current status, honestly

Based on conversation/project memory only:

### Confirmed

```text
Project concept exists.
GitHub repo exists.
Target local path is known.
Tech stack direction is known.
Asset folder convention is known.
Catalog/registry files are known targets.
Smudge is protagonist.
Duncan BC is core setting.
Katamari-style collection/growth is core mechanic.
```

### User-reported

```text
Codex pushed last.
The project began in iCloud and needed relocation.
Prior asset-generation work happened across chat.
```

### Not verified in this pass

```text
repo cleanliness
latest commit
build status
actual file tree
whether generated assets exist
whether catalog exists
whether app runs
whether iCloud copy has unique work
whether GitHub has latest work
```

### Likely

```text
The project is at early prototype / asset-pipeline stage.
The main danger is organization and asset drift, not lack of ideas.
```

### Unknown

```text
whether there is a working playable loop
whether Smudge has a real model
whether any .glb assets are integrated
whether the repo currently builds
```

---

## 13. Main risks

### 1. Too much asset generation before pipeline stability

Generating 100 images/models is useless if the game cannot load 5 correctly.

### 2. Visual drift

Smudge, Dexter, maps, Duncan style, and object style can easily diverge.

Need:

```text
visual bible
asset naming rules
style constraints
reference sheets
```

### 3. iCloud contamination

The iCloud copy may contain files not present locally or in GitHub.

Do not delete it until compared.

### 4. Cultural handling risk

Duncan’s Totem Tour and Indigenous public art must be handled carefully.

Use routes, footprints, public geography, and respectful framing. Avoid turning sacred/cultural objects into slapstick debris unless intentionally reviewed.

### 5. Repo/catalog mismatch

The most boring risk is also the most likely.

```text
file exists but catalog wrong
catalog exists but file missing
case mismatch
wrong folder
not committed
```

Computers are petty. They will punish this.

---

## 14. What a successor AI needs to know

A successor AI should not begin by generating more assets.

It should first inspect:

```bash
cd /Users/andrew/Smores_Katamari
git status
git log --oneline -5
find . -maxdepth 3 -type f | sort | sed 's#^\./##'
find public/assets/models -maxdepth 1 -type f 2>/dev/null | sort
```

Then determine:

```text
Does the app build?
Does the app run?
What is in itemCatalog.ts?
What models exist?
What assets are referenced but missing?
What iCloud files are not migrated?
```

Only then should it modify files.

---

## 15. Best immediate next move

The next move should be a **project state audit**, not new creative generation.

Command set:

```bash
cd /Users/andrew/Smores_Katamari || exit 1

echo "=== LOCATION ==="
pwd

echo "=== GIT ==="
git status
git remote -v
git branch --show-current
git log --oneline -10

echo "=== ROOT ==="
ls -la

echo "=== PACKAGE ==="
ls -la package.json package-lock.json pnpm-lock.yaml yarn.lock 2>/dev/null

echo "=== SOURCE TREE ==="
find src -maxdepth 3 -type f | sort 2>/dev/null

echo "=== PUBLIC ASSETS ==="
find public -maxdepth 4 -type f | sort 2>/dev/null

echo "=== DOCS ==="
find docs -maxdepth 2 -type f | sort 2>/dev/null

echo "=== MODEL FILES ==="
find public/assets/models -maxdepth 1 -type f 2>/dev/null | sort
```

Then run:

```bash
npm install
npm run build
```

Only if `package.json` confirms npm scripts.

---

## 16. The brutally useful diagnosis

This project does not have an idea problem.

It has a **continuity and production pipeline problem**.

The concept is strong:

```text
Smudge + Duncan + Katamari-style collection + local landmarks + absurd escalation
```

The danger is that it becomes a pile of disconnected generated images, partial models, chat plans, and half-integrated files.

The path forward is discipline:

```text
repo first
build first
catalog first
one playable loop first
then asset batches
then polish
```

That is the spine. Keep the spine, and the weird little cat-ball can live.

