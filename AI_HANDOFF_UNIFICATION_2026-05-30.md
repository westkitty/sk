# AI Handoff: S'mores Katamari Canonical Workspace Unification

Date: 2026-05-30
Canonical repository path: `/Users/andrew/Smores_Katamari`
Current branch: `chore/unify-canonical-directory`
Remote: `git@github.com:westkitty/S-mores-Katamari`

## Executive Summary

The project was unified around the apostrophe-free canonical directory:

`/Users/andrew/Smores_Katamari`

The old path:

`/Users/andrew/S'more'sKatamari`

was treated as a shell/path hazard and source of evidence only. It was not moved, deleted, or blindly copied.

The partial recovery directory:

`/Users/andrew/Smores_Katamari_partial_20260521-115707`

was inspected and found empty.

## What Was Changed

Committed in `5edde1d`:

- Added `UNIFICATION_AUDIT.md`.
- Added a chronological `PROJECT_BIBLE.md` entry for the unification.
- Replaced internal OpenAI Artifactory URLs in `smudge-rolls-duncan/package-lock.json` with public `registry.npmjs.org` URLs.
- Archived selected non-runtime evidence from the apostrophe-path repo under:
  - `archive/unified-source-evidence/apostrophe-source/`

Follow-up committed after the first migration commit:

- Added this handoff file:
  - `AI_HANDOFF_UNIFICATION_2026-05-30.md`

## Source Of Truth Decision

Chosen source of truth:

`/Users/andrew/Smores_Katamari`

Reasons:

- Already at the requested apostrophe-free canonical path.
- Valid Git repository.
- Correct remote.
- Contains active app folder `smudge-rolls-duncan/`.
- Contains target recovery branches and commits.
- Contains `PROJECT_BIBLE.md`.
- Contains protected local evidence directories `incoming_assets/` and `smudge_model/`, which were preserved but not staged.

## Directories Inspected

`/Users/andrew/Smores_Katamari_partial_20260521-115707`

- Exists.
- Empty.
- No Git repo.
- No app source.
- Nothing merged.

`/Users/andrew/S'more'sKatamari`

- Exists.
- Git repo on `main`.
- Remote points to the same GitHub project.
- Missing target recovery branches and commits.
- Had useful evidence documents and screenshots.
- Had stale nested snapshot material that was intentionally not merged.

`/Users/andrew/Smores_Katamari`

- Exists.
- Git repo.
- Canonical path.
- Active source of truth.
- Contains recovery branches and target commits.

## Branches Verified

Found in canonical repo:

- `recovery/canonical-map-foundation-20260529`
- `recovery/visual-map-foundation-reset-20260530`
- `backup/failed-canonical-map-foundation-20260529`
- `recovery/building-fusion-audit`

The apostrophe-path repo did not contain the two target recovery branches.

## Commits Verified

Found in canonical repo:

- `2b309a05e2173a6d65a3a32a949b53d9930954e4`
- `7c8a23e5ab12f532b4975a3b1fedc632ce05b1a3`

Both commits touch only:

- `smudge-rolls-duncan/package-lock.json`

Both were missing from the apostrophe-path repo.

## Package-Lock Cleanup

The canonical `smudge-rolls-duncan/package-lock.json` previously contained internal OpenAI Artifactory URLs.

The lockfile was restored from `recovery/visual-map-foundation-reset-20260530`, preserving only the verified registry cleanup.

Current state:

- Internal registry URLs: `0`
- Public npm registry URLs: `184`
- No dependency upgrade was intentionally performed.
- No failed visual-map runtime source was included with the lockfile cleanup.

## Failed Visual Branch Rejection

The branch `recovery/canonical-map-foundation-20260529` exists and was inspected.

Rejected from active runtime:

- `CanonicalGameplayOverlay.jsx`
- `CanonicalGameplayOverlay` imports/usages
- `showCanonicalMapDebug`
- failed overlay wiring in `DuncanWorld.jsx`
- collider wiring in `Game.jsx`
- `collisionResolver.*`
- `smoresMapFoundation.js`
- `smoresMapFoundation.test.js`

Reason:

The branch adds a large visual-map abstraction stack, but available evidence did not prove a visible gameplay improvement. Build/test success alone was not treated as sufficient.

No fresh screenshot proof existed at:

- `/tmp/smores-visual-audit/main/gameplay-start.png`
- `/tmp/smores-visual-audit/failed/gameplay-start.png`
- `/tmp/smores-visual-audit/clean/title.png`

Therefore, no visual improvement claim was made.

## Archived Evidence

Archived under:

`archive/unified-source-evidence/apostrophe-source/`

Files include:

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

These were archived as evidence only. They were not copied into active runtime paths.

## Explicitly Not Staged

Still untracked and intentionally not staged:

- `incoming_assets/`
- `smudge_model/`

Reason:

The migration instructions explicitly prohibited staging these directories unless separately requested.

## Build And Asset Pipeline

Verified and preserved:

- `smudge-rolls-duncan/vite.config.js` still contains `copyPublicDir: false`.
- `smudge-rolls-duncan/package.json` still builds with `vite build && ./scripts/copy_public_assets.sh`.
- `smudge-rolls-duncan/scripts/copy_public_assets.sh` exists.
- `copy_public_assets.sh` is executable.

The Vite public copy behavior was not re-enabled.

The hard-link asset handling was not replaced.

Music/audio behavior was not touched.

## Validation Results

From `/Users/andrew/Smores_Katamari/smudge-rolls-duncan`:

- `npm ci --registry=https://registry.npmjs.org`: PASS
- `node --test $(find src -name "*.test.js" -print)`: PASS, 23 tests passed
- `npm run build`: PASS
- `npm audit`: FAIL, 2 moderate `esbuild`/Vite advisories

The audit fix requires `npm audit fix --force` and would install `vite@5.4.21` outside the stated dependency range. That was intentionally not applied during this migration.

## Current Expected Git State

Expected remaining worktree noise:

```text
?? incoming_assets/
?? smudge_model/
```

Those are protected local evidence directories, not missed migration work.

## Recommended Next Step

Open a pull request from:

`chore/unify-canonical-directory`

to:

`main`

Suggested command:

```bash
open https://github.com/westkitty/S-mores-Katamari/pull/new/chore/unify-canonical-directory
```
