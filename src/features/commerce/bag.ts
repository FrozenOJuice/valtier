import { catalogueProducts } from "../../data/catalogue";

import type { BagItem } from "./selection";
const products = new Map(catalogueProducts.map((product) => [product.id, product]));
export function bagLines(items: BagItem[]) {
  return items.flatMap(({ id, quantity }) => {
    const product = products.get(id);
    return product ? [{ product, quantity, amount: quantity * product.priceInCents }] : [];
  });
}
export type OrderLine = ReturnType<typeof bagLines>[number];
export const deliveryMethods = {
  standard: { name: "Standard delivery", timing: "4–6 business days", cents: 0 },
  express: { name: "Express delivery", timing: "1–2 business days", cents: 2500 },
} as const;
export type DeliveryMethod = keyof typeof deliveryMethods;
export function totals(lines: OrderLine[], method: DeliveryMethod = "standard") {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const delivery = count ? deliveryMethods[method].cents : 0;
  const tax = Math.round(((subtotal + delivery) * 5) / 100);
  return { count, subtotal, delivery, tax, total: subtotal + delivery + tax };
}
const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  minimumFractionDigits: 2,
});
export function cad(cents: number) {
  return "CAD " + currency.format(cents / 100);
}
export function itemCount(quantity: number) {
  return quantity + (quantity === 1 ? " timepiece" : " timepieces");
}
