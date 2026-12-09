// ETH Tomorrow: Sharpest Price Call — make.fun entry.
// One call in two sentences: a direction, one key catalyst, and an exact
// invalidation level. Writes it to /output/entry.txt and reads it back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "ETH closes tomorrow at $1,470, range $1,450–$1,490. RSI near 29 after the flush to $1,406 leaves ETH oversold; short covering and fresh ETF inflows should lift it back toward $1,470, while a daily close below $1,406 invalidates the call.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`call is ${LINE.length} chars, gate is 1-240`);
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);
