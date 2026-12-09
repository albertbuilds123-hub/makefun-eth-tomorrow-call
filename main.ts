// Entry for make.fun's "ETH Tomorrow: Sharpest Price Call Wins"
// (u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4),
// Node 22, standard library only.
//
// The task: one to two sentences, 1 to 240 characters, an ETH call for the
// next trading day. The judge weighs, in order: it must state a direction,
// a key catalyst and an exact invalidation level; the invalidation must be
// one exact ETH price, no range, no approximation, no uncheckable
// condition; the catalyst must be one specific, checkable event rather
// than a vague theme; it must commit to one direction without hedging or
// arguing both sides; direction, catalyst and invalidation must be
// consistent, so the stated level genuinely proves the call wrong.
//
// Grounding (checked 2026-12-09, ~08:15 SGT): ETH traded around $1,433
// (CoinGlass $1,430.6 at 05:40 SGT; Bybit/CoinGecko $1,433.58; Finnhub
// Binance ETH/USDT $1,434.57 at 00:13 UTC), down ~1.4% in 24h, 24h range
// $1,406–$1,467, Dec 8 close $1,453.42, daily RSI 29 (oversold) and price
// well below its 20-day average of $1,606. The call below is a bounce off
// an oversold tape: close $1,470 inside a $1,450–$1,490 range, driven by
// positive US spot ETH ETF inflows (checkable the next morning), and it is
// wrong if ETH closes below $1,406 — the 24h low — which would break the
// bounce thesis outright.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 240 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "ETH closes tomorrow at $1,470, range $1,450-$1,490, as oversold RSI near 29 and positive US spot ETF inflows lift it from $1,433; invalidated by a close below $1,406.";

const MAX_CHARS = 240;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
