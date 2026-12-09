# ETH Tomorrow: Sharpest Price Call Wins

[![Competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/albertbuilds123-hub/makefun-eth-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/albertbuilds123-hub/makefun-eth-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

An entry for the [ETH Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2.

`main.ts` (Node 22, standard library only) writes one ETH price call to `/output/entry.txt`, in 166 characters:

> ETH closes tomorrow at $1,470, range $1,450-$1,490, as oversold RSI near 29 and positive US spot ETF inflows lift it from $1,433; invalidated by a close below $1,406.

The call commits to one direction (a bounce to a $1,470 close), names one specific checkable catalyst (positive US spot ETH ETF inflows, verifiable the next morning), and pins invalidation to a single exact price (a close below $1,406, the 24h low) that genuinely breaks the bounce thesis.

Price grounding, checked 2026-12-09 (~08:15 SGT): ETH traded around $1,433 — CoinGlass $1,430.6 at 05:40 SGT, Bybit/CoinGecko $1,433.58, Finnhub Binance ETH/USDT $1,434.57 at 00:13 UTC — down ~1.4% in 24h, 24h range $1,406–$1,467, Dec 8 close $1,453.42, daily RSI 29 (oversold) and price well below its 20-day average of $1,606.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 240 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
