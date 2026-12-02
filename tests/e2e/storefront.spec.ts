import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("search, inspect a dial and retain a favourite after reload", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search timepieces" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  const query = dialog.getByRole("searchbox");
  await expect(query).toBeFocused();
  await query.fill("unlisted");
  await expect(dialog.getByRole("status")).toContainText("No matching");
  await query.fill("verdant");
  await dialog.getByRole("button", { name: /Contour Verdant/ }).click();
  await dialog.getByRole("button", { name: "Angle", exact: true }).click();
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", /Verdant angled/);
  await dialog.getByRole("button", { name: "Dial", exact: true }).click();
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", /Close-up/);
  await expect(dialog.getByText("Date at 3 o’clock")).toBeVisible();
  await dialog.getByRole("button", { name: "Save to wishlist" }).click();
  await dialog.getByRole("button", { name: "Back to search" }).click();
  await expect(query).toHaveValue("verdant");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.reload();
  await page.getByRole("button", { name: "Open wishlist" }).click();
  await expect(dialog.getByRole("button", { name: /Remove Contour Verdant/ })).toBeVisible();
  await dialog.getByRole("button", { name: /Remove Contour Verdant/ }).click();
  await expect(dialog.getByRole("status")).toContainText("empty");
  await dialog.getByRole("link", { name: "Explore timepieces" }).click();
  await expect(page).toHaveURL(/\/timepieces$/);
  await expect(dialog).toHaveCount(0);
});

test("navigation, campaign, materials and bag direct visitors to real content", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page).toHaveTitle(/Valtier.*Contour/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/The shape\s*of time\./);
  const mobileMenu = page.getByRole("button", { name: "Open navigation" });
  let nav = page.getByRole("navigation", { name: "Main navigation" });
  if (await mobileMenu.isVisible()) {
    await mobileMenu.click();
    nav = page.getByRole("navigation", { name: "Mobile navigation" });
  }
  await nav.getByRole("link", { name: "Craftsmanship" }).click();
  await expect(page).toHaveURL(/#craftsmanship$/);
  await page.getByText("Case & bracelet", { exact: true }).click();
  await expect(
    page.locator("#craftsmanship").getByAltText(/satin-brushed integrated bracelet/),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open shopping bag" }).click();
  await expect(page.getByRole("dialog")).toContainText("Purchasing is planned");
  await page.getByRole("dialog").getByRole("link", { name: "Explore timepieces" }).click();
  await expect(page).toHaveURL(/\/timepieces$/);
  for (const name of ["ivory", "midnight", "graphite", "verdant"]) {
    await page
      .getByRole("button", { name: new RegExp("Explore Contour " + name, "i") })
      .click();
    await expect(page.getByRole("dialog")).toContainText("CAD $3,450");
    await page.keyboard.press("Escape");
  }
});

test("homepage and search panel pass automated accessibility checks", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const state of ["homepage", "search"]) {
    if (state === "search")
      await page.getByRole("button", { name: "Search timepieces" }).click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
  }
});

test("uses the expected crop without horizontal overflow across breakpoints", async ({
  page,
}, testInfo) => {
  const widths =
    testInfo.project.name === "mobile" ? [320, 390, 672] : [673, 820, 1024, 1440, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const img = page.locator("picture img");
    await img.evaluate(async (el: HTMLImageElement) => el.decode());
    expect(
      await img.evaluate((el: HTMLImageElement) => decodeURIComponent(el.currentSrc)),
    ).toContain(width <= 672 ? "hero-mobile" : "hero-desktop");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.getByRole("contentinfo")).toContainText(
      "fictional portfolio storefront",
    );
  }
});
