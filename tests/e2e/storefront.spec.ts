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
  await dialog.getByRole("link", { name: /Contour Verdant/ }).click();
  await expect(page).toHaveURL(/timepieces\/contour-verdant$/);
  await page.getByRole("button", { name: "Show angle view" }).click();
  await expect(page.locator(".gallery-zoom img")).toHaveAttribute("alt", /Verdant angled/);
  await page.getByRole("button", { name: "Show dial view" }).click();
  await expect(page.locator(".gallery-zoom img")).toHaveAttribute("alt", /Close-up/);
  await expect(page.getByText("Date at 3 o’clock", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Save Contour Verdant", exact: true }).click();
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
  await expect(page).toHaveURL(/\/craftsmanship$/);
  await page.getByRole("button", { name: "Bracelet", exact: true }).click();
  await expect(page.getByAltText(/satin-brushed integrated bracelet/)).toBeVisible();
  await page.getByRole("button", { name: "Open shopping bag" }).click();
  await expect(page.getByRole("dialog")).toContainText("Your bag is empty.");
  await page.getByRole("dialog").getByRole("link", { name: "Explore timepieces" }).click();
  await expect(page).toHaveURL(/\/timepieces$/);
  await page.getByRole("link", { name: /Explore Contour Ivory/i }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contour Ivory");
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

test("current department and bag actions stay available on short screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 440 });
  await page.goto("/collections/contour");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("link", { name: "Timepieces" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.keyboard.press("Escape");
  for (const dial of ["Ivory", "Midnight", "Graphite", "Verdant"]) {
    await page.getByRole("link", { name: new RegExp("Explore Contour " + dial) }).click();
    await page
      .locator(".purchase-actions")
      .getByRole("button", { name: "Add to bag" })
      .click();
    if (dial !== "Verdant") {
      await page.keyboard.press("Escape");
      await page.goBack();
    }
  }
  await expect(dialog.getByRole("link", { name: "Checkout" })).toBeInViewport({ ratio: 1 });
  await dialog.getByRole("button", { name: "Remove Contour Verdant from bag" }).click();
  await expect(dialog.getByRole("link", { name: /Contour Graphite/ })).toBeFocused();
  await expect(dialog.getByRole("button", { name: "Close panel" })).toBeInViewport({
    ratio: 1,
  });
});

test("keyboard search returns focus to its trigger and retains a visible focus target", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/timepieces/contour-ivory");
  // macOS WebKit uses Option-Tab for full keyboard navigation.
  const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
  await page.keyboard.press(tab);
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const search = page.getByRole("button", { name: "Search timepieces" });
  await search.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Shift+" + tab);
  // Firefox also exposes the scrollable results region as a tab stop.
  if (await dialog.locator(".panel-body").evaluate((node) => node === document.activeElement))
    await page.keyboard.press("Shift+" + tab);
  await expect(dialog.getByRole("button", { name: "Close panel" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(search).toBeFocused();
  await expect(search).toBeInViewport({ ratio: 1 });
});
