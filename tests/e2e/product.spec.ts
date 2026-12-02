import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("every direct variant URL has distinct reference, gallery, price and related links", async ({
  page,
  request,
}) => {
  const refs = new Set<string>();
  for (const dial of ["Ivory", "Midnight", "Graphite", "Verdant"]) {
    const res = await page.goto("/timepieces/contour-" + dial.toLowerCase());
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contour " + dial);
    await expect(page).toHaveTitle("Contour " + dial + " — Valtier");
    await expect(page.locator(".pdp-price")).toHaveText("CAD $3,450");
    refs.add(
      await page
        .getByText(/^Ref\. VT-C39-/)
        .first()
        .innerText(),
    );
    await expect(page.locator(".gallery-zoom img")).toHaveAttribute("alt", new RegExp(dial));
    await expect(
      page
        .getByRole("navigation", { name: "Dial colour" })
        .getByRole("link", { name: "Contour " + dial }),
    ).toHaveAttribute("aria-current", "page");
    await expect(page.locator(".related-grid .product-card")).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
      await page.evaluate(() => innerWidth),
    );
  }
  expect(refs.size).toBe(4);
  expect((await request.get("/timepieces/unknown-watch")).status()).toBe(404);
});
test("changing dial navigates and restores the selected product on Back and Forward", async ({
  page,
}) => {
  await page.goto("/timepieces/contour-ivory");
  await page
    .getByRole("navigation", { name: "Dial colour" })
    .getByRole("link", { name: "Contour Midnight" })
    .click();
  await expect(page).toHaveURL(/contour-midnight$/);
  await expect(page.locator(".gallery-zoom img")).toHaveAttribute("alt", /Midnight/);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contour Ivory");
  await page.goForward();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contour Midnight");
  await page
    .locator(".related-grid")
    .getByRole("link", { name: /Explore Contour Graphite/ })
    .click();
  await expect(page).toHaveURL(/contour-graphite$/);
});
test("gallery supports thumbnail selection, fullscreen navigation, zoom and focus return", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/timepieces/contour-midnight");
  await page.getByRole("button", { name: "Show angle view" }).click();
  const trigger = page.getByRole("button", { name: "Open fullscreen gallery" });
  await trigger.click();
  const viewer = page.getByRole("dialog", { name: /fullscreen gallery/ });
  await expect(viewer.getByRole("status")).toHaveText("Angle · 2/3");
  await expect(viewer).toBeVisible();
  const box = await viewer.boundingBox();
  expect(Math.round(box!.width)).toBe(await page.evaluate(() => innerWidth));
  expect(Math.round(box!.height)).toBe(await page.evaluate(() => innerHeight));
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByRole("img")).toHaveAttribute("alt", /Close-up/);
  await viewer.getByRole("button", { name: "Zoom in" }).click();
  const stage = viewer.getByRole("region", { name: /Zoomed/ });
  await expect(stage).toBeFocused();
  await expect
    .poll(() =>
      stage.evaluate(
        (el) => el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth,
      ),
    )
    .toBe(true);
  await viewer.getByRole("button", { name: "Previous" }).click();
  await expect(viewer.getByRole("status")).toHaveText("Angle · 2/3");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByRole("button", { name: "Zoom angle photograph" }).click();
  await expect(viewer.getByRole("button", { name: "Zoom out" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await viewer.getByRole("button", { name: "Close fullscreen gallery" }).click();
  await expect(viewer).toBeHidden();
});
test("add to the bag, retain the selected finish and remove it from the preview", async ({
  page,
}, info) => {
  await page.goto("/timepieces/contour-verdant");
  if (info.project.name === "mobile") {
    await page.locator("#construction").scrollIntoViewIfNeeded();
    await page.locator(".mobile-purchase").getByRole("button", { name: "Add to bag" }).click();
  } else
    await page
      .locator(".purchase-actions")
      .getByRole("button", { name: "Add to bag" })
      .click();
  const bag = page.getByRole("dialog", { name: "Shopping bag" });
  await expect(bag.getByRole("status")).toHaveText("1 timepiece");
  await expect(bag.getByRole("link", { name: /Contour Verdant/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.reload();
  await page.locator(".purchase-actions").getByRole("button", { name: "View in bag" }).click();
  await expect(bag.getByRole("status")).toHaveText("1 timepiece");
  await bag.getByRole("button", { name: "Remove Contour Verdant from bag" }).click();
  await expect(bag).toContainText("Your bag is empty.");
});
test("all six construction studies work from the keyboard and annotated photographs", async ({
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
    const hotspot = page.locator(".photo-point").nth(1);
    await hotspot.click();
    await expect(hotspot).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".annotation-notes button").nth(1)).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.locator(".annotation-detail")).not.toHaveText("");
    await page.locator(".annotation-notes button").first().click();
    await expect(page.locator(".photo-point").first()).toHaveAttribute("aria-pressed", "true");
  }
});
test("product, viewer and craftsmanship pass automated accessibility checks", async ({
  page,
}) => {
  for (const state of ["product", "viewer", "craftsmanship"]) {
    if (state === "viewer")
      await page.getByRole("button", { name: "Open fullscreen gallery" }).click();
    else
      await page.goto(state === "product" ? "/timepieces/contour-graphite" : "/craftsmanship");
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
  }
});
