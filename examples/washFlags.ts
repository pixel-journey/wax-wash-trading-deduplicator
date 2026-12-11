/**
 * Flags on the wash demo and a single sale.
 * The demo is raw 135.1 and clean 50. It does not scan AtomicMarket.
 */

import { demoSalesWithWash, detectWashTrades } from "./engines";
import type { SaleEvent, WashCleanResult } from "./types";

export function isSelfSale(sale: SaleEvent): boolean {
  return sale.seller.trim().toLowerCase() === sale.buyer.trim().toLowerCase();
}

export function selfSaleCount(sales: readonly SaleEvent[]): number {
  return sales.filter(isSelfSale).length;
}

export function demoResult(): WashCleanResult {
  return detectWashTrades(demoSalesWithWash());
}

/** Locked demo: seven sales, raw 135.1, one clean sale of 50. */
export function demoVolumes(): { raw: number; clean: number; removed: number } {
  const row = demoResult();
  return { raw: row.rawVolume, clean: row.cleanVolume, removed: row.removedVolume };
}

export function demoFlagKinds(): string[] {
  return [...new Set(demoResult().flags.map((flag) => flag.kind))].sort();
}

export function isAllFlagged(result: WashCleanResult): boolean {
  return result.inputCount > 0 && result.cleanSales.length === 0;
}
