import type { Metadata } from "next";
import type { MediaImage } from "@/data/media";

function configuredOrigin(value: string | undefined) {
  if (!value) return undefined;
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.origin + "/" !== url.href)
    throw new Error(
      "SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.",
    );
  return url;
}
export const siteOrigin = configuredOrigin(process.env.SITE_URL);
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image: MediaImage,
  article?: { section: string; published: string },
): Metadata {
  return {
    title,
    description,
    alternates: siteOrigin ? { canonical: new URL(path, siteOrigin) } : undefined,
    authors: article ? [{ name: "Valtier Journal" }] : undefined,
    openGraph: {
      ...(article
        ? {
            type: "article" as const,
            section: article.section,
            publishedTime: article.published,
          }
        : { type: "website" as const }),
      title,
      description,
      siteName: article ? "Valtier Journal" : "Valtier · Fictional watchmaking portfolio",
      locale: "en_CA",
      url: siteOrigin ? new URL(path, siteOrigin) : undefined,
      images: siteOrigin
        ? [
            {
              url: new URL(image.src, siteOrigin),
              width: image.width,
              height: image.height,
              alt: image.alt,
            },
          ]
        : undefined,
    },
  };
}
