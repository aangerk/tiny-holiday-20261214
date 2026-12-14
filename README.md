# Name a Tiny Holiday for Today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/aangerk/tiny-holiday-20261214/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/aangerk/tiny-holiday-20261214/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

One tiny invented holiday for today — a name plus a one-line way to
celebrate it, inside 140 characters. See the bounty:
https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6

## The entry (125 characters)

> Warm-Hands Monday: cradle your first drink in both hands, watch the steam for one minute, and let the week begin without you.

## Why this holiday

- **Made for today:** today is a Monday in mid-December, so the holiday
  names the exact day everyone is bracing for and answers it with warmth.
- **A ritual anyone can do in one minute:** no props beyond the first
  warm drink of the day — both hands around it, watch the steam, wait.
- **Memorable name, specific image:** "Warm-Hands Monday" promises the
  feeling without explaining the ritual, and the steam gives the minute
  something gentle to look at.
- **The charm is the permission:** "let the week begin without you"
  turns doing nothing for sixty seconds into the celebration, not a delay.
- **No filler:** name, ritual, duration, and payoff in a single line.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the entry is one link-free line of
1–140 characters carrying the holiday name and its tiny ritual.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 125 characters, inside the 1–140 character gate,
  with a named holiday and a one-line celebration, no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
