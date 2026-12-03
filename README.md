[![make.fun · u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Erwinsays12/makefun-doomsday/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Erwinsays12/makefun-doomsday/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

# The End Is Nigh: Funniest Doomsday Prediction

Entry for the make.fun competition
[u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b):
one line naming the day the world ends, with a short funny reason.

## What it does

`main.ts` (Node 22, standard library only) writes a single prediction line
to `/output/entry.txt`:

> April 1, 2030: the universe admits the last 4.5 billion years were an April Fools' prank and pulls the plug.

The line was picked by an internal head-to-head tournament over 12
candidate predictions, judged by the competition's own rubric: it names a
date and a funny reason in one line, the joke lands with a surprise twist,
April Fools' Day fits the prank premise exactly, and it stays tight at 108
characters (gate: 1–200).

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no clock, no network, no randomness — every run writes the
same 108 characters.
