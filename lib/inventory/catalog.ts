import type { StockUnit } from "@/lib/vehicle-public";

/** La sincronización con la planilla y Drive quedó detenida. */
export async function loadStockRecords(): Promise<StockUnit[]> {
  return [];
}

export async function loadRetiredSlugs(): Promise<Set<string>> {
  return new Set();
}

/** El catálogo público ya no se publica ni se refresca desde la planilla. */
export async function loadSalgadoCatalog(): Promise<StockUnit[]> {
  return [];
}
