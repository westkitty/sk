# S'mores Katamari Canonical Workspace Unification Audit

Timestamp: 2026-05-30 16:19:07 EDT

## Scope

Canonical path:

- `/Users/andrew/Smores_Katamari`

Inspected source directories:

- `/Users/andrew/Smores_Katamari_partial_20260521-115707`
- `/Users/andrew/S'more'sKatamari`
- `/Users/andrew/Smores_Katamari`

## Source Directory Findings

`/Users/andrew/Smores_Katamari_partial_20260521-115707` exists but is empty. It is not a Git repository and contains no `smudge-rolls-duncan/` app, no `PROJECT_BIBLE.md`, no package files, no Vite config, no asset script, no `incoming_assets/`, and no `smudge_model/`.

`/Users/andrew/S'more'sKatamari` exists and is a Git repository on `main` with remote `git@github.com:westkitty/S-mores-Katamari.git`. It contains the active app and useful evidence files, but it does not contain the target recovery branches or the target commits. It also contains stale nested material under `S'mores'Katamari_old/`, including old runtime code and music/audio assets.

`/Users/andrew/Smores_Katamari` exists and is a Git repository on the expected apostrophe-free canonical path. It contains the active app, `PROJECT_BIBLE.md`, package files, the expected remote, the target recovery branches, and the target commits. It also contains untracked `incoming_assets/` and `smudge_model/`, which were preserved but not staged.

## Chosen Source Of Truth

Chosen canonical base: `/Users/andrew/Smores_Katamari`.

Reasons:

- It is already the requested apostrophe-free canonical directory.
- It has the expected Git remote: `git@github.com:westkitty/S-mores-Katamari`.
- It contains the active `smudge-rolls-duncan/` React + Vite + Three.js + React Three Fiber app.
- It contains `PROJECT_BIBLE.md`, root `package.json`, app `package.json`, `vite.config.js`, and executable `smudge-rolls-duncan/scripts/copy_public_assets.sh`.
- It contains the branches and commits needed to verify the package-lock cleanup and failed visual recovery work.
- It has the most complete project evidence set, including `incoming_assets/` and `smudge_model/`, without requiring a risky directory replacement.

No existing canonical directory was moved or deleted. No source directory was deleted or moved.

## Branches Inspected

Found in `/Users/andrew/Smores_Katamari`:

- `main`
- `backup/failed-canonical-map-foundation-20260529`
- `codex/hidden-dev-mode`
- `recovery/building-fusion-audit`
- `recovery/canonical-map-foundation-20260529`
- `recovery/visual-map-foundation-reset-20260530`
- `origin/main`
- `origin/codex-yellow-rain-boot`
- `origin/codex/hidden-dev-mode`
- `origin/diagnostic/static-collision-foundation-20260529`
- `origin/recovery/building-fusion-audit`
- `origin/recovery/canonical-map-foundation-20260529`

Found in `/Users/andrew/S'more'sKatamari`:

- `main`
- `origin/main`
- `origin/codex/hidden-dev-mode`

The target recovery branches were not present in the apostrophe-path repository.

## Commits Inspected

`2b309a05e2173a6d65a3a32a949b53d9930954e4` was found in the canonical repository. `git show --stat` reports one touched file:

- `smudge-rolls-duncan/package-lock.json`

`7c8a23e5ab12f532b4975a3b1fedc632ce05b1a3` was found in the canonical repository. `git show --stat` reports one touched file:

- `smudge-rolls-duncan/package-lock.json`

Both commits were missing from `/Users/andrew/S'more'sKatamari`.

## Material Merged Or Archived

Copied from `/Users/andrew/Smores_Katamari_partial_20260521-115707`:

- Nothing. The directory is empty.

Copied from `/Users/andrew/S'more'sKatamari` into `archive/unified-source-evidence/apostrophe-source/`:

- `# Research Project_ AI-Assisted Player Character A.md`
- `Okay, I want you to give me your output again, but.md`
- `SMORES_KATAMARI_AUDIT_UNDERSTANDING_2026-05-29.md`
- `smores_katamari_expanded_static_audit.md`
- `smores_katamari_project_reconstruction.md`
- `smores_katamari_project_reconstruction (1).md`
- `maplab-verification-desktop.png`
- `maplab-verification.png`
- `normal-gameplay-audit.png`
- `normal-gameplay-maplab-verification.png`
- `preview-gameplay-audit.png`

These files were treated as non-runtime evidence. They were not copied into active runtime paths.

## Material Intentionally Not Copied

Excluded:

- `.git/`
- `node_modules/`
- `dist/`
- `.vite/`
- `coverage/`
- `.DS_Store`
- caches and generated local build artifacts
- `incoming_assets/`
- `smudge_model/`
- `S'mores'Katamari_old/`
- `title assets/`
- music/audio files
- stale nested runtime snapshots
- failed visual-map overlay, collider, and map-foundation source files

`incoming_assets/` and `smudge_model/` already exist in the canonical directory and were not modified or staged.

## Package-Lock Registry Cleanup

Before migration, the canonical `smudge-rolls-duncan/package-lock.json` contained internal OpenAI Artifactory URLs.

The clean recovery branch `recovery/visual-map-foundation-reset-20260530` was inspected. Its `smudge-rolls-duncan/package-lock.json` contained:

