// Run from the repository root with the audit-only packages installed beside this script.
import { readFileSync, appendFileSync, writeFileSync } from "node:fs";
import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import puppeteer from "puppeteer-core";
import { launch } from "chrome-launcher";

const [origin, output, ...selectedRoutes] = process.argv.slice(2);
if (!origin || !output)
  throw new Error("Expected a local production origin and output JSONL path");
if (!["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname))
  throw new Error("Use a loopback origin");
const generated = Object.keys(
  JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8")).routes,
);
const home = await (await fetch(origin)).text();
const collections = [...home.matchAll(/href="(\/collections\/[^"#?]+)"/g)].map((m) => m[1]);
const sitemap = await fetch(new URL("/sitemap.xml", origin));
const published = sitemap.ok
  ? [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => new URL(match[1]).pathname,
    )
  : [];
const discovered = [
  ...new Set([
    "/",
    "/timepieces",
    ...collections,
    "/unavailable-timepiece",
    ...generated.filter((p) => !p.startsWith("/_") && !p.includes(".")),
    ...published,
  ]),
];
const routes = selectedRoutes.length ? selectedRoutes : discovered;
if (routes.some((route) => !discovered.includes(route))) throw new Error("Unknown route");
const samples = selectedRoutes.length
  ? selectedRoutes
  : ["/", "/timepieces", "/timepieces/contour-ivory"];
writeFileSync(output, "");
const chrome = await launch({
  chromeFlags: ["--headless", "--disable-extensions", "--disable-background-networking"],
  chromePath: process.env.CHROME_PATH,
});
const browser = await puppeteer.connect({ browserURL: "http://127.0.0.1:" + chrome.port });
async function openPage(path, profile) {
  const page = await browser.newPage();
  await page.setViewport(
    profile === "mobile"
      ? { width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true }
      : { width: 1350, height: 940, deviceScaleFactor: 1 },
  );
  if (["/bag", "/wishlist", "/checkout", "/checkout/confirmation"].includes(path)) {
    await page.evaluateOnNewDocument((expected) => {
      if (location.origin !== expected) return;
      localStorage.setItem(
        "valtier-bag-preview",
        JSON.stringify({
          state: { items: [{ id: "contour-ivory", quantity: 1 }] },
          version: 1,
        }),
      );
      localStorage.setItem(
        "valtier-contour-wishlist",
        JSON.stringify({ state: { saved: ["contour-ivory"] }, version: 1 }),
      );
      sessionStorage.setItem(
        "valtier-demo-receipt",
        JSON.stringify({
          reference: "VLT-000000000001",
          count: 1,
          delivery: "standard",
          total: 362250,
        }),
      );
    }, new URL(origin).origin);
  }
  return page;
}
try {
  for (const profile of ["mobile", "desktop"]) {
    // Prime server-side responsive image variants; Lighthouse resets browser caches for the measured navigation.
    for (const path of routes) {
      const page = await openPage(path, profile);
      console.log("Warming", profile, path);
      await page.goto(new URL(path, origin).href, { waitUntil: "domcontentloaded" });
      await page.evaluate(async () => {
        await document.fonts.ready;
        const visible = [...document.images].filter((image) => {
          const bounds = image.getBoundingClientRect();
          return (
            bounds.width && bounds.height && bounds.top < innerHeight && bounds.bottom > 0
          );
        });
        await Promise.all(
          visible.map((image) => {
            image.loading = "eager";
            return image.decode();
          }),
        );
      });
      await page.close();
    }
    for (const path of [...routes, ...samples, ...samples]) {
      const page = await openPage(path, profile);
      const { lhr } = await lighthouse(
        new URL(path, origin).href,
        {
          port: chrome.port,
          ignoreStatusCode: path === "/unavailable-timepiece",
          logLevel: "error",
          onlyCategories: ["performance", "accessibility", "seo", "best-practices"],
          maxWaitForLoad: 30000,
          pauseAfterFcpMs: 350,
          pauseAfterLoadMs: 350,
          networkQuietThresholdMs: 500,
          cpuQuietThresholdMs: 500,
        },
        profile === "desktop" ? desktop : undefined,
        page,
      );
      await page.close();
      if (lhr.runtimeError) throw new Error(path + " " + lhr.runtimeError.message);
      const metric = (key) => lhr.audits[key].numericValue;
      const bytes = lhr.audits["resource-summary"].details.items;
      const row = {
        path,
        profile,
        version: lhr.lighthouseVersion,
        browser: lhr.environment.hostUserAgent,
        performance: Math.round(lhr.categories.performance.score * 100),
        accessibility: lhr.categories.accessibility.score * 100,
        seo: lhr.categories.seo.score * 100,
        bestPractices: lhr.categories["best-practices"].score * 100,
        lcp: Math.round(metric("largest-contentful-paint")),
        cls: metric("cumulative-layout-shift"),
        tbt: Math.round(metric("total-blocking-time")),
        scriptBytes: bytes.find((r) => r.resourceType === "script").transferSize,
        totalBytes: bytes.find((r) => r.resourceType === "total").transferSize,
        failed: Object.values(lhr.audits)
          .filter(
            (a) =>
              typeof a.score === "number" && a.score < 1 && a.scoreDisplayMode === "binary",
          )
          .map((a) => a.id),
      };
      appendFileSync(output, JSON.stringify(row) + "\n");
      console.log(profile, path, row.performance, row.lcp);
    }
  }
} finally {
  browser.disconnect();
  await chrome.kill();
}
