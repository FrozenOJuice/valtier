import type { CatalogueProduct } from "../../data/catalogue";
export const orders = {
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
  featured: "Collection order",
  "name-asc": "Name, A–Z",
  "name-desc": "Name, Z–A",
} as const;
export function readQuery(
  params: Pick<URLSearchParams, "get" | "getAll">,
  products: CatalogueProduct[],
) {
  const sort = params.get("sort");
  const requested = new Set(params.getAll("dial"));
  const dials = [...new Set(products.map((p) => p.dialId))].filter((id) => requested.has(id));
  return {
    q: params.get("q") ?? "",
    dials,
    sort:
      sort && Object.hasOwn(orders, sort)
        ? (sort as keyof typeof orders)
        : ("featured" as const),
  };
}
export function matchesSearch(product: CatalogueProduct, query: string) {
  const text = [product.name, product.keywords, ...Object.values(product.specifications)]
    .join(" ")
    .toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((term) => text.includes(term));
}
export function discover(products: CatalogueProduct[], query: ReturnType<typeof readQuery>) {
  const results = products.filter(
    (p) =>
      (!query.dials.length || query.dials.includes(p.dialId)) && matchesSearch(p, query.q),
  );
  if (query.sort === "price-asc" || query.sort === "price-desc") {
    const direction = query.sort === "price-asc" ? 1 : -1;
    results.sort((a, b) => direction * (a.priceInCents - b.priceInCents));
  } else if (query.sort !== "featured") {
    const direction = query.sort === "name-asc" ? 1 : -1;
    results.sort((a, b) => direction * a.name.localeCompare(b.name, "en-CA"));
  }
  return results;
}
