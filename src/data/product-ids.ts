import { catalogueProducts } from "./catalogue";
export const productIds: ReadonlySet<string> = new Set(catalogueProducts.map((p) => p.id));
