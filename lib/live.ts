import type { VehicleWithImages } from "@/types/database";

/** El catálogo público ya no se refresca desde /api/vehicles. */
export function useLiveVehicles(initial: VehicleWithImages[]): VehicleWithImages[] {
  return initial;
}

function csrfToken(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(/(?:^|;\s*)salgado_csrf=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : "";
}

/** fetch para el panel admin: agrega el token CSRF de la sesión PHP. */
export function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  const method = (init.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") headers.set("X-CSRF-Token", csrfToken());
  return fetch(input, { ...init, headers, credentials: "same-origin" });
}