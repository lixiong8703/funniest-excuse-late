# One Line: The Funniest Excuse for Being Late

[![make.fun · u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/lixiong8703/funniest-excuse-late/rank.svg)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/lixiong8703/funniest-excuse-late/reward.svg)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

A small program that outputs one line, an excuse for being late:

> Sorry — a goose stared at me like I owed it money, so I circled my own driveway three times.

## How the line meets the brief

- **One line, two seconds** — apology, cause, and consequence in a single
  breath; nothing to explain after it.
- **Specific and absurd** — not traffic, not an alarm: a goose with a
  debt-collector stare, in the speaker's own driveway.
- **Measurable cowardice** — "three times" turns fear into a number; the
  speaker chose orbiting home over walking past a bird.
- **Deadpan** — reported flat, as if circling were the reasonable option.

## Run

Zero dependencies, no network. Requires Node with TypeScript support
(the make.fun harness runs `main.ts` directly):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` guards the gate before writing (1–200 characters counted as
code points, not only white space, single line) and writes `entry.txt`
as UTF-8 with no trailing newline, deterministically on every run.
