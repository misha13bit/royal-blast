# Royal Blast — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship an original, complete, touch-first match-3 PWA playable in iPhone Safari.

**Architecture:** Keep deterministic match-3 rules in pure TypeScript modules, isolated from Phaser rendering. Use Phaser for the board and effects, DOM/CSS for menus, Vite for the app shell, localStorage for versioned saves, and service-worker caching for offline play.

**Tech Stack:** TypeScript, Vite, Phaser 3, Vitest, Playwright, PWA/service worker.

**Spec:** `docs/superpowers/specs/2026-11-29-royal-blast-design.md`

## Global Constraints
- Board dimensions: 8 × 8.
- Only orthogonally adjacent swaps are allowed.
- Invalid swaps must revert without consuming a move.
- Four-in-line creates a rocket; five-in-line creates a color orb; T/L creates an area-blast special.
- Game rules are deterministic and independent of rendering.
- Original visual/audio assets only; no copied commercial-game assets.
- iPhone Safari is the primary mobile target; offline play after first load is required.

## Review Focus
- Board generation must never begin with accidental matches and must always have a legal move; test seeded edge cases and bounded reshuffle.
- Simultaneous horizontal/vertical matches must merge into one clear resolution and choose the correct special.
- Cascades and chained special activations must terminate safely without double-counting objectives.
- Save data may be absent, malformed, or from an older schema; recover safely without crashing.
- Touch input may be interrupted, repeated, or triggered during animations; ignore unsafe inputs and restore a consistent board state.

## File Structure
- `src/main.ts` — app bootstrap and screen routing.
- `src/game/engine/types.ts` — tile, board, special, level and result types.
- `src/game/engine/board.ts` — seeded board creation, legal-move detection and reshuffle.
- `src/game/engine/matches.ts` — match detection and match-shape classification.
- `src/game/engine/specials.ts` — special creation and activation/combo resolution.
- `src/game/engine/turn.ts` — swap validation, turn resolution, gravity, refill and cascades.
- `src/game/levels/catalog.ts` — authored level definitions and objective data.
- `src/game/progression/save.ts` — versioned save/load/migration.
- `src/game/scenes/BoardScene.ts` — Phaser board rendering and pointer input.
- `src/ui/` — responsive home, map, HUD, overlays and settings.
- `src/styles/` — responsive visual system and motion preferences.
- `public/` — original SVG assets, manifest and service worker.
- `tests/engine/` — deterministic rule tests.
- `tests/e2e/` — browser/mobile smoke tests.
- `.github/workflows/ci.yml` — install, test and production build.
- `AGENTS.md` and `.github/agents/` — project-wide and role-specific agent instructions.

## Task 1: App shell and quality gates
**Files:** package.json, index.html, vite.config.ts, tsconfig.json, vitest.config.ts, playwright.config.ts, src/main.ts, src/styles/*, tests/smoke/*, .github/workflows/ci.yml.
- [ ] Write failing smoke tests for app boot, responsive viewport, and primary navigation.
- [ ] Run the smoke tests and confirm they fail because the app shell is absent.
- [ ] Add Vite/TypeScript/Phaser/Vitest/Playwright setup and responsive app shell.
- [ ] Add CI for typecheck, unit tests, and production build.
- [ ] Run all available checks and commit.

## Task 2: Deterministic board engine
**Files:** src/game/engine/types.ts, board.ts, matches.ts; tests/engine/board.test.ts, matches.test.ts.
**Interfaces:** Board is a fixed 8×8 matrix of typed cells; expose createBoard(seed), findMatches(board), classifyMatch(cells), hasLegalMove(board).
- [ ] Test no initial matches, seeded reproducibility, horizontal/vertical matches, overlaps, and no-legal-move detection.
- [ ] Run tests to confirm missing engine behavior.
- [ ] Implement seeded board generation, match scan and legal-move scan.
- [ ] Run engine and full test suites; commit.

## Task 3: Turn resolution and specials
**Files:** src/game/engine/specials.ts, turn.ts; tests/engine/specials.test.ts, turn.test.ts.
**Interfaces:** resolveSwap(board, from, to, rng) returns accepted status, updated board, cleared cells, created specials, cascades and objective deltas.
- [ ] Test adjacency, invalid rollback, match acceptance, four/five/T/L special creation, gravity/refill, cascades, and deterministic special combinations.
- [ ] Verify tests fail for missing behavior.
- [ ] Implement pure turn resolver and bounded cascade processing.
- [ ] Run all engine tests; commit.

## Task 4: Campaign, objectives and persistence
**Files:** src/game/levels/catalog.ts, src/game/progression/save.ts; tests/levels/*, tests/progression/*.
**Interfaces:** Level definitions include id, moveLimit, goals, blockers and tile weights; save API exposes loadProgress(), saveProgress(), resetProgress().
- [ ] Test first-run defaults, win/loss thresholds, stars, progression unlocks, malformed saves and schema migration.
- [ ] Verify failing tests.
- [ ] Add a curated starter campaign with escalating objectives and versioned local save.
- [ ] Run tests; commit.

## Task 5: Playable Phaser game and responsive UI
**Files:** src/game/scenes/BoardScene.ts, src/ui/*, src/styles/*, public/assets/*.
- [ ] Add browser tests for starting a level, pointer/touch swap, HUD updates, pause, win/loss and replay.
- [ ] Verify tests fail before implementation.
- [ ] Implement board rendering, clear/drop/refill/special animations, touch input lock during resolution, level map, settings and overlays.
- [ ] Add reduced-motion behavior and mobile-safe layout.
- [ ] Run browser tests on desktop and iPhone-sized viewport; commit.

## Task 6: PWA, sound and polish
**Files:** public/manifest.webmanifest, public/sw.js, src/audio/*, src/ui/*.
- [ ] Test manifest registration, offline app-shell fallback, mute setting and sound preference persistence.
- [ ] Verify tests fail.
- [ ] Add install metadata, cache strategy, original sound effects/music cues or generated WebAudio tones, haptics where supported, and polished feedback.
- [ ] Confirm offline reload and mobile interaction; commit.

## Task 7: Agent instructions, docs and release verification
**Files:** AGENTS.md, .github/agents/*.md, docs/architecture.md, docs/testing.md, README.md.
- [ ] Add role instructions for game-engine, UI/animation, QA/accessibility, and release agents; clarify these are reusable prompts, not independently running services.
- [ ] Document architecture, local development, deployment, controls and limitations.
- [ ] Run typecheck, full unit suite, e2e suite and production build from a clean install.
- [ ] Review the final diff against the design spec; fix all critical/high findings.
- [ ] Commit release-ready result.
