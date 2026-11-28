// JavaScript budget: gzipped size of the scripts key pages load, against a budget 10 % over a measured baseline.
// Reads the static export in out/ (run after `npm run build`). Exits 1 if a page is over budget.
// Adapted from Begraveriet's check-js.mjs (~/nolegacy/shared/library), which fetched from `next start`.
// Usage: node scripts/check-js.mjs
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const OUT = new URL("../out/", import.meta.url);
// Measured with this script (kB, gzip); the budget is 10 % over. Re-measure on purpose, never to make a red run pass.
const MEASURED = { // 2026-11-28
  "index.html": 196, "kalas.html": 196, "kalas/astronautkalaset-for-6-aringar.html": 200,
  "varukorg.html": 199, "tack.html": 203, "kalasbloggen/10-tips-for-att-planera-ett-barnkalas.html": 194,
};

const sizes = new Map(); // a chunk shared by several pages is counted once per page but read once
let over = false;
for (const [page, base] of Object.entries(MEASURED)) {
  const html = readFileSync(new URL(page, OUT), "utf8");
  const srcs = [...new Set([...html.matchAll(/<script[^>]+src="(\/_next\/[^"]+\.js)[^"]*"/g)].map((m) => m[1]))];
  if (!srcs.length) { console.error(`${page}: no Next.js scripts found (did the build run?)`); process.exit(1); }
  let total = 0;
  for (const src of srcs) {
    if (!sizes.has(src)) sizes.set(src, gzipSync(readFileSync(new URL("." + src, OUT))).length);
    total += sizes.get(src);
  }
  const kb = Math.round(total / 1024), budget = Math.round(base * 1.1);
  if (base && kb > budget) over = true;
  console.log(`${page.padEnd(52)} ${String(kb).padStart(4)} kB in ${srcs.length} files  (measured ${base || "–"}, budget ${base ? budget : "–"})  ${!base ? "no baseline" : kb > budget ? "OVER BUDGET" : "ok"}`);
}
process.exit(over ? 1 : 0);
