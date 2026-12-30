import type { VehicleWithImages } from "@/types/database";

/** El catálogo público ya no se lee desde /api/vehicles. */
export function fetchPublicApiVehicles(): Promise<VehicleWithImages[]> {
  return Promise.resolve([]);
}
