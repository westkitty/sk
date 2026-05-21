# Smudge Rolls Duncan

A local, offline-at-runtime Katamari-style 3D game built with Vite, React, Three.js, `@react-three/fiber`, and `@react-three/drei`.

Smudge is the player character: a tiny lilac-point Siamese/Ragdoll-like cat who pushes the Katamari ball through a compressed Duncan / North Cowichan, BC playspace.

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL printed in the terminal, usually `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Controls

- `Enter`: start Adventure from the title screen
- `W` or Up Arrow: roll forward
- `S` or Down Arrow: roll backward
- `A` or Left Arrow: roll left
- `D` or Right Arrow: roll right

The camera follows the ball. Smudge stays behind the ball and visually pushes it. The local soundtrack starts after the title-screen start action or first movement input because browsers require a user gesture before music playback. Touch controls can be enabled from Options.

## Gameplay

- Start in a stylized 6030 Stoneridge Road / North Cowichan townhouse zone.
- Roll up small driveway debris, leaves, cups, toys, pinecones, and road cones.
- Grow into medium items including bicycles, benches, small abstract totems, market tents, lamps, signs, and bins.
- Continue into Downtown Duncan and the Cowichan Community Centre zone to collect larger items, parked cars, building chunks, the Duncan Garage sign, the large hockey puck, and the large hockey stick.
- Win when the Katamari reaches landmark scale, enough items have been collected, and at least one iconic Duncan object has been rolled up.

## Key technical notes

- No external runtime network calls.
- No external runtime physics engine.
- Custom kinematic physics handles acceleration, damping, movement, rolling ball quaternion rotation, spatial hashing, size thresholds, and Katamari weld transforms.
- Repeated collectibles are drawn with `InstancedMesh`.
- Smudge is fully procedural: body ellipsoid, head, grey-blue points, tail, legs/paws, ears, blue eyes, whiskers, and walk/push animation.
- Eight local MP3 soundtrack tracks are included under `public/assets/audio/music/` and play as an in-game playlist.
- The title screen uses local title-card art under `public/assets/title/`, with Adventure, Collection, and Options surfaced as the current menu.
- Ground, road, and sidewalk surfaces use generated local canvas textures for added depth.
- Simple moving cars circulate through the world and become collectible once the Katamari reaches car scale.

## Project structure

```text
smudge-rolls-duncan/
  package.json
  vite.config.js
  index.html
  README.md
  PROJECT_HANDOFF.md
  ASSET_MANIFEST.md
  MAP_DATA_NOTES.md
  SMOKE_TEST.md
  scripts/
    generate_audio_assets.py
  src/
    main.jsx
    App.jsx
    style.css
    game/
      Game.jsx
      constants.js
      audio/
      physics/
      player/
      ui/
      world/
  public/
    assets/
      audio/
      models/
      reference/
      textures/
```

## Smoke test result

`npm install --ignore-scripts` completed, then `npm run build` completed successfully with Vite. See `SMOKE_TEST.md` for the exact note.
