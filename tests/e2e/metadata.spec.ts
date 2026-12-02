import { expect, test } from "@playwright/test";

test("public metadata uses the configured origin and excludes private selections", async ({
  page,
  request,
}) => {
  const origin = process.env.SITE_URL;
  const robots = await (await request.get("/robots.txt")).text();
  const xml = await (await request.get("/sitemap.xml")).text();
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]!),
  );
  if (origin) {
    expect(robots).toContain(new URL("/sitemap.xml", origin).href);
    for (const url of locations) {
      expect(url.origin).toBe(new URL(origin).origin);
      expect(url.pathname).not.toMatch(/^\/(bag|wishlist|checkout|design-system)/);
      expect((await request.get(url.pathname)).status()).toBe(200);
    }
    for (const path of [
      "/",
      "/collections/contour",
      "/timepieces/contour-ivory",
      "/journal/the-design-of-contour",
    ])
      expect(locations.some((url) => url.pathname === path)).toBe(true);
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
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  await page.goto("/timepieces/contour-ivory");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /fictional/i,
  );
  for (const route of [
    "/bag",
    "/wishlist",
    "/checkout",
    "/checkout/confirmation",
    "/design-system",
  ]) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  }
});
