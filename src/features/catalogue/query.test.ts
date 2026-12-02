import { describe, expect, it } from "vitest";
import { catalogueProducts } from "../../data/catalogue";
import { discover, readQuery } from "./query";

describe("catalogue discovery", () => {
  function find(search: string) {
    return discover(
      catalogueProducts,
      readQuery(new URLSearchParams(search), catalogueProducts),
    ).map((p) => p.dialId);
  }
  it("combines selected finishes with search and sort", () => {
    expect(find("dial=midnight&dial=ivory&q=automatic&sort=name-asc")).toEqual([
      "ivory",
      "midnight",
    ]);
    expect(find("dial=midnight&dial=ivory&q=BLUE+contour")).toEqual(["midnight"]);
    expect(find("dial=ivory&q=forest")).toEqual([]);
  });
  it("ignores unknown or duplicated dial values and unsupported orders", () => {
    expect(find("sort=constructor&dial=bad")).toEqual(catalogueProducts.map((p) => p.dialId));
    expect(find("dial=ivory&dial=ivory")).toEqual(["ivory"]);
  });
  it("orders by product name without mutating collection order", () => {
    expect(find("sort=name-desc")).toEqual(["verdant", "midnight", "ivory", "graphite"]);
    expect(find("")).toEqual(["ivory", "midnight", "graphite", "verdant"]);
  });
});
