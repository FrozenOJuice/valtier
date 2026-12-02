// Vercel exposes system variables during both the build and request handling.
const target = process.env.VERCEL_TARGET_ENV || process.env.VERCEL_ENV;
const hosted = Boolean(target || process.env.VERCEL);
const production =
  target === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

function canonicalOrigin() {
  if (hosted && !production) return undefined;
  const value = process.env.SITE_URL;
  if (!value && !production) return undefined;
  if (!value)
    throw new Error("Vercel Production requires SITE_URL with the canonical HTTPS origin.");

  const url = URL.parse(value);
  if (!url || !["https:", "http:"].includes(url.protocol) || url.href !== url.origin + "/") {
    throw new Error(
      "SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.",
    );
  }
  if (production && (url.protocol !== "https:" || isLoopback(url))) {
    throw new Error("Vercel Production requires a public HTTPS SITE_URL.");
  }
  return url;
}

function isLoopback(url: URL) {
  return ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
}

export const siteOrigin = canonicalOrigin();
export const showDesignSystem = !hosted && (!siteOrigin || isLoopback(siteOrigin));
