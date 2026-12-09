# ETH Tomorrow: Sharpest Price Call

[![Competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/albertbuilds123-hub/makefun-eth-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/albertbuilds123-hub/makefun-eth-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

An entry for the [ETH Tomorrow: Sharpest Price Call](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes the single sharpest call on ETH for the next trading day to `/output/entry.txt`, in 237 characters:

> ETH closes tomorrow at $1,470, range $1,450–$1,490. RSI near 29 after the flush to $1,406 leaves ETH oversold; short covering and fresh ETF inflows should lift it back toward $1,470, while a daily close below $1,406 invalidates the call.

It commits to a direction, names one key catalyst behind the move, and gives an exact invalidation level: a daily close below $1,406 proves the call wrong. No hedge, no second side. The catalyst is the oversold bounce itself — an RSI near 29 after a flush is the setup, and the inflows are the fuel.

Before writing, the program checks the call against the gate (UTF-8 text, 1 to 240 characters, not only whitespace), and reads the file back to confirm it wrote exactly that call.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
