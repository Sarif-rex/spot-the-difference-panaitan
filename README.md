# Panaitan Night Sky — Spot the Difference

A complete, original spot-the-difference game set under the night sky of a
village in Balangan, South Kalimantan. Two near-identical pictures sit side
by side; find the 7 differences hiding between them.

Entry for the make.fun bounty
["Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
by [@Rifthezero](https://make.fun) — built with an AI coding agent.

## How to play

- Open `game/index.html` in a desktop browser. It plays fully offline from
  its own files — no network requests, no build step.
- **Mouse:** click a difference in either picture.
- **Keyboard:** arrow keys move the dashed ring, `Enter` marks a difference,
  `H` shows a hint, `R` restarts, `Tab` switches picture.
- Found differences get a glowing ring on both pictures. The header counts
  how many you found, how many remain, your time, and your mistakes.
- Small original chimes (WebAudio, generated in code) mark finds, misses and
  the win; toggle them with the sound button.

The 7 differences: a moon crater, a missing bright star, a shooting star, a
window light, red fruit on the tree, the cat's colour, and the telescope's
colour.

## Repository layout

- `main.ts` — Node 22 program at the root. Run `node main.ts`
  (Node.js 22.18 or later) and it writes the playable game to `out/`.
- `game/` — the playable game as static files (`index.html`, everything it
  loads lives under `game/`; it is a single self-contained file).
- `screenshots/` — 3 or 4 real renders of the game running.
- `vendor/makefun-game.ts` — copied unchanged from the make.fun kit.
- `LICENSE` — MIT.

## License

MIT — see `LICENSE`.
