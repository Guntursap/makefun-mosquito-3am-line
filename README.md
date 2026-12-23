# The Mosquito That Found You at 3 A.M.: One Line

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46.svg)](https://make.fun/bounty/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46/Guntursap/makefun-mosquito-3am-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46/Guntursap/makefun-mosquito-3am-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46)

One funny line, at most 100 characters, spoken by a mosquito at 3 a.m. — naming the time, a place in the room, and the exact bite spot. A five-star guest review from under the blanket: cozy host, warm left big toe, would bite again.

## Run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

This prints the line and writes it, followed by a newline, to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/b17-mosquito-out node main.ts
cat /tmp/b17-mosquito-out/entry.txt
```

The program validates that the entry is a single line of at most 100 characters and exits nonzero if it is not.
