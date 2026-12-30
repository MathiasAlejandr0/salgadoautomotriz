import { expect, test, type APIRequestContext } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function html(request: APIRequestContext, path: string) {
  const response = await request.get(path);
  return { response, body: await response.text() };
}

test("el sitemap ya no publica fichas de vehículos", async ({ request }) => {
  const sitemap = await html(request, "/sitemap.xml");
  expect(sitemap.response.status()).toBe(200);
  expect(sitemap.body).not.toContain("/catalogo");
  expect(sitemap.body).toContain("/financiamiento");
  expect(sitemap.body).toContain("/contacto");
});

test("las rutas del catálogo redirigen al inicio", async ({ request }) => {
  const catalog = await request.get("/catalogo", { maxRedirects: 0 });
  expect([301, 308]).toContain(catalog.status());
  expect(catalog.headers().location).toMatch(/\/$/);

  const detail = await request.get("/catalogo/detalle/auto-que-no-existe-2099", { maxRedirects: 0 });
  expect([301, 308]).toContain(detail.status());
  expect(detail.headers().location).toMatch(/\/$/);
});

test("la portada no enlaza el catálogo", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('a[href^="/catalogo"]')).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Catálogo" })).toHaveCount(0);
});

test("financiamiento, contacto y consignación siguen disponibles", async ({ page }) => {
  await page.goto("/financiamiento");
  await expect(page.getByRole("heading", { name: /Financiamiento claro/i })).toBeVisible();
  await page.goto("/contacto");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/consigna");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("axe sin violaciones críticas en la portada", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const critical = results.violations.filter((item) => item.impact === "critical");
  expect(critical).toEqual([]);
});
