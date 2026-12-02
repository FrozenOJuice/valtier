import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = ["/timepieces", "/collections/contour"];
for (const route of routes) {
  test(
    route + " synchronizes discovery with links, refresh and browser history",
    async ({ page }) => {
      await page.goto(route + "?utm_source=review&dial=ivory&dial=midnight&sort=name-desc");
      const grid = page.locator(".catalogue-grid");
      const names = grid.locator(".product-name");
      const status = page.getByRole("status");
      await expect(names).toHaveText(["Contour Midnight", "Contour Ivory"]);
      await page.getByRole("checkbox", { name: "Ivory" }).uncheck();
      await expect(names).toHaveText(["Contour Midnight"]);
      await page.goBack();
      await expect(names).toHaveText(["Contour Midnight", "Contour Ivory"]);
      await page.goForward();
      await expect(page.getByRole("checkbox", { name: "Ivory" })).not.toBeChecked();
      await page.getByRole("button", { name: "Reset view" }).click();
      await expect(page).toHaveURL(/\?utm_source=review$/);
      const search = page.getByRole("searchbox", { name: "Search timepieces" });
      await search.pressSequentially("green");
      await expect(search).toHaveValue("green");
      await expect(status).toHaveText("1 timepiece");
      await expect(names).toHaveText(["Contour Verdant"]);
      await page.reload();
      await expect(search).toHaveValue("green");
      await page.getByRole("checkbox", { name: "Graphite" }).check();
      await expect(status).toHaveText("0 timepieces");
      await page.getByRole("button", { name: "Show all timepieces" }).click();
      await expect(status).toBeFocused();
      await page.getByRole("combobox", { name: "Sort by" }).selectOption("name-asc");
      await expect(names).toHaveText([
        "Contour Graphite",
        "Contour Ivory",
        "Contour Midnight",
        "Contour Verdant",
      ]);
      await expect(page).toHaveURL(/sort=name-asc/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
        await page.evaluate(() => innerWidth),
      );
    },
  );
}
test("collection links, legacy wishlist and cross-page inspection", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "valtier-contour-wishlist",
      JSON.stringify({ version: 0, state: { saved: ["verdant", "missing"] } }),
    ),
  );
  await page.reload();
  await page.getByRole("link", { name: "Discover Contour" }).click();
  await expect(page).toHaveURL(/\/collections\/contour$/);
  await expect(
    page.getByRole("button", { name: "Save Contour Verdant", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Save Contour Ivory", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Breadcrumb" })
    .getByRole("link", { name: "Timepieces" })
    .click();
  await page.getByRole("button", { name: "Open wishlist" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("status")).toHaveText("2 timepieces");
  await dialog.getByRole("button", { name: /Remove Contour Ivory/ }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: /Explore Contour Verdant/ }).click();
  await page.getByRole("button", { name: "Show angle view" }).click();
  await expect(page.locator(".gallery-zoom img")).toHaveAttribute("alt", /Verdant angled/);
  await page.goBack();
  await page.getByRole("link", { name: /Contour Explore collection/ }).click();
  await expect(page).toHaveURL(/\/collections\/contour$/);
});
test("discovery accessibility and sticky navigation", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    expect(
      await page.locator(".shop-header").evaluate((e) => e.getBoundingClientRect().top),
    ).toBe(0);
  }
});
test("inspection uses secondary photography and respects reduced motion", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/timepieces");
  const first = page.locator(".product-card").first();
  if (info.project.name === "desktop") await first.locator(".finish-link").hover();
  else {
    await page.keyboard.press("Tab");
    await first.locator(".finish-link").focus();
  }
  await expect(first.locator(".product-angle")).toHaveCSS("opacity", "1");
  await expect(first.locator(".product-angle img")).toHaveAttribute("alt", /angled/);
});

test("an unavailable product provides a route back into discovery", async ({ page }) => {
  const response = await page.goto("/timepieces/unknown-watch");
  expect(response?.status()).toBe(404);
  await page.getByRole("main").getByRole("link", { name: "Explore timepieces" }).click();
  await expect(page.getByRole("heading", { name: "Timepieces", exact: true })).toBeVisible();
});