- `0` internal registry URL hits.
- `184` `registry.npmjs.org` hits.

The canonical lockfile was restored from `recovery/visual-map-foundation-reset-20260530` for `smudge-rolls-duncan/package-lock.json` only.

After migration:

- Internal registry URL audit: `0` hits.
- Public npm registry references: `184` hits.
- Package versions were not intentionally upgraded.
- No visual-map recovery runtime code was included as part of this cleanup.

## Failed Visual-Map Recovery Rejection

`recovery/canonical-map-foundation-20260529` exists and was inspected.

`git diff --stat main..recovery/canonical-map-foundation-20260529` showed changes to:

- `smudge-rolls-duncan/package-lock.json`
- `smudge-rolls-duncan/src/game/Game.jsx`
- `smudge-rolls-duncan/src/game/maplab/mapLab.test.js`
- `smudge-rolls-duncan/src/game/maplab/mapLabData.js`
- `smudge-rolls-duncan/src/game/physics/collisionResolver.js`
- `smudge-rolls-duncan/src/game/physics/collisionResolver.test.js`
- `smudge-rolls-duncan/src/game/world/CanonicalGameplayOverlay.jsx`
- `smudge-rolls-duncan/src/game/world/DuncanWorld.jsx`
- `smudge-rolls-duncan/src/game/world/smoresMapFoundation.js`
- `smudge-rolls-duncan/src/game/world/smoresMapFoundation.test.js`

Rejected for active runtime:

- `CanonicalGameplayOverlay.jsx`
- `CanonicalGameplayOverlay` imports/usages
- `showCanonicalMapDebug`
- failed overlay wiring in `DuncanWorld.jsx`
- collider wiring in `Game.jsx`
- `collisionResolver.*`
- `smoresMapFoundation.js`
- `smoresMapFoundation.test.js`
- failed visual-map abstraction whose only verified useful change was package-lock registry cleanup

Current active-source grep found `showApprovedMapPreview` from the earlier accepted preview toggle, but did not find `CanonicalGameplayOverlay`, `showCanonicalMapDebug`, `collisionResolver`, or `smoresMapFoundation` in active source.

No screenshot evidence existed at:

- `/tmp/smores-visual-audit/main/gameplay-start.png`
- `/tmp/smores-visual-audit/failed/gameplay-start.png`
- `/tmp/smores-visual-audit/clean/title.png`

Therefore no new visual-improvement claim is made.

## Critical Build Behavior

Verified:

- `smudge-rolls-duncan/vite.config.js` contains `copyPublicDir: false`.
- `smudge-rolls-duncan/package.json` contains `vite build && ./scripts/copy_public_assets.sh`.
- `smudge-rolls-duncan/scripts/copy_public_assets.sh` exists.
- `smudge-rolls-duncan/scripts/copy_public_assets.sh` is executable.

The Vite public asset-copy strategy was not changed. The hard-link script was not replaced.

## Protected Directories And Audio

Music/audio behavior was untouched. `git diff --name-only -- public smudge-rolls-duncan/public | grep -E 'audio|music|\.mp3|\.wav'` returned no files.

`incoming_assets/` was untouched and not staged.

`smudge_model/` was untouched and not staged.

## Validation Results

From `/Users/andrew/Smores_Katamari`:

- `pwd`: PASS, returned `/Users/andrew/Smores_Katamari`.
- `git branch --show-current`: PASS, returned `chore/unify-canonical-directory`.
- `test -d smudge-rolls-duncan/src`: PASS.
- `test -f smudge-rolls-duncan/package.json`: PASS.
- `test -f smudge-rolls-duncan/vite.config.js`: PASS.
- `test -f smudge-rolls-duncan/scripts/copy_public_assets.sh`: PASS.
- `grep -R "copyPublicDir: false" smudge-rolls-duncan/vite.config.js`: PASS.
- `grep -R "copy_public_assets.sh" smudge-rolls-duncan/package.json`: PASS.
- Internal registry URL grep: PASS, no matches.

From `/Users/andrew/Smores_Katamari/smudge-rolls-duncan`:

- `npm ci --registry=https://registry.npmjs.org`: PASS. Installed 138 packages and audited 139 packages. Reported 2 moderate vulnerabilities.
- `node --test $(find src -name "*.test.js" -print)`: PASS. 23 tests, 23 pass, 0 fail.
- `npm run build`: PASS. Vite built successfully and ran `copy_public_assets.sh`.
- `npm audit`: FAIL by exit code, reporting 2 moderate vulnerabilities through `esbuild <=0.24.2` via Vite. The suggested fix requires `npm audit fix --force` and would install `vite@5.4.21` outside the stated dependency range, so no dependency fix was applied in this migration.

## Conflicts

No unresolved source conflicts were merged into active runtime.

The apostrophe directory contains many files that differ by timestamp only or represent older stale snapshots. Those were not copied into runtime paths. Useful evidence was archived under `archive/unified-source-evidence/apostrophe-source/`.

## Unresolved Uncertainties

- `/tmp/smores-visual-audit/*` screenshot files were missing, so the failed visual branch rejection is based on branch content and prior report context, not a fresh screenshot comparison.
- `npm audit` still reports the known moderate `esbuild`/Vite advisory.
- `incoming_assets/` and `smudge_model/` remain untracked local evidence directories by instruction.
