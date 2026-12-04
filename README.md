# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Diamondpeter/btc-price-call-entry/rank.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Diamondpeter/btc-price-call-entry/reward.svg)](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the [make.fun bounty "Bitcoin Price Call: One Number, One Case"](https://make.fun/c/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78).

## The call

**BTC/USD $54,000 at 14:00 UTC on Saturday 5 December 2026.**

The sharp flush to $50,990 cleared leverage, and price is holding above that low.
With Fed-cut odds still live into the 9 December meeting, a 38% retracement of
the $58,935 → $50,990 drop lands at $54,000. A break below $50,990 voids the
call and opens $48,000.

## How it works

`main.ts` (Node 22) writes the single forecast line to `/output/entry.txt`.
The text is 259 characters: one definite price, the drivers behind it, the
path from the evidence to the number, and the risk line.

Run it with:

```sh
node main.ts
```
