import { expect, test } from "@playwright/test";
import { showDesignSystem, siteOrigin } from "../../src/lib/deployment";
import { activeCatalogueProducts, catalogueProducts } from "../../src/data/catalogue";
import { articles } from "../../src/data/journal/articles";

const publicPaths = [
  "/",
  "/timepieces",
  "/our-story",
  "/collections/aperture",
  "/collections/bloom",
  "/craftsmanship",
  "/journal",
  ...activeCatalogueProducts.map((p) => "/timepieces/" + p.id),
  ...articles.map((a) => "/journal/" + a.slug),
];
const privatePaths = [
  "/bag",
  "/wishlist",
  "/checkout",
  "/checkout/confirmation",
  ...catalogueProducts.filter((p) => p.archived).map((p) => "/timepieces/" + p.id),
];

test("public metadata uses the configured origin and excludes private selections", async ({
  page,
  request,
}) => {
  const origin = siteOrigin?.href;
  const robots = await (await request.get("/robots.txt")).text();
  const xml = await (await request.get("/sitemap.xml")).text();
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]!),
  );
  if (origin) {
    expect(robots).toContain(new URL("/sitemap.xml", origin).href);
    expect(locations.map((url) => url.href).sort()).toEqual(
      publicPaths.map((path) => new URL(path, origin).href).sort(),
    );
    await page.goto("/");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new URL("/campaign/brand/landscape.webp", origin).href,
    );
    expect((await request.head("/campaign/brand/landscape.webp")).ok()).toBe(true);
    await page.goto("/timepieces?q=blue&sort=name-desc");
    for (const tag of ['link[rel="canonical"]', 'meta[property="og:url"]'])
      await expect(page.locator(tag)).toHaveAttribute(
        tag.startsWith("link") ? "href" : "content",
        new URL("/timepieces", origin).href,
      );
  } else {
    expect(robots).toContain("Disallow: /");
    expect(locations).toHaveLength(0);
    await page.goto("/timepieces");
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  await page.goto("/timepieces/bloom-ivory");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /fictional/i,
  );
  for (const route of [...privatePaths, ...(showDesignSystem ? ["/design-system"] : [])]) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  }
});

test("release routes serve direct requests with the intended indexing and security headers", async ({
  request,
}) => {
  for (const route of [...publicPaths, ...privatePaths]) {
    const response = await request.get(route, { maxRedirects: 0 });
    expect(response.status(), route).toBe(200);
    const headers = response.headers();
    expect(headers["x-robots-tag"], route).toBe(siteOrigin ? undefined : "noindex, nofollow");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("payment=()");
    expect(headers["x-powered-by"]).toBeUndefined();
  }
  expect((await request.get("/bloom", { maxRedirects: 0 })).status()).toBe(308);
  expect((await request.get("/design-system")).status()).toBe(showDesignSystem ? 200 : 404);
  for (const path of [
    "/brand/dial-study.webp",
    "/journal/missing-essay",
    "/timepieces/missing-watch",
    "/collections/missing-collection",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("missing catalogue routes have one usable shell and hydrate without errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const path of [
    "/timepieces/missing-watch",
    "/collections/missing-collection",
    "/journal/missing-essay",
  ]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "Page unavailable" })).toBeVisible();
    await page.getByRole("button", { name: "Search timepieces" }).click();
    await expect(page.getByRole("searchbox")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});
