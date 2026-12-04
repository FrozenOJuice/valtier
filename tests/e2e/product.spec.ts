import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("every direct variant URL has distinct reference, gallery, price and related links", async ({
  page,
  request,
}) => {
  const refs = new Set<string>();
  for (const dial of [
    "Ivory",
    "Azure",
    "Verdant",
    "Aureline",
    "Rose",
    "Amaranth",
    "Midnight",
    "Graphite",
  ]) {
    const res = await page.goto("/timepieces/bloom-" + dial.toLowerCase());
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bloom " + dial);
    await expect(page).toHaveTitle("Bloom " + dial + " — Valtier");
    await expect(page.locator(".pdp-price")).toHaveText("CAD $3,450");
    refs.add(await page.getByText(/^VT-C39-/).innerText());
    await expect(page.locator(".gallery-main img")).toHaveAttribute("alt", new RegExp(dial));
    await expect(
      page
        .getByRole("navigation", { name: "Dial colour" })
        .getByRole("link", { name: "Bloom " + dial }),
    ).toHaveAttribute("aria-current", "page");
    await expect(page.locator(".related-grid .product-card")).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
      await page.evaluate(() => innerWidth),
    );
  }
  expect(refs.size).toBe(8);
  expect((await request.get("/timepieces/unknown-watch")).status()).toBe(404);
});
test("changing dial navigates and restores the selected product on Back and Forward", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/timepieces/bloom-verdant");
  await page.evaluate(() => document.fonts.ready);
  const galleryTop = () =>
    page.locator(".gallery-main").evaluate((el) => el.getBoundingClientRect().top + scrollY);
  const start = await galleryTop();
  await page
    .getByRole("navigation", { name: "Dial colour" })
    .getByRole("link", { name: "Bloom Azure" })
    .click();
  await expect(page).toHaveURL(/bloom-azure$/);
  await expect(page.locator(".gallery-main img")).toHaveAttribute("alt", /Azure/);
  expect(await galleryTop()).toBeCloseTo(start, 0);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bloom Verdant");
  await page.goForward();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bloom Azure");
  await page
    .locator(".related-grid")
    .getByRole("link", { name: /Explore Bloom Verdant/ })
    .click();
  await expect(page).toHaveURL(/bloom-verdant(?:\?|$)/);
});
test("product gallery switches views inline by pointer and keyboard", async ({ page }) => {
  await page.goto("/timepieces/bloom-midnight");
  await expect(
    page.getByRole("group", { name: "Gallery views" }).getByRole("button"),
  ).toHaveText(["Front", "Angle", "Side", "Dial"]);
  const image = page.locator(".gallery-main img");
  const angles = page.getByRole("button", { name: "Show angle view" });
  await angles.click();
  await expect(angles).toHaveAttribute("aria-pressed", "true");
  await expect(image).toHaveAttribute("alt", /angle|three-quarter/i);

  const side = page.getByRole("button", { name: "Show side view" });
  await side.focus();
  await page.keyboard.press("Enter");
  await expect(side).toHaveAttribute("aria-pressed", "true");
  await expect(image).toHaveAttribute("alt", /complete steel bracelet/i);
  await image.click();
  await expect(page.getByRole("dialog", { name: /gallery/i })).toHaveCount(0);
});
test("technical specifications uses its anchor and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/timepieces/bloom-verdant");
  const link = page.getByRole("link", { name: "Technical specifications" });
  const heading = page.getByRole("heading", { name: "Technical specifications" });
  await link.click();
  await expect(page).toHaveURL(/#specifications$/);
  expect(
    await page.locator("html").evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe("smooth");
  await expect(heading).toBeInViewport();
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page.locator("html").evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe("auto");
  await page.getByRole("link", { name: "Inspect craftsmanship" }).click();
  await expect(page).toHaveURL(/\/craftsmanship$/);
});

test("add to the bag, retain the selected finish and remove it from the preview", async ({
  page,
}, info) => {
  await page.goto("/timepieces/bloom-verdant");
  if (info.project.name === "mobile") {
    await page.locator(".related-heading").scrollIntoViewIfNeeded();
    await page.locator(".mobile-purchase").getByRole("button", { name: "Add to bag" }).click();
  } else
    await page
      .locator(".purchase-actions")
      .getByRole("button", { name: "Add to bag" })
      .click();
  await expect(page).toHaveURL(/bloom-verdant(?:\?|$)/);
  await expect(page.getByRole("status")).toContainText("added to your bag");
  await expect(page.getByRole("status")).toHaveClass("sr-only");
  await expect(page.locator(".control-bag [data-feedback]")).toHaveCount(1);
  await page.reload();
  await page
    .locator(".purchase-actions")
    .getByRole("link", { name: "View shopping bag" })
    .click();
  await page.getByRole("button", { name: "Remove Bloom Verdant from bag" }).click();
  await expect(page.getByRole("main")).toContainText("Your bag is empty.");
});
test("all six construction studies work from the keyboard and optical detail selections", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/craftsmanship");
  const indexes = page.getByRole("group", { name: "Construction studies" });
  for (const topic of ["Dial", "Crystal", "Case", "Bracelet", "Crown", "Movement"]) {
    const button = indexes.getByRole("button", { name: topic, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const details = page
      .getByRole("group", { name: "Photographic details" })
      .getByRole("button");
    const firstText = await page.locator(".bench-description").innerText();
    await details.nth(1).click();
    await expect(details.nth(1)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".bench-description")).not.toHaveText(firstText);
    await details.first().click();
    await expect(page.locator(".bench-description")).toHaveText(firstText);
  }
});
test("product and craftsmanship pass automated accessibility checks", async ({ page }) => {
  for (const path of ["/timepieces/bloom-graphite", "/craftsmanship"]) {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
  }
});
