import { describe, expect, it } from "vitest";
import { detectWashTrades } from "./engines";

const t0 = 1_700_000_000;

describe("one sale, two flags, removed once", () => {
  it("treats Alice and alice as the same account", () => {
    const row = detectWashTrades([
      { id: "1", at: t0, seller: "Alice", buyer: "alice", assetKey: "a", price: 10 },
    ]);
    expect(row.flags.map((f) => f.kind)).toEqual(["self_trade"]);
    expect(row.cleanVolume).toBe(0);
  });

  it("two self-trades are also a round trip, and the volume is removed once", () => {
    const row = detectWashTrades([
      { id: "1", at: t0, seller: "alice", buyer: "alice", assetKey: "a", price: 10 },
      { id: "2", at: t0 + 10, seller: "alice", buyer: "alice", assetKey: "a", price: 10 },
    ]);
    const kinds = row.flags.map((f) => f.kind).sort();
    expect(kinds).toEqual(["round_trip", "self_trade", "self_trade"]);
    expect(row.rawVolume).toBe(20);
    expect(row.cleanVolume).toBe(0);
    expect(row.removedVolume).toBe(20);
    expect(row.flaggedSaleIds).toHaveLength(2);
  });
});
