import { productIds } from "../../data/product-ids";
export type BagItem = { id: string; quantity: number };
export const maximumQuantity = 99;

export function restoreBag(value: unknown): BagItem[] {
  if (!Array.isArray(value)) return [];
  const lines = new Map<string, BagItem>();
  for (const entry of value) {
    const item = typeof entry === "string" ? { id: entry, quantity: 1 } : entry;
    const line =
      typeof item?.id === "string"
        ? { ...item, id: item.id.replace(/^contour-/, "bloom-") }
        : null;
    if (
      !line ||
      !productIds.has(line.id) ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < 1
    )
      continue;
    lines.set(line.id, { id: line.id, quantity: Math.min(line.quantity, maximumQuantity) });
  }
  return [...lines.values()];
}
