// Tests end-to-end de la web: contenido, descarga, lápiz, menú, 404, CSP y móvil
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
    "Tus apuntes",
  );
  expect(errors).toEqual([]);
});

test("los botones de descarga bajan el APK de la última release", async ({
  page,
}) => {
  await page.goto("./");
  const links = page.locator(
    'a[href="https://github.com/Pakitoh0/Atlasnotes/releases/latest/download/AtlasNotes.apk"]',
  );
  expect(await links.count()).toBeGreaterThanOrEqual(2);
});

test("el contenido se lee sin JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4322/Atlasweb/");
  await expect(page.locator("#funciones article")).toHaveCount(6);
  await expect(page.locator("#instalar article")).toHaveCount(3);
  await ctx.close();
});

test("se puede dibujar, deshacer y volver al ejemplo", async ({ page }) => {
  await page.goto("./");
  await page
    .locator(".actions")
    .getByRole("button", { name: "Probar el lápiz" })
    .click();
  const paper = page.locator(".paper svg");
  // El botón desplaza la página con suavidad: se espera a que la tablet se quede quieta
  await expect(async () => {
    const a = await paper.boundingBox();
    await page.waitForTimeout(150);
    expect(await paper.boundingBox()).toEqual(a);
  }).toPass();
  const box = (await paper.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 160, box.y + 110, { steps: 8 });
  await page.mouse.up();
  await expect(paper.locator("path")).toHaveCount(1);
  await page.getByRole("button", { name: "Deshacer" }).click();
  await expect(paper.locator("path")).toHaveCount(0);
  await page.getByRole("button", { name: "Volver al ejemplo" }).click();
  await expect(paper).toContainText("Movimiento parabólico");
});

test("el menú del móvil se abre y se cierra con Escape", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "en escritorio el menú está siempre a la vista");
  await page.goto("./");
  const link = page.locator("nav").getByRole("link", { name: "Funciones" });
  await expect(link).toBeHidden();
  await page.getByRole("button", { name: "Menú" }).click();
  await expect(link).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(link).toBeHidden();
});

test("los enlaces del menú llevan a secciones que existen", async ({
  page,
}) => {
  await page.goto("./");
  const hrefs = await page
    .locator("nav a")
    .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(4);
  for (const href of hrefs) await expect(page.locator(href!)).toHaveCount(1);
});

test("las novedades cuentan los temas y los añadidos", async ({ page }) => {
  await page.goto("./");
  const news = page.locator("#novedades");
  await expect(news).toContainText("1.0.3");
  await expect(news.locator(".news").first().locator("dt")).toHaveCount(4);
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
  expect(csp).toContain("script-src 'self';");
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
    .locator(".stars")
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(anim).toBe("none");
  await ctx.close();
});
