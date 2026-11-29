# 👑 Royal Blast

An original, mobile-first match-3 browser game. Built for touch play in modern mobile browsers, including iPhone Safari.

## Play locally
Open `index.html` directly in a browser, or serve this folder with any static web server.

## GitHub Pages
1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. After GitHub Pages publishes the site, open the URL shown in Settings → Pages.

## Current prototype features
- 8×8 board with six jewel types.
- Adjacent swaps; invalid swaps are rolled back.
- Match detection, gravity, refill and cascades.
- Four-match rocket, five-match color clear, and T/L blast marker.
- Move limit, score target, level progression, hint, shuffle and generated tone effects.
- Responsive touch-oriented layout and local high-score/progression storage.

## Important scope note
This is an original first playable build, not a one-to-one clone of Royal Match. The current build is an early playable foundation; it does not yet include the full commercial-game feature set, authored campaign map, blockers, booster inventory, polished particle animation, or exhaustive automated test coverage. Those are planned follow-up milestones.

## Agent guidance
See `AGENTS.md` and `.github/agents/` for reusable role instructions. These are prompts and project conventions, not independently hosted autonomous agents.

## Project documents
- `docs/superpowers/specs/2026-11-29-royal-blast-design.md`
- `docs/superpowers/plans/2026-11-29-royal-blast.md`
