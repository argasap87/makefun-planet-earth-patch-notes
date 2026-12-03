# Planet Earth v2.0 Patch Notes

[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/argasap87/makefun-planet-earth-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/argasap87/makefun-planet-earth-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

One line, one laugh: a changelog regression note for Planet Earth v2.0 — the metabolism shipped a stricter severity level and dropped support for the one dependency everyone actually uses after midnight.

## The patch note

> Regression: Metabolism v2.1 now flags late-night calories as `CRITICAL_ERROR` instead of `WARNING`, breaking `Pizza` compatibility.

`main.ts` writes this single line to `/output/entry.txt`.
