import { afterEach, beforeEach, expect, it, vi } from "vitest";

beforeEach(() => {
  for (const key of ["SITE_URL", "VERCEL", "VERCEL_ENV", "VERCEL_TARGET_ENV"]) {
    vi.stubEnv(key, undefined);
  }
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("keeps the unconfigured local manual available and the shop unindexed", async () => {
  const { siteOrigin, showDesignSystem } = await import("./deployment");
  expect(siteOrigin).toBeUndefined();
  expect(showDesignSystem).toBe(true);
});

it.each(["https://example.test/store", "https://guest@example.test", "file:///tmp/site"])(
  "rejects an invalid canonical origin %s",
  async (origin) => {
    vi.stubEnv("SITE_URL", origin);
    await expect(import("./deployment")).rejects.toThrow("SITE_URL");
  },
);

it.each(["preview", "development", undefined])(
  "ignores an inherited public origin on a Vercel build with environment %s",
  async (environment) => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("VERCEL_ENV", environment);
    vi.stubEnv("SITE_URL", "https://watches.example");
    const { siteOrigin, showDesignSystem } = await import("./deployment");
    expect(siteOrigin).toBeUndefined();
    expect(showDesignSystem).toBe(false);
  },
);

it("keeps a custom Vercel target private", async () => {
  vi.stubEnv("VERCEL_TARGET_ENV", "staging");
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("SITE_URL", "https://watches.example");
  expect((await import("./deployment")).siteOrigin).toBeUndefined();
});

it.each([undefined, "http://watches.example", "https://localhost"])(
  "rejects a Vercel Production build with origin %s",
  async (value) => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("SITE_URL", value);
    await expect(import("./deployment")).rejects.toThrow("SITE_URL");
  },
);

it("uses the configured production origin and hides the internal manual", async () => {
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("SITE_URL", "https://watches.example");
  const { siteOrigin, showDesignSystem } = await import("./deployment");
  expect(siteOrigin?.href).toBe("https://watches.example/");
  expect(showDesignSystem).toBe(false);
});
