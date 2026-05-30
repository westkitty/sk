# SMOKE_TEST

Date: 2026-05-21

Environment:

- Node.js: v22.16.0
- npm: 10.9.2

Commands run:

```bash
npm install --ignore-scripts
npm run build
```

Result:

- `npm install --ignore-scripts` completed.
- `npm run build` completed successfully.
- Vite output was written to `dist/`.
- The generated JavaScript bundle was about 1.01 MB uncompressed and about 281 KB gzip.

Install note:

- npm reported two moderate dependency advisories during install. The project still builds. Run `npm audit` in a maintenance pass if strict dependency policy is required.

## 2026-05-21 soundtrack/build continuation

Commands run:

```bash
yarn install --ignore-scripts --network-concurrency 1 --no-progress --non-interactive
rm -f yarn.lock
xattr -c public/assets/audio/music/*.mp3
npm run build
npm run preview -- --port 4173
```

Result:

- Eight user-provided soundtrack MP3 files were copied into `public/assets/audio/music/`.
- `npm run build` completed successfully.
- Vite output was written to `dist/`.
- Built soundtrack files were verified in `dist/assets/audio/music/`.
- Browser preview at `http://localhost:4173/` rendered the canvas and visible HUD.
- Pressing `W` started the soundtrack and updated the HUD to `S'mores Katamari 01 (1/8)`.

Build note:

- In this iCloud Drive checkout, Vite's built-in public directory copy and recursive `cp` both stalled on quarantined MP3 files. The build now disables Vite public copying and runs `scripts/copy_public_assets.sh`, which copies public assets file-by-file after Vite finishes. Clearing soundtrack extended attributes with `xattr -c public/assets/audio/music/*.mp3` fixed the MP3 copy stall.

## 2026-05-21 UI/title revision

Commands run:

```bash
npm run build
python3 -m http.server 4173 -d dist
```

Result:

- `npm run build` completed successfully after the title/menu, touch-control, procedural-material, and moving-traffic changes.
- `dist/assets/audio/music/` contained all 8 soundtrack files.
- `dist/assets/title/smores-title-card.png` existed in build output.
- Browser preview at `http://localhost:4173/` rendered the title-card menu.
- Title menu exposed Adventure, Collection, and Options; Extras was not present in the interactive menu.
- Pressing `Enter` started gameplay.
- Gameplay rendered a canvas with no `.hud` and no `.controls-card`, keeping the main play view unobstructed.
- Options exposed touch controls, mute, music volume, and effects volume; enabling touch controls displayed the on-screen touch pad after starting.

Build note:

- `scripts/copy_public_assets.sh` now hard-links public files into `dist/` instead of byte-copying. This avoids iCloud/quarantine stalls on large local media while preserving normal built asset paths.

## 2026-05-21 Realigned hidden-dev-mode build

Commands run:

```bash
npm run build
```

Result:

- `npm run build` completed successfully inside `smudge-rolls-duncan` subproject.
- Verified that merging `origin/codex/hidden-dev-mode` is stable and builds flawlessly.
- Verified that all 8 MP3 soundtrack assets are linked correctly and dist/ contains the built files.
- Redundant root level duplicate boilerplate files were successfully pruned.

