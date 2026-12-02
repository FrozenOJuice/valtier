import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("omits the canonical origin on an unconfigured preview", async () => {
  vi.stubEnv("SITE_URL", undefined);
  const { siteOrigin } = await import("./site");
  expect(siteOrigin).toBeUndefined();
});

it.each(["https://example.test/store", "https://guest@example.test", "file:///tmp/site"])(
  "rejects an invalid deployment origin %s",
  async (origin) => {
    vi.stubEnv("SITE_URL", origin);
    await expect(import("./site")).rejects.toThrow("SITE_URL");
  },
);
