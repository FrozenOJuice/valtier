import { expect, it } from "vitest";
import { catalogueProducts, collections } from "../catalogue";
import { articles, findArticle } from "./articles";
it("resolves unique editorial routes, connected readings and their collection's timepieces", () => {
  expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
  for (const article of articles) {
    const collection = collections.find((c) => c.slug === article.collection);
    const product = catalogueProducts.find((p) => p.id === article.productId);
    expect(collection?.slug).toBeDefined();
    expect(product?.collectionSlug).toBe(collection?.slug);
    expect(article.related).not.toContain(article.slug);
    for (const slug of article.related) expect(findArticle(slug)).toBeDefined();
    expect(article.cover.image.src).toMatch(/^\/(campaign|products|editorial)\//);
  }
});
