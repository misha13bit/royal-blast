# Agent instructions — Royal Blast

## Product guardrails
- Build an original match-3 game; do not copy Royal Match branding, art, audio, level layouts, or proprietary code.
- Prioritize iPhone Safari touch input, responsive layout, reduced motion, and offline-first behavior.
- Keep deterministic game rules separate from rendering and animation.

## Engineering rules
- Read the design spec and implementation plan before changing code.
- Use test-driven development: add a failing test, observe the expected failure, implement the smallest change, then run the full suite.
- Use seeded randomness in engine tests. Never make gameplay tests depend on wall-clock timing.
- Keep TypeScript strict; avoid `any`, hidden global state, and unbounded cascade loops.
- Do not accept input while the board is resolving a turn.
- Do not add dependencies without a concrete need; document why.
- Run typecheck, tests, and production build before claiming completion.

## Specialized role prompts
See `.github/agents/` for role-specific instructions. These files define reusable agent roles; they do not create hosted or autonomous agents by themselves.
