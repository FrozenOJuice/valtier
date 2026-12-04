import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the movement essay reserves its lead photograph while loading on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let releasePhoto!: () => void;
  const photoReady = new Promise<void>((resolve) => {
    releasePhoto = resolve;
  });
  await page.route(
    (url) => url.searchParams.get("url")?.includes("bloom-watchmaking-v2.webp") ?? false,
    async (route) => {
      await photoReady;
      await route.continue();
    },
  );

  await page.goto("/journal/understanding-automatic-movements", {
    waitUntil: "domcontentloaded",
  });
  const photo = page.locator(".article-plates img");
  let reservedHeight: number;
  try {
    reservedHeight = await photo.evaluate((image) => image.getBoundingClientRect().height);
    expect(reservedHeight).toBeGreaterThan(0);
  } finally {
    releasePhoto();
  }
  const loadedHeight = await photo.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    return image.getBoundingClientRect().height;
  });
  expect(loadedHeight).toBeCloseTo(reservedHeight, 0);
});
const stories = [
  ["the-design-of-bloom", "The design of Bloom", "bloom-ivory"],
  ["the-art-of-dial-finishing", "The art of dial finishing", "bloom-verdant"],
  ["understanding-automatic-movements", "Understanding automatic movements", "bloom-ivory"],
  ["the-integrated-bracelet", "The integrated bracelet", "bloom-verdant"],
  ["reading-the-open-movement", "Reading the open movement", "aperture-nocturne"],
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
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Our Story" })
    .click();
  await expect(page).toHaveURL(/\/our-story$/);
  await page.getByRole("link", { name: /Read the design of Bloom/ }).click();
  await page
    .locator(".reading-links")
    .getByRole("link", { name: /integrated bracelet/i })
    .click();
  await page.locator(".watch-note").getByRole("link", { name: "Bloom Verdant" }).click();
  await expect(page).toHaveURL(/\/timepieces\/bloom-verdant$/);
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Craftsmanship" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Anatomy of Bloom" }),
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

test("chapter navigation returns to the rendered essay after viewing its watch", async ({
  page,
}) => {
  await page.goto("/journal/the-design-of-bloom");
  await page.locator(".chapter-index a").last().click();
  await expect(page).toHaveURL(/#chapter-3$/);
  await page.locator(".watch-note h2 a").click();
  await expect(page.locator("h1")).toHaveText("Bloom Ivory");
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("The design of Bloom");
  await expect(page).toHaveURL(/#chapter-3$/);
  await page.goForward();
  await expect(page.locator("h1")).toHaveText("Bloom Ivory");
});
