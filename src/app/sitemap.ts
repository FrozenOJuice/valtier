import type { MetadataRoute } from "next";
import { catalogueProducts, collections } from "@/data/catalogue";
import { articles, articlePath } from "@/data/journal/articles";
import { productPath } from "@/features/catalogue/routes";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const paths = [
    "/",
    "/timepieces",
    "/craftsmanship",
    "/our-story",
    "/journal",
    ...collections.map((c) => "/collections/" + c.slug),
    ...catalogueProducts.map((p) => productPath(p.id)),
    ...articles.map((a) => articlePath(a.slug)),
  ];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
