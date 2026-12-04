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
  await dialog.getByRole("link", { name: /Bloom Verdant/ }).click();
  await expect(page).toHaveURL(/timepieces\/bloom-verdant(?:\?|$)/);
  await page.getByRole("button", { name: "Show angle view" }).click();
  await expect(page.locator(".gallery-main img")).toHaveAttribute("alt", /Verdant angled/);
  await page.getByRole("button", { name: "Show dial view" }).click();
  await expect(page.locator(".gallery-main img")).toHaveAttribute("alt", /Close-up/);
  await expect(page.getByText("Date at 3 o’clock", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Save Bloom Verdant", exact: true }).click();
  await page.reload();
  await page.getByRole("banner").getByRole("link", { name: "Wishlist" }).click();
  await expect(page.getByRole("button", { name: /Remove Bloom Verdant/ })).toBeVisible();
  await page.getByRole("button", { name: /Remove Bloom Verdant/ }).click();
  await expect(page.getByRole("heading", { name: "Your wishlist is empty." })).toBeVisible();
  await page.getByRole("link", { name: "Browse watches" }).click();
  await expect(page).toHaveURL(/\/timepieces$/);
  await expect(dialog).toHaveCount(0);
});

test("navigation, campaign, materials and bag direct visitors to real content", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page).toHaveTitle(/Valtier.*Time takes many forms/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("VALTIER");
  const arrival = page.getByRole("region", { name: "VALTIER" });
  await expect(arrival.locator("img, picture")).toHaveCount(0);
  await expect(arrival.getByRole("link")).toHaveAccessibleName("Explore collections");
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
  await page.getByRole("banner").getByRole("link", { name: "Shopping bag" }).click();
  await expect(page.getByRole("main")).toContainText("Your bag is empty.");
  await page.getByRole("main").getByRole("link", { name: "Browse watches" }).click();
  await expect(page).toHaveURL(/\/timepieces$/);
  await page.getByRole("link", { name: /Explore Bloom Ivory/i }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bloom Ivory");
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

test("the Bloom composition fits the viewport and links to the selected finish", async ({
  page,
}, testInfo) => {
  const widths =
    testInfo.project.name === "mobile" ? [320, 390, 672] : [673, 820, 1024, 1440, 1920];
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/collections/bloom");
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
  }
  const hero = page.locator(".bloom-hero");
  await expect(hero.getByRole("button", { name: /Preview Bloom/ })).toHaveCount(6);
  await hero.getByRole("button", { name: "Preview Bloom Aureline" }).click();
  await expect(hero.getByRole("link", { name: "Shop Bloom Aureline" })).toBeFocused();
  await expect(hero.getByRole("button", { name: /Preview Bloom/ })).toHaveCount(2);
  await hero.getByRole("button", { name: "Preview Bloom Rose" }).click();
  await expect(hero.getByRole("link", { name: "Shop Bloom Rose" })).toBeFocused();
  await hero.locator(".bloom-copy").getByRole("heading").click();
  await expect(hero.getByRole("button", { name: /Preview Bloom/ })).toHaveCount(6);
  await hero.getByRole("button", { name: "Preview Bloom Rose" }).click();
  await hero.getByRole("button", { name: "Back to Bloom overview" }).click();
  await expect(hero.getByRole("button", { name: /Preview Bloom/ })).toHaveCount(6);
  await hero.getByRole("button", { name: "Preview Bloom Rose" }).click();
  const preview = hero.getByRole("link", { name: "Shop Bloom Rose" });
  await preview.click();
  await expect(page.getByRole("heading", { name: "Bloom Rose", exact: true })).toBeVisible();
});

test("current department and bag actions stay available on short screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 440 });
  await page.goto("/timepieces");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("link", { name: "Watches" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: /Explore Bloom Ivory/ }).click();
  await page.locator(".purchase-actions button").first().click();
  await page.locator(".purchase-actions a").click();
  await expect(page).toHaveURL(/bag$/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Bloom Ivory", exact: true })).toBeVisible();
});

test("keyboard search returns focus to its trigger and retains a visible focus target", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/timepieces/bloom-ivory");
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

test("Back from a search result restores the query and Back again dismisses search", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search timepieces" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("azure");
  await dialog.getByRole("link", { name: /Bloom Azure/ }).click();
  await expect(page.locator("h1")).toHaveText("Bloom Azure");
  await page.goBack();
  await expect(dialog.getByRole("searchbox")).toHaveValue("azure");
  await page.goBack();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.goForward();
  await expect(dialog.getByRole("searchbox")).toHaveValue("azure");
});

test("header search replaces the current Watches filters and both fields can be cleared", async ({
  page,
}) => {
  await page.goto("/timepieces?collection=aperture");
  await page.getByRole("button", { name: "Search timepieces" }).click();
  const dialog = page.getByRole("dialog");
  const search = dialog.getByRole("searchbox");
  await expect(search).toHaveAttribute("autocomplete", "off");
  await search.fill("nocturne");
  await dialog.getByRole("button", { name: "Clear search" }).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
  await search.fill("azure");
  await dialog.getByRole("link", { name: "View results in Watches" }).click();
  await expect(page).toHaveURL(/\/timepieces\?q=azure$/);
  const catalogueSearch = page.getByRole("searchbox", { name: "Search timepieces" });
  await expect(catalogueSearch).toHaveValue("azure");
  await expect(page.locator(".count-tools [role=status]")).toHaveText("1 timepiece");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(catalogueSearch).toHaveValue("");
  await expect(catalogueSearch).toBeFocused();
  await expect(page.locator(".count-tools [role=status]")).toHaveText("11 timepieces");
});
