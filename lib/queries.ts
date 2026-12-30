import { cache } from "react";
import type { VehicleWithImages } from "@/types/database";
import { applyFilters, catalogFacets, type VehicleFilters } from "@/lib/filters";

export type { VehicleFilters };

/** El catálogo público y la lectura de la planilla quedaron detenidos. */
const loadInventory = cache(async function loadInventory(): Promise<VehicleWithImages[]> {
  return [];
});

export const getDetailStaticVehicles = cache(async function getDetailStaticVehicles(): Promise<VehicleWithImages[]> {
  return loadInventory();
});

export const getVehicles = cache(async function getVehicles(filters?: VehicleFilters): Promise<VehicleWithImages[]> {
  return applyFilters(await loadInventory(), filters);
});

export async function getFeaturedVehicles(limit = 6): Promise<VehicleWithImages[]> {
  const all = await getVehicles();
  return all.filter((v) => v.featured && v.published).slice(0, limit);
}

export const getVehicleBySlug = cache(async function getVehicleBySlug(slug: string): Promise<VehicleWithImages | null> {
  const all = await getVehicles();
  return all.find((v) => v.slug === slug && v.published) ?? null;
});

export async function getCatalogPage(filters?: VehicleFilters) {
  const all = await getVehicles();
  return { vehicles: applyFilters(all, filters), ...catalogFacets(all) };
}
