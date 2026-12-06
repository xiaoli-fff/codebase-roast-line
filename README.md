# codebase-roast-line

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/xiaoli-fff/codebase-roast-line/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/xiaoli-fff/codebase-roast-line/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

One line, no mercy — a roast of every codebase that keeps growing columns instead of fixing the schema.

## The entry

> Your users table has a column called data2 because data was full, and last week's migration quietly added data3.

## Run it

Make sure Node 22 is installed, then from this directory:

```sh
node main.ts
```

That validates the line (1–180 characters, one line, no control characters, not blank) and writes it to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to point it somewhere else.

## How it works

`main.ts` holds the entry as one constant and runs it through a small table of checks before writing anything — if a check fails, the program throws and no file is produced.

---

Built for the make.fun bounty above.
