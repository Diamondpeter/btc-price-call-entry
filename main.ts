// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// One short forecast (1-280 chars) for BTC/USD at 14:00 UTC on
// Saturday 5 December 2026. Written to /output/entry.txt.
//
// The call, formed from the live market at ~03:05 UTC on Fri 4 Dec 2026:
// BTC was $52,056 after a sharp flush — 2 Dec close $58,935, 3 Dec low
// ~$50,990 — driven by US quantum-cryptography warnings and Fed
// 9 Dec uncertainty. The flush cleared leverage, price is holding
// above the $50,990 low, and Fed-cut odds are still live into 9 Dec,
// so a 38% retracement of the $58,935 -> $50,990 drop lands at $54,000.
// A break below $50,990 voids the call and opens $48,000.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC/USD $54,000 at 14:00 UTC Sat 5 Dec. " +
  "The flush to $50,990 cleared leverage and $52,056 is holding above it; " +
  "with Fed-cut odds still live into 9 Dec, a 38% retracement of the " +
  "$58,935→$50,990 drop lands $54,000. " +
  "Break below $50,990 voids it, opening $48,000.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check: the sealed scorer only accepts UTF-8 text of
// 1-280 chars that is not only whitespace, with one definite number.
const hasNumber = /\$\d[\d,]*\d/.test(FORECAST);
if (
  FORECAST.length < 1 ||
  FORECAST.length > 280 ||
  FORECAST.trim().length === 0 ||
  !hasNumber
) {
  console.error(`Forecast fails the gate: ${FORECAST.length} chars`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to ${OUT_FILE}`);
