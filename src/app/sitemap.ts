import type { MetadataRoute } from "next";
import { activeCatalogueProducts, collections } from "@/data/catalogue";
import { articles, articlePath } from "@/data/journal/articles";
import { productPath } from "@/features/catalogue/routes";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const paths = [
    "/",
    "/timepieces",
    "/craftsmanship",
    ...collections.map((c) => "/collections/" + c.slug),
    "/our-story",
    "/journal",
    ...activeCatalogueProducts.map((p) => productPath(p.id)),
    ...articles.map((a) => articlePath(a.slug)),
  ];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
