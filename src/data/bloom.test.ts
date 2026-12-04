import { describe, expect, it } from "vitest";
import { bloom, bloomPrice } from "./bloom";
import { catalogueProducts } from "./catalogue";
import { productIds } from "./product-ids";

describe("Bloom catalogue", () => {
  it("recognises every sellable finish when restoring a selection", () => {
    expect(new Set(catalogueProducts.map((p) => p.id))).toEqual(productIds);
  });
  it("offers six distinct finishes with stable identifiers", () => {
    expect(bloom.variants.map(({ id }) => id)).toEqual([
      "ivory",
      "azure",
      "verdant",
      "aureline",
      "rose",
      "amaranth",
    ]);
    expect(new Set(bloom.variants.map(({ colour }) => colour)).size).toBe(6);
  });
  it("prices every finish in Canadian minor units", () => {
    expect(bloom.currency).toBe("CAD");
    expect(bloom.priceInCents).toBe(345000);
    expect(bloomPrice).toBe("$3,450");
  });
});

describe("two-collection catalogue", () => {
  it("publishes eleven watches and the specified five Aperture prices", () => {
    const active = catalogueProducts.filter((p) => !p.archived);
    expect(active).toHaveLength(11);
    expect(
      Object.fromEntries(
        active
          .filter((p) => p.collectionSlug === "aperture")
          .map((p) => [p.dial, p.priceInCents]),
      ),
    ).toEqual({
      Argent: 750000,
      Obsidian: 820000,
      Cobalt: 890000,
      Aurum: 1250000,
      Nocturne: 1850000,
    });
  });
});
