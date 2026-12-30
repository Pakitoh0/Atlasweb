// Tests end-to-end de la web: contenido, enlaces, tablets, galería, 404, CSP y móvil
import { test, expect, type Page } from "@playwright/test";

/** Recoge errores de consola y violaciones de CSP durante el test. */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on(
    "console",
    (msg) => msg.type() === "error" && errors.push(msg.text()),
  );
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

test("la portada carga sin errores y con el título", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("./");
  await expect(page).toHaveTitle(/AtlasNotes/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Apuntes a mano",
  );
  // Las fuentes de Google pueden fallar sin red; el resto no puede dar errores
  expect(errors.filter((e) => !/fonts\.(googleapis|gstatic)/.test(e))).toEqual(
    [],
  );
});

test("los botones de descarga bajan el APK de la última release", async ({
  page,
}) => {
  await page.goto("./");
  const links = page.locator(
    'a[href="https://github.com/Pakitoh0/Atlasnotes/releases/latest/download/AtlasNotes.apk"]',
  );
  expect(await links.count()).toBeGreaterThanOrEqual(4);
});

test("la tabla de tablets lista las marcas y la probada", async ({ page }) => {
  await page.goto("./");
  const rows = page.locator("#tabrows tr");
  await expect(rows).toHaveCount(5);
  for (const brand of ["Samsung", "Lenovo", "Xiaomi", "Redmi", "OnePlus"]) {
    await expect(page.locator("#tabrows")).toContainText(brand);
  }
  await expect(rows.first()).toContainText("Probada");
});

test("la sección de sincronización dice qué se puede y qué no", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.locator("#syncrows .row")).toHaveCount(6);
  await expect(page.locator("#syncrows")).toContainText(
    "Sincronizar con la nube",
  );
  await expect(page.locator("#comprows .row")).toHaveCount(4);
});

test("los enlaces del menú llevan a secciones que existen", async ({
  page,
}) => {
  await page.goto("./");
  const hrefs = await page
    .locator("nav .links a")
    .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(4);
  for (const href of hrefs) await expect(page.locator(href!)).toHaveCount(1);
});

test("las novedades cuentan los temas y los añadidos", async ({ page }) => {
  await page.goto("./");
  const news = page.locator("#novedades");
  await expect(news).toContainText("1.0.3");
  await expect(news.locator(".step")).toHaveCount(4);
});

test("la galería avanza con el botón siguiente", async ({ page }) => {
  await page.goto("./");
  const gal = page.locator("#gal");
  await gal.scrollIntoViewIfNeeded();
  const before = await gal.evaluate((el) => el.scrollLeft);
  await page.locator("#next").click();
  await expect
    .poll(() => gal.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(before);
});

// El QR se oculta en móvil, así que solo se miran las visibles
test("las imágenes cargan", async ({ page }) => {
  await page.goto("./");
  for (const img of await page.locator("img:visible").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        img.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
});

test("sin scroll horizontal", async ({ page }) => {
  await page.goto("./");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("la página declara una CSP sin scripts externos", async ({ page }) => {
  await page.goto("./");
  const csp = await page
    .locator('meta[http-equiv="Content-Security-Policy"]')
    .getAttribute("content");
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("connect-src 'none'");
});

test("una ruta que no existe muestra la 404 propia", async ({ page }) => {
  const res = await page.goto("./no-existe");
  expect(res?.status()).toBe(404);
  await expect(page.locator("body")).toHaveAttribute(
    "data-page",
    "missing-path",
  );
  await page.getByRole("link", { name: "Volver a AtlasNotes" }).click();
  await expect(page).toHaveTitle(/AtlasNotes/);
});

test("con movimiento reducido no hay animaciones", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4322/Atlasweb/");
  const anim = await page
    .locator(".tab")
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(anim).toBe("none");
  await ctx.close();
});
