/* One-number BTC call: $43,500 — relief bounce off the $42,000 low, capped
   under the $45,500 breakdown after a 17% liquidation day. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Grounded market data, verified 2026-12-05 ~16:19 UTC (Binance BTC/USDT):
// spot ~$42,452, down ~17% on the day; Dec 4 close $45,500;
// intraday low $42,000; support $41,700; resistance $46,329; 7-day -27%.
// Call for the daily close at 00:00 UTC on 2026-12-07 (day after deadline):
// a short-covering relief bounce off the $42,000 intraday low that stalls
// under the $45,500 breakdown level — $1,500 above the low, still 4.4%
// below the Dec 4 close.
const intradayLow = 42000;
const reliefBounce = 1500;
const price = intradayLow + reliefBounce; // 43500
const breakdownLevel = 45500;

const text =
  `$${price.toLocaleString("en-US")}. ` +
  `Short-covering bounce off the $${intradayLow.toLocaleString("en-US")} intraday low ` +
  `stalls under the $${breakdownLevel.toLocaleString("en-US")} breakdown level ` +
  `after today's 17% liquidation flush.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith(".txt") ? outDir.slice(0, outDir.lastIndexOf("/")) || "." : outDir;
mkdirSync(dir, { recursive: true });
const outFile = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(outFile, text, "utf8");
