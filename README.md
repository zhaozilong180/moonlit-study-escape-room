# Moonlit Study · 月光书房

[![make.fun bounty](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/zhaozilong180/moonlit-study-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/zhaozilong180/moonlit-study-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

An original escape room game for make.fun's "Make the best escape room game" bounty:
one moonlit study in a single frame, three locks chained together — a keypad drawer,
a locked cabinet and a dial safe — with clues hidden in plain sight (a stopped clock,
a black cat, a painting that only speaks under UV light) and an inventory of what you find.

## Play

Open `game/index.html` in a desktop browser (works offline, no network requests),
or serve it locally:

```bash
node serve.ts   # then open http://localhost:8080
```

Click around the room to search. Items you find go to the inventory bar; the game
uses them where they fit. A hint button gives one nudge at a time. Timer and step
count run from the start screen to the escape.

## Puzzle chain (spoiler)

1. Lift the rug → screwdriver
2. Unscrew the vent → fuse
3. Fix the desk's UV lamp → the painting reveals the code 4826
4. Keypad drawer (4826) → silver key
5. Unlock the cabinet → safe dial crank
6. Dial safe: clock hour 7, cat's 4 paws, 1 sun in the painting → 7-4-1 → gold key
7. Gold key opens the double-locked door

## Build the entry dossier

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`
with the vendored make.fun library (`vendor/makefun-game.ts`, copied unchanged
from the bounty kit).

## License

MIT — see `LICENSE`.

---

Built for [make.fun](https://make.fun/bounty/best-escape-room-game-20261221-1600).
Optional: earn referral rewards — code ``.
