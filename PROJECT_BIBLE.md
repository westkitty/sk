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
