# Miso-Lime Bowl

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/AryFlows/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leaderboard)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/AryFlows/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

Entry for the make.fun bounty "One Pack, One Seriously Upgraded Bowl": one pack of instant noodles upgraded into a serious bowl.

The bowl layers a glossy miso-butter-lime broth (only half the seasoning packet, so the noodles still taste of themselves) with a poached egg, warm chicken, cabbage, a quick-pickled shallot for sharpness, golden garlic-and-spring-onion oil, crushed peanuts and chilli crisp for crunch and heat. The recipe gives exact amounts for broth, protein, vegetables, egg and toppings, five timed steps with heat levels for one pot and one pan, two variations (peanut, kimchi) and three tips for a rich, balanced bowl that does not go soggy.

## What's inside

- `main.ts` — the whole entry: it holds the recipe text, checks it is 1–1000 non-blank characters, and writes it to `entry.txt` in the output directory. It uses only `node:fs` and `node:path`, makes no network calls, and never removes the output directory itself.
- `LICENSE` — MIT.

## Run it

```bash
node main.ts
```

This writes the recipe text (998 characters) to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`. For a local check with a private output directory:

```bash
MAKEFUN_OUTPUT_DIR=/tmp/u-gentle-marten-81-out node main.ts
```
