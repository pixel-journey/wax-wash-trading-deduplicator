# A sale can match two flags and still leave the volume once

`Alice` selling to `alice` is a self-trade. The comparison trims and lower-cases both names. The price leaves `cleanVolume`.

Two self-trades of the same person, same asset, ten seconds apart:

| Flag | Why |
| --- | --- |
| `self_trade` on the first | seller equals buyer |
| `self_trade` on the second | seller equals buyer |
| `round_trip` on the pair | the first seller is the second buyer, and the first buyer is the second seller, inside 3600 seconds |

That is three flags and two sales. Raw volume is `20`. Clean volume is `0`. Removed volume is `20`, not `40`. A sale is dropped once, however many heuristics it satisfied.

A return at 3600 seconds is a round trip. A return at 3601 seconds is not. These are soft flags. A market maker can look the same. Nothing here scanned AtomicMarket.
