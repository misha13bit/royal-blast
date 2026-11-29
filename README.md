# 👑 Royal Blast

An original, mobile-first jewel-matching puzzle game for modern browsers, including iPhone Safari.

## Play
- Open the GitHub Pages URL configured in **Settings → Pages** after the deployment workflow succeeds.
- For local play, serve the repository root with any static HTTP server. ES modules and the service worker do not work reliably from a `file://` URL.

## Included in this release
- Responsive 8×8 board with six jewel types.
- Adjacent swaps, invalid-move rejection, legal-move hints and no-move reshuffle.
- Cascades, gravity/refill and special pieces: rocket, color orb and T/L blast.
- Thirty progressively harder campaign levels, map, move limits, score targets and up to three stars per level.
- Hammer and shuffle boosters, pause/restart, sound and haptics settings.
- Versioned local campaign save, high score, PWA manifest, original SVG icon and offline app-shell cache.
- Dependency-free Node.js engine tests and GitHub Actions verification.

## Controls
Tap one jewel, then an orthogonally adjacent jewel; or swipe from one cell toward its neighbor. Use the hint to reveal a legal move. The hammer clears one selected jewel; shuffle rearranges the board.

## Development
Requires Node.js 20 or newer.

```bash
npm run verify
```

## Agent guidance
`AGENTS.md` and `.github/agents/` contain reusable role prompts for engine, UI/animation, QA/accessibility and release work. They are project instructions, not autonomous hosted agents.

## Scope and honesty
This is an original independent match-3 game, not a one-to-one Royal Match clone. It does not use Royal Match branding, artwork, audio, levels or proprietary code. This release has a score-based campaign; it does not yet include destructible blockers, server-side accounts, multiplayer, monetization, or a full commercial-scale authored level economy.
