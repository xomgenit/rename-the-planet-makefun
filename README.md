# Rename the Planet

A one-line entry for make.fun's "Rename the Planet" bounty: one funny new name for a planet in our solar system, plus the why, in a single line under 200 characters.

[![make.fun · u-motasimfuad-rename-the-planet-094b0369](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rename-the-planet-094b0369)
[![rank](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/xomgenit/rename-the-planet-makefun/rank.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369/leaderboard)
[![reward](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/xomgenit/rename-the-planet-makefun/reward.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)

## How it works

`main.ts` writes the entry line to `entry.txt` inside the output directory (`MAKEFUN_OUTPUT_DIR`, default `out`), with no trailing newline, then reads it back and checks it against the 1–200 character gate.

```sh
node main.ts
```
