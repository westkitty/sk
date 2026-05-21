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
