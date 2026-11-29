# Royal Blast — Game Design

## Intent
Build an original, polished match-3 browser game inspired by the broad genre conventions of modern tile-matching games. It must run well in iPhone Safari, be installable as a PWA where supported, and remain playable offline after first load.

## Goals
- Deliver a complete playable game loop: level map, level goals, limited moves, win/loss, replay, progression, boosters, sound and persistent local progress.
- Implement an 8×8 match-3 board with adjacent swaps, invalid-move rollback, gravity, refill, cascades and deterministic special-tile interactions.
- Support special pieces: line rocket from four matches, color-clearing orb from five, and area blast from T/L matches.
- Provide responsive touch-first UI, accessible controls, reduced-motion support, and stable performance on mobile Safari.
- Include automated unit and browser tests, CI, contributor/agent instructions, and documented architecture.

## Non-goals
- Copying Royal Match branding, artwork, level layouts, sounds, or proprietary code.
- Online accounts, multiplayer, payments, ads, analytics, or a live economy in the first release.
- Claiming exact parity with a commercial game's undisclosed algorithms.

## Product experience
- Original royal-fantasy visual identity: bright jewel tiles, warm gold trim, expressive but lightweight interface.
- Main screens: title/home, level map, gameplay, pause/settings, level-complete and level-failed overlays.
- First release includes a curated campaign with increasing objectives and obstacles, move limits, stars, and optional boosters.
- Save campaign progress, stars, settings and best results locally. Provide a reset-progress control.

## Core rules
- Board is 8 columns × 8 rows.
- A move swaps two orthogonally adjacent cells.
- A swap is accepted only if it creates or activates a valid match/special interaction; otherwise it animates back.
- Matches of 3+ clear. Four in a straight line creates a directional rocket; five in a straight line creates a color orb; T/L patterns create a blast special.
- Gravity fills cleared cells and new tiles spawn at the top. Resolve cascades until stable.
- Special activation rules must be explicit, testable and deterministic, including combinations of two specials.
- Levels have move limits and objective counters; no-move boards reshuffle safely.

## Technical decisions (builder defaults)
- TypeScript + Vite for a small, fast static web app.
- Phaser 3 for the interactive board, input and animation; DOM/CSS for menus and overlays where that improves accessibility.
- Vitest for deterministic game-logic tests; Playwright for mobile viewport/browser smoke tests.
- PWA service worker for offline caching; localStorage with versioned save schema and migration-safe parsing.
- No runtime server required for the first release; deployable as static files (GitHub Pages-compatible).

## Quality and safety constraints
- Original assets only; use generated SVG/CSS primitives until bespoke art is added.
- Never use copyrighted Royal Match assets or imply affiliation.
- All randomness must be injectable/seedable for reproducible tests.
- Game logic must be independent of rendering and time-based animation.
- Respect prefers-reduced-motion and provide mute/volume settings.
- Avoid network calls during gameplay after the app shell and assets are cached.

## Success criteria
- A new player can start a level, make valid and invalid moves, complete objectives, win or lose, replay, and retain progress after reload.
- All special-piece rules and edge cases are covered by unit tests.
- Production build succeeds and the mobile browser smoke test passes.
- Touch input works at common iPhone viewport sizes without page scrolling during board interaction.
