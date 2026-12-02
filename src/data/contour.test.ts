import { describe, expect, it } from "vitest";
import { contour, contourPrice } from "./contour";
describe("Contour catalogue", () => {
  it("offers four distinct finishes with stable identifiers", () => {
    expect(contour.variants.map(({ id }) => id)).toEqual([
      "ivory",
      "midnight",
      "graphite",
      "verdant",
    ]);
    expect(new Set(contour.variants.map(({ colour }) => colour)).size).toBe(4);
  });
  it("prices every finish in Canadian minor units", () => {
    expect(contour.currency).toBe("CAD");
    expect(contour.priceInCents).toBe(345000);
    expect(contourPrice).toBe("$3,450");
  });
});
