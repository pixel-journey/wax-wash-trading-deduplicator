import { describe, expect, it } from "vitest";
import { demoFlagKinds, demoVolumes, isAllFlagged, selfSaleCount } from "./washFlags";
import { demoSalesWithWash } from "./engines";

describe("wash flags", () => {
  it("locks the demo at raw 135.1 and clean 50", () => {
    const volumes = demoVolumes();
    expect(volumes.raw).toBeCloseTo(135.1, 5);
    expect(volumes.clean).toBe(50);
    expect(volumes.removed).toBeCloseTo(85.1, 5);
    expect(selfSaleCount(demoSalesWithWash())).toBe(1);
    expect(demoFlagKinds()).toEqual(["ping_pong_pair", "round_trip", "self_trade"]);
    expect(isAllFlagged({ inputCount: 1, cleanSales: [], flaggedSaleIds: ["x"], flags: [], rawVolume: 1, cleanVolume: 0, removedVolume: 1, methodologyNote: "" })).toBe(true);
  });
});
