# One Word for Monday

Entry for the make.fun bounty **One Word for Monday** — a single word put
forward as the new name for Monday.

[![Bounty](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/yovmiar19/u-jackxyz72-one-word-for-monday-b652034d-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/yovmiar19/u-jackxyz72-one-word-for-monday-b652034d-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

## The word

**Primeday** — 8 characters, one word, no spaces.

Why it fits the naming brief: it reads as a *name*, not a description, a
mood, or a joke that needs explaining. It is brisk rather than gloomy — the
first day of the week, the prime day, the day things start. It is easy to say
out loud and to remember after hearing it once, and it slides into ordinary
sentences wherever "Monday" would go: "See you Primeday", "Primeday morning",
"the Primeday meeting".

## How it works

`main.ts` (Node 22, stdlib only, no network at runtime) writes exactly the
word `Primeday` to `/output/entry.txt`, refusing to write anything outside
1–20 characters or containing a space or newline.

```sh
node main.ts
cat /output/entry.txt
```
