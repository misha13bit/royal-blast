# Royal Blast Visual Overhaul Implementation Plan

> **For agentic workers:** Implement task-by-task with tests and review.

**Goal:** Upgrade Royal Blast into a polished mobile-first royal match-3 game with expressive animation and a reproducible Blender-to-GLB asset pipeline.

**Architecture:** Preserve the existing deterministic engine and DOM interaction layer. Add presentation modules for animation/effects, custom SVG jewel fallbacks, optional 3D asset loading with graceful fallback, and Blender generation scripts.

**Tech Stack:** HTML, CSS, JavaScript ES modules, Node.js 20+, SVG, Three.js as progressive enhancement, Blender Python API.

**Spec:** `docs/superpowers/specs/2026-11-29-royal-blast-visual-overhaul-design.md`

## Global Constraints
- iPhone Safari and touch-first.
- Keep 8×8 gameplay, six gem types, campaign and existing local save.
- Keep playable fallback when WebGL/model loading is unavailable.
- Respect `prefers-reduced-motion`.
- Never copy Royal Match proprietary assets or branding.
- Do not claim .blend/.glb exports until generated and verified.

## Review Focus
- WebGL unavailable: DOM fallback still renders and plays.
- Reduced motion enabled: no blocking animation delays.
- Fast repeated taps: input remains locked only while resolving.
- iPhone narrow viewport/safe areas: board fits without horizontal scrolling.
- Offline reload: app shell and fallback art remain available.

---

### Task 1: Visual system and jewel assets

**Files:** Modify `index.html`, `app.js`; create `assets/gems/*.svg`, `assets/ui/*.svg`; add focused tests where feasible.

- [ ] Create six original jewel SVGs with consistent silhouette, facets, highlights and color contrast.
- [ ] Replace emoji-only gem rendering with asset-backed DOM markup and accessible labels.
- [ ] Redesign title, panels, board frame, HUD, buttons, map cards and modals in a cohesive royal treasure style.
- [ ] Verify at 320px and 390px viewport widths and with reduced motion.

### Task 2: Animation and feedback layer

**Files:** Create `effects.js`; modify `app.js`, `index.html`.

- [ ] Add animation helpers for swap, invalid swap, match pop, cascade, special activation, score pulse and win/lose.
- [ ] Use Web Animations/CSS transforms with cleanup and reduced-motion handling.
- [ ] Keep gameplay resolution owned by `engine.js`; presentation consumes coordinates/results only.
- [ ] Add particle bursts with bounded DOM count and automatic cleanup.
- [ ] Test that animations never leave stale overlays or block the board after resolution.

### Task 3: Blender asset pipeline

**Files:** Create `blender/generate_assets.py`, `blender/README.md`, `assets/models/README.md`.

- [ ] Generate original low-poly/high-polish jewel meshes and a small crown/treasure prop using Blender Python.
- [ ] Save editable `.blend` scene and export GLB files with materials.
- [ ] Include deterministic naming, output paths and headless command.
- [ ] Add CI job that runs only when Blender is available/installed, and verify outputs are non-empty.
- [ ] Do not store generated binaries in git unless size and reviewability justify it.

### Task 4: Optional 3D enhancement

**Files:** Create `renderer3d.js`; modify `app.js`, `index.html`, `sw.js`.

- [ ] Add a capability-checked WebGL renderer for jewel previews/effects, not as a dependency for core play.
- [ ] Load local GLB assets when present; otherwise use SVG/CSS.
- [ ] Handle context loss, missing assets and failed module loading gracefully.
- [ ] Keep PWA fallback assets cached and document external/runtime dependencies.

### Task 5: Verification and release

**Files:** Modify tests, workflow and README.

- [ ] Run `npm run verify`.
- [ ] Add tests for animation helper reduced-motion and cleanup behavior where testable.
- [ ] Validate Blender script syntax and CI export outputs.
- [ ] Inspect mobile layout and confirm GitHub Pages deploy workflow succeeds.
- [ ] Update README with controls, asset pipeline and known limitations.
