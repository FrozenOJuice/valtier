import type { Metadata } from "next";
import type { MediaImage } from "@/data/media";
import { siteOrigin } from "./deployment";

export { siteOrigin };

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image: MediaImage | undefined,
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
      images:
        siteOrigin && image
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
