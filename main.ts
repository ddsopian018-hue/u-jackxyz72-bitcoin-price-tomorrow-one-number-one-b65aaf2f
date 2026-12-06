/* One-number BTC call: $41,860 — second capitulation leg down toward the
   $40,940 support after the relief bounce died under $45,884 resistance. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Grounded market data, verified 2026-12-06 ~00:40 UTC:
// spot ~$43,200, down ~25% in a week from ~$59,900; Dec 3 fell 10%+,
// Dec 4 broke $50,000 (first time in two years), Dec 5 broke $45,000;
// record ~$4B capitulation day; Dec 5 close ~$42,635-$45,028 by venue,
// intraday low ~$42,000; strongest support $40,940, nearest
// resistance $45,884; Trump Media paid $25M to meet a BTC loan margin
// call on Dec 5.
// Call for the daily close at 00:00 UTC on 2026-12-07 (day after deadline):
// the relief bounce is dead — it died under resistance — and forced
// sellers keep pressing price down toward support. The call sits $920
// above the $40,940 support, $1,340 below spot: a down leg, not a bounce.
// v2 hinge (changed from v1's relief bounce): the bounce FAILED —
// capitulation has a second leg, so the close grinds down toward support
// instead of rebounding off the low.
const support = 40940;
const resistance = 45884;
const aboveSupport = 920;
const price = support + aboveSupport; // 41860

const text =
  `$${price.toLocaleString("en-US")}. ` +
  `The relief bounce died under the $${resistance.toLocaleString("en-US")} resistance, ` +
  `and forced sellers — margin calls like Trump Media's $25M one — keep pressing ` +
  `price down toward the $${support.toLocaleString("en-US")} support after the record $4B capitulation day.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith(".txt") ? outDir.slice(0, outDir.lastIndexOf("/")) || "." : outDir;
mkdirSync(dir, { recursive: true });
const outFile = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(outFile, text, "utf8");
