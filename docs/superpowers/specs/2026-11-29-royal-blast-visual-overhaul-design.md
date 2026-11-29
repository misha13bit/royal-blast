# Royal Blast Visual Overhaul — Design

## Intent
Transform the existing mobile-first match-3 prototype into a polished, original premium-feeling casual puzzle game while preserving its campaign and core rules. Primary target is iPhone Safari.

## Goals
- Replace emoji-only visual identity with custom jewel artwork and a cohesive royal fantasy art direction.
- Add satisfying swap, match, cascade, special activation, score, win and lose feedback with reduced-motion support.
- Improve menu, HUD, board frame, buttons, map and modal hierarchy.
- Establish an editable Blender source pipeline and export runtime GLB assets.
- Keep gameplay deterministic and separate from presentation; preserve offline/PWA behavior and touch controls.

## Non-goals
- Do not copy Royal Match assets, UI layouts, branding, sounds, level designs or proprietary code.
- No server accounts, multiplayer, ads, payments or commercial-scale content economy in this pass.
- No claim of a complete 3D game if WebGL or model loading is unavailable.

## Current state
The app is a static HTML/CSS/JS project. `app.js` rebuilds the 8×8 board as DOM buttons and renders emoji inside gradient CSS gems. `engine.js` owns match resolution and specials. There is no current 3D renderer or Blender asset pipeline. Existing PWA and Node tests should remain working.

## Approach
Use a progressive enhancement architecture: polished DOM/CSS rendering and CSS/SVG authored fallback assets remain the reliable baseline; add an optional Three.js/WebGL layer for richer gem rendering where supported, with graceful fallback. Generate original editable Blender scenes and GLB exports from a checked-in Blender Python script in a dedicated CI job or documented local Blender command. This avoids making the game unplayable when WebGL, model loading or network access is unavailable.

## Visual direction
Royal treasure vault: deep midnight-blue enamel, warm gold filigree, luminous jewel colors, soft atmospheric glow, layered glass/metal surfaces, restrained particles and clear readable contrast. Avoid visual clutter that obscures the board.

## Interaction and motion
- Swaps animate spatially; invalid swaps spring back.
- Matched gems pop/shatter and emit restrained particles; cascades animate gravity/refill.
- Special pieces have distinct activation cues and board-wide effects.
- Score and progress animate without delaying input longer than necessary.
- Win/lose modals have celebratory/empathetic transitions.
- Respect `prefers-reduced-motion`, touch input and iOS safe areas.

## Constraints
- Keep Node.js >=20 and `npm run verify` passing.
- Maintain 8×8 board, six gem types, current campaign/save compatibility, controls and PWA.
- Any new runtime dependency must have a fallback path and be documented.
- Blender source generation must be reproducible; do not commit fabricated binary artifacts or claim generated files exist before CI produces them.

## Acceptance
The game remains playable without WebGL; all core actions have visible feedback; the board and UI are visually cohesive on narrow iPhone screens; reduced-motion mode remains usable; Blender generation script exports both editable .blend and .glb when run with Blender; CI verifies JavaScript and engine tests.
