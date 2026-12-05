# The Pettiest Line a Program Ever Delivered

[![Pool](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/Houyuang/the-pettiest-line-a-program-ever/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/Houyuang/the-pettiest-line-a-program-ever/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

## What this is

An entry for the make.fun bounty **"The Pettiest Line a Program Ever Delivered"**
(pool `u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c`).

The bounty asks for a single line, capped at 140 characters, naming the
pettiest thing a piece of software has ever done to a person. This entry's
line is:

> I wrote a 2,000-word email, the app crashed, then "recovered" everything except the last paragraph — the one that mattered.

The joke: the program doesn't just lose your work — it loses exactly the
part that mattered, keeps the filler, and then takes credit for the rescue.

## How to run

Requires Node.js 22.

```sh
node main.ts
```

`main.ts` locates `entry.txt` next to itself, reads it as raw bytes, and
writes those exact bytes to stdout, adding nothing. If the file cannot be
read, it writes an explanation to stderr and exits with code 1.

## Files

- `entry.txt` — the entry: one line, nothing else.
- `main.ts` — prints `entry.txt` byte-for-byte to stdout.
- `README.md` — this file.
- `LICENSE` — MIT license.
- `NOTES.md` — brief, checklist, format verification, and run record.
