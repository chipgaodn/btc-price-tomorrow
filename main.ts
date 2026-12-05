// Bitcoin Price Tomorrow: One Number, One Reason
// Entry for https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The call (researched 2026-12-06 ~06:10 UTC): BTC crashed from a $52,853
// close on 3 Dec to $45,500 on 4 Dec and $42,266 on 5 Dec (Binance BTC/USDT),
// with a capitulation wick to $40,833 on 5 Dec and $65-114B of volume.
// The $42,000 level held twice, and price was already bouncing near $43,300
// early on 6 Dec. The call: the $42,000 double-bottom holds, the bounce
// stalls just under the $45,500 Dec 4 close turned resistance, and BTC
// closes the 6 Dec daily candle at $44,250 (00:00 UTC 7 Dec).
//
// Deterministic: the text below is a fixed constant; no clock, no network,
// no randomness. Every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes at $44,250 on 7 Dec 2026. " +
  "The $42,000 double-bottom holds after the Dec 5 capitulation wick to $40,833, " +
  "and the bounce stalls just under the $45,500 Dec 4 close turned resistance.";

// Self-checks mirroring the gate: one exact price, no range, 1-280 chars.
// Fail loudly instead of writing an entry the gate would refuse.
const dollarAmounts = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (dollarAmounts.length !== 4) {
  // $44,250 (the call) plus the three levels named in the reasoning.
  throw new Error(`expected 4 dollar amounts, found ${dollarAmounts.length}`);
}
if (/\$\d[\d,]*\s*[-–—]\s*\$/.test(ENTRY) || /\b(between|range)\b/i.test(ENTRY)) {
  throw new Error("entry must not contain a range");
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter(Boolean);
if (sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, max 2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
