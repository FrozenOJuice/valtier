import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const stories = [
  ["the-design-of-contour", "The design of Contour", "contour-graphite"],
  ["the-art-of-dial-finishing", "The art of dial finishing", "contour-midnight"],
  ["understanding-automatic-movements", "Understanding automatic movements", "contour-ivory"],
  ["the-integrated-bracelet", "The integrated bracelet", "contour-verdant"],
] as const;

test("each published essay has metadata, related reading and its featured product", async ({
  page,
  request,
}) => {
  for (const [slug, title, product] of stories) {
    const response = await page.goto("/journal/" + slug);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
    await expect(page).toHaveTitle(title + " — Valtier Journal");
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );
    await expect(
      page.getByRole("navigation", { name: "Related articles" }).getByRole("link"),
    ).toHaveCount(2);
    await expect(page.locator(".watch-note h2 a")).toHaveAttribute(
      "href",
      "/timepieces/" + product,
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
      await page.evaluate(() => innerWidth),
    );
  }
  expect((await request.get("/journal/unpublished")).status()).toBe(404);
});

test("homepage, navigation, studies and footer lead to the editorial routes", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#our-story").getByRole("link").click();
  await expect(page).toHaveURL(/\/our-story$/);
  await page.getByRole("link", { name: /Read the design of Contour/ }).click();
  await page
    .locator(".reading-links")
    .getByRole("link", { name: /integrated bracelet/i })
    .click();
  await page.locator(".watch-note").getByRole("link", { name: "Contour Verdant" }).click();
  await expect(page).toHaveURL(/\/timepieces\/contour-verdant$/);
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Craftsmanship" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Anatomy of Contour" }),
  ).toBeVisible();
  const tab = page.getByRole("button", { name: "Movement", exact: true });
  await tab.focus();
  await page.keyboard.press("Enter");
  await page
    .getByRole("link", { name: /Journal · Understanding automatic movements/ })
    .click();
  await expect(page).toHaveURL(/\/journal\/understanding-automatic-movements$/);
  const menu = page.getByRole("button", { name: "Open navigation" });
  const nav = (await menu.isVisible()) ? "Mobile navigation" : "Main navigation";
  if (nav === "Mobile navigation") await menu.click();
  await page
    .getByRole("navigation", { name: nav })
    .getByRole("link", { name: "Journal", exact: true })
    .click();
  await expect(page).toHaveURL(/\/journal$/);
  await page.getByRole("link", { name: /The art of dial finishing/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The art of dial finishing",
  );
});

for (const route of [
  "/our-story",
  "/journal",
  ...stories.map(([slug]) => "/journal/" + slug),
]) {
  test(route + " passes accessibility checks with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
  });
}
