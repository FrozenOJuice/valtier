import { expect, test } from "@playwright/test";
import { aperturePhoto } from "../../src/data/aperture";
import AxeBuilder from "@axe-core/playwright";
const routes = ["/timepieces", "/collections/contour"];
for (const route of routes) {
  test(
    route + " synchronizes discovery with links, refresh and browser history",
    async ({ page }) => {
      await page.goto(route + "?utm_source=review&dial=ivory&dial=azure&sort=name-desc");
      const grid = page.locator(".catalogue-grid");
      const names = grid.locator(".product-name");
      const status = page.getByRole("status");
      await expect(names).toHaveText(["Bloom Ivory", "Bloom Azure"]);
      const aperture = page.getByRole("radio", { name: "Aperture", exact: true });
      await aperture.check();
      await expect(status).toHaveText("5 timepieces");
      await page.goBack();
      await expect(names).toHaveText(["Bloom Ivory", "Bloom Azure"]);
      await page.goForward();
      await expect(aperture).toBeChecked();
      await page.getByRole("button", { name: "Reset view" }).click();
      await expect(page).toHaveURL(/\?utm_source=review$/);
      const search = page.getByRole("searchbox", { name: "Search timepieces" });
      await search.pressSequentially("green");
      await expect(search).toHaveValue("green");
      await expect(status).toHaveText("1 timepiece");
      await expect(names).toHaveText(["Bloom Verdant"]);
      await page.reload();
      await expect(search).toHaveValue("green");
      await aperture.check();
      await expect(status).toHaveText("0 timepieces");
      await page.getByRole("button", { name: "Show all timepieces" }).click();
      await expect(status).toBeFocused();
      const sort = page.getByRole("combobox", { name: "Sort by" });
      await sort.press("ArrowDown");
      await expect(page.getByRole("listbox", { name: "Sort by" })).toBeVisible();
      await sort.press("End");
      await sort.press("ArrowUp");
      await sort.press("Enter");
      await expect(names).toHaveText([
        "Aperture Argent",
        "Aperture Aurum",
        "Aperture Cobalt",
        "Aperture Nocturne",
        "Aperture Obsidian",
        "Bloom Amaranth",
        "Bloom Aureline",
        "Bloom Azure",
        "Bloom Ivory",
        "Bloom Rose",
        "Bloom Verdant",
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
      JSON.stringify({ version: 0, state: { saved: ["verdant", "midnight", "missing"] } }),
    ),
  );
  await page.reload();
  await page.getByRole("link", { name: "Browse all watches" }).click();
  await expect(page).toHaveURL(/\/timepieces$/);
  await expect(
    page.getByRole("button", { name: "Save Bloom Verdant", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Save Bloom Ivory", exact: true }).click();
  await page.getByRole("banner").getByRole("link", { name: "Wishlist" }).click();
  await expect(page.locator(".transaction-title")).toHaveText("Wishlist");
  await expect(page.locator(".wish-lines > li")).toHaveCount(3);
  await expect(
    page.getByRole("link", { name: "Bloom Midnight", exact: true }),
  ).toHaveAttribute("href", "/timepieces/bloom-midnight");
  await page.getByRole("button", { name: /Remove Bloom Ivory/ }).click();
  await page.goBack();
  await page.getByRole("link", { name: /Explore Bloom Verdant/ }).click();
  await page.getByRole("button", { name: "Show angle view" }).click();
  await expect(page.locator(".gallery-main img")).toHaveAttribute("alt", /Verdant angled/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Watches" })).toBeVisible();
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
  if (info.project.name !== "mobile") await first.locator(".finish-link").hover();
  else {
    await page.keyboard.press("Tab");
    await first.locator(".finish-link").focus();
  }
  await expect(first.locator(".product-angle")).toHaveCSS("opacity", "1");
  await expect(first.locator(".product-angle img")).toHaveAttribute(
    "src",
    /bloom-ivory-angle-cutout\.webp/,
  );
  await expect(first.locator(".product-images > .watch-thumb")).toHaveCSS("opacity", "0");
});

test("an unavailable product provides a route back into discovery", async ({ page }) => {
  const response = await page.goto("/timepieces/unknown-watch");
  expect(response?.status()).toBe(404);
  await page.getByRole("main").getByRole("link", { name: "Browse watches" }).click();
  await expect(page.getByRole("heading", { name: "Watches", exact: true })).toBeVisible();
});

test("product browsing restores the originating results after history, finish changes and parent navigation", async ({
  page,
  request,
}) => {
  const old = await request.get("/collections/contour?sort=name-desc", { maxRedirects: 0 });
  expect(old.status()).toBe(308);
  expect(
    new URL(old.headers().location!, "http://localhost").searchParams.get("collection"),
  ).toBe("bloom");
  await page.goto("/timepieces?collection=bloom&sort=name-desc");
  const card = page.locator(".finish-link").last();
  await card.scrollIntoViewIfNeeded();
  // Browser automation can scroll again while making the link actionable.
  await page.evaluate(() =>
    document.addEventListener(
      "click",
      () => {
        sessionStorage.setItem("test-departure-offset", String(scrollY));
      },
      { capture: true, once: true },
    ),
  );
  await card.click();
  await expect(page.locator("h1")).toHaveText("Bloom Amaranth");
  const y = await page.evaluate(() => Number(sessionStorage.getItem("test-departure-offset")));
  expect(y).toBeGreaterThan(0);
  await page.goBack();
  await expect
    .poll(() => page.evaluate((top) => Math.abs(scrollY - top), y))
    .toBeLessThanOrEqual(2);
  await page.goForward();
  await page
    .getByRole("navigation", { name: "Dial colour" })
    .getByRole("link", { name: "Bloom Rose" })
    .click();
  await expect(page.locator("h1")).toHaveText("Bloom Rose");
  await page.getByRole("link", { name: "Filtered watches" }).click();
  await expect(page.getByRole("combobox", { name: "Sort by" })).toHaveText("Name, Z–A");
  await expect(card).toBeFocused();
  await expect
    .poll(() => page.evaluate((top) => Math.abs(scrollY - top), y))
    .toBeLessThanOrEqual(2);
});

test("Aperture exhibitions preserve the edition and plate across product inspection", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "The collections" })
    .getByRole("link", { name: /Aperture/ })
    .click();
  await expect(page).toHaveURL(/#collection-aperture$/);
  await expect(page.getByRole("heading", { name: "Aperture", exact: true })).toBeInViewport();
  await page.getByRole("button", { name: "Obsidian", exact: true }).click();
  await page.getByRole("button", { name: "Obsidian", exact: true }).press("ArrowRight");
  await expect(page.getByRole("button", { name: "Cobalt", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "Caseback", exact: true }).click();
  await expect(page.getByRole("img", { name: /Cobalt, exhibition caseback/ })).toBeVisible();
  await expect(page.locator(".ap-selection")).toHaveText("Cobalt");
  await page.getByRole("link", { name: "Shop Aperture Cobalt" }).click();
  await expect(page.locator("h1")).toHaveText("Aperture Cobalt");
  await page.getByRole("button", { name: "Show caseback view" }).click();
  await expect(page.locator(".gallery-main img")).toHaveAttribute(
    "alt",
    /exhibition caseback/,
  );
  await page.goBack();
  await expect(page.getByRole("button", { name: "Caseback", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Cobalt", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.goto("/collections/aperture");
  await page.getByRole("button", { name: "Obsidian", exact: true }).click();
  await expect(page.getByRole("img", { name: /Obsidian, three-quarter view/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()!.width,
  );
});

test("Aperture holds the previous photograph until the caseback can resolve in place", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/collections/aperture");
  const original = page.getByRole("img", { name: /Nocturne, three-quarter view/ });
  const caseback = aperturePhoto("nocturne", "caseback").src;
  await expect(original).toBeVisible();
  await original.evaluate((image: HTMLImageElement) => image.decode());

  let releaseImage!: () => void;
  const imageReady = new Promise<void>((resolve) => {
    releaseImage = resolve;
  });
  await page.route(
    (url) => url.searchParams.get("url") === caseback,
    async (route) => {
      await imageReady;
      await route.continue();
    },
  );

  const photo = page.locator(".ap-photo");
  await photo.evaluate((stage: HTMLElement) => {
    stage.addEventListener(
      "animationstart",
      () => {
        const incoming = stage.querySelector('[data-phase="entering"]');
        const resolvesInPlace = incoming?.getAnimations().some((animation) => {
          const frames = (animation.effect as KeyframeEffect).getKeyframes();
          return (
            frames.every((frame) => !frame.transform) &&
            frames[0]?.filter !== frames.at(-1)?.filter
          );
        });
        stage.dataset.resolvesInPlace = String(resolvesInPlace);
      },
      { once: true },
    );
  });

  try {
    const requested = page.waitForRequest(
      (request) => new URL(request.url()).searchParams.get("url") === caseback,
    );
    await page.getByRole("button", { name: "Caseback", exact: true }).click();
    await requested;
    await expect(original).toBeVisible();
  } finally {
    releaseImage();
  }

  await expect(photo).toHaveAttribute("data-resolves-in-place", "true");
  await expect(page.getByRole("img", { name: /Nocturne, exhibition caseback/ })).toBeVisible();
  await expect(page.locator(".ap-photo-layer")).toHaveCount(1);
});

test("scrolling from Bloom reveals the Aperture exhibition", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("VALTIER");
  const explore = page.getByRole("link", { name: "Explore collections" });
  await explore.click();
  await expect(page.getByRole("heading", { name: "Bloom", exact: true })).toBeInViewport();
  await expect(page.locator(".chapter-stage").first()).toBeInViewport({ ratio: 0.99 });
  await page.goBack();
  await expect(explore).toBeInViewport({ ratio: 1 });
  await explore.click();
  const aperture = page.getByRole("heading", { name: "Aperture", exact: true });
  await expect(aperture).not.toBeInViewport();
  await aperture.scrollIntoViewIfNeeded();
  await expect(aperture).toBeInViewport();
  await expect(page.locator(".ap-price")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Caseback", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Preview Bloom Ivory" }).click();
  await expect(page.getByRole("link", { name: "Shop Bloom Ivory" })).toBeVisible();
  await expect(page.locator(".bloom-preview-caption small")).toHaveCount(0);
});

test("Explore collections brings a complete collection stage into view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 820, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(viewport);
    for (const path of ["/", "/?collection=aperture"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const explore = page.getByRole("link", { name: "Explore collections" });
      await expect(explore).toBeInViewport({ ratio: 1 });
      await explore.focus();
      await explore.press("Enter");
      await expect(page.getByRole("navigation", { name: "The collections" })).toBeFocused();
      const stage = page.locator(".chapter-stage").first();
      await expect(stage).toBeInViewport({ ratio: 0.99 });
    }
  }
});

test("the collection selector stays visible until its original position is passed", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const selector = page.getByRole("navigation", { name: "The collections" });
  await page.locator("#collection-bloom").evaluate(async (stage) => {
    const headerBottom = document
      .querySelector(".shop-header")!
      .getBoundingClientRect().bottom;
    window.scrollBy(0, stage.getBoundingClientRect().top - headerBottom - 20);
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  });
  await expect(selector).toBeVisible();
  await page.evaluate(() => window.scrollBy(0, 40));
  await expect(page.locator(".signature-switch")).toBeHidden();
  await page.evaluate(() => window.scrollBy(0, -16));
  await expect(selector).toBeVisible();

  await selector.getByRole("link", { name: "Aperture" }).click();
  await expect(selector.getByRole("link", { name: "Aperture" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.evaluate(() => window.scrollBy(0, 120));
  await expect(page.locator(".signature-switch")).toBeHidden();
  await page.evaluate(() => window.scrollBy(0, -16));
  await expect(selector).toBeVisible();
});
